const ids = ["loss","move","lev","fee"];
const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
const out = Object.fromEntries(["margin","position","levOut","priceLoss","fees","totalLoss","error"].map(id => [id,document.getElementById(id)]));
const fmt = n => Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
function calculate(){
  const loss=Number(el.loss.value), move=Number(el.move.value), lev=Number(el.lev.value), fee=Number(el.fee.value);
  const valid = el.loss.value!=="" && el.move.value!=="" && el.lev.value!=="" && el.fee.value!=="" &&
    Number.isFinite(loss)&&Number.isFinite(move)&&Number.isFinite(lev)&&Number.isFinite(fee)&&
    loss>0&&move>0&&lev>=1&&lev<=12&&fee>=0&&fee<100;
  if(!valid){out.error.hidden=false;out.error.textContent="Vui lòng nhập số hợp lệ: mức lỗ và tỷ lệ giá đi ngược phải lớn hơn 0; đòn bẩy từ 1x đến 12x; phí từ 0% đến dưới 100%.";return;}
  out.error.hidden=true;
  // Tổng lỗ ước tính = biến động giá + phí mở và đóng, tính trên cùng notional.
  const position = loss / (move/100 + 2*fee/100);
  const margin = position/lev;
  const priceLoss = position*move/100;
  const fees = position*2*fee/100;
  out.margin.innerHTML = `${fmt(margin)} <small>USDT</small>`;
  out.position.textContent = `${fmt(position)} USDT`;
  out.levOut.textContent = `${lev}x`;
  out.priceLoss.textContent = `${fmt(priceLoss)} USDT`;
  out.fees.textContent = `${fmt(fees)} USDT`;
  out.totalLoss.textContent = `${fmt(priceLoss+fees)} USDT`;
  try { localStorage.setItem("trading-risk-settings",JSON.stringify({loss:el.loss.value,move:el.move.value,lev:el.lev.value,fee:el.fee.value})); } catch {}
}
try {
  const saved=JSON.parse(localStorage.getItem("trading-risk-settings")||"null");
  if(saved) ids.forEach(id=>{if(saved[id]!==undefined)el[id].value=saved[id];});
} catch {}
ids.forEach(id=>el[id].addEventListener("input",calculate));
document.getElementById("minus").addEventListener("click",()=>{el.lev.value=Math.max(1,Math.floor(Number(el.lev.value)||1)-1);calculate();});
document.getElementById("plus").addEventListener("click",()=>{el.lev.value=Math.min(12,Math.floor(Number(el.lev.value)||1)+1);calculate();});
calculate();

let installPrompt;
const installButton=document.getElementById("install");
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true;});
if("serviceWorker" in navigator && (location.protocol==="https:" || location.hostname==="localhost")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}