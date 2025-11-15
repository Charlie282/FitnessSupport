import { IonContent, IonHeader, IonPage, IonToolbar, IonTitle, IonButtons, IonBackButton, IonFooter, IonTextarea, IonButton, IonIcon } from '@ionic/react'
import { send } from 'ionicons/icons'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import './ChatScreen.css'

const ChatScreen: React.FC = () => {
  const { expertName } = useParams<{ expertId: string; expertName: string }>()
  const [message, setMessage] = useState('')

  const messages = [
    { id: 1, text: 'Hi! How can I help you today?', sender: 'expert', time: '10:30 AM' },
    { id: 2, text: 'I need help with my workout routine', sender: 'user', time: '10:31 AM' },
    { id: 3, text: 'I can definitely help with that! What are your fitness goals?', sender: 'expert', time: '10:32 AM' },
  ]

  const handleSend = () => {
    if (message.trim()) {
      console.log('Sending message:', message)
      setMessage('')
    }
  }

  return (
    <IonPage className="dark-page">
      <IonHeader>
        <IonToolbar className="dark-toolbar">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home/experts" text="" />
          </IonButtons>
          <IonTitle>{decodeURIComponent(expertName)}</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="dark-content chat-content">
        <div className="messages-container">
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.sender}`}>
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>
      </IonContent>
      
      <IonFooter className="dark-footer">
        <div className="message-input-container">
          <IonTextarea
            value={message}
            onIonInput={(e) => setMessage(e.detail.value!)}
            placeholder="Type a message..."
            autoGrow
            rows={1}
            className="message-input"
          />
          <IonButton onClick={handleSend} className="send-button">
            <IonIcon icon={send} />
          </IonButton>
        </div>
      </IonFooter>
    </IonPage>
  )
}

export default ChatScreen