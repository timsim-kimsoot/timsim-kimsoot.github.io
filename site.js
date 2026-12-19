// Draws the pages from games.js. You shouldn't need to edit this.
const page = document.getElementById("page");
const LOCAL = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
let guide = LOCAL;

// Add ?lang=th or ?lang=en to the address to send someone a link in that language
let lang = new URLSearchParams(location.search).get("lang") || navigator.language;
lang = lang.startsWith("th") ? "th" : "en";
const TH = {
  "Contact": "ติดต่อ", "Say hello": "ทักทายกันได้", "Résumé": "Resume",
  "Games": "เกม", "Skills": "ทักษะ", "More games": "เกมอื่น ๆ", "Back to more games": "กลับไปดูเกมอื่น ๆ", "Back to other skills": "กลับไปดูทักษะอื่น ๆ", "Roblox games": "เกม Roblox", "See how I made it": "ดูเบื้องหลังการทำ",
  "Other skills": "ทักษะอื่น ๆ", "On this page": "ในหน้านี้",
  "What I owned": "ส่วนที่รับผิดชอบ", "What my teammates made": "ส่วนที่เพื่อนร่วมทีมทำ", "Play it": "ลองเล่น", "Start": "เริ่ม",
  "Best on a computer. The first load can take a minute.": "เล่นบนคอมพิวเตอร์ดีที่สุด โหลดครั้งแรกอาจใช้เวลาราวหนึ่งนาที",
  "Design goal": "เป้าหมายการออกแบบ", "Core loop": "วงจรการเล่นหลัก", "Problems worth explaining": "ปัญหาที่น่าเล่าให้ฟัง", "A problem worth explaining": "ปัญหาที่น่าเล่าให้ฟัง",
  "Credits": "Credits", "All games": "เกมทั้งหมด", "Next": "ถัดไป", "See the results": "ดูผลรางวัล", "Trophy": "ถ้วยรางวัล", "gameplay, no sound": "วิดีโอ gameplay ไม่มีเสียง",
  "Yes": "ใช่", "No": "ไม่", "First version": "Version แรก", "Now": "ตอนนี้",
  "Role": "หน้าที่", "Team": "ทีม", "Time": "ระยะเวลา", "Made with": "สร้างด้วย", "Plays on": "เล่นบน", "Make the cheese jump": "ให้ชีสกระโดด", "Make the character jump": "ให้ตัวละครกระโดด",
};
const w = s => lang === "th" ? TH[s] ?? s : s;
const pick = v => Array.isArray(v) ? v.map(pick) : v && typeof v === "object"
  ? "en" in v ? (lang === "th" && v.th) || v.en : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x)])) : v;
const noThai = v => v && typeof v === "object" ? "en" in v ? +(!!v.en && !v.th) : Object.values(v).reduce((n, x) => n + noThai(x), 0) : 0;
let me, games;

