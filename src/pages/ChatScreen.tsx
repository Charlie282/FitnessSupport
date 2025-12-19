import { IonContent, IonHeader, IonPage, IonToolbar, IonButtons, IonBackButton, IonFooter, IonTextarea, IonButton, IonIcon, IonAvatar } from '@ionic/react'
import { send, arrowBack } from 'ionicons/icons'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { socketService } from '../services/socket'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './ChatScreen.css'

interface Message {
  id: number
  text: string
  sender: 'user' | 'expert'
  time: string
}

const ChatScreen: React.FC = () => {
  const { expertId, expertName, specialty } = useParams<{ expertId: string; expertName: string; specialty: string }>()
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const token = useSelector((state: any) => state.auth.token) // eslint-disable-line
  const user = useSelector((state: any) => state.auth.user) // eslint-disable-line

  useEffect(() => {
    if (token && expertId && user?.id) {
      socketService.connect(token, user.id)
      socketService.connectToExpert(expertId)

      socketService.onExpertConnected((data) => {
        console.log('Connected to expert:', data)
      })

      socketService.onMessageSent((data) => {
        const newMsg: Message = {
          id: Date.now(),
          text: data.message.content,
          sender: 'user',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
        }
        setMessages(prev => [...prev, newMsg])
        setIsTyping(true)
      })

      socketService.onExpertResponse((data) => {
        setIsTyping(false)
        const newMsg: Message = {
          id: Date.now(),
          text: data.message.content,
          sender: 'expert',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
        }
        setMessages(prev => [...prev, newMsg])
      })

      return () => {
        socketService.disconnect()
      }
    }
  }, [token, expertId, user?.id])

  const handleSend = () => {
    if (message.trim() && expertId) {
      socketService.sendMessage(expertId, message)
      setMessage('')
    }
  }

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <IonPage className="dark-page">
      <IonHeader className="ion-no-border">
        <IonToolbar className="dark-toolbar">
          <div className="chat-header">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/home/experts" text="" icon={arrowBack} />
            </IonButtons>
            <div className="header-title">
              <div className="expert-name">{decodeURIComponent(expertName)}</div>
              {specialty && <div className="expert-specialty">{decodeURIComponent(specialty)}</div>}
            </div>
            <IonAvatar className="header-avatar">
              <img src="https://i.pravatar.cc/150?img=33" alt="Expert" />
            </IonAvatar>
          </div>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="dark-content chat-content">
        <div className="messages-container">
          <div className="date-separator">Today</div>
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.sender}`}>
              <div className="message-bubble">
                {msg.sender === 'expert' ? (
                  <div className="markdown-content">
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        // Customize markdown rendering
                        p: ({node, ...props}) => <p style={{margin: '0.5em 0'}} {...props} />,
                        code: ({node, className, children, ...props}: any) => {
                          const isInline = !String(children).includes('\n')
                          return !isInline ? (
                            <pre style={{
                              background: 'rgba(0, 0, 0, 0.3)',
                              padding: '12px',
                              borderRadius: '8px',
                              overflow: 'auto',
                              margin: '8px 0'
                            }}>
                              <code className={className} {...props}>
                                {children}
                              </code>
                            </pre>
                          ) : (
                            <code style={{
                              background: 'rgba(0, 0, 0, 0.3)',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontSize: '0.9em'
                            }} {...props}>
                              {children}
                            </code>
                          )
                        },
                        ul: ({node, ...props}) => (
                          <ul style={{marginLeft: '1.2em', marginTop: '0.5em', marginBottom: '0.5em'}} {...props} />
                        ),
                        ol: ({node, ...props}) => (
                          <ol style={{marginLeft: '1.2em', marginTop: '0.5em', marginBottom: '0.5em'}} {...props} />
                        ),
                        li: ({node, ...props}) => (
                          <li style={{marginBottom: '0.3em'}} {...props} />
                        ),
                        strong: ({node, ...props}) => (
                          <strong style={{fontWeight: '700', color: '#ffffff'}} {...props} />
                        ),
                        em: ({node, ...props}) => (
                          <em style={{fontStyle: 'italic', color: '#e0e0e0'}} {...props} />
                        ),
                        a: ({node, ...props}) => (
                          <a style={{color: '#80cbc4', textDecoration: 'underline'}} target="_blank" rel="noopener noreferrer" {...props} />
                        ),
                        blockquote: ({node, ...props}) => (
                          <blockquote style={{
                            borderLeft: '3px solid #80cbc4',
                            paddingLeft: '12px',
                            margin: '8px 0',
                            color: '#b0bec5'
                          }} {...props} />
                        ),
                        h1: ({node, ...props}) => <h1 style={{fontSize: '1.5em', fontWeight: '700', marginTop: '0.5em', marginBottom: '0.5em'}} {...props} />,
                        h2: ({node, ...props}) => <h2 style={{fontSize: '1.3em', fontWeight: '700', marginTop: '0.5em', marginBottom: '0.5em'}} {...props} />,
                        h3: ({node, ...props}) => <h3 style={{fontSize: '1.1em', fontWeight: '700', marginTop: '0.5em', marginBottom: '0.5em'}} {...props} />,
                        table: ({node, ...props}) => (
                          <div style={{overflowX: 'auto', margin: '8px 0'}}>
                            <table style={{
                              borderCollapse: 'collapse',
                              width: '100%',
                              border: '1px solid rgba(255, 255, 255, 0.2)'
                            }} {...props} />
                          </div>
                        ),
                        th: ({node, ...props}) => (
                          <th style={{
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            padding: '8px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            fontWeight: '700'
                          }} {...props} />
                        ),
                        td: ({node, ...props}) => (
                          <td style={{
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            padding: '8px'
                          }} {...props} />
                        ),
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p>{msg.text}</p>
                )}
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message expert">
              <div className="message-bubble typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
        </div>
      </IonContent>
      
      <IonFooter className="dark-footer">
        <div className="message-input-container">
          <IonTextarea
            value={message}
            onIonInput={(e) => setMessage(e.detail.value!)}
            onKeyDown={handleKeyPress}
            placeholder="Send Message"
            autoGrow
            rows={1}
            className="message-input"
          />
          <IonButton onClick={handleSend} className="send-button" fill="clear">
            <IonIcon icon={send} slot="icon-only" />
          </IonButton>
        </div>
      </IonFooter>
    </IonPage>
  )
}

export default ChatScreen