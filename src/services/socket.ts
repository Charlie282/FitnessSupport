import { io, Socket } from 'socket.io-client'
import { env } from '../config/env'


class SocketService {
  private socket: Socket | null = null
  token: string | null = null

  connect(token: string, userId: string) {
    this.token = token
    this.socket = io(env.socketUrl, {
      extraHeaders: {
        'ngrok-skip-browser-warning': 'true'
      },
      auth: { token },
      query: { userId }
    })

    this.socket.on('connect', () => {
      console.log('Socket connected')
    })

    this.socket.on('error', (error) => {
      console.error('Socket error:', error)
    })

    return this.socket
  }

  connectToExpert(expertId: string) {
    this.socket?.emit('connect_to_expert', { expertId })
  }

  sendMessage(expertId: string, message: string) {
    console.log('Sending message to expert:', message)
    this.socket?.emit('send_message_to_expert', {
      expertId,
      message,
    })
  }

  onExpertConnected(callback: (data: any) => void) {
    this.socket?.on('expert_connected', callback)
  }

  onMessageSent(callback: (data: any) => void) {
    this.socket?.on('message_sent', callback)
  }

  onExpertResponse(callback: (data: any) => void) {
    this.socket?.on('expert_response', callback)
  }

  disconnect() {
    this.socket?.disconnect()
  }
}

export const socketService = new SocketService()