const TIPS = {
  line: ["One sentence about the game", "What you play as, what you do, and what makes it different. Keep it under 25 words."],
  job: ["Your job in one sentence", "“I did the … on a team of …” Say it before anyone has to ask."],
  cover: ["Cover picture", "One clear moment of play, 16:9, no menus. Visitors can't see this game until it has one."],
  clip: ["Home page loop (optional)", "3 to 10 seconds of your best moment, no sound, under 5 MB."],
  reel: ["Gameplay video", "20 to 50 seconds. Best moment first, no logo intro, no menus. An MP4 under 25 MB or a YouTube link."],
  facts: ["Facts still empty", "Role, Team (how many people), Time (months, or days for a jam), Made with."],
  owned: ["What I owned", "3 to 5 things you made yourself. Use a number where you can: scripts, levels, enemies, days."],
  team: ["What my teammates made", "List what the others did. Being honest here makes the rest easier to believe."],
  logo: ["Game logo (optional)", "A transparent PNG. Without one, the game's name is written in the site font."],
  mascot: ["Character (optional)", "A transparent PNG of one character. It stands on the splash instead of the cheese."],
  goal: ["Design goal (optional)", "What should the player feel, or keep deciding? One or two sentences."],
  loop: ["Core loop (optional)", "3 to 5 short steps that repeat, like Explore, Catch, Fight, Grow."],
  cases: ["Something you are proud of", "One idea per section: a system, a shader, a boss, the sound. Its <code>name</code> is the skill it shows, from the <code>SKILL</code> list at the top of games.js. Give it 2 to 4 wins and one clip. Each win is a number, what you did and what it changed, then how. Example: “9. Stopped all nine water surfaces from simulating at once. I patched the engine to freeze waves outside the current room.”"],
  problems: ["A problem you solved (optional)", "What went wrong, why, and what you changed. 3 or 4 sentences. This is the part interviewers ask about."],
  points: ["What to say about it", "2 or 3 short points: the skill, a title, one or two sentences and a picture."],
  credits: ["Credits", "Teammates, music, sound effects, asset packs, tutorials you built on, AI tools."],
  play: ["Playable build (optional)", "Put the itch.io link in <code>links</code>. Or paste the itch.io embed code here (Edit game, Distribute, Embed) to play it inside the page."],
  award: ["Award or event (optional)", "Award name, event, who gave it, and a link that proves it."],
};
const OPTIONAL = ["problems", "clip", "logo", "mascot", "goal", "loop", "play", "award"];
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const solo = g => /solo|คนเดียว/i.test(g.facts?.Team || "");
const isEmpty = v => !v || (Array.isArray(v) && !v.length);
const SMALL = ["line", "cover", "reel", "facts", "points", "credits", "play"];
const missing = g => Object.keys(TIPS).filter(k => g.big ? k !== "points" : (g.roblox ? SMALL.slice(0, 4) : SMALL).includes(k)).filter(k =>
  k === "facts" ? Object.values(g.facts || {}).some(v => !v)
  : k === "owned" ? isEmpty(g.owned) && !g.cases?.length
  : k === "team" ? isEmpty(g.team) && !solo(g)
  : k === "play" ? isEmpty(g.play) && isEmpty(g.links)
  : k === "goal" || k === "loop" ? isEmpty(g[k]) && !g.cases?.some(c => c.flow)
  : k === "points" ? !g.points?.some(p => p[2])
  : isEmpty(g[k]));
const todo = g => missing(g).filter(k => !OPTIONAL.includes(k));
const shown = () => games.filter(g => g.id !== "template" && (guide || g.cover));

const tip = (title, text) => guide ? `<div class="tip"><b>${title}</b><p>${text}</p></div>` : "";
const need = (g, k) => missing(g).includes(k) ? tip(`${TIPS[k][0]} <code>${k}</code>`, TIPS[k][1]) : "";
const src = (g, f) => /^https?:/.test(f) ? f : `media/${g.id}/${f}`;
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const list = a => `<ul>${a.map(s => `<li>${s}</li>`).join("")}</ul>`;
const theme = (g, more = "") => `class="theme ${g.id} ${more}" style="--c:${g.color}"`;

