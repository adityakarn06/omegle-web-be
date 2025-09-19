import express from 'express'
import http from 'http'
import { Server, Socket } from 'socket.io'

const PORT = process.env.PORT || 3000

const app = express()
const server = http.createServer(app) // Fix: should be 'app', not 'http'

const io = new Server(server)

io.on('connection', (socket: Socket) => {
  console.log('a user connected')

  socket.on('disconnect', () => {
    console.log('user disconnected')
  })
})

server.listen(PORT, () => {
  console.log(`listening on *:${PORT}`)
})