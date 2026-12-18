let records = [], charts = {};
const palette = ["#7967d8","#35a99a","#5b8edb","#e4a34d","#d8799d","#8c9aaf"];
const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
const number = n => new Intl.NumberFormat("en-US").format(n);
const monthLabel = s => new Date(s+"-01T00:00:00").toLocaleDateString("en-US",{month:"short",year:"2-digit"});
async function init(){
  const meta = await fetch("/api/meta").then(r=>r.json());
  meta.regions.forEach(v=>$("regionFilter").add(new Option(v,v)));
  meta.categories.forEach(v=>$("categoryFilter").add(new Option(v,v)));
  $("startFilter").value=meta.months[0]; $("endFilter").value=meta.months[meta.months.length-1];
  $("regionFilter").addEventListener("change",loadData);
  $("categoryFilter").addEventListener("change",loadData);
  $("startFilter").addEventListener("change",loadData);
  $("endFilter").addEventListener("change",loadData);
  $("clearFilters").addEventListener("click",()=>{ $("regionFilter").value="All";$("categoryFilter").value="All";$("startFilter").value=meta.months[0];$("endFilter").value=meta.months[meta.months.length-1];loadData();});
  $("resetBtn").addEventListener("click",()=>$("clearFilters").click());
  $("tableSearch").addEventListener("input",renderTable);
  $("exportBtn").addEventListener("click",exportCSV);
  await loadData();
}
async function loadData(){
  const p=new URLSearchParams({region:$("regionFilter").value,category:$("categoryFilter").value,start:$("startFilter").value,end:$("endFilter").value});
  records=await fetch("/api/records?"+p).then(r=>r.json());
  updatePeriod(); renderKPIs(); renderCharts(); renderInsights(); renderTable();
}
function aggregate(key){
  const m={}; records.forEach(r=>m[r[key]]=(m[r[key]]||0)+r.revenue); return m;
}
function renderKPIs(){
  const revenue=records.reduce((s,r)=>s+r.revenue,0), orders=records.reduce((s,r)=>s+r.orders,0), customers=records.reduce((s,r)=>s+r.customers,0);
  $("revenueKpi").textContent=money(revenue); $("ordersKpi").textContent=number(orders); $("customersKpi").textContent=number(customers); $("aovKpi").textContent=money(orders?revenue/orders:0);
  $("revenueTrend").textContent="Selected view"; $("ordersTrend").textContent="Selected view";
}
function updatePeriod(){
  const a=$("startFilter").value,b=$("endFilter").value;
  $("periodText").textContent=a&&b?`${monthLabel(a)} – ${monthLabel(b)}`:"All available dates";
}
function destroyChart(k){if(charts[k])charts[k].destroy();}
function chartDefaults(){return {responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:"#172238",padding:11,titleFont:{family:"DM Sans",weight:"600"},bodyFont:{family:"DM Sans"},displayColors:true}},interaction:{intersect:false,mode:"index"}}}
function renderCharts(){
  const monthly={};records.forEach(r=>monthly[r.month]=(monthly[r.month]||0)+r.revenue);
  const months=Object.keys(monthly).sort();
  destroyChart("revenue");
  charts.revenue=new Chart($("revenueChart"),{type:"line",data:{labels:months.map(monthLabel),datasets:[{data:months.map(m=>monthly[m]),borderColor:"#7866d6",backgroundColor:"rgba(120,102,214,.10)",fill:true,tension:.36,borderWidth:2.5,pointRadius:3,pointHoverRadius:5,pointBackgroundColor:"#fff",pointBorderColor:"#7866d6"}]},options:{...chartDefaults(),scales:{x:{grid:{display:false},ticks:{color:"#9aa4b1",font:{size:9}}},y:{grid:{color:"#f0f2f6"},ticks:{color:"#9aa4b1",font:{size:9},callback:v=>"$"+(v/1000).toFixed(0)+"k"}}}}});
  const cats=aggregate("category"), catNames=Object.keys(cats).sort((a,b)=>cats[b]-cats[a]);
  destroyChart("category");
  charts.category=new Chart($("categoryChart"),{type:"doughnut",data:{labels:catNames,datasets:[{data:catNames.map(k=>cats[k]),backgroundColor:palette,borderWidth:0,hoverOffset:5}]},options:{...chartDefaults(),cutout:"70%",plugins:{...chartDefaults().plugins,tooltip:{...chartDefaults().plugins.tooltip,callbacks:{label:c=>`${c.label}: ${money(c.raw)}`}}}}});
  $("categoryLegend").innerHTML=catNames.map((k,i)=>`<span class="legend-item"><i class="legend-dot" style="background:${palette[i%palette.length]}"></i>${k}</span>`).join("");
  const regs=aggregate("region"), regNames=Object.keys(regs).sort((a,b)=>regs[b]-regs[a]);
  destroyChart("region");
  charts.region=new Chart($("regionChart"),{type:"bar",data:{labels:regNames,datasets:[{data:regNames.map(k=>regs[k]),backgroundColor:palette,borderRadius:5,maxBarThickness:34}]},options:{...chartDefaults(),scales:{x:{grid:{display:false},ticks:{color:"#8995a6",font:{size:10}}},y:{grid:{color:"#f0f2f6"},ticks:{color:"#9aa4b1",font:{size:9},callback:v=>"$"+(v/1000).toFixed(0)+"k"}}}}});
}
function renderInsights(){
  if(!records.length){$("topCategory").textContent="No data";$("topRegion").textContent="No data";$("bestMonth").textContent="No data";return;}
  const cats=aggregate("category"),regs=aggregate("region"),months={};records.forEach(r=>months[r.month]=(months[r.month]||0)+r.revenue);
  const max=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0];
  $("topCategory").textContent=max(cats)[0];$("topRegion").textContent=max(regs)[0];$("bestMonth").textContent=monthLabel(max(months)[0]);
}
function renderTable(){
  const q=$("tableSearch").value.toLowerCase();
  const filtered=records.filter(r=>(r.region+" "+r.category+" "+r.month).toLowerCase().includes(q)).sort((a,b)=>b.month.localeCompare(a.month));
  $("recordsBody").innerHTML=filtered.map(r=>`<tr><td>${monthLabel(r.month)}</td><td>${r.region}</td><td>${r.category}</td><td class="num">${money(r.revenue)}</td><td class="num">${number(r.orders)}</td><td class="num">${number(r.customers)}</td><td class="num">${number(r.units)}</td></tr>`).join("") || '<tr><td colspan="7">No records match your search.</td></tr>';
  $("recordCount").textContent=`Showing ${filtered.length} of ${records.length} records`;
}
function exportCSV(){
  const cols=["month","region","category","revenue","orders","customers","units"];
  const lines=[cols.join(","),...records.map(r=>cols.map(c=>JSON.stringify(r[c])).join(","))];
  const blob=new Blob([lines.join("\n")],{type:"text/csv"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="northstar-filtered-business-data.csv";a.click();URL.revokeObjectURL(url);
}
init();
