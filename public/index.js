const socket = io('http://localhost:5000');
let clientField = document.getElementById('clientNumbers');
let messageInp = document.getElementsByClassName('msg')[0];
let userName = document.querySelector('.username');
let date = document.querySelector('.time');
let body = document.querySelector('.body');
let sendBy = document.querySelector('.name');
let message = document.querySelector('.right');
const typer = document.getElementById('typingIndicator');
let typerInfo = document.querySelector('.typerInfo');
let typerhead = document.querySelectorAll('typer-head');

function sendMessage(e){
  e.preventDefault()
  console.log('btn clicked');
  // console.log("message input",messageInp.value);
  // console.log("userName",userName.value);
  if(!messageInp.value.trim()) return

  let fullMessage = {
    name:userName.value,
    msg:messageInp.value.trim(),
    date:new Date()
  }
  socket.emit('send-message',fullMessage);
  console.log('messgae send',fullMessage);
  addMessage(false,fullMessage);
  messageInp.value = ""
}

socket.on('connect',()=>{
  console.log('connected to db');
})


socket.on('onlineUsers',(users)=>{
  setInterval(()=>{
    clientField.innerText = users;
  },1000)
})

// emit message to others
socket.on('msgFromBackend',(data)=>{
  // clearFeedBackMessage();
  addMessage(true,data)
});

function scrollToBottom(){
  body.scrollTo(0,body.scrollHeight);
}



function addMessage(istrue,res){
  body.innerHTML += `<div class="response-msg ${ istrue ? 'left' : 'right'}">
  <p class="msg-text leftmsg">${res.msg}</p>
  <div class="nandt">
    <span class="name">${res.name}</span>
    <span class="time">${moment(res.date).fromNow()}</span>
  </div>
</div>`
scrollToBottom()
}
  
messageInp.addEventListener('blur',()=>{
 socket.emit('feedback',{
  feedback:``
 })
  
})
messageInp.addEventListener('focus',()=>{
  socket.emit('feedback',{
  feedback:`${userName.value} is typing the message`
 })
  
})
messageInp.addEventListener('keypress',()=>{
 socket.emit('feedback',{
  feedback:`<p class="typerInfo">${userName.value} is typing the message</p>`
 })
})

socket.on('feedback', (data) => {
  if (!typer) return;

  typer.innerText = data || '';
  
  if (data && data.trim()) {
    setTimeout(clearFeedBackMessage, 2000);
  }
});

function clearFeedBackMessage() {
  if (typer) {
    typer.textContent = '';
  }
}



