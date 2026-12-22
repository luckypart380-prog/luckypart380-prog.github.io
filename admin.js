"use strict";
let currentSha = null;
const $ = id => document.getElementById(id);
function status(msg){ $("status").textContent = msg; }
function apiUrl(){
  const owner = encodeURIComponent($("owner").value.trim());
  const repo = encodeURIComponent($("repo").value.trim());
  return "https://api.github.com/repos/" + owner + "/" + repo + "/contents/config.json";
}
function headers(){
  return {
    "Authorization": "Bearer " + $("token").value.trim(),
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };
}
function b64decodeUtf8(b64){
  const bin = atob(b64.replace(/\n/g, ""));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
function b64encodeUtf8(str){
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function checkUrl(label, value){
  if (!value) return "";
  let u;
  try { u = new URL(value); } catch(e){ throw new Error(label + " link එක වැරදියි: " + value); }
  if (u.protocol !== "https:") throw new Error(label + " link එක https:// වලින් පටන් ගන්න ඕන.");
  return u.href;
}
async function loadConfig(){
  if (!$("token").value.trim()){ status("මුලින්ම GitHub token එක දාන්න."); return; }
  status("Load කරනවා...");
  const branch = encodeURIComponent($("branch").value.trim() || "main");
  const r = await fetch(apiUrl() + "?ref=" + branch, {headers: headers()});
  if (!r.ok){
    status("Load කරන්න බැරි වුණා (HTTP " + r.status + ").\nToken එක, owner/repo/branch නම් හරිද බලන්න. Token එකට මේ repo එකේ Contents: Read and write permission එක තියෙන්න ඕන.");
    return;
  }
  const data = await r.json();
  currentSha = data.sha;
  const cfg = JSON.parse(b64decodeUtf8(data.content));
  const v = cfg.videos || [{}, {}];
  $("v0title").value = v[0].title || ""; $("v0desc").value = v[0].description || "";
  $("v0url").value = v[0].videoUrl || ""; $("v0thumb").value = v[0].thumbnailUrl || "";
  $("v1title").value = (v[1]||{}).title || ""; $("v1desc").value = (v[1]||{}).description || "";
  $("v1url").value = (v[1]||{}).videoUrl || ""; $("v1thumb").value = (v[1]||{}).thumbnailUrl || "";
  const c = cfg.contacts || {};
  $("cWhatsapp").value = c.whatsapp || ""; $("cYoutube").value = c.youtube || "";
  $("cTelegram").value = c.telegram || ""; $("cFacebook").value = c.facebookGroup || "";
  $("cDownload").value = cfg.appDownload || "";
  $("editForm").hidden = false;
  status("✅ Load වුණා. දැන් විස්තර වෙනස් කරලා Save කරන්න.");
}
async function saveConfig(ev){
  ev.preventDefault();
  let cfg;
  try {
    cfg = {
      siteName: "PASINDU SERVICE",
      tagline: "Welcome to our Premium Service",
      videos: [
        {title: $("v0title").value.trim(), description: $("v0desc").value.trim(),
         videoUrl: checkUrl("Video 01", $("v0url").value.trim()),
         thumbnailUrl: checkUrl("Video 01 thumbnail", $("v0thumb").value.trim())},
        {title: $("v1title").value.trim(), description: $("v1desc").value.trim(),
         videoUrl: checkUrl("Video 02", $("v1url").value.trim()),
         thumbnailUrl: checkUrl("Video 02 thumbnail", $("v1thumb").value.trim())}
      ],
      contacts: {
        whatsapp: checkUrl("WhatsApp", $("cWhatsapp").value.trim()),
        youtube: checkUrl("YouTube", $("cYoutube").value.trim()),
        telegram: checkUrl("Telegram", $("cTelegram").value.trim()),
        facebookGroup: checkUrl("Facebook Group", $("cFacebook").value.trim())
      },
      appDownload: checkUrl("Download", $("cDownload").value.trim())
    };
  } catch(e){ status("❌ " + e.message); return; }
  status("Save කරනවා...");
  $("saveBtn").disabled = true;
  try {
    const body = {
      message: "Update PASINDU SERVICE videos and links",
      content: b64encodeUtf8(JSON.stringify(cfg, null, 2) + "\n"),
      branch: $("branch").value.trim() || "main"
    };
    if (currentSha) body.sha = currentSha;
    const r = await fetch(apiUrl(), {method: "PUT", headers: {...headers(), "Content-Type": "application/json"}, body: JSON.stringify(body)});
    if (!r.ok){
      const t = await r.text();
      status("❌ Save කරන්න බැරි වුණා (HTTP " + r.status + ").\n" + t.slice(0, 300) + "\n\nආයෙත් Load කරලා උත්සාහ කරන්න.");
      return;
    }
    const data = await r.json();
    currentSha = data.content && data.content.sha;
    status("✅ Save වුණා! GitHub Pages එක update වෙන්න විනාඩියක් විතර ගිහින්, site එක refresh කරලා බලන්න.");
  } finally { $("saveBtn").disabled = false; }
}
$("loadBtn").addEventListener("click", () => loadConfig().catch(e => status("❌ " + e.message)));
$("editForm").addEventListener("submit", saveConfig);
