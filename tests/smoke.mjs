import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9600+width%100;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  check(`${width} title`,await ev(`document.title.includes("Loris BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} guide facts 6`,await ev(`document.querySelectorAll(".card .big").length===6`));
  check(`${width} mystery 2-3 present`,await ev(`document.body.textContent.includes("26–38")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} lorises 3`,await ev(`document.querySelectorAll("#list .card").length===3`));
  await ev(`document.getElementById("q").value="pygmy";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search filters to 1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("face").value="round";document.getElementById("face").dispatchEvent(new Event("change"))`);
  check(`${width} identify indian first`,await ev(`document.querySelector("#res .card").textContent.includes("Bengal Slow")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click()`);
  check(`${width} night score shown`,await ev(`/\\/100/.test(document.getElementById("out").textContent)`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("d").value="2026-12-01";document.getElementById("p").value="Lawachara";document.getElementById("add").click()`);
  check(`${width} sighting persisted`,await ev(`JSON.parse(localStorage.getItem("loris-sightings")).length>=1`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} quiz options 4`,await ev(`document.querySelectorAll(".quizopt").length===4`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} bangla toggle`,await ev(`document.body.textContent.includes("লজ্জাবতী")&&document.documentElement.lang==="bn"`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 http network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} smoke checks passed`);process.exit(fail?1:0);
