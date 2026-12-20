// 公開 AI 僅接受一個問題。所有檔案均使用固定相對路徑，模型就緒後關閉網路讀取。
import * as ort from "./ort.wasm.min.js"
import {encoder,ranking} from "./encoder.js"

const root=new URL("./",self.location.href)
const get=async name=>{
 const response=await fetch(new URL(name,root),{credentials:"omit",referrerPolicy:"no-referrer",redirect:"error"})
 if(!response.ok)throw Error("資源無法載入")
 return response
}
async function start(){
 const [model,vocab,index]=await Promise.all([
   get("zh.onnx").then(r=>r.arrayBuffer()),
   get("vocab.txt").then(r=>r.text()),
   get("index.json").then(r=>r.json())
 ])
 const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",model))
 if(Array.from(digest,x=>x.toString(16).padStart(2,"0")).join("")!=="15b717c382bcb518ba457b93ea6850ede7f4f1cd8937454aa06972366cd19bcc")throw Error("模型驗證失敗")
 const embed=await encoder(ort,vocab,new Uint8Array(model),{
  mjs:new URL("ort-wasm-simd-threaded.js",root).href,
  wasm:new URL("ort-wasm-simd-threaded.wasm",root).href
 })
 await embed("統計教學")
 self.fetch=async()=>{throw Error("本機推論期間禁止網路讀取")}
 self.onmessage=async ({data})=>{
  if(typeof data!=="string"||!data.trim()||data.length>180)return
  try{
   const matches=ranking(await embed(data),index)
   self.postMessage({type:"answer",matches})
  }catch{self.postMessage({type:"error"})}
 }
 self.postMessage({type:"ready"})
}
start().catch(()=>self.postMessage({type:"error"}))