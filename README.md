# PASINDU SERVICE 💎 — GitHub Pages site එක

මේ files ටික පරණ repo එකටම (`signalapp65-max/pasindu-video-hub`) දැම්මම
අලුත් site එක පරණ link එකෙන්ම වැඩ කරනවා:
https://signalapp65-max.github.io/pasindu-video-hub/

## Files
- `index.html` — Main Dashboard (customerලාට)
- `member.html` — Member Panel (වෙනම link එක: .../member.html)
- `admin.html` — Admin Panel (වෙනම link එක: .../admin.html) — customerලාට පෙන්වන්න එපා
- `config.json` — වීඩියෝ දෙකේ විස්තරයි, links ටිකයි තියෙන්නේ මෙතන
- `style.css`, `app.js`, `admin.js`

Main/Member පිටුවල Admin/Member panel බටන් නැහැ — ඒවා admin ට විතරයි.

## දාන්න ඕන විදිහ (යාලුවාට)
1. මුලින්ම පරණ files වල backup එකක් තියාගන්න.
2. මේ files ඔක්කොම repo එකේ මුලටම (root එකට) upload කරන්න.
   පරණ `index.html` සහ `admin.html` replace වෙනවා.
3. විනාඩියක් විතර ඉඳලා site එක refresh කරලා බලන්න.

## Admin එකෙන් වීඩියෝ update කරන විදිහ
GitHub Pages කියන්නේ static hosting එකක් නිසා, admin වෙනස්කම්
customerලාට පේන්න නම් ඒවා GitHub එකටම save වෙන්න ඕන.
ඒකට token එකක් ඕන වෙනවා. එක පාරක් හදලා තියාගන්න:

1. GitHub එකට login වෙලා: Settings → Developer settings →
   Personal access tokens → Fine-grained tokens → Generate new token
2. Repository access: **Only select repositories** → `pasindu-video-hub` විතරක් තෝරන්න
3. Permissions → Repository permissions → **Contents: Read and write**
   (වෙන කිසිම permission එකක් දෙන්න එපා)
4. Expiration එකක් දාන්න (උදා: දින 90). ඉවර වුණාම අලුත් එකක් හදන්න.
5. හැදෙන token එක (`github_pat_...`) ආරක්ෂිත තැනක තියාගන්න.

Update කරද්දී:
1. `.../admin.html` එකට යන්න
2. Token එක දාලා "දැනට තියෙන විස්තර Load කරන්න" ඔබන්න
3. වීඩියෝ titles, descriptions, video/thumbnail links, contact links වෙනස් කරන්න
4. "Save කරලා Publish කරන්න" ඔබන්න
5. විනාඩියක් විතර ගිහින් main site එක refresh කරන්න

## ආරක්ෂාව — වැදගත්
- Token එක කාටවත් යවන්න එපා. WhatsApp එකෙන්වත් එවන්න එපා.
- Token එක code එකටවත්, config.json එකටවත් දාන්න එපා.
- Token එක leak වුණා කියලා හිතුණොත් GitHub එකෙන් ඒක delete කරලා අලුත් එකක් හදන්න.
- මේ token එකෙන් පුළුවන් මේ repo එකේ files වෙනස් කරන්න විතරයි —
  ඒ නිසා තමයි "Only select repositories" + Contents විතරක් දෙන්න කියන්නේ.
- වීඩියෝ links public නිසා, සල්ලි අරන් දෙන වීඩියෝ නම් ඒවා
  කාටත් copy කරන්න පුළුවන් බව මතක තියාගන්න.

## සටහන්
- හිම animation එක නත්තල් season එකට. Season එක මාරු වෙද්දී
  `app.js` එකේ `snow()` එක වෙනස් කරන්න/අයින් කරන්න පුළුවන්.
- Video link එකට YouTube link එකක්, embed link එකක්, හරි mp4 link එකක් දාන්න පුළුවන්.
