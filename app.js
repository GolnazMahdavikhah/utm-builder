// UTM link builder + simple new-client-by-channel tracker (localStorage only).
const $ = id => document.getElementById(id);
const CHANNELS = ["instagram","facebook","google_business_profile","newsletter","tiktok","referral","walk-in","other"];
const slug = s => s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

$("source").addEventListener("change", () => { $("otherWrap").hidden = $("source").value !== "other"; });

$("utmForm").addEventListener("submit", e => {
  e.preventDefault();
  let url;
  try { url = new URL($("url").value.trim()); } catch { alert("Please enter a full URL, starting with https://"); return; }
  const source = $("source").value === "other" ? slug($("other").value) || "other" : $("source").value;
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", $("medium").value);
  url.searchParams.set("utm_campaign", slug($("campaign").value));
  const content = slug($("content").value);
  if (content) url.searchParams.set("utm_content", content); else url.searchParams.delete("utm_content");
  const link = url.toString();
  $("link").textContent = link;
  $("qr").href = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(link);
  $("result").hidden = false;
  const hist = JSON.parse(localStorage.getItem("utmHistory") || "[]");
  hist.unshift(link); localStorage.setItem("utmHistory", JSON.stringify(hist.slice(0,10)));
  renderHistory();
});

$("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("link").textContent);
  $("copy").textContent = "Copied!"; setTimeout(() => $("copy").textContent = "Copy", 1500);
});

CHANNELS.forEach(c => $("leadSource").add(new Option(c.replace(/_/g," "), c)));
const getLeads = () => JSON.parse(localStorage.getItem("leadsByChannel") || "{}");

$("leadForm").addEventListener("submit", e => {
  e.preventDefault();
  const leads = getLeads(), c = $("leadSource").value;
  leads[c] = (leads[c] || 0) + 1;
  localStorage.setItem("leadsByChannel", JSON.stringify(leads));
  renderChart();
});

function renderChart() {
  const leads = getLeads(), max = Math.max(1, ...Object.values(leads));
  const rows = Object.entries(leads).sort((a,b) => b[1]-a[1]);
  $("chart").innerHTML = rows.length ? rows.map(([c,n]) =>
    `<div class="bar"><span>${c.replace(/_/g," ")}</span><div style="width:${n/max*100}%"></div><b>${n}</b></div>`).join("")
    : '<p class="hint">No clients logged yet.</p>';
}
function renderHistory() {
  const hist = JSON.parse(localStorage.getItem("utmHistory") || "[]");
  $("history").replaceChildren(...hist.map(h => Object.assign(document.createElement("li"), { textContent: h })));
}

$("csv").addEventListener("click", () => {
  const csv = "channel,new_clients\n" + Object.entries(getLeads()).map(r => r.join(",")).join("\n");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([csv],{type:"text/csv"})), download: "new-clients-by-channel.csv" });
  a.click();
});
$("reset").addEventListener("click", () => { if (confirm("Delete all logged clients?")) { localStorage.removeItem("leadsByChannel"); renderChart(); } });

renderChart(); renderHistory();
