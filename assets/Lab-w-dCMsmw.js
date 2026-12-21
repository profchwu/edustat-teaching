import{g as U,h as fe,P as xe,r as c,j as e,L as W,Q as je,i as X,k as ge,T as me,f as ve,p as be,m as ye,q as we,t as ke,e as Se,d as ie,M as Ne,v as Ee}from"./index-DJG6lglz.js";import{f as ne,c as Ce,l as Ae,a as Re,g as Y,q as ze,b as B,h as $e,i as le,j as Fe,p as Pe,k as Le,n as qe,d as H,m as Me,o as Ge,v as re,t as Te,u as Oe,w as Ve,e as De}from"./storage-Cdt7iDfE.js";const Ue=U("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);const He=U("ChartScatter",[["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}],["circle",{cx:"18.5",cy:"5.5",r:".5",fill:"currentColor",key:"lysivs"}],["circle",{cx:"11.5",cy:"11.5",r:".5",fill:"currentColor",key:"byv1b8"}],["circle",{cx:"7.5",cy:"16.5",r:".5",fill:"currentColor",key:"nkw3mc"}],["circle",{cx:"17.5",cy:"14.5",r:".5",fill:"currentColor",key:"1gjh6j"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}]]);const _e=U("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);const Ie=U("FileDown",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]);const We=U("GripVertical",[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]]);const Xe=U("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);const Ye=U("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);const Be=U("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);const Q=U("Table2",[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]]);const Ke=U("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);class ae{constructor(i){this.baseUrl=i}baseUrl;r=null;pending=null;rejectRun=null;epoch=0;busy=!1;version="";async initialize(){if(this.pending)return this.pending;const i=this.epoch;return this.pending=(async()=>{const a=await fe(()=>import(`${this.baseUrl}webr.js`),[],import.meta.url);if(i!==this.epoch)throw new Error("R 初始化已取消");const n=new a.WebR({baseUrl:this.baseUrl,channelType:3,interactive:!1});this.r=n,await n.init(),this.version=await n.evalRString("R.version.string")})().catch(a=>{throw this.pending=null,a}),this.pending}dispose(){this.epoch++,this.r?.close(),this.r=null,this.pending=null,this.version="",this.rejectRun?.(new Error("已停止 R 並清除執行環境；可重新執行。")),this.rejectRun=null}async run(i,a,n=6e4){if(this.busy)throw new Error("請等待目前的 R 執行完成。");if(!i.trim()||i.length>1e5)throw new Error("請輸入 1–100,000 字元的 R 程式。");this.busy=!0;let u;try{const d=new Promise((b,m)=>{this.rejectRun=m,u=setTimeout(()=>{this.dispose(),m(new Error("R 執行超時，已停止引擎。"))},n)});return await Promise.race([this.evaluate(i,a),d])}finally{u&&clearTimeout(u),this.rejectRun=null,this.busy=!1}}async evaluate(i,a){const n=this.epoch;if(await this.initialize(),n!==this.epoch||!this.r)throw new Error("執行已取消");const u=this.r,d=xe.unparse({fields:a.columns.map(S=>S.name),data:a.rows},{newline:`
`}),b=new TextEncoder().encode(d),m=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify({csv:d,columns:a.columns}))),w=Array.from(new Uint8Array(m),S=>S.toString(16).padStart(2,"0")).join("");await u.FS.writeFile("/home/web_user/teaching.csv",b),await u.FS.writeFile("/home/web_user/education-demo.csv",b);const C=await new u.Shelter;try{const L=`d <- read.csv('/home/web_user/teaching.csv', check.names=FALSE, stringsAsFactors=FALSE, na.strings='', colClasses=c(${a.columns.map(x=>JSON.stringify(x.type==="numeric"?"numeric":"character")).join(",")}), fileEncoding='UTF-8')
`,q=await C.evalR("new.env(parent=globalenv())");await u.evalRVoid(L,{env:q}),await u.evalRVoid("graphics.off(); options(device=function(...) webr::canvas(width=800,height=500,...))"),await u.flush();const g=await C.captureR(i,{env:q,withAutoprint:!0,throwJsException:!1,captureConditions:!0,captureGraphics:!1});await u.evalRVoid("graphics.off()");const j=await u.flush(),y=[];let N=!1;for(const x of g.output)if(x.type==="error"&&(N=!0),typeof x.data=="string")y.push(x.data);else if(x.data&&typeof x.data=="object"){const R=await x.data.get("message");y.push(`${x.type}: ${await R.toString()}`)}let F;if(!N&&g.result)try{const R=await(await C.evalR(`local({
          z <- .answer
          if (inherits(z,"htest")) {
            vals <- c(z$statistic,z$parameter,"p.value"=z$p.value,z$estimate)
            z <- vals
          }
          if(is.atomic(z) && is.null(dim(z)) && length(z)>0 && length(z)<=30 && !is.null(names(z)) && all(nzchar(names(z)))) {
            z <- as.data.frame(as.list(z),check.names=FALSE)
          }
          if(is.matrix(z) && !is.null(colnames(z)) && ncol(z)<=30 && nrow(z)<=500) z <- as.data.frame(z,optional=TRUE)
          if(is.data.frame(z) && ncol(z)>0 && ncol(z)<=30 && nrow(z)>0 && nrow(z)<=500 && all(vapply(z,is.atomic,logical(1)))) {
            if(!identical(rownames(z),as.character(seq_len(nrow(z))))) z <- data.frame("項目"=rownames(z),z,check.names=FALSE)
            unname(lapply(seq_along(z),function(j) {
              a <- z[[j]]
              c(names(z)[j],if(is.numeric(a)) format(a,digits=10,trim=TRUE) else as.character(a))
            }))
          } else NULL
        })`,{env:{".answer":g.result}})).toJs();if(R.type==="list"&&R.values?.length){const h=R.values;F=h[0].values.map((z,$)=>h.map(D=>D.values[$]??"NA"))}}catch{}const M=[];let o=null;for(const x of j){if(x.type!=="canvas")continue;const R=x.data;if(R.event==="canvasNewPage"){o=null;continue}if(R.event!=="canvasImage"||!R.image)continue;const h=R.image;o||(o=document.createElement("canvas"),o.width=h.width,o.height=h.height,M.push(o)),o.getContext("2d").drawImage(h,0,0),h.close()}const k=M.map(x=>x.toDataURL("image/png")),r=await u.evalRString("paste(capture.output(sessionInfo()), collapse='\\n')");return{table:F,status:N?"error":"computed",provenance:"R_COMPUTED",output:y.join(`
`),plots:k,code:L+`
`+i,rVersion:this.version,timestamp:new Date().toISOString(),datasetName:a.name,datasetFingerprint:w,rows:a.rows.length,sessionInfo:r}}finally{n===this.epoch&&await C.purge()}}}const Qe=`# 僅接收選取的匿名欄位，第一欄是結果。路徑決策使用未四捨五入的數值。
local({
  z <- d[complete.cases(d),,drop=FALSE]
  n <- nrow(z)
  rows <- list()
  add <- function(label,value=NA_real_,p=NA_real_,note=""){
    rows[[length(rows)+1]] <<- data.frame(label=as.character(label),value=unname(value),
                                          p=unname(p),note=as.character(note))
  }
  add("有效個案 N",n,note=paste("排除",nrow(d)-n,"列，僅依指定欄位整列排除"))
  normal <- function(x,title){
    a <- shapiro.test(x)
    unusual <- length(boxplot.stats(x)$out)
    add(paste(title,"· Shapiro–Wilk W"),a$statistic,a$p.value,
        paste(if(a$p.value<.05)"偏離常態" else "未拒絕常態", "／ 箱形圖界外值",unusual,"筆"))
    a$p.value<.05 || unusual>0
  }
  review <- function(flag){
    if(flag)add("分布提醒",note="核對極端值與分布圖，勿逕自刪值或改變研究目的。小樣本偏態明顯時，先暫緩推論。")
  }
  decide <- function(){
    if(n<5)return("至少需要五筆完整個案才能提供本頁建議。")
    if(any(vapply(z,function(v)length(unique(v))<2,logical(1))))return("完整個案中有欄位沒有變化，請重新選欄。")
    y <- z[[1]]
    x <- z[[2]]
    if(goal=="category"){
      if(max(length(unique(y)),length(unique(x)))>20)return("類別過多，請確認欄位不是識別碼。")
      a <- table(y,x)
      e <- outer(rowSums(a),colSums(a))/n
      add("最小期望次數",min(e),note=paste(sum(e<5),"/",length(e),"格低於 5"))
      if(all(dim(a)==2) && any(e<5))return("fisher")
      if(min(e)<1 || mean(e<5)>.2)return("期望次數過低。請依研究理論檢討分類，或另用適合多列多欄的精確或模擬檢定。")
      return("chi")
    }
    if(goal=="paired"){
      delta <- y-x
      if(sd(delta)==0)return("後測減前測的差值沒有變異，請核對配對及量尺。")
      add("平均差（後測 − 前測）",mean(delta),note=paste("零差值",sum(delta==0),"對"))
      if(ranks){
        if(sum(delta!=0)<5)return("非零差值太少，請另評估精確檢定。")
        return("signed")
      }
      review(normal(delta,"配對差值"))
      return("paired")
    }
    if(goal=="association"){
      if(ranks)return("spearman")
      review(any(c(normal(y,"變項一"),normal(x,"變項二"))))
      return("pearson")
    }
    if(goal=="binary"){
      g <- factor(y)
      if(nlevels(g)!=2)return("結果必須恰好有兩類。請確認選的是通過狀態等二元欄位。")
      add("事件數",sum(g==levels(g)[2]),note=paste("事件為",levels(g)[2],"／ 非事件為",levels(g)[1]))
      if(min(table(g))<2 || n-ncol(z)<2)return("事件、非事件或殘差自由度不足，請增加有效樣本。")
      z[[1]] <- as.numeric(g)-1
      f <- suppressWarnings(glm(V1~.,family=binomial(),data=z))
      if(!f$converged || anyNA(coef(f)) || any(fitted(f)<1e-8 | fitted(f)>1-1e-8) || any(abs(coef(f))>1e5))
        return("模型未收斂、共線或可能分離，請檢查類別、尺度及預測變項。")
      add("模型初檢",note="已收斂，仍須確認事件數是否足夠及連續預測量與對數勝算的線性。")
      return("logit")
    }
    if(goal %in% c("group","adjust")){
      g <- factor(x)
      k <- nlevels(g)
      if(k>20 || min(table(g))<3)return("本頁分組診斷限 2 至 20 組，每組至少三筆有效資料。請確認組別與缺失值。")
      if(goal=="group" && ranks){
        add("組數",k,note=paste("最小組人數",min(table(g)),"／ 小樣本須留意近似檢定限制"))
        return(if(k==2)"rank" else "kruskal")
      }
      if(goal=="group"){
        parts <- split(y,g)
        if(any(vapply(parts,sd,numeric(1))<=0))return("有組別的分數完全相同，請先核對資料，無法完成組內常態性診斷。")
        flags <- vapply(names(parts),function(name){
          v <- parts[[name]]
          add(paste(name,"· 平均數"),mean(v),note=paste("n =",length(v),"／ SD =",signif(sd(v),5)))
          normal(v,name)
        },logical(1))
        u <- abs(y-ave(y,g,FUN=median))
        a <- anova(lm(u~g))
        Fval <- a[1,4]
        p <- a[1,5]
        if(!is.finite(Fval) || !is.finite(p) || a[2,2]<=.Machine$double.eps*sum(u^2))
          return("組內絕對離差的變異不足，無法評估等變異假設。")
        add("Brown–Forsythe F",Fval,p,if(p<.05)"有變異數不等的證據" else "未拒絕等變異，仍須比較各組 SD")
        review(any(flags))
        if(unequal)add("研究設計",note="已指定不假設等變異，採用 Welch 方法。")
        if(p<.05 || unequal)return(if(k==2)"welch" else "welchF")
        return(if(k==2)"student" else "classic")
      }
      pre <- z[[3]]
      fit <- lm(y~pre+g)
      interaction <- lm(y~pre*g)
      if(anyNA(coef(interaction)) || df.residual(interaction)<2 || deviance(interaction)<=.Machine$double.eps*sum(y^2))
        return("組內前測變化、殘差變異或樣本不足，無法比較斜率。")
      a <- anova(fit,interaction)
      add("組別 × 前測 F",a[2,5],a[2,6],"檢查各組迴歸斜率是否相同")
      if(!is.finite(a[2,6]) || a[2,6]<.05)return("不宜直接套用共同斜率 ANCOVA。請保留組別與前測的交互作用，分別解讀各組斜率。")
      review(normal(resid(fit),"共同斜率模型殘差"))
      return("ancova")
    }
    fit <- lm(V1~.,data=z)
    if(anyNA(coef(fit)) || df.residual(fit)<3 || deviance(fit)<=.Machine$double.eps*sum(y^2))
      return("預測變項共線、殘差變異或自由度不足，請檢查欄位。")
    r <- resid(fit)
    review(normal(r,"迴歸殘差"))
    if(sd(r^2)<=.Machine$double.eps*mean(r^2))return("殘差平方缺乏變異，請檢視模型。")
    b <- n*summary(lm(I(r^2)~.,data=z[-1]))$r.squared
    p <- pchisq(b,ncol(z)-1,lower.tail=FALSE)
    add("學生化 Breusch–Pagan χ²",b,p,"殘差變異是否隨預測量改變（漸近檢定）")
    if(!is.finite(p) || p<.05)return("請檢查殘差圖與模型形式，考慮異質變異穩健標準誤。暫不套用一般迴歸標準誤。")
    "regression"
  }
  route <- decide()
  add("route",note=route)
  out <- do.call(rbind,rows)
  rownames(out) <- NULL
  out
})
`,Je={group:["gain","arm"],paired:["post","pre"],adjust:["post","arm","pre"],category:["arm","pass"],association:["motivation","gain"],regression:["post","pre"],binary:["pass","pre"]},Ze={group:"比較排序或有序分數",paired:"比較差值的符號與秩（差值須有意義）",association:"有序分數或單調關聯"};function es(t){const[i,a]=c.useState(t.initial??"group");return e.jsxs("section",{className:"panel data-guide",children:[e.jsxs("div",{className:"guide-intro",children:[e.jsxs("div",{children:[e.jsx("span",{className:"eyebrow",children:"01　研究設計"}),e.jsx("h2",{children:"想用資料回答什麼？"})]}),e.jsx(W,{to:"/assistant",children:"用自己的話詢問 AI →"})]}),e.jsx(je,{}),t.initial&&i===t.initial&&e.jsx("p",{children:"已帶入研究目的，請核對或改選。"}),e.jsxs("label",{children:["研究目的",e.jsx("select",{"aria-label":"研究目的",value:i,onChange:n=>a(n.target.value),children:Object.entries(X).map(([n,u])=>e.jsx("option",{value:n,children:u[0]},n))})]}),e.jsxs("aside",{className:"thesis-question",children:[e.jsx("b",{children:"研究問題範例"}),"　",J[i][0],e.jsxs("p",{children:[e.jsx("b",{children:"選法前"}),"　",J[i][1]]}),e.jsxs("p",{children:[e.jsx("b",{children:"撰寫時"}),"　",J[i][2]]})]}),e.jsx(ss,{...t,goal:i},i)]})}const J={group:["各組的母體平均進步量是否相同？","先核對分派單位。兩班各分派一種教法時，無法分離班級和教法。","兩組報平均差、方向與區間。多組先報整體檢定，再列校正後的比較。秩檢定另解讀分布。"],paired:["同一批學生的平均差分是否為零？","每人一列，前後測成對，先決定相減方向。","報完整對數、差分與區間。單組變化不能排除成熟效應。秩方法須另核對對稱性。"],adjust:["在相同前測水準下，兩組後測是否有差異？","檢查前測重疊與組別乘前測的交互作用。","列調整起點、調整後差異及區間。斜率不同時分別報告各起點的組差。"],association:["兩項測量之間是否存在線性或單調關聯？","先畫散布圖，檢查曲線、離群值、分組及測量尺度。","說明相關類型、方向、係數及不確定性。相關無法辨別因果方向。"],category:["教材與達標狀態是否獨立？","每人只貢獻一格。檢查稀疏格及期望次數。","報各組達標比例與檢定，再交代關聯大小。不能只由卡方值判斷方向。"],regression:["控制其他預測變項後，練習時數的斜率是否為零？","確認線性、殘差結構、共線性及具影響力個案。","先報模型解釋力，再以原始單位解讀斜率和區間。樣本內解釋力不等於樣本外預測。"],binary:["控制其他變項後，通過測驗的勝算是否不同？","核對事件編碼、參照組、分離與連續預測項對數勝算的線性。","報 OR、區間及事件定義。勝算比為 2 不代表通過機率加倍。"]};function ss({data:t,apply:i,goal:a}){const n=c.useMemo(()=>t.columns.map((p,E)=>{const G=new Set(t.rows.map(P=>P[E]).filter(P=>P!=null)).size;return{...p,distinct:G}}),[t]),u=c.useRef(null),[d,b]=c.useState(()=>Je[a].map(p=>t.kind==="synthetic"?n.findIndex(E=>E.name===p):-1)),[m,w]=c.useState(!1),[C,S]=c.useState(!1),[L,q]=c.useState(!1),[g,j]=c.useState(!1),[y,N]=c.useState(""),[F,M]=c.useState(null);c.useEffect(()=>{F&&u.current?.scrollIntoView({block:"nearest"})},[F]);const o=c.useRef(null);c.useEffect(()=>()=>{const p=o.current;o.current=null,p?.dispose()},[]);const k=a==="regression"||a==="binary",r=d.map((p,E)=>k&&E>0?"預測變項 "+E:X[a][E+1]),x=d.map(p=>n[p]?.name),R=Ze[a],h=d.every(p=>p>=0)&&new Set(d).size===d.length&&L,z=F&&ge(F.route,d,x);function $(){M(null),N("")}async function D(){if(!h||g||!Object.hasOwn(X,a))return;$(),j(!0);const p=new ae(new URL("./webr/",document.baseURI).href);o.current=p;try{const E='goal <- "'+a+`"
ranks <- `+(m?"TRUE":"FALSE")+`
unequal <- `+(C?"TRUE":"FALSE")+`
`+Qe.replaceAll("\r",""),G=await p.run(E,{...t,name:"本機診斷",columns:d.map((s,l)=>({name:"V"+(l+1),type:n[s].type,measurement:n[s].measurement,missing:n[s].missing})),rows:t.rows.map(s=>d.map(l=>s[l]))});if(o.current!==p)return;const P=G.table?.at(-1);if(G.status!=="computed"||!G.table||P?.[0]!=="route"||!P[3])throw Error();M({rows:G.table.slice(1,-1),route:P[3],version:G.rVersion})}catch{o.current===p&&N("本機 R 未能完成診斷。請檢查欄位格式、資料變異與本站運算檔是否載入，再試一次。沒有改用雲端。")}finally{o.current===p&&(o.current=null,j(!1),p.dispose())}}return e.jsxs(e.Fragment,{children:[e.jsxs("fieldset",{disabled:g,onChange:$,children:[e.jsx("div",{className:"guide-fields",children:d.map((p,E)=>{const G=a==="category"||a==="binary"&&E===0||(a==="group"||a==="adjust")&&E===1;return e.jsxs("label",{children:[r[E]," ",e.jsxs("small",{children:["／ ",G?"類別（可用數字編碼）":"數值"]}),e.jsxs("select",{"aria-label":r[E],value:p,onChange:P=>b(d.map((s,l)=>l===E?Number(P.target.value):s)),children:[e.jsx("option",{value:-1,children:"請選擇欄位"}),n.map((P,s)=>e.jsxs("option",{value:s,disabled:!G&&P.type!=="numeric"||s!==p&&d.includes(s),children:[P.name," · ",P.type==="numeric"?"數值":"文字"," · ",P.distinct," 種值 · 缺 ",P.missing]},s))]})]},E)})}),k&&e.jsxs("div",{className:"ai-controls",children:[e.jsx("button",{className:"text-button",disabled:d.length>=Math.min(31,n.length),onClick:()=>{$(),b([...d,-1])},children:"＋ 增加預測變項"}),d.length>2&&e.jsx("button",{className:"text-button",onClick:()=>{$(),b(d.slice(0,-1))},children:"移除最後一欄"})]}),e.jsx("p",{children:"請確認量尺。學號等識別碼不能當分數，數字代碼也可能是類別。缺失代碼請先改成空白。"}),R&&e.jsxs("label",{className:"guide-check",children:[e.jsx("input",{type:"checkbox",checked:m,onChange:p=>w(p.target.checked)}),R,"，改用秩方法"]}),a==="group"&&!m&&e.jsxs("label",{className:"guide-check",children:[e.jsx("input",{type:"checkbox",checked:C,onChange:p=>S(p.target.checked)}),"依研究設計或既有證據，不假設各組變異數相等"]}),e.jsxs("label",{className:"guide-check",children:[e.jsx("input",{type:"checkbox",checked:L,onChange:p=>q(p.target.checked)}),a==="paired"?"我確認每列為同一人的前後測，各對之間獨立":"我確認每列為獨立個案，無重複或群聚相依"]})]}),e.jsxs("div",{className:"guide-action",children:[e.jsx("button",{className:"button primary",disabled:g||!h,onClick:D,children:g?"正在本機執行 R…":"檢查假設與推薦方法"}),e.jsx("small",{role:"status",children:y||(h?"只在此裝置計算。首次載入 WebR 需要網路。":"請選齊不同欄位並確認獨立性。若學生依班級群聚，請先查閱多層次模型。")})]}),F&&e.jsxs("section",{ref:u,className:"guide-results","aria-live":"polite",children:[e.jsx("span",{className:"eyebrow",children:"02　本機 R 診斷"}),e.jsx("h2",{children:z?(F.rows.some(p=>p[0]==="分布提醒")?"請先檢視分布，候選方法為 ":"建議採用 ")+z.title:"請先檢查資料或設計"}),!z&&e.jsx("p",{role:"alert",children:F.route}),e.jsx("div",{className:"guide-table",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"檢查項目"}),e.jsx("th",{scope:"col",children:"數值"}),e.jsx("th",{scope:"col",children:"p 值"}),e.jsx("th",{scope:"col",children:"判讀"})]})}),e.jsx("tbody",{children:F.rows.map(([p,E,G,P],s)=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:p}),e.jsx("td",{children:E==="NA"?"—":ne(E,s?"數值":"N")}),e.jsx("td",{children:G==="NA"?"—":ne(G,"p")}),e.jsx("td",{children:P})]},s))})]})}),e.jsxs("small",{children:[F.version," · 診斷以 α = .05 為參考。未達顯著無法證明假設成立。請結合圖形與研究設計，勿只看 p 值選方法。"]}),z&&e.jsxs("div",{className:"guide-steps",children:[e.jsx("span",{className:"eyebrow",children:"03　實際操作"}),e.jsxs("ol",{children:[e.jsxs("li",{children:["核對欄位　",r.map((p,E)=>p+"「"+x[E]+"」").join("、")]}),e.jsxs("li",{children:["按下方按鈕帶入",z.plan.advanced?"進階統計模型，再按「執行模型」":"基本統計視窗，再按「執行分析」","。"]}),e.jsx("li",{children:z.read})]}),e.jsxs("div",{className:"ai-controls",children:[e.jsx("button",{className:"button primary",onClick:()=>i(z.plan),children:"套用到統計視窗 →"}),e.jsx(W,{to:"/courses/"+z.lesson,children:"查看教材與軟體步驟"})]})]})]})]})}function ns({data:t,settings:i,busy:a,onMethod:n,onDiagnose:u}){const[d,b]=c.useState("unknown"),[m,w]=c.useState(null),[C,S]=c.useState(""),[L,q]=c.useState(""),[g,j]=c.useState(!1),[y,N]=c.useState(!1),[F,M]=c.useState(""),o=c.useRef(null),k=Object.fromEntries([...i.variables.map(h=>[h,"outcome"]),...i.secondary.map(h=>[h,i.method==="regression"?"predictor":["anova","welch","student"].includes(i.method)?"group":"paired"])]),r=Ce(t,d,k),x=JSON.stringify(r);c.useEffect(()=>(o.current?.abort(),N(!1),w(null),j(!1),M(""),()=>o.current?.abort()),[x]);const R=Ae(r);return e.jsxs("section",{className:"analysis-helper","aria-label":"AI 統計小幫手",children:[e.jsxs("div",{className:"helper-heading",children:[e.jsx("span",{className:"eyebrow",children:"RESEARCH WORKFLOW"}),e.jsx("a",{className:"ai-link",href:"#/assistant",children:"詢問 AI 統計小幫手 →"}),e.jsx("h2",{children:"統計方法小幫手"}),e.jsx("p",{children:"先釐清問題，再讓資料提供證據。"})]}),e.jsxs("ol",{className:"workflow-steps",children:[e.jsxs("li",{children:[e.jsx("b",{children:"01 研究問題"}),e.jsx("span",{children:"設計、尺度與獨立性"})]}),e.jsxs("li",{children:[e.jsx("b",{children:"02 資料假設檢查"}),e.jsx("span",{children:"缺失、常態性與同質性"})]}),e.jsxs("li",{children:[e.jsx("b",{children:"03 選擇統計方法"}),e.jsx("span",{children:"整體檢定與估計目標"})]}),e.jsxs("li",{children:[e.jsx("b",{children:"04 事後比較"}),e.jsx("span",{children:"比較家族與多重校正"})]}),e.jsxs("li",{children:[e.jsx("b",{children:"05 解釋與報告"}),e.jsx("span",{children:"效果量、區間與限制"})]})]}),e.jsxs("div",{className:"helper-body",children:[e.jsxs("div",{children:[e.jsxs("label",{children:["研究問題／設計",e.jsxs("select",{value:d,disabled:a||y,onChange:h=>b(h.target.value),children:[e.jsx("option",{value:"unknown",children:"先探索資料"}),e.jsx("option",{value:"independent",children:"不同群組的差異"}),e.jsx("option",{value:"paired",children:"同一人的前後測"}),e.jsx("option",{value:"association",children:"兩變項的關聯"}),e.jsx("option",{value:"prediction",children:"預測與解釋"}),e.jsx("option",{value:"reliability",children:"量表內部一致性"})]})]}),e.jsxs("p",{children:["下列為",m?"AI 回傳的候選方法":"本機規則提示（未連接 AI）","，請依變項與設計確認。"]}),e.jsx("div",{className:"helper-methods",children:(m??R).recommendations.map((h,z)=>e.jsx("button",{className:"button outline",disabled:a,title:Re[h.reason],onClick:()=>n(h.method),children:Y.find($=>$[0]===h.method)?.[1]},z))})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"先檢查，再決定"}),m&&e.jsx("ul",{children:m.questions.map(h=>e.jsx("li",{children:ze[h]},h))}),e.jsx("p",{children:"在下方指定變項後，先執行診斷。成對資料檢查差值；多組資料分組檢查；迴歸檢查殘差。獨立性與群聚結構必須由研究設計確認。"}),e.jsx("button",{className:"button primary",disabled:a||["frequency","alpha"].includes(i.method),onClick:u,children:"先執行資料假設檢查"}),e.jsx("p",{className:"pane-footnote",children:"常態性 p ≥ .05 不證明常態；p < .05 也不直接決定使用無母數方法。請同時考慮樣本量、離群值與估計問題。"})]})]}),!1]})}function ue({table:t,settings:i}){const a=B(t,i),[n,u]=$e[a.source],d=a.rows.map(({zh:b,en:m},w)=>e.jsxs("p",{children:[b,e.jsx("br",{}),e.jsx("span",{lang:"en",children:m})]},w));return e.jsxs("div",{className:"stat-guide",children:[e.jsx("h4",{children:"評估準則"}),e.jsx("p",{children:a.rule}),e.jsx("h4",{children:"逐項判讀與論文寫作示例"}),d.slice(0,2),d.length>2&&e.jsxs("details",{children:[e.jsxs("summary",{children:["其餘 ",d.length-2," 項結果"]}),d.slice(2)]}),e.jsxs("small",{children:["延伸閱讀　",e.jsx("a",{target:"_blank",rel:"noopener noreferrer",href:"https://doi.org/"+u,children:n})]})]})}const _=Object.fromEntries(Y.map(t=>[t[0],t[1]]));function ts({data:t,initialMethod:i="describe",initialSettings:a}){const[n,u]=c.useState(a??{method:i,variables:[],secondary:[],mu:0,confidence:.95,plots:!0,ci:!0}),[d,b]=c.useState(""),[m,w]=c.useState(""),[C,S]=c.useState([]),[L,q]=c.useState(""),[g,j]=c.useState(!1),[y,N]=c.useState(""),[F,M]=c.useState(""),o=c.useRef(null),k=c.useRef(!0);c.useEffect(()=>(k.current=!0,()=>{k.current=!1,o.current?.dispose()}),[]);const r=C.find(s=>s.id===L),x=["paired","welch","student","anova","pearson","spearman","regression"].includes(n.method),R=["welch","student","anova"].includes(n.method),h=["describe","alpha"].includes(n.method),z=r&&le(r.settings)!==le(n);function $(s){u(l=>({...l,...s})),M("")}function D(s,l=!1){if(g)return;const f=t.columns.find(V=>V.name===s);if(!f)return;if(!(l&&R)&&n.method!=="frequency"&&f.type!=="numeric"){M("這個位置需要數值變項。類別變項請放入分組欄。");return}const v=l?"secondary":"variables",A=l?n.method==="regression":h;$({[v]:A?[...new Set([...n[v],s])]:[s]})}async function p(s=!1){const l={...n,diagnosticsOnly:s};let f;try{f=Me(l)}catch(A){M(String(A.message));return}j(!0),M(""),N("正在計算；首次載入需要下載統計引擎…");const v=structuredClone(l);try{o.current??=new ae(new URL("./webr/",document.baseURI).href);const A=await o.current.run(f,t);if(!k.current)return;if(A.status!=="computed")throw new Error(A.output.replace(/@@EDUSTAT:[\s\S]*?@@END/g,"").trim());const V=Ge(A.output);if(!V.length)throw new Error("引擎未回傳結果表。");const T=re({id:crypto.randomUUID(),settings:v,run:A,tables:V});S(O=>[T,...O].slice(0,10)),q(T.id),N("分析完成。結果與設定已保留於本次工作階段。")}catch(A){k.current&&(M(A instanceof Error?A.message:String(A)),N("本次分析未完成；既有結果未被覆寫。"))}finally{k.current&&j(!1)}}function E(){r&&H("edustat-results.html",Te(re(r)),"text/html;charset=utf-8")}function G(s){const l=s?n.secondary:n.variables,f=s?R?"分組變項":n.method==="regression"?"預測變項":"第二變項／配對欄":h?"分析變項":"結果／第一變項";return e.jsxs("section",{className:"variable-slot","aria-label":f,onDragOver:v=>v.preventDefault(),onDrop:v=>{v.preventDefault(),D(v.dataTransfer.getData("text/plain"),s)},children:[e.jsxs("div",{className:"slot-heading",children:[e.jsx("h3",{children:f}),e.jsx("button",{type:"button",disabled:!d||g,onClick:()=>D(d,s),"aria-label":`加入${f}`,children:"加入"})]}),l.length?l.map(v=>e.jsxs("div",{className:"variable-chip",children:[e.jsx("span",{children:v}),e.jsx("button",{onClick:()=>$({[s?"secondary":"variables"]:l.filter(A=>A!==v)}),"aria-label":`移除${f} ${v}`,children:e.jsx(Ke,{size:14})})]},v)):e.jsxs("p",{children:["將左側變項拖曳到這裡",e.jsx("br",{}),e.jsx("span",{children:"或選取變項後按「加入」"})]})]})}function P(s){$({method:s,variables:[],secondary:[],ci:!0,omnibus:void 0,posthoc:void 0,diagnostics:void 0,diagnosticsOnly:void 0}),b("")}return e.jsxs(e.Fragment,{children:[e.jsx(ns,{data:t,settings:n,busy:g,onMethod:P,onDiagnose:()=>{p(!0)}}),e.jsxs("section",{className:"stat-desktop","aria-label":"視窗式統計分析",children:[e.jsx("div",{className:"analysis-ribbon","aria-label":"分析方法",children:Y.map(([s,l])=>e.jsxs("button",{"aria-pressed":n.method===s,disabled:g,onClick:()=>P(s),children:[s.includes("pear")||s==="regression"?e.jsx(He,{size:20}):s==="frequency"?e.jsx(Q,{size:20}):e.jsx(Ue,{size:20}),e.jsx("span",{children:l})]},s))}),e.jsxs("div",{className:"analysis-layout",children:[e.jsxs("aside",{className:"variable-library",children:[e.jsxs("div",{className:"pane-label",children:[e.jsx(Q,{size:16})," 變項清單 ",e.jsx("span",{children:t.columns.length})]}),e.jsxs("label",{className:"variable-search",children:[e.jsx("span",{className:"sr-only",children:"搜尋分析變項"}),e.jsx("input",{placeholder:"搜尋變項…",value:m,onChange:s=>w(s.target.value)})]}),e.jsx("div",{className:"variable-items","aria-label":"可用變項",children:t.columns.filter(s=>s.name.includes(m)).map(s=>e.jsxs("button",{disabled:g,draggable:!g,onDragStart:l=>l.dataTransfer.setData("text/plain",s.name),onClick:()=>b(s.name),onDoubleClick:()=>D(s.name),"aria-pressed":d===s.name,children:[e.jsx(We,{size:13}),e.jsx("span",{className:`variable-type ${s.measurement}`,children:s.measurement==="scale"?"尺":s.measurement==="ordinal"?"序":"類"}),e.jsx("span",{children:s.name}),d===s.name&&e.jsx(_e,{size:13})]},s.name))}),e.jsxs("p",{className:"pane-footnote",children:["尺：連續　序：次序　類：名目",e.jsx("br",{}),"尺度可在「變項檢視」調整。"]})]}),e.jsxs("section",{className:"analysis-options","aria-label":"分析設定",children:[e.jsxs("div",{className:"pane-label",children:[e.jsx(Be,{size:16})," 分析設定"]}),e.jsxs("div",{className:"options-body",children:[e.jsx("h2",{children:_[n.method]}),e.jsx("p",{children:Y.find(s=>s[0]===n.method)?.[2]}),e.jsxs("fieldset",{disabled:g,children:[G(!1),x&&G(!0),n.method==="anova"&&e.jsxs("div",{className:"options-section",children:[e.jsx("h3",{children:"整體檢定與事後比較"}),e.jsxs("label",{children:["整體檢定",e.jsxs("select",{"aria-label":"整體檢定",value:n.omnibus??"classic",onChange:s=>{const l=s.target.value;$({omnibus:l,posthoc:l==="welch"?"games-howell":l==="kruskal"?"dunn":"tukey"})},children:[e.jsx("option",{value:"classic",children:"等變異單因子 ANOVA"}),e.jsx("option",{value:"welch",children:"Welch ANOVA（不等變異）"}),e.jsx("option",{value:"kruskal",children:"Kruskal–Wallis（排名分布）"})]})]}),e.jsxs("label",{children:["事後比較方法",e.jsx("select",{value:n.posthoc??"tukey",onChange:s=>$({omnibus:n.omnibus??"classic",posthoc:s.target.value}),children:Fe(n.omnibus).map(s=>e.jsx("option",{value:s,children:Pe[s]},s))})]}),["pairwise","dunn"].includes(n.posthoc??"")&&e.jsxs("label",{children:["多重比較校正",e.jsx("select",{value:n.adjustment??"holm",onChange:s=>$({adjustment:s.target.value}),children:Le.map(s=>e.jsx("option",{value:s,children:s==="none"?"不校正（探索用途）":s},s))})]}),e.jsx("p",{className:"pane-footnote",children:"比較家族為本次全部組別配對。Tukey、Scheffé、Games–Howell 提供同時區間；成對 t 與 Dunn 僅提供 p 值校正。BH／BY 控制 FDR；Hochberg／Hommel 需相依條件。LSD 未控制整個家族錯誤率。Games–Howell 小樣本需審慎（每組少於六筆尤須留意）。"}),e.jsxs("details",{children:[e.jsx("summary",{children:"支援範圍"}),e.jsx("p",{children:"目前為獨立組單因子比較。Dunnett 對照組、多因子簡單效果、重複量數與混合模型事後比較尚未支援；不應套用此處方法代替。"})]})]}),!["frequency","alpha"].includes(n.method)&&e.jsxs("label",{className:"check-row",children:[e.jsx("input",{type:"checkbox",checked:n.diagnostics??!1,onChange:s=>$({diagnostics:s.target.checked})}),"分析時同時附上假設診斷"]}),n.method==="one"&&e.jsxs("label",{children:["檢定值",e.jsx("input",{type:"number",value:n.mu,onChange:s=>$({mu:Number(s.target.value)})})]}),e.jsxs("div",{className:"options-section",children:[e.jsx("h3",{children:"輸出選項"}),e.jsxs("label",{className:"check-row",children:[e.jsx("input",{type:"checkbox",checked:n.plots&&n.method!=="alpha",onChange:s=>$({plots:s.target.checked}),disabled:n.method==="alpha"}),"分布圖／診斷圖"]}),!["describe","frequency","alpha","spearman"].includes(n.method)&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{className:"check-row",children:[e.jsx("input",{type:"checkbox",checked:n.method==="anova"?["tukey","games-howell","scheffe"].includes(n.posthoc??"tukey"):n.ci,disabled:n.method==="anova",onChange:s=>$({ci:s.target.checked})}),"信賴區間",n.method==="anova"?"（依事後比較方法提供）":""]}),e.jsxs("label",{children:["信賴水準",e.jsxs("select",{value:n.confidence,onChange:s=>$({confidence:Number(s.target.value)}),children:[e.jsx("option",{value:.9,children:"90%"}),e.jsx("option",{value:.95,children:"95%"}),e.jsx("option",{value:.99,children:"99%"})]})]})]})]}),e.jsxs("details",{className:"analysis-assumptions",children:[e.jsx("summary",{children:"方法與資料處理"}),e.jsxs("p",{children:[n.method==="describe"?"各變項分別排除缺失。":n.method==="frequency"?"百分比以非缺失個案為分母。":"僅分析本次選定欄位的完整個案，表格列出排除筆數。"," ",n.method==="student"?"Student 等變異模型：需同質變異，差異方向依組別表。":n.method==="welch"?"使用 Welch 校正，差異方向為組別表第一組減第二組。":n.method==="paired"?"差值方向為第一變項減第二變項，需同列正確配對。":n.method==="anova"?"依選定的整體模型及事後比較計算；無母數檢定比較排名分布，不自動等同中位數檢定。":n.method==="alpha"?"原始分數 alpha；反向題需先處理，alpha 不是單向度或效度證明。":n.method==="spearman"?"使用含並列排名的近似 p 值；此分析不提供相關信賴區間。":"請確認獨立性、尺度及方法假設。"," ","群聚資料與因果推論需另行評估。"]})]})]}),e.jsxs("button",{className:"button primary run-analysis",disabled:g,onClick:()=>{p(!1)},children:[e.jsx(Ye,{size:16}),g?"分析中…":"執行分析"]}),g&&e.jsx("button",{className:"text-button",onClick:()=>o.current?.dispose(),children:"停止分析"}),F&&e.jsx("p",{className:"error",role:"alert",children:F}),e.jsx("p",{role:"status",className:"analysis-status",children:y||"選擇變項與選項後執行，無須撰寫程式。"})]})]}),e.jsxs("section",{className:"results-viewer","aria-label":"統計結果檢視器",children:[e.jsxs("div",{className:"pane-label",children:[e.jsx(Q,{size:16})," 結果檢視器",e.jsxs("div",{className:"result-tools",children:[e.jsxs("button",{disabled:!r,onClick:E,children:[e.jsx(Ie,{size:16}),"匯出報表"]}),!1]})]}),C.length>0&&e.jsxs("div",{className:"analysis-history",children:[e.jsx(Xe,{size:14}),C.map((s,l)=>e.jsxs("button",{disabled:g,"aria-pressed":L===s.id,onClick:()=>{q(s.id),u(s.settings)},children:[C.length-l,". ",_[s.settings.method]]},s.id))]}),r?e.jsxs("article",{className:"result-paper",children:[e.jsxs("header",{children:[e.jsx("span",{children:"EDUSTAT · 分析報告"}),e.jsx("h2",{children:r.settings.diagnosticsOnly?"資料假設診斷":r.settings.omnibus==="welch"?"Welch ANOVA":r.settings.omnibus==="kruskal"?"Kruskal–Wallis":_[r.settings.method]}),e.jsxs("p",{children:[r.run.datasetName," ·"," ",new Date(r.run.timestamp).toLocaleString("zh-TW")]})]}),z&&e.jsx("p",{className:"notice",children:"設定已更動。下方保留上次結果，請重新執行取得新結果。"}),!z&&!0&&e.jsx(me,{title:r.run.datasetName+" · "+(r.settings.diagnosticsOnly?"資料假設診斷":r.settings.omnibus==="welch"?"Welch ANOVA":r.settings.omnibus==="kruskal"?"Kruskal–Wallis":_[r.settings.method]),blocks:r.tables.map(s=>{const l=B(s,r.settings);return{title:s.title,rule:l.rule,lines:l.rows}})},r.run.timestamp),r.tables.map((s,l)=>e.jsxs("section",{className:"stat-result-table",children:[e.jsx("h3",{children:s.title}),e.jsx("div",{className:"table-scroll",tabIndex:0,children:e.jsxs("table",{className:qe(s)?"numeric-first":void 0,children:[e.jsx("thead",{children:e.jsx("tr",{children:s.columns.map(f=>e.jsx("th",{scope:"col",children:f},f))})}),e.jsx("tbody",{children:s.rows.map((f,v)=>e.jsx("tr",{children:f.map((A,V)=>e.jsx("td",{children:ne(A,s.columns[V])},V))},v))})]})}),e.jsx(ue,{table:s,settings:r.settings})]},l)),e.jsxs("p",{className:"table-note",children:["註：顯示值四捨五入至三位；計算保留完整精度。",r.tables.some(s=>s.columns.some(l=>l.includes("下限")))?`區間水準 ${r.settings.confidence*100}%。`:""," ","結果由 R 實際計算；合成教學資料不是研究發現。"]}),r.run.plots.map((s,l)=>e.jsxs("figure",{children:[e.jsx("img",{src:s,alt:`${_[r.settings.method]}：R 實際產生的圖形 ${l+1}`}),e.jsx("figcaption",{children:"圖形與上方表格來自同一次分析。"})]},l)),e.jsxs("details",{children:[e.jsx("summary",{children:"分析設定與重現紀錄"}),e.jsx("p",{children:r.run.rVersion}),e.jsxs("p",{children:["變項：",r.settings.variables.join("、"),"；比較／預測：",r.settings.secondary.join("、")||"無"]}),e.jsxs("p",{children:["資料指紋：",r.run.datasetFingerprint]}),e.jsx("button",{className:"button outline",onClick:()=>H("analysis-result.json",JSON.stringify(r,null,2)),children:"下載完整分析紀錄"}),e.jsx("pre",{children:r.run.code})]})]}):e.jsxs("div",{className:"results-empty",children:[e.jsxs("div",{className:"empty-table-art",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]}),e.jsx("h2",{children:"讓資料回答你的問題"}),e.jsxs("p",{children:["選一個分析方法，放入變項。",e.jsx("br",{}),"統計表與圖形會出現在這裡。"]}),e.jsxs("ol",{children:[e.jsx("li",{children:"選擇分析方法"}),e.jsx("li",{children:"指定變項與選項"}),e.jsx("li",{children:"執行並閱讀結果"})]})]})]})]}),e.jsxs("div",{className:"statistics-statusbar",children:[e.jsxs("span",{children:[t.rows.length," 個案 · ",t.columns.length," 變項"]}),e.jsx("span",{children:g?"引擎計算中":"本機運算 · R 統計引擎"}),e.jsx("span",{children:"最近 10 次結果暫存本次工作階段，離開前請匯出。"})]})]})]})}function as(){return e.jsxs("details",{className:"scale-info",style:{overflowWrap:"anywhere",lineHeight:1.75,marginBlock:"0.75rem"},children:[e.jsx("summary",{children:"AI 數理教育遊戲｜中英文問卷與參考文獻"}),e.jsx("p",{children:"請回想本次數理活動。1 非常不同意，2 不同意，3 普通，4 同意，5 非常同意。焦慮分數越高代表越焦慮，無反向題。以下 15 題是本課程自編的練習題，尚未經過正式的信效度驗證。各題組附有相關研究，方便查閱原量表。"}),e.jsxs("p",{children:["參考期刊　",e.jsx("a",{href:"https://www.frontiersin.org/journals/psychology/about",target:"_blank",rel:"noopener noreferrer",children:"Frontiers in Psychology（SSCI）"})]}),e.jsx("p",{children:"做多變量變異數分析（MANOVA）時，以 arm 區分兩組，分別計算動機、自我效能與焦慮三個構面的平均分數。做 PLS-SEM 時，直接選用這 15 題的分數，不要再加入各構面的平均分數。"}),ve.map(t=>e.jsxs("section",{children:[e.jsxs("h4",{children:[t.zh," · ",t.en," ",["engage","belief"].includes(t.score)?"":"／"+t.score]}),e.jsx("ol",{children:t.items.map(([i,a,n])=>e.jsxs("li",{children:[e.jsx("b",{children:i}),"　",a,"。",e.jsx("br",{}),e.jsx("span",{lang:"en",children:n})]},i))}),e.jsxs("p",{children:[t.instrument," · ",e.jsxs("a",{href:"https://doi.org/"+t.doi,target:"_blank",rel:"noopener noreferrer",children:[t.cite," · DOI ",t.doi]}),"　",t.section]})]},t.score))]})}const K={diagnose:["資料假設檢查",{Y:"進步",G:"組別"},"比較各組分布、極端值與變異數。沒有顯著偏離不能證明假設為真，獨立性須由研究設計確認。"],logit:["二元邏輯斯迴歸",{L:"達標",P:"時間 前測"},"結果必須為兩類，採因子排序第二類為事件。先核對編碼。勝算比是其他變項固定下每增加一單位的勝算倍數。"],ancova:["共變數分析 ANCOVA",{Y:"後測",G:"組別",X:"前測"},"先看組別與前測交互作用和共變項重疊範圍。斜率不平行時，不宜用單一調整平均差描述各種前測程度。"],two:["二因子變異數分析",{Y:"進步",G:"組別",H:"年級"},"採總和對比的部分 F 檢定。先看交互作用，再解讀各年級的組別差異。"],repeat:["重複量數變異數分析",{P:"前測 後測 延後測"},"寬格式，每列一人。三次以上測量檢查球形假設，參照 GG 修正結果。比較以勾選順序相減。"],manova:["多變量變異數分析 MANOVA",{P:"後測 延後測",G:"組別"},"先看 Pillai 整體結果，檢視共變異與異常值，再看各結果的 Holm 校正。"],chi:["卡方與 Fisher 精確檢定",{G:"組別",H:"達標"},"每筆是一名獨立學生。先看期望次數，稀疏的 2 × 2 表可參考 Fisher。V 表示關聯強度。"],rank:["Mann–Whitney U 檢定",{Y:"進步",G:"組別"},"兩獨立組以秩比較。只有分布形狀與尺度相近時才宜解讀為位置差異。"],signed:["Wilcoxon 符號等級檢定",{Y:"後測",X:"前測"},"每列一對，檢查差值分布是否近似對稱。零差值不參與正負秩的計算。"],regdiag:["迴歸模型診斷",{Y:"後測",P:"前測 時間"},"X1、X2 依勾選順序。檢查 VIF、殘差常態、學生化 Breusch–Pagan 及影響點。DW 僅在資料順序有意義時解讀。"],items:["信度與題項分析",{P:"投入1 投入2 投入3"},"先反向計分。對照原始與標準化 α、校正題總相關及刪題後 α。單憑提高 α 不足以支持刪題。"],validity:["效度分析與因素適切性",{P:"投入1 投入2 投入3 自信1 自信2 自信3"},"KMO、MSA 與 Bartlett 用來評估因素分析適切性。內容效度、外部效標與跨群組證據仍須另行取得。"],efa:["探索性因素分析 EFA",{P:"投入1 投入2 投入3 自信1 自信2 自信3"},"連續題項的最大概似法，多因素採 Varimax 正交旋轉。共同性、交叉負荷、因素數與理論一起判讀。"],cfa:["驗證性因素分析 CFA",{P:"投入1 投入2 投入3",Q:"自信1 自信2 自信3"},"連續指標、常態 ML、因素變異固定為一、誤差獨立。第一因素單獨使用至少四題，兩個相關因素各至少三題。負荷方向以起始題定向。"],mediate:["簡單中介效果（模型 4）",{X:"遊戲",M:"投入1",Y:"進步"},"單一中介的線性迴歸，個案重抽估計間接效果。依時間順序和設計討論因果，區間以未標準化係數計。"],moderate:["調節效果（模型 1）",{X:"遊戲",W:"前測",Y:"進步"},"X 和 W 均中心化，先檢查交互作用，再核對各調節值是否落在觀察範圍。簡單斜率 p 未校正。"],hlm:["多層次模型 HLM",{Y:"後測",C:"班級",X:"前測"},"兩層線性隨機截距模型。REML 估計控制預測變項後的班級內相關，群數少時估計不穩。"]};function he(){let t=481209;const i=()=>((t=Math.imul(1664525,t)+1013904223>>>0)+.5)/4294967296,a=()=>Math.sqrt(-2*Math.log(i()))*Math.cos(2*Math.PI*i()),n=["組別,遊戲,年級,班級,時間,前測,後測,延後測,進步,達標,投入1,投入2,投入3,自信1,自信2,自信3"];for(let u=1;u<=16;u++){const d=3*a();for(let b=0;b<12;b++){let m=b%2,w=Math.floor(b/2)%2,C=6+a(),S=65+8*a(),L=.5*m+a(),q=.42*L+a(),g=3+2*m+1.5*L+w+d+.18*m*(S-65)+3*a(),j=S+g,y=+(i()<1/(1+Math.exp(-(.1*(j-70)+.45*(C-6)))));n.push([m?"遊戲":"一般",m,w?"六年級":"五年級","班"+u,C,S,j,j+3*a()-1,g,y,...[L,L,L,q,q,q].map(N=>N+.7*a())].map(N=>typeof N=="number"?+N.toFixed(6):N).join(","))}}return n.join(`
`)}function oe(t,i){return Object.fromEntries(Object.entries(K[t][1]).map(([a,n])=>[a,n.split(" ").map(u=>i.indexOf(u)+1).filter(Boolean)]))}function is(t,i,a,n=2,u=5e3){if(!Object.hasOwn(K,i)||![1,2,3,4].includes(n)||![100,500,1e3,2e3,5e3].includes(u))throw Error("模型設定錯誤");const d=Object.keys(K[i][1]).map(b=>{const m=a[b]||[],w=b==="P"||b==="Q",C={efa:3,validity:3,items:3,cfa:a.Q?.length?3:4,manova:2,repeat:2}[i]??1;if(!m.length&&b==="Q")return"Q=NULL";if(m.length<(w?C:1)||m.length>(w?30:1)||!m.every(S=>Number.isInteger(S)&&S>=1&&S<=100))throw Error("請核對欄位數量，題組最多 30 欄，這個角色至少需 "+(w?C:1)+" 欄。");return b+"=c("+m.join(",")+")"});return'method <- "'+i+`"
role <- list(`+d.join(",")+`)
factors <- `+n+`
B <- `+u+`
`+t.replaceAll("\r","")}const ls=`# d 為使用者選用的資料。role 是由視窗產生的欄位置清單，只允許整數。
local({
p <- unlist(role)
if(anyDuplicated(p)||any(!p %in% seq_len(ncol(d))))stop("不可重複指派變項")
z <- d[,p,drop=FALSE]; ok <- complete.cases(z); z <- z[ok,,drop=FALSE]
n <- nrow(z)
if(n<5)stop("至少需要五筆完整個案，實際研究另需考量檢定力")
if(any(vapply(z,function(v)length(unique(v))<2,TRUE)))stop("所選欄位有常數或缺乏變異")
for(k in names(role))if(length(role[[k]])){
 v <- d[ok,role[[k]],drop=FALSE]
 if(k %in% c("G","H","C","L")){
  v <- factor(v[[1]])
  if(nlevels(v)>100)stop("類別太多，請確認沒有把識別碼當成類別")
 } else {
  if(!all(vapply(v,is.numeric,TRUE))||!all(is.finite(as.matrix(v))))stop("請選有限的數值欄位")
  if(k %in% c("Y","X","M","W"))v<-v[[1]]
 }
 assign(k,v)
}
emit <- function(title,a){
 a<-as.data.frame(a,check.names=FALSE)
 clean<-function(x)gsub("[\\\\r\\\\n\\\\t]"," ",as.character(x),perl=TRUE)
 cat("##TABLE##",title,"\\n",sep="")
 cat(paste(clean(names(a)),collapse="\\t"),"\\n",sep="")
 for(i in seq_len(nrow(a)))cat(paste(vapply(a,function(col){
  v<-col[i];if(is.na(v))return("—")
  if(is.numeric(v))sprintf("%.12g",v) else clean(v)
 },""),collapse="\\t"),"\\n",sep="")
 cat("##END##\\n")
}
emit("有效個案",data.frame(原始=nrow(d),納入=n,排除=nrow(d)-n))
full<-function(f){if(anyNA(coef(f))||df.residual(f)<2)stop("樣本不足或預測變項完全共線");f}
reg<-function(f){
 full(f); a<-coef(summary(f));ci<-confint(f)
 emit("迴歸係數與 95% 信賴區間",data.frame(項目=rownames(a),B=a[,1],SE=a[,2],t=a[,3],p=a[,4],下限=ci[,1],上限=ci[,2]))
 emit("模型摘要",data.frame(R2=summary(f)$r.squared,調整R2=summary(f)$adj.r.squared,殘差自由度=df.residual(f)))
}
groups<-function(g){if(nlevels(g)>20||min(table(g))<2)stop("請選 2 至 20 組，每組至少兩人")}
norm<-function(v)if(length(v)>=3&&length(v)<=5000&&sd(v)>0)unname(unlist(shapiro.test(v)[1:2])) else c(NA,NA)
if(method=="diagnose"){
 groups(G); a<-split(Y,G); s<-t(vapply(a,norm,numeric(2)))
 emit("分組常態與箱形圖離群提示",data.frame(組別=names(a),人數=lengths(a),W=s[,1],p=s[,2],疑似離群數=sapply(a,function(v)length(boxplot.stats(v)$out))))
 dev<-abs(Y-ave(Y,G,FUN=median)); l<-anova(lm(dev~G))
 emit("Brown–Forsythe 同質性（中位數中心）",data.frame(F=l[1,4],df1=l[1,1],df2=l[2,1],p=l[1,5]))
 e<-resid(lm(Y~G));if(sd(e)>0){qqnorm(e,main="組內殘差 Q–Q 圖");qqline(e)}
}
if(method=="logit"){
 if(nlevels(L)!=2)stop("結果欄必須恰好有兩個類別")
 names(P)<-paste0("X",seq_len(ncol(P))); a<-data.frame(outcome=as.numeric(L)-1,P)
 fit<-full(glm(outcome~.,family=binomial(),data=a))
 if(!fit$converged||any(fitted(fit)<1e-8|fitted(fit)>1-1e-8)||any(abs(coef(fit))>1e5))stop("未收斂或可能有分離，請檢查類別、稀疏格及尺度")
 b<-coef(summary(fit));se<-b[,2];v<-b[,1]
 emit("事件與模型",data.frame(參照=levels(L)[1],事件=levels(L)[2],事件數=sum(a$outcome),概似比=fit$null.deviance-fit$deviance,df=length(v)-1,p=pchisq(fit$null.deviance-fit$deviance,length(v)-1,lower.tail=FALSE),AIC=AIC(fit)))
 emit("勝算比與 Wald 95% 區間",data.frame(項目=c("截距",names(d)[role$P]),B=v,SE=se,z=b[,3],p=b[,4],OR=exp(v),下限=exp(v-qnorm(.975)*se),上限=exp(v+qnorm(.975)*se)))
}
if(method=="ancova"){
 groups(G); X<-X-mean(X); fit<-full(lm(Y~X+G)); f1<-full(lm(Y~X*G))
 cmp<-function(f,g){a<-anova(f,g);c(a[2,4],a[2,3],a[2,1],a[2,5],a[2,6],a[2,4]/(a[2,4]+deviance(g)))}
 a<-rbind(cmp(fit,f1),cmp(lm(Y~X),fit));colnames(a)<-c("SS","df1","df2","F","p","偏η²")
 emit("先檢查斜率，再評估平行模型",data.frame(效果=c("組別 × 共變項","調整後組別"),a,check.names=FALSE))
 new<-data.frame(G=factor(levels(G),levels=levels(G)),X=0)
 m<-predict(fit,new,interval="confidence")
 emit("共變項取總平均時的估計值（平行斜率）",data.frame(組別=new$G,調整平均=m[,1],下限=m[,2],上限=m[,3]))
 D<-model.matrix(~X+G,new);pairs<-combn(nrow(D),2)
 K<-D[pairs[1,],,drop=FALSE]-D[pairs[2,],,drop=FALSE]
 delta<-as.vector(K%*%coef(fit)); se<-sqrt(diag(K%*%vcov(fit)%*%t(K)));t<-delta/se
 emit("調整後兩兩比較",data.frame(第一組=new$G[pairs[1,]],第二組=new$G[pairs[2,]],差=delta,SE=se,t=t,df=df.residual(fit),Holm_p=p.adjust(2*pt(-abs(t),df.residual(fit)),"holm")))
}
if(method=="two"){
 groups(G);groups(H);if(min(table(G,H))<2)stop("每個交叉格至少要有兩筆資料")
 options0<-options(contrasts=c("contr.sum","contr.poly"));on.exit(options(options0))
 f<-full(lm(Y~G*H));a<-drop1(f,scope=~G+H+G:H,test="F")
 emit("總和對比的部分 F 檢定",data.frame(效果=c("第一因子","第二因子","交互作用"),df1=a[-1,1],df2=df.residual(f),F=a[-1,5],p=a[-1,6]))
 v<-aggregate(Y,list(第一因子=G,第二因子=H),mean);names(v)[3]<-"平均分數";emit("格平均",v)
 s<-t(vapply(split(seq_along(Y),H),function(i){a<-anova(lm(Y[i]~droplevels(G[i])));c(a[1,1],a[2,1],a[1,4],a[1,5])},numeric(4)))
 emit("第一因子在各第二因子水準的簡單效果",data.frame(水準=rownames(s),df1=s[,1],df2=s[,2],F=s[,3],p=s[,4],Holm_p=p.adjust(s[,4],"holm")))
}
if(method=="repeat"){
 k<-ncol(P);mat<-as.matrix(P);a<-anova(lm(c(mat)~factor(rep(1:n,k))+factor(rep(1:k,each=n))))
 T0<-diag(k)-1/k;V<-T0%*%cov(mat)%*%T0
 if(sum(V^2)<1e-16)stop("差值沒有足夠變異")
 eps<-min(1,max(1/(k-1),sum(diag(V))^2/((k-1)*sum(V^2))))
 f<-a[2,4];d1<-k-1;d2<-(n-1)*d1
 emit("單因子重複量數與 Greenhouse–Geisser 修正",data.frame(F=f,df1=d1,df2=d2,p=a[2,5],epsilon=eps,修正df1=d1*eps,修正df2=d2*eps,修正p=pf(f,d1*eps,d2*eps,lower.tail=FALSE)))
 pp<-combn(k,2);v<-apply(pp,2,function(i){z<-P[[i[1]]]-P[[i[2]]];if(sd(z)==0)stop("配對差為常數");c(mean(z),t.test(z)$p.value)})
 emit("配對比較",data.frame(第一欄=names(P)[pp[1,]],第二欄=names(P)[pp[2,]],差=v[1,],Holm_p=p.adjust(v[2,],"holm")))
}
if(method=="manova"){
 groups(G);a<-summary(manova(as.matrix(P)~G),test="Pillai")$stats
 emit("多變量組別效果",data.frame(Pillai=a[1,2],近似F=a[1,3],df1=a[1,4],df2=a[1,5],p=a[1,6]))
 s<-t(sapply(P,function(y){v<-anova(lm(y~G));c(v[1,4],v[1,5])}))
 emit("各結果變項追蹤檢定",data.frame(項目=names(P),F=s[,1],p=s[,2],Holm_p=p.adjust(s[,2],"holm")))
}
if(method=="chi"){
 a<-table(G,H);if(length(a)>400)stop("列聯表太大");s<-chisq.test(a,correct=FALSE)
 emit("Pearson 卡方（未作連續性校正）",data.frame(卡方=s$statistic,df=s$parameter,p=s$p.value,V=sqrt(s$statistic/n/min(dim(a)-1)),期望小於5=sum(s$expected<5)))
 emit("列聯表",data.frame(列類別=rep(rownames(a),ncol(a)),欄類別=rep(colnames(a),each=nrow(a)),觀察=c(a),期望=c(s$expected),標準化殘差=c(s$stdres)))
 if(all(dim(a)==2))emit("Fisher 雙尾精確檢定",data.frame(p=fisher.test(a)$p.value))
}
if(method %in% c("rank","signed")){
 if(method=="rank"){groups(G);if(nlevels(G)!=2)stop("請選兩個獨立組別");s<-wilcox.test(Y~G,exact=FALSE)}else s<-wilcox.test(Y,X,paired=TRUE,exact=FALSE)
 if(!is.finite(s$p.value))stop("有效秩不足")
 emit("Wilcoxon 雙尾近似檢定（連續性校正）",data.frame(統計量=names(s$statistic),值=s$statistic,p=s$p.value))
}
if(method=="regdiag"){
 old<-names(P);names(P)<-paste0("X",seq_len(ncol(P)));fit<-full(lm(outcome~.,data=data.frame(outcome=Y,P)));reg(fit)
 e<-resid(fit); if(sd(e)<1e-10)stop("完全擬合，無法診斷")
 v<-if(ncol(P)==1)1 else diag(solve(cor(P)))
 emit("共線性",data.frame(項目=old,VIF=v,容忍度=1/v))
 m<-norm(e);bp<-n*summary(lm(res2~.,data=data.frame(res2=e^2,P)))$r.squared
 emit("殘差與影響值",data.frame(W=m[1],常態p=m[2],學生化BP=bp,異質p=pchisq(bp,ncol(P),lower.tail=FALSE),DW=sum(diff(e)^2)/sum(e^2),最大Cook距離=max(cooks.distance(fit))))
 plot(fitted(fit),e,xlab="預測值",ylab="殘差");abline(h=0)
}
\r
if(method %in% c("efa","validity")){
 R<-cor(P); k<-ncol(P)
 if(n<=k+1||min(eigen(R,symmetric=TRUE)$values)<1e-7)stop("相關矩陣不穩定，請增加樣本或移除重複題")
 A<-cov2cor(solve(R));diag(A)<-0;R0<-R;diag(R0)<-0
 b<- -(n-1-(2*k+5)/6)*as.numeric(determinant(R)$modulus);df<-k*(k-1)/2
 emit("因素適切性",data.frame(KMO=sum(R0^2)/sum(R0^2+A^2),Bartlett卡方=b,df=df,p=pchisq(b,df,lower.tail=FALSE)))
 emit("題項取樣適切性",data.frame(題項=names(P),MSA=colSums(R0^2)/colSums(R0^2+A^2)))
 emit("相關矩陣特徵值",data.frame(順序=1:k,特徵值=eigen(R,symmetric=TRUE)$values))
 if(method=="efa"){
  if(factors>=k||((k-factors)^2-k-factors)<0)stop("題項不足以識別指定因素數")
  f<-factanal(P,factors=factors,rotation=if(factors>1)"varimax" else "none")
  emit("最大概似因素負荷",data.frame(題項=names(P),unclass(f$loadings),共同性=1-f$uniquenesses,獨特性=f$uniquenesses))
  if(f$dof>0)emit("因素數模型檢定",data.frame(卡方=f$STATISTIC,df=f$dof,p=f$PVAL))
 }
}
if(method=="items"){
 alpha<-function(m){s<-cov(m);k<-ncol(m);if(sum(s)<=0)return(NA_real_);k/(k-1)*(1-sum(diag(s))/sum(s))}
 emit("內部一致性",data.frame(原始alpha=alpha(P),標準化alpha=alpha(scale(P))))
 v<-t(sapply(seq_along(P),function(i){q<-P[,-i,drop=FALSE];c(cor(P[[i]],rowSums(q)),alpha(q))}))
 emit("題項分析",data.frame(題目=names(P),校正題總相關=v[,1],刪題後alpha=v[,2]))
}
if(method=="cfa"){
 # 連續常態指標的簡單結構 CFA，潛在變異固定為 1，誤差獨立。
 k<-ncol(P);two<-exists("Q",inherits=FALSE);if(two)P<-cbind(P,Q)
 m<-ncol(P);if(n<=m||m>18)stop("總題數限 18，完整樣本必須多於題數")
 S<-cov(P)*(n-1)/n
 if(min(eigen(cor(P),symmetric=TRUE)$values)<1e-6)stop("指標矩陣不是正定")
 S<-cov2cor(S)
 logdet<-function(x)as.numeric(determinant(x,logarithm=TRUE)$modulus)
 model<-function(par){
  l<-par[1:m];v<-outer(l,l)
  if(two){i<-1:k;j<-(k+1):m;v[i,j]<-v[i,j]*tanh(par[2*m+1]);v[j,i]<-t(v[i,j,drop=FALSE])}
  diag(v)<-diag(v)+exp(par[m+(1:m)]);v
 }
 target<-function(par){
  T<-model(par);r<-try(chol(T),silent=TRUE)
  if(inherits(r,"try-error"))return(1e12)
  2*sum(log(diag(r)))+sum(S*chol2inv(r))-logdet(S)-m
 }
 start<-rep(.7,m)*sign(S[,1]+1e-10)
 if(two)start[(k+1):m]<-.7*sign(S[(k+1):m,k+1]+1e-10)
 fit<-optim(c(start,rep(log(.5),m),if(two)0),target,method="BFGS",control=list(reltol=1e-11,maxit=600),hessian=TRUE)
 if(fit$convergence!=0||min(eigen(fit$hessian,symmetric=TRUE)$values)<1e-6||min(exp(fit$par[m+(1:m)]))<1e-5)stop("模型未收斂、未識別或誤差變異在邊界")
 par<-fit$par;df<-m*(m+1)/2-length(par);chi<-max(0,n*fit$value);b<- -n*logdet(S);dfb<-m*(m-1)/2
 den<-max(chi-df,b-dfb,0);cfi<-if(den>0)1-max(chi-df,0)/den else 1
 V<-model(par);l<-par[1:m]/sqrt(diag(V));if(two&&abs(tanh(par[2*m+1]))>.999)stop("因素幾乎完全相關，請重新檢查模型")
 emit("CFA 最大概似配適",data.frame(卡方=chi,df=df,p=pchisq(chi,df,lower.tail=FALSE),CFI=cfi,RMSEA=sqrt(max(chi-df,0)/(n*df)),SRMR=sqrt(mean((S-V)[lower.tri(S,diag=TRUE)]^2))))
 emit("完全標準化負荷",data.frame(題目=names(P),因素=ifelse(seq_len(m)<=k,1,2),負荷=l,誤差變異=1-l^2))
 if(two)emit("潛在相關",data.frame(相關=tanh(par[2*m+1])))
}
if(method=="mediate"){
 a<-full(lm(M~X));b<-full(lm(Y~X+M));reg(b);set.seed(4801)
 samplePath<-function(i){
  z<-data.frame(x=X[i],m=M[i],y=Y[i])
  coef(lm(m~x,z))[2]*coef(lm(y~x+m,z))[3]
 }
 draws<-replicate(B,samplePath(sample.int(n,n,replace=TRUE)));good<-is.finite(draws)
 if(mean(good)<.95)stop("有效重抽少於 95%，無法可靠估計區間")
 ci<-quantile(draws[good],c(.025,.975))
 emit("非標準化間接效果與百分位區間",data.frame(a=coef(a)[2],b=coef(b)[3],直接=coef(b)[2],間接=samplePath(seq_len(n)),總效果=coef(lm(Y~X))[2],下限=ci[1],上限=ci[2],有效重抽=sum(good),捨棄=sum(!good)))
}
if(method=="moderate"){
 mu<-mean(W);W<-W-mu;X<-X-mean(X);f<-full(lm(Y~X*W));reg(f)
 w<-c(-sd(W),0,sd(W));K<-cbind(0,1,0,w);a<-as.vector(K%*%coef(f));se<-sqrt(diag(K%*%vcov(f)%*%t(K)))
 emit("平均及正負一個標準差的簡單斜率",data.frame(調節原值=w+mu,斜率=a,SE=se,t=a/se,p=2*pt(-abs(a/se),df.residual(f))))
}
if(method=="hlm"){
 if(nlevels(C)<3||sum(table(C)>1)<2)stop("至少需三群且至少兩群有重複觀察")
 # 隨機截距模型，剖面 REML，V = I + r ZZ'
 D<-model.matrix(~X);k<-ncol(D);if(qr(D)$rank<k)stop("設計矩陣秩不足")
 counts<-as.numeric(table(C));s<-rowsum(cbind(D,Y),C)
 gram<-crossprod(cbind(D,Y))
 comp<-function(r){
  a<-gram-crossprod(s,s*(r/(1+r*counts)))
  H<-a[1:k,1:k];b<-solve(H,a[1:k,k+1])
  e<-(a[k+1,k+1]-sum(b*a[1:k,k+1]))/(n-k)
  if(e<=0)stop("殘差變異不可估")
  list(obj=(n-k)*log(e)+sum(log1p(r*counts))+as.numeric(determinant(H)$modulus),b=b,se=sqrt(diag(solve(H))*e),e=e)
 }
 r<-expm1(optimize(function(t)comp(expm1(t))$obj,c(0,15),tol=1e-8)$minimum)
 if(comp(0)$obj<=comp(r)$obj+1e-8)r<-0
 if(r>3e6)stop("估計抵達搜尋上限")
 a<-comp(r)
 emit("隨機截距 REML",data.frame(群數=nlevels(C),群間變異=r*a$e,群內變異=a$e,條件ICC=r/(1+r)))
 emit("固定效果",data.frame(項目=c("截距","預測變項"),估計=a$b,SE=a$se))
}
})\r
`,Z=be(he(),"數理遊戲研究 · 192 人模擬資料","synthetic"),I=K,ee={Y:"結果變項",G:"分組因子",H:"第二因子",L:"二元結果",C:"群組識別",X:"預測變項",M:"中介變項",W:"調節變項",P:"預測變項組",Q:"第二因素題組（選填）"};function se(t,i){return i==="X"?{ancova:"共變項",signed:"配對第二欄"}[t]||ee.X:i==="P"?{repeat:"各次測量（依序選取）",manova:"多個結果變項",items:"同一量表題組",cfa:"第一因素題組",efa:"探索題組",validity:"量表題組"}[t]||ee.P:ee[i]}const ce=t=>t!==""&&Number.isFinite(+t)&&String(+t)===t?String(+Number(t).toPrecision(6)):t;function de(t){return Array.from(t.matchAll(/^##TABLE##([^\n]+)\n([\s\S]*?)^##END##$/gm),i=>({title:i[1],rows:i[2].trimEnd().split(`
`).map(a=>a.split("	"))}))}function te(t){const i=u=>t.columns.findIndex(d=>d.name===u)+1,a=["motivation","self_efficacy","anxiety"].map(i),n=[i("arm")];return[...a,...n].every(Boolean)?{P:a,G:n}:{}}function rs({current:t,initial:i,initialRoles:a}){const[n,u]=c.useState(Object.hasOwn(I,i)?i:"diagnose"),[d,b]=c.useState(t.id==="education-demo"),m=d?Z:t,[w,C]=c.useState(()=>d?oe(n,m.columns.map(s=>s.name)):a??(n==="manova"?te(m):{})),[S,L]=c.useState(!1),[q,g]=c.useState(""),[j,y]=c.useState(null),[N,F]=c.useState(2),[M,o]=c.useState(5e3),k=c.useRef(null);c.useEffect(()=>()=>k.current?.dispose(),[]);const[r,x,R]=I[n],h=m.columns.map(s=>s.name);function z(){g(""),y(null)}function $(s,l=d){z(),b(l),u(s),C(l?oe(s,Z.columns.map(f=>f.name)):s==="manova"?te(t):{})}const D=Object.keys(x).map(s=>se(n,s)+"："+(w[s]||[]).map(l=>h[l-1]).join("、")).join("　");async function p(){z(),L(!0);try{const s=is(ls,n,w,N,M),l=k.current??new ae(new URL("./webr/",document.baseURI).href);k.current=l;const f=await l.run(s,m,n==="mediate"?6e5:12e4);if(f.status!=="computed"||de(f.output).length<2)throw Error(f.output.split("##END##").pop()||"模型無法估計");y(f)}catch(s){g(s instanceof Error?s.message:"請確認模型設定")}finally{L(!1)}}const E=de(j?.output||""),G=j?.output.replace(/^##TABLE##[\s\S]*?^##END##$/gm,"").trim();function P(){if(!j)return;const s=f=>De(f),l=E.map(({title:f,rows:v},A)=>"<h2>表 "+(A+1)+"　"+s(f)+"</h2><table>"+v.map((V,T)=>"<tr>"+V.map(O=>T?"<td>"+s(ce(O))+"</td>":"<th>"+s(O)+"</th>").join("")+"</tr>").join("")+"</table>"+Oe(B({title:f,columns:v[0],rows:v.slice(1)},{method:n}),s)).join("");H(n+".html",'<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>'+s(r)+"</title><style>"+Ve+"body{font:16px/1.7 system-ui;margin:3% auto;max-width:920px}table{border-collapse:collapse;width:100%;border-block:2px solid}td,th{padding:7px;text-align:right}th{border-bottom:1px solid}h2{font-size:18px}img{max-width:100%}</style><h1>"+s(r)+"</h1><p>"+s(m.name+"　"+D)+"</p>"+l+j.plots.map(f=>'<img alt="診斷圖" src="'+f+'">').join("")+"<p>"+s(R+" "+(G||""))+"</p><p>"+s(j.rVersion+"　"+j.timestamp)+"</p></html>","text/html;charset=utf-8")}return e.jsxs("section",{className:"model-lab","aria-label":"進階模型工作區",children:[e.jsxs("div",{className:"model-select",children:[e.jsxs("label",{children:["分析方法",e.jsx("select",{"aria-label":"進階方法",value:n,disabled:S,onChange:s=>$(s.target.value),children:Object.keys(I).map(s=>e.jsx("option",{value:s,children:I[s][0]},s))})]}),e.jsxs("label",{children:["資料來源",e.jsxs("select",{"aria-label":"進階分析資料",value:d?"demo":"current",disabled:S,onChange:s=>$(n,s.target.value==="demo"),children:[e.jsx("option",{value:"demo",children:Z.name}),e.jsxs("option",{value:"current",children:["目前資料 · ",t.name]})]})]}),d&&e.jsx("button",{className:"button outline",onClick:()=>H("game-192.csv","\uFEFF"+he(),"text/csv;charset=utf-8"),children:"下載範例 CSV"})]}),e.jsxs("div",{className:"model-grid",children:[e.jsxs("aside",{children:[e.jsxs("fieldset",{disabled:S,children:[e.jsx("legend",{children:"選取變項"}),Object.keys(x).map(s=>{const l=s==="P"||s==="Q",f=!["G","H","L","C"].includes(s),v=w[s]||[],A=m.columns.map((T,O)=>({c:T,v:O+1})).filter(({c:T})=>!f||T.type==="numeric");function V(T){z(),C({...w,[s]:T})}return l?e.jsxs("fieldset",{children:[e.jsx("legend",{children:se(n,s)}),e.jsx("div",{className:"model-fields",children:A.map(({c:T,v:O})=>e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:v.includes(O),onChange:()=>V(v.includes(O)?v.filter(pe=>pe!==O):[...v,O])}),v.includes(O)?v.indexOf(O)+1+" · ":"",T.name]},O))})]},s):e.jsxs("label",{children:[se(n,s),e.jsxs("select",{value:v[0]||0,onChange:T=>V(+T.target.value?[+T.target.value]:[]),children:[e.jsx("option",{value:0,children:"選取一欄"}),A.map(({c:T,v:O})=>e.jsx("option",{value:O,children:T.name},O))]})]},s)}),n==="efa"&&e.jsxs("label",{children:["因素數",e.jsx("select",{value:N,onChange:s=>{z(),F(+s.target.value)},children:[1,2,3,4].map(s=>e.jsx("option",{children:s},s))})]}),n==="mediate"&&e.jsxs("label",{children:["重抽次數",e.jsx("select",{value:M,onChange:s=>{z(),o(+s.target.value)},children:[100,500,1e3,2e3,5e3].map(s=>e.jsx("option",{children:s},s))})]}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"button primary",onClick:p,children:"執行模型"}),e.jsx("button",{className:"button outline",onClick:()=>{z(),C({})},children:"清空選取"})]})]}),S&&e.jsx("button",{className:"button outline",onClick:()=>k.current?.dispose(),children:"停止分析"})]}),e.jsxs("article",{className:"model-output","aria-live":"polite",children:[e.jsx("h2",{children:r}),e.jsx("p",{children:R}),e.jsx("p",{children:D}),e.jsxs("small",{children:[m.name," · ",m.rows.length," 筆 · 排除所選欄位有缺值的個案。切換方法或更動設定會清除本頁結果。"]}),S&&e.jsx("p",{role:"status",children:"WebR 正在本機估計…"}),q&&e.jsx("p",{role:"alert",children:q}),j&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"button primary",onClick:P,children:"下載模型報告"}),e.jsx("button",{className:"button outline",onClick:()=>H(n+".json",JSON.stringify({...j,roles:w,mapping:D,id:n,factors:N,B:M},null,2)),children:"下載模型紀錄"})]}),G&&e.jsx("pre",{children:G}),j&&e.jsx(me,{title:m.name+" · "+r,blocks:E.map(({title:s,rows:l})=>{const f=B({title:s,columns:l[0],rows:l.slice(1)},{method:n});return{title:s,rule:f.rule,lines:f.rows}})},j.output),E.map(({title:s,rows:l},f)=>e.jsxs("div",{className:"model-table",children:[e.jsxs("table",{children:[e.jsxs("caption",{children:["表 ",f+1,"　",s]}),e.jsx("thead",{children:e.jsx("tr",{children:l[0].map((v,A)=>e.jsx("th",{scope:"col",children:v},A))})}),e.jsx("tbody",{children:l.slice(1).map((v,A)=>e.jsx("tr",{children:v.map((V,T)=>e.jsx("td",{title:V,children:ce(V)},T))},A))})]}),e.jsx(ue,{table:{title:s,columns:l[0],rows:l.slice(1)},settings:{method:n}})]},f)),j.plots.map((s,l)=>e.jsx("img",{alt:"模型診斷圖",src:s},l)),e.jsxs("details",{children:[e.jsx("summary",{children:"檢視 R 程式與版本"}),j.rVersion,e.jsx("pre",{children:j.code})]})]})]})]})]})}function ds({study:t,change:i,guide:a=!1}){const n=ye(),u=we().state?.goal,[d,b]=c.useState(!1),[m,w]=c.useState(!!t.advanced),[C,S]=c.useState([]),[L,q]=c.useState(""),g=c.useRef(null),j=c.useRef(null),y=t.data;function N(){j.current?.terminate(),j.current=null}c.useEffect(()=>N,[]);function F(o="game"){N(),b(!1),g.current&&(g.current.value=""),S([]),q(""),i(ie(o)),w(!1)}async function M(o){N();const k=g.current?.files?.[0];if(!k)return;if(b(!0),o||S([]),k.size>Ne||!/[.](xlsx|csv)$/i.test(k.name)){q("請選擇 5 MB 以下的 XLSX 或 CSV 檔。");return}q("正在本機讀取…");const r=new Worker(new URL(""+new URL("import.worker-CgOKGq-z.js",import.meta.url).href,import.meta.url),{type:"module"});j.current=r;const x=h=>{j.current===r&&(N(),q(h))},R=setTimeout(()=>x("檔案解析逾時，請改用較小的資料檔。"),15e3);r.onerror=()=>x("無法解析資料，請確認檔案格式。"),r.onmessage=({data:h})=>{if(clearTimeout(R),j.current===r){if(h.error)return x(h.error);if(h.sheets)return S(h.sheets),x("請選擇工作表。");try{const z=Ee(h.dataset);i({data:z}),b(!1),w(!1),x("已在此分頁載入。切換至模擬資料或重新整理即清除。")}catch{x("檔案內容無法使用，請確認欄名及數值。")}}};try{const h=await k.arrayBuffer();j.current===r&&r.postMessage({buffer:h,name:k.name,sheet:o},[h])}catch{x("無法讀取檔案。")}}return e.jsxs("div",{className:"statistics-shell",children:[e.jsxs("section",{className:"panel input-bar",children:[e.jsx("h1",{children:a?"Excel 分析小幫手":"統計視窗"}),a?e.jsxs("p",{children:["選擇自己的工作表，或先練習下方模擬資料。分析由本機 R 執行，這個頁面不外送資料。若要讓 OpenAI 或 Gemini 讀取指定工作表，請到 ",e.jsx("a",{href:"./cloud-ai.html",target:"_blank",rel:"noopener noreferrer",children:"雲端 AI 統計助理 ↗"})," 重新選檔並確認。"]}):e.jsx(W,{to:"/assistant/data",children:"用目前資料檢查假設與推薦方法 →"}),e.jsx("p",{children:"檔案只在此分頁使用，請先移除姓名和學號。只開啟可信的檔案，工作表請貼上為值。最多 5 MB、5,000 列、100 欄。"}),e.jsxs("div",{className:"input-row",children:[e.jsxs("label",{children:["匯入 Excel 或 CSV",e.jsx("input",{ref:g,type:"file",accept:".xlsx,.csv",onChange:()=>{M()}})]}),C.length>0&&e.jsxs("label",{children:["工作表",e.jsxs("select",{"aria-label":"工作表",defaultValue:"",onChange:o=>{M(o.target.value)},children:[e.jsx("option",{disabled:!0,value:"",children:"選擇工作表"}),C.map(o=>e.jsx("option",{children:o},o))]})]}),e.jsxs("label",{children:["載入模擬資料",e.jsxs("select",{value:"",onChange:o=>F(o.target.value),children:[e.jsx("option",{value:"",disabled:!0,children:"選擇研究主題"}),Object.entries(ke).map(([o,k])=>e.jsxs("option",{value:o,children:[k[0]," · ",k[1]]},o))]})]}),e.jsx("button",{className:"button outline",onClick:()=>F(),children:"清除並還原範例"})]}),e.jsx("p",{role:"status",children:L}),e.jsxs("strong",{children:[y.name,"　",y.rows.length," 筆 × ",y.columns.length," 欄"]}),y.kind==="synthetic"&&e.jsx("button",{className:"text-button",onClick:()=>H("EduStat-sample.csv",Se(y),"text/csv;charset=utf-8"),children:"下載模擬資料 CSV"}),!a&&e.jsx("button",{className:"button outline",disabled:d,onClick:()=>{F();const o=ie("game").data;i({data:o,advanced:{method:"manova",roles:te(o)}}),w(!0)},children:"載入 192 人焦慮 MANOVA"}),e.jsx(W,{to:"/pls",children:"前往 PLS-SEM"}),e.jsx(as,{}),e.jsxs("details",{children:[e.jsx("summary",{children:"查看前五筆資料"}),e.jsx("div",{className:"research-table",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsx("tr",{children:y.columns.map(o=>e.jsx("th",{scope:"col",children:o.name},o.name))})}),e.jsx("tbody",{children:y.rows.slice(0,5).map((o,k)=>e.jsx("tr",{children:o.map((r,x)=>e.jsx("td",{children:r??"—"},x))},k))})]})})]})]}),d?e.jsx("p",{role:"alert",children:"尚未切換資料。請完成匯入或清除並還原範例。"}):a?e.jsx(es,{data:y,initial:Object.hasOwn(X,u)?u:void 0,apply:o=>{i({data:y,...o}),n("/lab")}},y.importedAt):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"switch",children:[e.jsx("button",{"aria-pressed":!m,onClick:()=>w(!1),children:"基本統計與假設檢查"}),e.jsx("button",{"aria-pressed":m,onClick:()=>w(!0),children:"進階統計模型"})]}),m?e.jsx(rs,{current:y,initial:t.advanced?.method??"diagnose",initialRoles:t.advanced?.roles},y.importedAt+String(t.advanced?.method)):e.jsx(ts,{data:y,initialSettings:t.config},y.importedAt)]})]})}export{ds as default};
