# EduStat AI Lab · PLS 複合指標模型。由 WebR 或 Rscript 執行。
# 以指標代號傳值，原欄名及使用者文字不進入 R 程式。
suppressPackageStartupMessages(library(seminr))
stopifnot(as.character(packageVersion("seminr")) == "2.6.0")
run_pls <- function(folder=".") {
  read_input <- function(name, type="character")
    read.table(file.path(folder,name), sep="\t", quote="", comment.char="", na.strings=if(type=="numeric")"NA" else character(), colClasses=type,
               check.names=FALSE, header=FALSE, stringsAsFactors=FALSE)
  d <- read_input("data.tsv","numeric")
  spec <- read_input("constructs.tsv")
  edges <- read_input("paths.tsv")
  opts <- readLines(file.path(folder,"settings.txt"),warn=FALSE)
  B <- as.integer(opts[1]); seed <- as.integer(opts[2])
  names(d) <- paste0("V",seq_len(ncol(d)))
  raw_n <- nrow(d)
  extra <- if(file.exists(file.path(folder,"analysis.txt")))readLines(file.path(folder,"analysis.txt"),warn=FALSE) else "pls"
  action <- extra[1]
  stopifnot(action %in% c("pls","plsc","micom","mga","predict"))
  eligible <- complete.cases(d)
  if(action %in% c("micom","mga")){
    g <- read_input("group.tsv","numeric")[[1]]
    stopifnot(length(g)==raw_n,all(g %in% c(0,1,2)),extra[3]=="confirmed")
    eligible <- eligible & g>0
    g <- g[eligible]
  }
  d <- d[eligible,,drop=FALSE]
  if(nrow(d)<5) stop("至少需要 5 筆完整個案。")
  if(any(!is.finite(as.matrix(d))) || any(vapply(d,sd,numeric(1))==0))
    stop("指標包含非有限數值或完整個案中的常數欄，請重新選擇。")
  ids <- spec[[1]]
  items <- strsplit(spec[[3]], ",",fixed=TRUE)
  names(items) <- ids
  plsc <- action=="plsc"
  if(plsc&&(!any(spec[[2]]=="A")||any(lengths(items)[spec[[2]]=="A"]<2)))stop("PLSc 至少需一個共同因素，且每個共同因素至少兩題。")
  if(action!="pls"&&length(opts)>2)stop("進階分析只估計主路徑模型。")
  blocks <- lapply(seq_along(ids),function(i) if(plsc&&spec[i,2]=="A")reflective(ids[i],items[[i]]) else composite(ids[i],items[[i]],
                     weights=if(spec[i,2]=="A") mode_A else mode_B))
  mod <- length(opts)==5L
  if(mod){
    x <- opts[3]; w <- opts[4]; y <- opts[5]
    product <- paste0(x,"*",w)
    blocks <- c(blocks,list(interaction_term(iv=x,moderator=w,method=two_stage)))
    edges <- rbind(edges,c(product,y))
  }
  mm <- do.call(constructs,blocks)
  sm <- do.call(relationships,lapply(seq_len(nrow(edges)),function(i) paths(from=edges[i,1],to=edges[i,2])))
  estimate_model <- function(dat) {
    if(nrow(dat)<5||any(vapply(dat,sd,numeric(1))==0))stop("分組、置換或訓練資料有常數指標，或完整樣本不足。")
    ans <- withCallingHandlers(suppressMessages(estimate_pls(dat,mm,sm,inner_weights=path_weighting,maxIt=300,stopCriterion=7)),
      seminr_inadmissible_plsc_warning=function(w)stop("PLSc 校正產生不適當解，請檢查樣本、信度與因素相關。",conditionMessage(w)))
    if(!is.finite(ans$weightDiff)||ans$weightDiff>=1e-7||any(!is.finite(ans$path_coef))) stop("模型估計未收斂或有非有限路徑。")
    ans
  }
  fit <- estimate_model(d)
  if(!is.finite(fit$weightDiff)||fit$weightDiff>=1e-7||any(!is.finite(fit$path_coef)))
    stop("模型未收斂或路徑無法估計，請檢查指標、共線性及樣本。")
  p <- fit$path_coef
  if(action %in% c("pls","plsc"))s <- summary(fit)
  keep <- 0L
  if(B>0){
    boot <- bootstrap_model(fit,nboot=B,cores=1,seed=seed)
    bp <- boot$boot_paths
    keep <- dim(bp)[3]
    if(keep<2 || !all(is.finite(bp)))stop("可用的 Bootstrap 結果不足。")
  }
  fmt <- function(v) ifelse(is.finite(v),sprintf("%.15g",v),"")
  tables <- list()
  put <- function(title,mat){
    mat <- as.matrix(mat)
    if(!nrow(mat)||!ncol(mat))return()
    values <- vapply(seq_len(nrow(mat)),function(i)
      paste(c(rownames(mat)[i],fmt(mat[i,])),collapse="\t"),character(1))
    tables[[length(tables)+1L]] <<- paste(c(paste(c(title,colnames(mat)),collapse="\t"),values),collapse="\n")
  }
  finish <- function(){
    meta <- paste(R.version.string,as.character(packageVersion("seminr")),nrow(d),raw_n-nrow(d),keep,
                  fit$iterations,fmt(fit$weightDiff),sep="\t")
    paste(c(meta,unlist(tables)),collapse="\n\n")
  }
  if(action %in% c("micom","mga")){
    group_test(d,g,fit,estimate_model,ids,edges,action,as.integer(extra[2]),seed,put)
    return(finish())
  }
  if(action=="predict"){
    predict_test(d,estimate_model,items,edges,as.integer(extra[2]),as.integer(extra[3]),seed,put)
    return(finish())
  }
  if(plsc){
    baseline <- do.call(constructs,lapply(seq_along(ids),function(i)composite(ids[i],items[[i]],weights=if(spec[i,2]=="A")mode_A else mode_B)))
    raw <- suppressMessages(estimate_pls(d,baseline,sm))
    if(raw$weightDiff>=1e-7||any(!is.finite(raw$path_coef)))stop("比較用 PLS 模型未收斂。")
    index <- as.matrix(edges)
    delta <- cbind("一般 PLS"=raw$path_coef[index],"PLSc"=p[index],"校正後減校正前"=p[index]-raw$path_coef[index])
    rownames(delta) <- paste(edges[[1]],edges[[2]],sep=" → ")
    put("PLSc 一致性校正｜結構路徑比較",delta)
  }
  estimate <- function(v,draws){
    z <- c("估計值"=unname(v))
    if(B>0){
      if(!all(is.finite(draws)))stop("Bootstrap 產生非有限數值。")
      ci <- quantile(draws,c(.025,.975),names=FALSE,type=7)
      z <- c(z,"Bootstrap SE"=sd(draws),"95% 下限"=ci[1],"95% 上限"=ci[2])
    }
    z
  }
  reflect <- ids[spec[[2]]=="A" & lengths(items)>1]
  valid <- intersect(rownames(s$reliability),reflect)
  if(length(valid)>0) put("反映性信度與聚合效度",s$reliability[valid,,drop=FALSE])
  if(length(valid)>1){
    for(k in c("htmt","fl_criteria")){
      tab <- s$validity[[k]]
      use <- intersect(rownames(tab),valid)
      put(if(k=="htmt")"HTMT 區別效度" else "Fornell–Larcker 區別效度",tab[use,use,drop=FALSE])
    }
  }
  load <- do.call(rbind,lapply(ids,function(id){
    v <- items[[id]]
    out <- cbind("外部負荷量"=fit$outer_loadings[v,id],"外部權重"=fit$outer_weights[v,id])
    rownames(out) <- paste(id,v,sep=" / ")
    out
  }))
  put("指標負荷與權重",load)
  path_table <- list()
  indirect <- list()
  for(i in seq_len(nrow(edges))){
    a <- edges[i,1]; b <- edges[i,2]
    path_table[[paste(a,b,sep=" → ")]] <- estimate(p[a,b],bp[a,b,])
    for(t in edges[edges[[1]]==b,2]){
      indirect[[paste(a,b,t,sep=" → ")]] <- estimate(p[a,b]*p[b,t],bp[a,b,]*bp[b,t,])
    }
  }
  put("結構路徑與直接效果",do.call(rbind,path_table))
  if(length(indirect)) put("中介效果｜特定間接效果 a × b",do.call(rbind,indirect))
  if(mod){
    put("調節效果｜兩階段交互作用",do.call(rbind,path_table[paste(product,y,sep=" → ")]))
    slopes <- lapply(-1:1,function(u)estimate(p[x,y]+p[product,y]*u,bp[x,y,]+bp[product,y,]*u))
    names(slopes) <- paste(w,"=", -1:1)
    put("條件斜率｜依調節分數代入",do.call(rbind,slopes))
  }
  put("解釋變異 R²",fit$rSquared)
  put("總間接效果",s$total_indirect_effects)
  put("總效果",s$total_effects)
  put("效果量 f²",s$fSquare)
  finish()
}
# MICOM 與雙尾置換 MGA。兩組都用相同模式和指標順序，固定第一題的方向。
group_test <- function(d,g,fit,estimate_model,ids,edges,action,R,seed,put) {
  stopifnot(R>=99,R<=5000)
  n1 <- sum(g==1); n2 <- sum(g==2)
  if(min(n1,n2)<5)stop("每組至少需要 5 筆完整個案。")
  z <- scale(as.matrix(d))
  index <- as.matrix(edges)
  keys <- paste(edges[[1]],edges[[2]],sep=" → ")
  # 每個構念以第一個指定指標對齊方向，避免兩次估計任意翻號。
  orient <- function(f){
    weights <- f$outer_weights[colnames(d),ids,drop=FALSE]
    scores <- f$construct_scores[,ids,drop=FALSE]
    signs <- vapply(ids,function(id){
      item <- f$mmMatrix[f$mmMatrix[,1]==id,2][1]
      sign(f$outer_loadings[item,id])
    },numeric(1))
    if(any(!is.finite(signs)|signs==0))stop("無法辨認第一題之構念方向。")
    list(w=sweep(weights,2,signs,"*"),s=sweep(scores,2,signs,"*"),
         paths=f$path_coef[ids,ids,drop=FALSE]*outer(signs,signs))
  }
  pooled <- orient(fit)$s
  compare <- function(first){
    a <- orient(estimate_model(d[first,,drop=FALSE]))
    b <- orient(estimate_model(d[!first,,drop=FALSE]))
    corr <- diag(cor(z%*%a$w,z%*%b$w))
    md <- colMeans(pooled[first,,drop=FALSE])-colMeans(pooled[!first,,drop=FALSE])
    lv <- log(apply(pooled[first,,drop=FALSE],2,var)/apply(pooled[!first,,drop=FALSE],2,var))
    c(corr,md,lv,a$paths[index]-b$paths[index],a$paths[index],b$paths[index])
  }
  obs <- compare(g==1)
  set.seed(seed)
  draws <- replicate(R,compare(sample.int(nrow(d))<=n1))
  if(any(!is.finite(c(obs,draws))))stop("組別估計有非有限結果，請檢查組內變異。")
  k <- length(ids); l <- length(keys)
  at <- seq_len(k)
  quant <- function(q)apply(draws[at,,drop=FALSE],1,quantile,probs=q,names=FALSE)
  lower <- function() (1+rowSums(draws[at,,drop=FALSE]<=obs[at]+1e-12))/(R+1)
  upper <- function() (1+rowSums(draws[at,,drop=FALSE]>=obs[at]-1e-12))/(R+1)
  put("MICOM 1｜設定已確認，完整個案",matrix(c(n1,n2,R),nrow=1,dimnames=list("樣本",c("第一組","第二組","置換次數"))))
  pv <- lower()
  ok <- pv>=.05
  comp <- cbind("原始 c"=obs[at],"置換 5%"=quant(.05),"p"=pv)
  rownames(comp)<-ids
  put("MICOM 2｜組成恆等性",comp)
  for(i in 1:2){
    at <- seq_len(k)+i*k
    prob <- pmin(1,2*pmin(lower(),upper()))
    if(i==1)mean_ok<-prob>=.05 else var_ok<-prob>=.05
    tab <- cbind("差異"=obs[at],"置換 2.5%"=quant(.025),"置換 97.5%"=quant(.975),"p"=prob)
    rownames(tab)<-ids
    put(if(i==1)"MICOM 3a｜平均數差" else "MICOM 3b｜變異數比的自然對數",tab)
  }
  status <- as.numeric(ok)+as.numeric(ok&mean_ok&var_ok)
  names(status)<-ids
  put("MICOM 判讀｜0 未建立、1 部分、2 完全",matrix(status,ncol=1,dimnames=list(ids,"恆等性層級")))
  if(action=="mga"){
    at <- 3*k+seq_len(l)
    pv <- (1+rowSums(abs(draws[at,,drop=FALSE])>=abs(obs[at])-1e-12))/(R+1)
    valid <- setNames(ok,ids)
    allow <- valid[edges[[1]]]&valid[edges[[2]]]
    for(i in seq_len(l)){
      linked <- edges[[1]][edges[[2]]==edges[i,2]]
      allow[i] <- allow[i]&&all(valid[linked])
    }
    tab <- cbind("第一組 β"=obs[at+l],"第二組 β"=obs[at+2*l],"差異"=obs[at],
                 "p"=ifelse(allow,pv,NA_real_),"Holm p"=ifelse(allow,p.adjust(pv,"holm"),NA_real_))
    rownames(tab)<-keys
    put("MGA｜雙尾置換路徑比較",tab)
  }
}

