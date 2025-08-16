const express = require('express');
const http = require('http')
const app = express()
const httpServer = http.createServer(app);
const {Server} = require('socket.io');

const io = new Server(httpServer,{
  cors:"*",
  methods:['GET','POST']
});

allLoggedInUsers = new Set([]);

io.on('connection',connectionMethod)

function connectionMethod(socket){
  // pushing id's into set 
  allLoggedInUsers.add(socket.id); 

  //another method
  let anotherWayToCountUser = socket.server.engine.clientsCount;
  // console.log("another way is to Count clients is:",anotherWayToCountUser);
  

  // size of set
  // console.log(allLoggedInUsers.size);
  socket.emit('onlineUsers',allLoggedInUsers.size);

  //get messgae
  socket.on('send-message',(getMessgae)=>{
    console.log(getMessgae);
    socket.broadcast.emit('msgFromBackend',getMessgae);
  })

  socket.on('feedback',(feedbackData)=>{
    socket.broadcast.emit('feedbackres',feedbackData.feedback);
  })

  //disconnection
  socket.on('disconnect',()=>{
    allLoggedInUsers.delete(socket.id);
    console.log("user diconnected",socket.id);
    socket.emit('onlineUsers',allLoggedInUsers.size)
  })
}






httpServer.listen(5000);