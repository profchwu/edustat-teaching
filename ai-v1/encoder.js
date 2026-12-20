// BGE 中文模型的 WordPiece 前處理。此模組只接受文字，沒有檔案、儲存或網路介面。
export function tokenizer(vocab){
 const dict=new Map(vocab.replace(/\r/g,"").split("\n").map((s,i)=>[s,i]))
 const cls=dict.get("[CLS]"),end=dict.get("[SEP]"),unk=dict.get("[UNK]")
 if(cls!==101||end!==102||unk!==100)throw Error("詞表不相符")
 return (text)=>{
  const parts=text.normalize("NFKC").toLowerCase().match(/\p{Script=Han}|[a-z0-9]+|[^\p{C}\p{Z}\s]/gu)??[]
  const ids=[cls]
  for(const word of parts){
   const tokens=[]
   for(let start=0;start<word.length;){
    let next=word.length, token
    while(next>start){
     token=dict.get((start?"##":"")+word.slice(start,next))
     if(token!==undefined)break
     next--
    }
    if(next===start){tokens.splice(0,tokens.length,unk);break}
    tokens.push(token)
    start=next
   }
   ids.push(...tokens)
   if(ids.length>=191)break
  }
  return ids.slice(0,191).concat(end)
 }
}
export async function encoder(ort,vocab,model,path){
 ort.env.wasm.numThreads=1
 ort.env.wasm.proxy=false
 ort.env.wasm.wasmPaths=path
 const tokenize=tokenizer(vocab)
 const session=await ort.InferenceSession.create(model,{executionProviders:["wasm"],graphOptimizationLevel:"all"})
 return async text=>{
  const ids=tokenize(text)
  const input=v=>new ort.Tensor("int64",BigInt64Array.from(ids,x=>BigInt(v??x)),[1,ids.length])
  const out=await session.run({input_ids:input(),attention_mask:input(1),token_type_ids:input(0)})
  const cls=out.last_hidden_state.data.slice(0,512)
  const norm=Math.hypot(...cls)
  if(!(norm>0)||!Number.isFinite(norm)||cls.length!==512)throw Error("無法計算語意向量")
  return cls.map(x=>x/norm)
 }
}
export function ranking(vector,index){
 const scores=new Map()
 for(const {id,embedding} of index){
  const score=vector.reduce((s,v,i)=>s+v*embedding[i],0)
  if(score>(scores.get(id)??-2))scores.set(id,score)
 }
 return [...scores].sort((a,b)=>b[1]-a[1]).slice(0,3)
}
