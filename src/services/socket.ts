import { io, Socket } from 'socket.io-client'
import { env } from '../config/env'


class SocketService {
  private socket: Socket | null = null
  token: string | null = null

  connect(token: string, userId: string) {
    // If already connected with same token and userId, return existing socket
    if (this.socket?.connected && this.token === token) {
      console.log('Socket already connected, reusing existing connection')
      return this.socket
    }

    // Disconnect existing socket if any
    if (this.socket) {
      console.log('Disconnecting existing socket before creating new one')
      this.socket.removeAllListeners()
      this.socket.disconnect()
      this.socket = null
    }

    this.token = token
    console.log('Creating new socket connection to:', env.socketUrl)

    this.socket = io(env.socketUrl, {
      extraHeaders: {
        'ngrok-skip-browser-warning': 'true'
      },
      auth: { token },
      query: { userId },
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    this.socket.on('connect', () => {
      console.log('✅ Socket connected successfully!', this.socket?.id)
    })

    this.socket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason)
    })

    this.socket.on('connect_error', (error) => {
      console.error('🔴 Socket connection error:', error)
    })

    this.socket.on('error', (error) => {
      console.error('🔴 Socket error:', error)
    })

    return this.socket
  }

  connectToExpert(expertId: string) {
    console.log('Connecting to expert:', expertId, 'Socket connected:', this.socket?.connected)
    this.socket?.emit('connect_to_expert', { expertId })
  }

  sendMessage(expertId: string, message: string) {
    console.log('Sending message to expert:', message)
    console.log('Socket status:', {
      exists: !!this.socket,
      connected: this.socket?.connected,
      id: this.socket?.id
    })

    if (!this.socket) {
      console.error('Socket is null!')
      return
    }

    if (!this.socket.connected) {
      console.error('Socket is not connected!')
      return
    }

    this.socket.emit('send_message_to_expert', {
      expertId,
      message,
    })
    console.log('Message emitted successfully')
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

  isConnected(): boolean {
    return this.socket?.connected ?? false
  }

  disconnect() {
    if (this.socket) {
      console.log('Disconnecting socket...')
      this.socket.removeAllListeners()
      this.socket.disconnect()
      this.socket = null
    }
  }
}

export const socketService = new SocketService()
