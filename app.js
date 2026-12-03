const messages = [
  {time:"07:00", name:"141", text:"TODAY IS THE DAY!!!"},
  {time:"06:58", name:"KZY", text:"CANT WAIT TO SEE YUI!!"},
  {time:"06:55", name:"K.I", text:"SETLIST STUDY IN PROGRESS"},
  {time:"06:51", name:"ISI", text:"LET'S ENJOY TONIGHT!"}
];
let selectedMessage = 0;
const lcdMeta = document.getElementById("lcd-meta");
const lcdText = document.getElementById("lcd-text");
const messageCount = document.getElementById("message-count");
const messageList = document.getElementById("message-list");

function showMessage(index){
  selectedMessage = (index + messages.length) % messages.length;
  const msg = messages[selectedMessage];
  lcdMeta.textContent = `${msg.time} / ${msg.name}`;
  lcdText.textContent = msg.text;
  messageCount.textContent = `${String(selectedMessage+1).padStart(2,"0")} / 08`;
  document.querySelectorAll(".message-row").forEach((row,i)=>{
    row.classList.toggle("selected", i === selectedMessage);
    row.querySelector(".msg-tag").textContent = i === selectedMessage ? "LCD" : "";
  });
}
document.getElementById("prev-message").addEventListener("click",()=>showMessage(selectedMessage-1));
document.getElementById("next-message").addEventListener("click",()=>showMessage(selectedMessage+1));
messageList.addEventListener("click",e=>{
  const row=e.target.closest(".message-row");
  if(row) showMessage(Number(row.dataset.index));
});

const messageInput=document.getElementById("message-input");
const charCount=document.getElementById("char-count");
messageInput.addEventListener("input",()=>charCount.textContent=`${messageInput.value.length} / 30`);
document.getElementById("message-form").addEventListener("submit",e=>{
  e.preventDefault();
  const nickname=document.getElementById("nickname").value.trim().toUpperCase();
  const text=messageInput.value.trim().toUpperCase();
  if(!nickname || !text) return;
  const now=new Date();
  const time=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  messages.unshift({time,name:nickname.slice(0,12),text:text.slice(0,30)});
  // Keep the visual wall compact, while newly posted messages remain selectable.
  const visible=messages.slice(0,4);
  messageList.innerHTML=visible.map((m,i)=>`<button class="message-row" data-index="${i}" type="button"><span class="msg-time">${m.time} / ${escapeHtml(m.name)}</span><span class="msg-body">${escapeHtml(m.text)}</span><span class="msg-tag"></span></button>`).join("");
  showMessage(0);
  document.getElementById("nickname").value="";
  messageInput.value="";
  charCount.textContent="0 / 30";
});
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

const trackSelect=document.getElementById("track-select");
const playButton=document.getElementById("play-button");
const playIcon=document.getElementById("play-icon");
const playLabel=document.getElementById("play-label");
const status=document.getElementById("preview-status");
const progress=document.getElementById("progress-fill");
trackSelect.addEventListener("change",()=>{
  status.textContent=`TRACK ${String(Number(trackSelect.value)+1).padStart(2,"0")} SELECTED`;
  progress.style.width=`${Math.max(4,(Number(trackSelect.value)+1)/29*100)}%`;
});
let playing=false;
playButton.addEventListener("click",()=>{
  playing=!playing;
  playIcon.textContent=playing?"Ⅱ":"▶";
  playLabel.textContent=playing?"PAUSE":"PLAY";
  status.textContent=playing?"PREVIEW MODE — NO AUDIO CONNECTED":"PREVIEW READY";
});
