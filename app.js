// Self-contained client-side tool: no accounts, analytics or third-party dependencies.
const field=document.querySelector('#value');
function calculate(){
 const text=field.value;
 const parts=text.split(/[\s,;]+/).filter(Boolean); if(parts.length===0) throw new Error('Enter at least one number.');
 const values=parts.map(Number); if(values.some(x=>!Number.isFinite(x))) throw new Error('Use only valid numbers separated by commas.');
 const sorted=[...values].sort((a,b)=>a-b);const mean=values.reduce((a,b)=>a+b,0)/values.length;
 const percentile=(arr,p)=>{const idx=(arr.length-1)*p;const lo=Math.floor(idx),hi=Math.ceil(idx);return arr[lo]+(arr[hi]-arr[lo])*(idx-lo)};
 const result=(values.filter(x=>x===0).length);
 return result;
}
const resultEl=document.getElementById('result');
const errorEl=document.getElementById('error');
function render(){ try{ const r=calculate(); if(typeof r==='number'&&!Number.isFinite(r))throw new Error('Result undefined for these inputs. Check for division by zero or unsupported values.');const format=window.APP_UNIT;let display=typeof r==='number'? new Intl.NumberFormat('en-NG',{maximumFractionDigits:3}).format(r):String(r);if(typeof r==='number') {if(format==='percent')display+=' %';else if(format==='hours')display+=' hours';else if(format==='days')display+=' days';else if(format==='months')display+=' months';else if(format==='minutes')display+=' min';else if(format==='seconds')display+=' sec';else if(format==='pixels')display+=' px';else if(format==='integer')display=String(Math.round(r));else if(format==='rem')display+=' rem';else if(format==='currency')display=''+display;}resultEl.textContent=display||'(empty)'; errorEl.textContent='';}catch(err){resultEl.textContent='—';errorEl.textContent=err.message;}}
document.getElementById('calculate').addEventListener('click',render);
document.getElementById('reset').addEventListener('click',()=>{document.querySelectorAll('input,textarea').forEach(e=>e.value='');resultEl.textContent='—';errorEl.textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(resultEl.textContent)}catch(e){errorEl.textContent='Clipboard unavailable; select the result manually.'}});
document.querySelectorAll('input,textarea').forEach(e=>e.addEventListener('input',render));
render();
