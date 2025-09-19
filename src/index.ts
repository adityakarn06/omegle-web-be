import express from 'express'
import http from 'http'
import { Server, Socket } from 'socket.io'
import { UserManager } from './managers/UserManager.js'

const PORT = process.env.PORT || 3000

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: '*',
  }
})

const userManager = new UserManager();

io.on('connection', (socket: Socket) => {
  console.log('a user connected')
  userManager.addUser("Anonymous", socket)

  socket.on('disconnect', () => {
    console.log('user disconnected')
    userManager.removeUser(socket.id);
  })
})

server.listen(PORT, () => {
  console.log(`listening on *:${PORT}`)
})