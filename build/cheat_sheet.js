global.window={}; require('/home/claude/study-daily/notes.js');
const N=window.NOTES.dataviz, fs=require('fs');
const order=["01","03","04","07","09","11","12","D3 essentials","Vega-Lite essentials","D3 layouts & maps","Class activities","15","16","17","18","19","21 · Tabular","21 · Trees","23","24"];
const sorted=order.map(o=>N.find(n=>n.t.startsWith(o))).filter(Boolean);
const size=process.argv[2]||"6.4";
const html=`<!doctype html><html><head><meta charset="utf-8"><style>
@page{size:letter;margin:0.22in}
body{font-family:"Helvetica Neue",Arial,sans-serif;font-size:${size}pt;line-height:1.18;margin:0;color:#111;columns:3;column-gap:0.13in;column-rule:0.5px solid #bbb}
h1{column-span:all;font-size:9pt;margin:0 0 3px;border-bottom:1px solid #000;display:flex;justify-content:space-between}
h2{font-size:${(+size+1.3).toFixed(1)}pt;margin:3px 0 1px;padding:1px 3px;background:#1d2433;color:#fff;break-after:avoid}
ul,ol{margin:0 0 2px;padding-left:9px}li{margin:0 0 1px}p{margin:1px 0}
code{font-family:Menlo,Consolas,monospace;font-size:.9em;background:#eee;padding:0 1px;word-break:break-all;white-space:normal}
ol{padding-left:13px}
b{font-weight:700}
</style></head><body><h1><span>DS 4630 Visualization — Final cheat sheet</span><span style="font-weight:400">TAziz322 · made with Study Daily</span></h1>
${sorted.map(n=>`<h2>${n.t}</h2>${n.h}`).join("")}</body></html>`;
fs.writeFileSync('/home/claude/work/cheat.html',html);
