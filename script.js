"use strict";
const archive = document.querySelector("#archive-content");
const categories = {"characters":"Characters","lands":"Lands","events":"Events","devils":"Devils","devil-hosts":"Devil Hosts"};
const key = "jack-clover-progress-v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch {}
// Only a contiguous sequence of mastered chapters is accepted.
let mastered = [];
for (const chapter of journey) {
  if (!Array.isArray(saved.mastered) || !saved.mastered.includes(chapter.id)) break;
  mastered.push(chapter.id);
}
let effects = typeof saved.effects === "boolean" ? saved.effects : !matchMedia("(prefers-reduced-motion: reduce)").matches;
let storageOK = true;
const $ = selector => document.querySelector(selector);
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function btn(text, className, onClick) {
  const node = el("button", className, text);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}
function persist() {
  try { localStorage.setItem(key, JSON.stringify({mastered,effects})); }
  catch { storageOK = false; }
  updateProgress();
}
function updateProgress() {
  $("#xp").textContent = mastered.length * 100;
  $("#journey-progress").value = mastered.length;
  $("#progress-label").textContent = mastered.length + " of " + journey.length + " records mastered";
  $("#progress-sub").textContent = !storageOK ? "Progress cannot save in this browser." : mastered.length === journey.length ? "The threshold of Qliphoth is unlocked." : "Master each record to break the seal.";
  $("#start").firstChild.textContent = mastered.length===journey.length ? "Approach Qliphoth " : mastered.length ? "Resume the records " : "Open the first record ";
  $("#devil-caption").textContent = mastered.length === journey.length ? "Threshold unlocked" : "Sealed · Master the records";
  document.body.classList.toggle("effects-off", !effects);
  $("#motion").textContent = "Effects: " + (effects ? "on" : "off");
  $("#motion").setAttribute("aria-pressed", String(!effects));
}
function render(node, scroll=true) {
  archive.replaceChildren(node);
  if (scroll) {
    const heading = node.querySelector("h2");
    if (heading) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
    archive.scrollIntoView({behavior: effects ? "smooth" : "auto",block:"start"});
  }
}
function panel(title, eyebrow) {
  const p = el("article","archive-panel");
  if (eyebrow) p.append(el("div","eyebrow",eyebrow));
  p.append(el("h2","",title));
  return p;
}
function currentJourney() { if(mastered.length===journey.length) showDevils(); else showChapter(mastered.length); }
function showJourney() {
  const p = panel("The Tzaphon Apocrypha","JACK CLOVER · FAN LORE");
  p.append(el("p","intro","Learn the five northern records in order. Each successful trial awards 100 XP and a permanent seal."));
  const list = el("div","chapter-list");
  journey.forEach((c,i)=>{
    const open = i <= mastered.length, done = i < mastered.length;
    const b = btn("", "chapter-row" + (done?" complete":""), ()=>showChapter(i));
    b.disabled = !open;
    b.append(el("span","chapter-index",String(i+1).padStart(2,"0")),el("span","chapter-name",c.title),el("span","chapter-state",done?"Mastered":open?"Open":"Sealed"));
    list.append(b);
  });
  p.append(list);
  if(mastered.length===journey.length) p.append(btn("Enter the Qliphoth threshold →","primary-button",showDevils));
  render(p);
}
function showChapter(index) {
  if (index > mastered.length || !journey[index]) { showJourney(); return; }
  const c = journey[index];
  const p = panel(c.title,"JACK CLOVER · RECORD "+(index+1)+" / "+journey.length);
  p.classList.add("chapter-panel");
  p.prepend(btn("← All records","text-button",showJourney));
  p.append(el("p","intro",c.subtitle));
  const body = el("div","record-sections");
  c.sections.forEach(([title,copy])=>{
    const section = el("section","record-section");
    section.append(el("h3","",title),el("p","",copy));
    body.append(section);
  });
  p.append(body);
  const related = Object.entries(loreDatabase).filter(([id,r])=>r.chapter===c.id);
  if(related.length){
    const section=el("div","connections");
    section.append(el("h3","","Related archive entries"));
    related.forEach(([id,r])=>section.append(btn(r.name,"connection-button",()=>showProfile(id))));
    p.append(section);
  }
  const actions = el("div","panel-actions");
  actions.append(btn(index < mastered.length ? "Retake the knowledge trial" : "Attempt the knowledge trial →","primary-button",()=>showQuiz(index)));
  if(index < mastered.length) actions.append(btn(index+1 < journey.length?"Next record →":"Enter Qliphoth threshold →","quiet-button",()=>index+1 < journey.length ? showChapter(index+1):showDevils()));
  p.append(actions);
  render(p);
}
function showQuiz(index) {
  if(index>mastered.length || !journey[index]) return showJourney();
  const c = journey[index], p = panel("Trial of knowledge","RECORD "+(index+1)+" · "+c.title);
  p.append(el("p","intro","Answer every question correctly to break the seal. You can revisit the record and retry without penalty."));
  const form=el("form","quiz");
  c.questions.forEach(([question,options],i)=>{
    const fs=el("fieldset","question");
    fs.append(el("legend","",(i+1)+". "+question));
    options.forEach((answer,j)=>{
      const label=el("label","answer"), input=el("input");
      input.type="radio"; input.name="q"+i; input.value=String(j); input.required=true;
      label.append(input,el("span","",answer)); fs.append(label);
    });
    form.append(fs);
  });
  const feedback=el("div","feedback"); feedback.setAttribute("role","status");
  const submit=el("button","primary-button","Break the seal →"); submit.type="submit";
  form.append(feedback,submit,btn("← Review the record","quiet-button",()=>showChapter(index)));
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    const score=c.questions.filter((q,i)=>data.get("q"+i)===String(q[2])).length;
    if(score!==c.questions.length){feedback.textContent="The seal holds. "+score+" / "+c.questions.length+" correct. Revisit the record or try again.";return;}
    const earned=index===mastered.length;
    if(earned){mastered.push(c.id);persist();}
    const result=panel("The seal is broken","TRIAL COMPLETE");
    const mark=el("div","unseal-mark","✧"); mark.setAttribute("aria-hidden","true");
    result.append(mark,el("h3","achievement-title",c.reward),el("p","intro",earned?"+100 XP · Achievement unlocked":"Record already mastered. No additional XP awarded."));
    result.append(btn(index+1<journey.length?"Descend to the next record →":"Approach Qliphoth →","primary-button",()=>index+1<journey.length?showChapter(index+1):showDevils()),btn("View achievements","quiet-button",showAchievements));
    render(result);
  });
  p.append(form); render(p);
}
function showAchievements(){
  const p=panel("Your achievements","THE KEEPER'S LEDGER");
  p.append(el("p","intro",mastered.length*100+" XP · "+mastered.length+" / "+journey.length+" seals earned"));
  const grid=el("div","achievement-grid");
  journey.forEach((c,i)=>{
    const done=i<mastered.length, item=el("div","achievement"+(done?" earned":""));
    item.append(el("span","achievement-icon",done?"✧":"◇"),el("h3","",c.reward),el("small","",done?"Earned · 100 XP":"Locked · Master "+c.title)); grid.append(item);
  });
  p.append(grid,btn("Return to the journey","primary-button",showJourney));
  const reset=btn("Reset progress","text-button",()=>{
    if(confirm("Reset all earned achievements and XP on this browser?")){mastered=[];persist();showAchievements();}
  }); p.append(reset);
  render(p);
}
function showDevils(){
  const open=mastered.length===journey.length;
  const p=panel("The Descent into Qliphoth","THE DEVIL ARCHIVE");
  const seal=el("div","gate-emblem"+(open?" open":""),"✧"); seal.setAttribute("aria-hidden","true");
  p.append(seal,el("p","intro",open?"You have mastered the northern records. The threshold is open; the seven individual gate trials are not yet published.":"The devil archive is sealed. Complete the Tzaphon journey to approach the seven levels."));
  const gates=el("div","gate-list");
  for(let i=1;i<=7;i++){
    const row=el("div","gate-row");
    row.append(el("span","chapter-index",String(i).padStart(2,"0")),el("strong","","Gate "+i),el("span","chapter-state",i===1&&open?"Awaiting record":"Sealed"));
    gates.append(row);
  }
  p.append(gates,btn(open?"Review your achievements":"Continue the Tzaphon journey →","primary-button",open?showAchievements:currentJourney));
  render(p);
}
function showGallery(category){
  if(category==="devils") return showDevils();
  const p=panel(categories[category]+" archive", "HIDDEN RECORDS");
  if(category==="lands") buildMap(p);
  const entries=Object.entries(loreDatabase).filter(([id,r])=>r.category===category);
  const gallery=el("div","lore-gallery");
  entries.forEach(([id,r])=>{
    const card=btn("","lore-card",()=>showProfile(id));
    if(r.image){const img=el("img","card-image");img.src=r.image;img.alt="";img.loading="lazy";card.append(img);}
    const info=el("span","card-info");
    info.append(el("strong","",r.name),el("small","",r.fan?"Jack Clover · "+r.subtitle:r.subtitle||""));
    card.append(info); gallery.append(card);
  });
  if(!entries.length) gallery.append(el("p","","No records have been published yet."));
  p.append(gallery);render(p);
}
function buildMap(p){
  const wrapper=el("div","kingdom-map-container");
  const image=el("img","kingdom-map");image.src="images/Black Clover Map.webp";image.alt="Map of the four kingdoms";
  const NS="http://www.w3.org/2000/svg";
  const svg=document.createElementNS(NS,"svg");
  svg.setAttribute("viewBox","24.14 78.74 169.06 127.85");
  svg.setAttribute("preserveAspectRatio","none");
  svg.classList.add("traced-kingdom-map");
  const info=el("div","map-info","Hover over or select a kingdom to explore its record.");
  Object.entries(kingdomBorders).forEach(([id,d])=>{
    const r=loreDatabase[id]; if(!r)return;
    const path=document.createElementNS(NS,"path");
    path.setAttribute("d",d);
    path.setAttribute("tabindex","0");path.setAttribute("role","button");
    path.setAttribute("aria-label",r.name);
    path.classList.add("kingdom-svg-region",id);
    const show=()=>{info.textContent=r.name+" — "+r.description;};
    const clear=()=>{info.textContent="Hover over or select a kingdom to explore its record.";};
    path.addEventListener("pointerenter",show);path.addEventListener("pointerleave",clear);
    path.addEventListener("focus",show);path.addEventListener("blur",clear);
    path.addEventListener("click",()=>showProfile(id));
    path.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showProfile(id);}});
    const title=document.createElementNS(NS,"title"); title.textContent=r.name;path.append(title);
    svg.append(path);
  });
  wrapper.append(image,svg); p.append(wrapper,info);
}
function showProfile(id){
  const r=loreDatabase[id]; if(!r)return;
  if(r.category==="devils")return showDevils(); // every connection respects the seal
  const chapterIndex=journey.findIndex(c=>c.id===r.chapter);
  if(chapterIndex>mastered.length){
    const locked=panel(r.name,"JACK CLOVER · SEALED RECORD");
    locked.append(el("p","intro","Master the earlier Tzaphon records to reveal this entry."),btn("View the record path →","primary-button",showJourney),btn("← Return to "+categories[r.category],"quiet-button",()=>showGallery(r.category)));
    return render(locked);
  }
  const mixed=["dante-zogratis","nacht-faust"].includes(id);
  const p=panel(r.name,r.fan?"JACK CLOVER · FAN LORE":mixed?"BLACK CLOVER · SERIES & FAN CONNECTIONS":"BLACK CLOVER · SERIES RECORD");
  p.classList.add("lore-profile");p.dataset.category=r.category;
  if(r.subtitle)p.append(el("h3","profile-subtitle",r.subtitle));
  if(r.image){
    const frame=el("div","profile-art");
    const image=el("img","character-profile-image"); image.src=r.image;image.alt=r.name+" profile";
    if(["dante-zogratis","vanica-zogratis","zenon-zogratis"].includes(id))image.classList.add("dark-triad-reveal");
    frame.append(image);
    if(id==="dante-zogratis"&&effects){
      const demon=el("img","glitch-image");demon.src="images/Dante Demon anime.jpeg";demon.alt="";demon.setAttribute("aria-hidden","true");frame.append(demon);
    }
    p.append(frame);
  }
  if(r.magic)p.append(el("p","profile-meta","Magic: "+r.magic));
  if(r.affiliation)p.append(el("p","profile-meta","Affiliation: "+r.affiliation));
  p.append(el("h3","","Historical record"),el("p","record-biography",r.description));
  if(id==="dante-zogratis"||id==="nacht-faust")p.append(el("small","source-note","The original profile includes Jack Clover connections; those are fan lore."));
  if(r.chapter){
    const i=journey.findIndex(c=>c.id===r.chapter);
    p.append(btn(i<=mastered.length?"Read the corresponding record →":"View the sealed record path →","primary-button",()=>i<=mastered.length?showChapter(i):showJourney()));
  }
  const links=el("div","connections");links.append(el("h3","","Connected records"));
  r.connections.forEach(linked=>{const t=loreDatabase[linked];if(t)links.append(btn(t.name+(t.category==="devils"?" · sealed":""),"connection-button",()=>showProfile(linked)));});
  if(!r.connections.length)links.append(el("p","","No connected records available."));
  p.append(links,btn("← Return to "+categories[r.category],"quiet-button",()=>showGallery(r.category)));
  render(p);
}
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>showGallery(b.dataset.category)));
$("#home").addEventListener("click",()=>{archive.replaceChildren();window.scrollTo({top:0,behavior:effects?"smooth":"auto"});});
$("#start").addEventListener("click",currentJourney);
$("#continue").addEventListener("click",showJourney);
$("#achievement-top").addEventListener("click",showAchievements);
$("#motion").addEventListener("click",()=>{effects=!effects;persist();});
updateProgress();