function media(g, { file, poster, caption = "" }, hero) {
  const yt = file.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  const body = yt ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${g.title} video" allowfullscreen></iframe>`
    : /\.(mp4|webm)$/i.test(file) ? `<video src="${src(g, file)}" ${poster ? `poster="${src(g, poster)}"` : ""} muted loop playsinline ${hero === "quiet" ? "" : "controls"} preload="metadata" aria-label="${esc(caption || `${g.title} ${w("gameplay, no sound")}`)}"></video>`
    : `<img src="${src(g, file)}" alt="${esc(caption || `${g.title} gameplay`)}" loading="lazy">`;
  return hero ? body : `<figure>${body}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}

const name = g => g.logo ? `<img class="wordmark" src="${src(g, g.logo)}" alt="${g.title}">` : g.title;

// The character can change for each game, the splash stays
const mascot = g => `<button class="mascot" type="button" aria-label="${w(g?.mascot ? "Make the character jump" : "Make the cheese jump")}"><svg viewBox="0 0 425 241" aria-hidden="true">${SPLASH}<g class="body">${g?.mascot
  ? `<image href="${src(g, g.mascot)}" x="70" y="-84" width="285" height="280" preserveAspectRatio="xMidYMax meet"/>` : CHEESE}</g></svg></button>`;

function hop(el) {
  if (calm.matches || el.querySelector(".body").getAnimations().length) return;
  const time = { duration: 760, easing: "ease-out" };
  el.querySelector(".body").animate([
    { transform: "none" },
    { transform: "scale(1.1,.84)", offset: .16 },
    { transform: "translateY(-60px) scale(.95,1.07)", offset: .46 },
    { transform: "scale(1.13,.82)", offset: .7 },
    { transform: "scale(.98,1.04)", offset: .86 },
    { transform: "none" }], time);
  el.querySelector(".splash").animate([
    { transform: "none" },
    { transform: "none", offset: .64 },
    { transform: "scale(1.08,1.2)", offset: .76 },
    { transform: "none" }], time);
}

const nav = () => `<nav class="top" aria-label="Main"><span><a href="#games">${w("Games")}</a><a href="#skills">${w("Skills")}</a><a href="#contact">${w("Contact")}</a></span>
  <div class="lang" role="group" aria-label="ภาษา / Language">${[["th", "ไทย"], ["en", "ENG"]].map(([l, n]) =>
    `<button type="button" lang="${l}" aria-pressed="${l === lang}">${n}</button>`).join("")}</div></nav>`;

const picture = g => g.clip ? media(g, { file: g.clip, poster: g.cover }, "quiet")
  : g.cover ? media(g, { file: g.cover }, "quiet")
  : `<div class="blank">${need(g, "cover")}</div>`;

const feature = g => `<article ${theme(g)}><div class="feature">
  <a class="pic" href="#${g.id}" tabindex="-1" aria-hidden="true">${picture(g)}</a>
  <div class="copy"><h3>${name(g)}</h3>${status(g)}
    ${g.award ? `<p class="prize">${g.award.title}, ${g.award.event}</p>` : ""}
    <p>${g.line || tip(...TIPS.line)}</p>
    ${role(g)}
    <p class="small meta">${[g.facts["Made with"]?.split(",")[0], g.facts.Team, g.facts.Time].filter(Boolean).map(x => `<span>${x}</span>`).join("")}</p>
    <a class="pill" href="#${g.id}">${w("See how I made it")}</a></div></div></article>`;

const status = g => g.status ? `<p class="status">${g.status}</p>` : "";
const role = g => g.facts.Role ? `<p class="role">${g.facts.Role}</p>` : "";
const card = g => `<a ${theme(g)} href="#${g.id}"><div class="card"><div class="pic">${picture(g)}</div>
  <h3>${g.title}</h3>${role(g)}<p>${g.line}</p></div></a>`;

// "More games": the list, or one small game in its place
const more = g => {
  const small = shown().filter(x => !x.big && !x.roblox);
  if (!g) return small.length ? `<section><h2>${w("More games")}</h2><div class="cards">${small.map(card).join("")}</div></section>` : "";
  const still = g.cover ? media(g, { file: g.cover }, "quiet") : `<div class="blank">${need(g, "reel")}${need(g, "cover")}</div>`;
  return `<section ${theme(g, "mini")}><a class="pill return" href="#more">← ${w("Back to more games")}</a>
  <div class="mini-in">${g.reel ? media(g, { file: g.reel, poster: g.cover }, "reel") : still}
    <div><h2 tabindex="-1">${name(g)}</h2><p class="lead">${g.line}</p>${need(g, "line")}
      <p class="small meta">${Object.values(g.facts).filter(Boolean).map(x => `<span>${x}</span>`).join("")}</p>${need(g, "facts")}${pills(g.links)}${need(g, "play")}</div></div>
  <div class="points">${g.points.map(([skill, title, text, pic]) => `<div>${pic ? `<img src="${src(g, pic)}" alt="" loading="lazy">` : ""}<p class="shows">${skill}</p><h3>${title}</h3><p>${text}</p></div>`).join("")}</div>${need(g, "points")}
  ${g.credits.map(p => `<p class="small">${p}</p>`).join("")}${need(g, "credits")}</section>`;
};

// Big games that aren't finished, two to a row
const wip = () => {
  const all = shown().filter(g => g.status);
  return all.length ? `<div class="pair">${all.map(feature).join("")}</div>` : "";
};

// The black Roblox bar, it opens to show every Roblox game
const tile = g => `<div ${theme(g)}><div class="pic">${media(g, { file: g.reel || g.cover, poster: g.cover }, "quiet")}</div>
  <h3>${g.title}</h3><p>${g.line}</p><p class="meta">${Object.values(g.facts).filter(Boolean).map(x => `<span>${x}</span>`).join("")}</p>${pills(g.links)}</div>`;

const roblox = open => {
  const all = shown().filter(g => g.roblox);
  return all.length ? `<details id="to-roblox" class="drop" ${open ? "open" : ""}><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.926 23.998 0 18.892 5.075.002 24 5.108ZM15.348 10.09l-5.282-1.453-1.414 5.273 5.282 1.453z"/></svg><span>${w("Roblox games")}</span></summary>
    <p class="lead">${me.roblox}</p>${all.filter(g => g.big).map(feature).join("")}<section><div class="cards">${all.filter(g => !g.big).map(tile).join("")}</div>${me.robloxLink ? `<p class="more">${me.robloxMore} <a href="${me.robloxLink}">${me.robloxLink.replace("https://", "")}</a></p>` : ""}</section></details>` : "";
};

// A skill with work opens it in place of the list, like a small game does in "More games"
const named = k => k.work ? `<a class="open" href="#${k.id}">${k.name}</a>` : k.name;
const shot = (k, p, [file, caption]) => `<figure>${media({ id: k.id, title: p.title }, { file, caption: `${p.title}, ${caption}` }, "quiet")}<figcaption>${caption}</figcaption></figure>`;
const work = k => `<a class="pill return" href="#skills">← ${w("Back to other skills")}</a><h2 tabindex="-1">${k.name}</h2>${k.intro ? `<p class="lead">${k.intro}</p>` : ""}
  <div class="pieces">${k.work.map(p => `<div class="piece${p.square ? " square" : ""}"><h3>${p.title}</h3><p>${p.line}</p><p class="meta">${(p.meta || []).map(x => `<span>${x}</span>`).join("")}</p>
    ${p.rows.map(r => `<div class="shots" style="--n:${r.length}">${r.map(x => shot(k, p, x)).join("")}</div>`).join("")}</div>`).join("")}</div>`;

const skills = open => {
  if (open) return work(open);
  const all = me.skills.filter(k => guide || k.work || k.proof || k.pics?.length);
  const proven = all.filter(k => k.proof || k.pics?.length), plain = all.filter(k => !proven.includes(k));
  return `<h2>${w("Other skills")}</h2>${proven.map(skill).join("")}
    ${plain.length ? `<ul class="names">${plain.map(k => `<li>${named(k)}</li>`).join("")}</ul>` : ""}
    ${plain.length ? tip("Say more about a skill", "Give it a <code>proof</code> sentence or a picture in <code>pics</code> and it gets its own line. Files go in <code>media/skills/</code>. Visitors only see skills that have one, or <code>work</code>.") : ""}`;
};

const skill = k => `<div class="skill"><b>${named(k)}</b><div>${k.proof ? `<p>${k.proof}</p>` : ""}${k.pics?.length
  ? `<div class="pics">${k.pics.map(f => media({ id: "skills", title: k.name }, { file: f }, "quiet")).join("")}</div>` : ""}</div></div>`;

function home(small, dropped, open) {
  const big = shown().filter(g => g.big && !g.roblox && !g.status);
  return `<header class="hello drip">${nav()}
    <div class="hello-in"><div><h1>${me.role}</h1><p>${me.intro}</p></div>${mascot()}</div></header>
  <main><h2 class="sr" id="to-games">${w("Games")}</h2>${big.map(feature).join("")}
  ${wip()}
  ${roblox(dropped)}
  <div id="to-more">${more(small)}</div>
  <section id="to-skills" class="skills">${skills(open)}</section>
  <section id="to-contact" class="contact rise"><div class="me">
    ${me.photo ? `<img src="media/${me.photo}" alt="${me.person || me.name}">` : tip("Your picture", "A clear, friendly one. Put it in <code>media</code> and its file name in <code>photo</code>.")}
    <div><h2>${me.person || w("Say hello")}</h2>${me.person ? "" : tip("Your name", "The name employers should see. Goes in <code>person</code>.")}
      ${me.about ? `<p>${me.about}</p>` : tip("About you", "2 or 3 sentences: what you study, what you like making, and the job or internship you want. Goes in <code>about</code>.")}
      ${me.email ? `<p class="mail">${me.email}</p>` : ""}${me.resume ? `<p class="links"><a class="pill" href="media/${me.resume}">${w("Résumé")}</a></p>` : ""}
      ${me.resume ? "" : tip("Résumé", "A PDF in <code>media</code>, its file name in <code>resume</code>. Anyone can open it, so leave out your home address and student ID.")}${me.email ? "" : tip("Email", "The address you want employers to use. Goes in <code>email</code>.")}
      <p class="links">${me.links.map(([n, u]) => `<a href="${u}">${n}</a>`).join("")}</p>${me.links.length < 3 ? tip("More links", "LinkedIn is the one employers look for. Add it to <code>links</code>.") : ""}
      ${me.why ? `<p class="small">${me.why}</p>` : ""}</div></div></section></main>`;
}

const pills = a => a?.length ? `<p class="links">${a.map(([n, u]) => `<a class="pill" href="${u}">${n}</a>`).join("")}</p>` : "";

// { do } is a step, { ask, yes or no } is a question with a side trip, { end } is the goal
const flow = f => `<div class="flowbox"><h3>${f.title}</h3><ol class="flow" style="--n:${f.steps.length}">${f.steps.map((s, i) => {
  const side = s.yes ? "Yes" : "No", on = s.ask ? w(s.yes ? "No" : "Yes") : "";
  return `<li style="--i:${i + 1}" class="${s.ask ? "ask" : s.end ? "end-step" : ""}"><span class="node">${s.do || s.ask || s.end}</span>${s.ask
    ? `<i class="trip">${w(side)}</i><span class="side">${s.yes || s.no}</span>` : ""}${i < f.steps.length - 1 ? `<i class="go">${on}</i>` : ""}</li>`; }).join("")}
  <li class="back"><span>${f.back}</span></li></ol>${f.note ? `<p>${f.note}</p>` : ""}</div>`;

// One message, cut into the parts it holds
const packet = p => `<div class="flowbox"><h3>${p.title}</h3><ol class="packet">${p.fields.map(([what, code, size]) =>
  `<li><b>${what}</b><code>${code.split(", ").map(f => f.replace(/ (.+)/, " <i>$1</i>")).join("")}</code>${size ? `<span>${size}</span>` : ""}</li>`).join("")}${p.next ? `<li class="next">${p.next}</li>` : ""}</ol>${p.note ? `<p>${p.note}</p>` : ""}</div>`;

const changes = c => `<table class="changes"><thead><tr><td></td>${c.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${c.rows.map(([n, a, b]) =>
  `<tr><th scope="row">${n}</th><td data-l="${c.head[0]}">${a}</td><td data-l="${c.head[1]}">${b}</td></tr>`).join("")}</tbody></table>`;

const versus = (g, v) => `<div class="versus">${v.map(([title, old, now, text]) => `<div><h3>${title}</h3>${[["First version", old], ["Now", now]].map(([l, m]) =>
  `<figure><figcaption>${w(l)}</figcaption>${media(g, { ...m, caption: `${title}, ${w(l)}` }, "pair")}</figure>`).join("")}<p>${text}</p></div>`).join("")}</div>`;

function section(g, c) {
  const wins = c.wins ? `<ul class="wins">${c.wins.map(([n, what, how]) =>
    `<li><b class="${/\p{L}{7}/u.test(n) ? "longer" : String(n).replace(/\p{M}/gu, "").length > 4 ? "long" : ""}">${n}</b><div><strong>${what}</strong>${how}</div></li>`).join("")}</ul>` : "";
  const bars = c.bars ? `<div><h3>${c.bars.title}</h3><div class="bars">${c.bars.items.map(([n, v]) =>
    `<div>${n}<span><i style="width:${v / c.bars.max * 100}%">${v}</i></span></div>`).join("")}</div></div><p>${c.bars.note || ""}</p>` : "";
  const code = c.code ? `<figure><pre><code>${esc(c.code.text)}</code></pre><figcaption>${c.code.caption || ""}</figcaption></figure>` : "";
  const beside = bars + (c.media || []).map(m => media(g, m)).join("") + code, aside = beside && `<aside>${beside}</aside>`;
  const gallery = c.gallery ? `<div class="grow">${c.gallery.map(([f, t, p]) =>
    `<figure><img src="${src(g, f)}" alt="${t}" loading="lazy"><h3>${t}</h3><p>${p}</p></figure>`).join("")}</div>` : "";
  const words = wins + (c.changes ? changes(c.changes) : "");
  const head = `<p class="shows">${c.name}</p><h2>${c.title}</h2>${c.intro ? `<p class="lead">${c.intro}</p>` : ""}`;
  if (c.slim && !c.flow) return `<section id="to-${c.id}" class="${c.look || "plain"}"><div class="case slim${c.snug ? " snug" : ""}"><div>${head}${wins}</div>${aside}</div>${c.packet ? packet(c.packet) : ""}</section>`;
  return `<section id="to-${c.id}" class="${c.look || "plain"}">${head}${gallery}${c.flow ? flow(c.flow) : ""}${c.packet ? packet(c.packet) : ""}${c.versus ? versus(g, c.versus) : ""}
    ${words || aside ? `<div class="case${c.slim ? " slim" : ""}${c.gallery ? " far" : ""}${c.changes ? " wide" : ""}${words && aside ? "" : " alone"}">${c.mediaFirst ? aside + words : words + aside}</div>` : ""}${pills(c.links)}</section>`;
}

function game(g) {
  const all = shown().filter(x => x.big), next = all[(all.indexOf(g) + 1) % all.length];
  const embed = g.play?.match(/src="([^"]+)"/)?.[1] ?? g.play;
  return `<div ${theme(g)}><header class="deep drip">${nav()}<div class="hero"><div>
      <h1>${name(g)}</h1>${status(g)}
      ${g.award ? `<p class="prize">${g.award.title}, ${g.award.event}</p>` : ""}
      <p>${g.line}</p>${need(g, "line")}${g.job ? `<p class="small">${g.job}</p>` : need(g, "job")}
      ${g.cases?.length > 1 ? `<nav aria-label="${w("On this page")}">${g.cases.filter((c, i, all) => all.findIndex(x => x.name === c.name) === i).map(c => `<a href="#${g.id}/${c.id}">${c.name}</a>`).join("")}</nav>` : ""}
      ${pills(g.links)}</div>
    ${g.reel ? media(g, { file: g.reel, poster: g.poster || g.cover }, "reel") : `<div class="blank">${need(g, "reel")}${need(g, "cover")}</div>`}</div></header>
  <main>
  ${g.award ? `<section class="award light"><img src="${src(g, g.award.image)}" alt="${w("Trophy")}: ${g.award.title}, ${g.award.event}">
    <div><h2>${g.award.title}</h2><p class="event">${g.award.event}</p><p>${g.award.text}</p>${g.award.link ? `<p><a href="${g.award.link}">${g.award.linkText || w("See the results")}</a></p>` : tip("Your award link", "Paste it in <code>award</code>, <code>link</code>.")}</div>${mascot(g)}</section>` : ""}
  <section><dl class="facts">${Object.entries(g.facts).filter(([, v]) => v).map(([k, v]) => `<div><dt>${w(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>${need(g, "facts")}
    ${g.owned?.length || g.team?.length || need(g, "owned") || need(g, "team") ? `<div class="own"><div>${g.owned?.length ? `<h2>${w("What I owned")}</h2>${list(g.owned)}` : need(g, "owned")}</div>
    <div>${g.team?.length ? `<h2>${w("What my teammates made")}</h2>${list(g.team)}` : need(g, "team")}</div></div>` : ""}</section>
  ${g.play ? `<section><h2>${w("Play it")}</h2><div class="player"><button class="pill" data-play="${embed}">${w("Start")} ${g.title}</button><p class="small">${w("Best on a computer. The first load can take a minute.")}</p></div></section>` : ""}
  ${g.goal || g.loop?.length ? `<section class="mid"><div class="own flat"><div>${g.goal ? `<h2>${w("Design goal")}</h2><p>${g.goal}</p>` : need(g, "goal")}</div>
    <div>${g.loop?.length ? `<h2>${w("Core loop")}</h2><ol class="loop">${g.loop.map(s => `<li>${s}</li>`).join("")}</ol>` : need(g, "loop")}</div></div></section>` : ""}
  ${(g.cases || []).map(c => section(g, c)).join("")}${guide && !g.cases?.length ? `<section class="deep">${need(g, "cases")}</section>` : ""}
  ${g.problems?.length ? `<section class="deep"><h2>${w(g.problems.length > 1 ? "Problems worth explaining" : "A problem worth explaining")}</h2><div class="fix">${g.problems.map(([t, p]) => `<div><h3>${t}</h3><p>${p}</p></div>`).join("")}</div></section>` : ""}
  ${g.credits?.length ? `<section><h2>${w("Credits")}</h2>${g.people?.length ? `<ul class="people">${g.people.map(([n, r, u]) =>
    `<li><h3>${n}</h3><p>${r}</p>${u ? `<a href="${u}" aria-label="${w("Contact")}: ${n}">${w("Contact")}</a>` : ""}</li>`).join("")}</ul>` : ""}<div class="split">${g.credits.map(p => `<p>${p}</p>`).join("")}</div></section>` : guide ? `<section>${need(g, "credits")}</section>` : ""}
  ${guide && missing(g).some(k => OPTIONAL.includes(k)) ? `<section class="extras">${["problems", "logo", "mascot", "play", "award", ...(g.goal || g.loop?.length ? [] : ["goal", "loop"]), "clip"].map(k => need(g, k)).join("")}</section>` : ""}
  <section class="end light rise">${mascot(g)}<a href="#${g.roblox ? "roblox" : "games"}">${w(g.roblox ? "Roblox games" : "All games")}</a>${next !== g ? `<a href="#${next.id}">${w("Next")}: ${next.title}</a>` : ""}</section></main></div>`;
}

const checklist = () => `<header class="hello drip">${nav()}</header><main><section class="check"><h1>What to put in</h1>
  <p>Open <code>games.js</code>, find the game, and fill the field named on the left. Start with the cover and the video: they matter most.</p>
  <p>New game? Copy the empty block at the bottom of <code>games.js</code>. <a href="#template">See the empty page</a></p>
  ${noThai(ME) ? `<p>Home page texts with no Thai yet: ${noThai(ME)}.</p>` : ""}
  ${games.filter(g => g.id !== "template").map(g => { const t = todo(g), thai = noThai(GAMES.find(x => x.id === g.id)), extra = missing(g).filter(k => OPTIONAL.includes(k)); return `<article><h2><a href="#${g.id}">${g.title}</a></h2>
    <p class="small">${g.cover ? "Visitors can see it." : "Hidden from visitors until it has a cover."} ${t.length ? `${t.length} things to add.` : "All the main parts are in."}${thai ? ` Texts with no Thai yet: ${thai}.` : ""}</p>
    ${t.length ? `<dl>${t.map(k => `<div><dt><code>${k}</code></dt><dd>${TIPS[k][1]}</dd></div>`).join("")}</dl>` : ""}
    ${extra.length ? `<p class="small">Optional: ${extra.map(k => `<code>${k}</code>`).join(" ")}</p>` : ""}</article>`; }).join("")}</section></main>`;

const bar = () => LOCAL ? `<div class="bar"><span>Only you see this bar.</span><a href="#guide">What to put in</a><button>${guide ? "See it like a visitor" : "Show the guide"}</button></div>` : "";

const onScreen = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }, { threshold: .4 });

const watch = el => { if (!calm.matches) el.querySelectorAll("video").forEach(v => onScreen.observe(v)); };

// Visitor numbers on GoatCounter, off while ME.stats is empty. Your own computer is never counted.
const ROBLOX = ["/roblox", "Roblox games"];
let seen, counted;
function count([path, title] = seen) {
  seen = [path, title];
  if (path === counted || !window.goatcounter?.count) return;
  counted = path;
  goatcounter.count({ path, title });
}

function startCounting() {
  if (LOCAL || !ME.stats) return;
  window.goatcounter = { no_onload: true };
  const s = document.createElement("script");
  s.dataset.goatcounter = `https://${ME.stats}.goatcounter.com/count`;
  s.crossOrigin = "anonymous";
  s.integrity = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";
  s.onload = () => count();
  s.src = "https://gc.zgo.at/count.v5.js";
  document.head.append(s);
}

// Put new content in one part of the home page, without drawing the whole page again
function swap(id, html, focus) {
  const box = document.getElementById(id);
  box.querySelectorAll("video").forEach(v => onScreen.unobserve(v));
  box.innerHTML = html;
  watch(box);
  if (focus) box.querySelector(focus)?.focus({ preventScroll: true });
}

function show(event) {
  const [id, part] = (location.hash.slice(1) || "home").split("/");
  me = pick(ME); games = pick(GAMES);
  const g = (guide ? games : shown()).find(x => x.id === id);
  const small = g && !g.big && !g.roblox ? g : null, inRoblox = id === "roblox" || g?.roblox && !g.big;
  const sk = me.skills.find(k => k.work && k.id === id);
  const key = g?.big ? id : id === "guide" && guide ? "guide" : "home";
  if (page.dataset.key !== key || !event) {
    onScreen.disconnect();
    page.innerHTML = (g?.big ? game(g) : key === "guide" ? checklist() : home(small, inRoblox || page.querySelector(".drop")?.open, sk)) + bar();
    page.dataset.key = key;
    document.documentElement.lang = lang;
    watch(page);
    page.querySelectorAll(".mascot").forEach(m => ["click", "pointerenter"].forEach(e => m.addEventListener(e, () => hop(m))));
    if (key === "home") hop(page.querySelector(".mascot"));
    // Remember in the address that the bar is open, so the back button returns to it
    page.querySelector(".drop summary")?.addEventListener("click", e => {
      const open = !e.currentTarget.parentElement.open;
      history.replaceState(null, "", open ? "#roblox" : "#games");
      if (open) count(ROBLOX);
    });
    page.querySelector("[data-play]")?.addEventListener("click", e => {
      e.target.parentElement.innerHTML = `<iframe src="${e.target.dataset.play}" title="${g.title}" allow="autoplay; fullscreen; gamepad" allowfullscreen></iframe>`;
    });
    page.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
      if (b.lang === lang) return;
      const y = scrollY;
      lang = b.lang;
      history.replaceState(null, "", `?lang=${lang}${location.hash}`);
      show();
      page.querySelector(".lang [aria-pressed=true]").focus({ preventScroll: true });
      scrollTo({ top: y, behavior: "instant" });
    }));
    page.querySelector(".bar button")?.addEventListener("click", () => { guide = !guide; show(); });
  } else if (key === "home") {
    if (page.dataset.open !== (small?.id ?? "")) swap("to-more", more(small), !sk && "h2[tabindex], .cards a");
    if (page.dataset.skill !== (sk?.id ?? "")) swap("to-skills", skills(sk), !small && "h2[tabindex], .open");
  }
  page.dataset.open = small?.id ?? "";
  page.dataset.skill = sk?.id ?? "";
  if (inRoblox) page.querySelector(".drop").open = true;
  document.title = g ? `${g.title} | ${me.name}` : `${me.name} | ${me.role}`;
  const target = document.getElementById(`to-${small ? "more" : sk ? "skills" : inRoblox ? "roblox" : g ? part : id}`);
  // Logos push the page down when they load, so wait for them before scrolling
  if (target) Promise.allSettled([...page.querySelectorAll(".wordmark")].map(i => i.decode())).then(() => target.scrollIntoView());
  else if (event) scrollTo(0, 0);
  count(g ? [`/${g.id}`, g.title] : sk ? [`/${sk.id}`, ME.skills.find(k => k.id === sk.id).name.en] : inRoblox ? ROBLOX : ["/", "Home"]);
}

if (typeof GAMES === "undefined") page.innerHTML = `<p class="oops">games.js has a typing mistake, often a missing comma or quote. Press F12 and open Console to see the line number.</p>`;
else { addEventListener("hashchange", show); show(); startCounting(); }