# PLSpredict，直接前因法。每一折的量尺、外部權重及結構係數皆只用訓練集。
predict_test <- function(d,estimate_model,items,edges,K,reps,seed,put) {
  n <- nrow(d)
  if(K<2||K>20||K>n||reps<1||reps>20||n-ceiling(n/K)<5)stop("請調整折數或增加樣本，使每折至少有 5 筆訓練資料。")
  targets <- unique(edges[[2]])
  cols <- unlist(items[targets],use.names=FALSE)
  labels <- unlist(lapply(targets,function(t)paste(t,items[[t]],sep=" / ")),use.names=FALSE)
  totals <- matrix(0,nrow=length(cols),ncol=5,dimnames=list(cols,NULL))
  folds <- matrix(0,nrow=K*reps,ncol=4,dimnames=list(NULL,c("重複","折次","訓練 N","保留 N")))
  set.seed(seed)
  for(j in seq_len(reps)){
    assignment <- sample(rep(seq_len(K),length.out=n))
    for(i in seq_len(K)){
      test <- d[assignment==i,,drop=FALSE]
      train <- d[assignment!=i,,drop=FALSE]
      folds[(j-1)*K+i,]<-c(j,i,nrow(train),nrow(test))
      train_fit <- estimate_model(train)
      # 只需要指標預測。明示不計算以全樣本校準的構念殘差。
      no_reference <- matrix(NA_real_,nrow=nrow(test),ncol=ncol(train_fit$construct_scores),
                        dimnames=list(rownames(test),colnames(train_fit$construct_scores)))
      pred <- predict(train_fit,testData=test,technique=predict_DA,actual_star=no_reference)$predicted_items
      for(target in targets){
        out <- items[[target]]
        parents <- edges[[1]][edges[[2]]==target]
        input <- unlist(items[parents],use.names=FALSE)
        X <- cbind(1,as.matrix(train[,input,drop=FALSE]))
        Y <- as.matrix(train[,out,drop=FALSE])
        reg <- lm.fit(X,Y)
        if(reg$rank<ncol(X)||nrow(X)<=ncol(X))stop("訓練折的線性基準共線或樣本不足。請減少預測指標或增加樣本。")
        lm_pred <- cbind(1,as.matrix(test[,input,drop=FALSE]))%*%reg$coefficients
        obs <- as.matrix(test[,out,drop=FALSE])
        r <- obs-as.matrix(pred[,out,drop=FALSE])
        rl <- obs-lm_pred
        rb <- sweep(obs,2,colMeans(Y),"-")
        totals[out,] <- totals[out,,drop=FALSE]+cbind(colSums(r^2),colSums(abs(r)),colSums(rl^2),colSums(abs(rl)),colSums(rb^2))
      }
    }
  }
  if(any(!is.finite(totals))||any(totals[,5]<=0))stop("無法計算有效的預測誤差或平均值基準。")
  count <- n*reps
  tab <- cbind("Q²predict"=1-totals[,1]/totals[,5],"PLS RMSE"=sqrt(totals[,1]/count),
    "LM RMSE"=sqrt(totals[,3]/count),"PLS MAE"=totals[,2]/count,"LM MAE"=totals[,4]/count,
    "平均值 RMSE"=sqrt(totals[,5]/count))
  rownames(tab)<-labels
  put("PLSpredict｜樣本外指標預測",tab)
  rownames(folds) <- paste0("CV",seq_len(nrow(folds)))
  put("交叉驗證｜各折樣本數",folds)
}
