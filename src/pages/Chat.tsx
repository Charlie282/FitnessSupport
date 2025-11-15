import { IonContent, IonPage, IonCard, IonCardContent, IonIcon } from '@ionic/react'
import { star } from 'ionicons/icons'
import { useHistory } from 'react-router-dom'
import './Chat.css'

const Chat: React.FC = () => {
  const history = useHistory()

  const handleExpertClick = (id: number, name: string) => {
    history.push(`/chat/${id}/${encodeURIComponent(name)}`)
  }
  const experts = [
    { id: 1, name: 'Sarah Johnson', specialty: 'Strength Training', experience: '8 years', rating: 4.9, image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=100&h=100&fit=crop&crop=face' },
    { id: 2, name: 'Mike Chen', specialty: 'Weight Loss', experience: '6 years', rating: 4.8, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=face' },
    { id: 3, name: 'Emma Davis', specialty: 'Yoga & Flexibility', experience: '10 years', rating: 5.0, image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { id: 4, name: 'David Martinez', specialty: 'HIIT Training', experience: '5 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { id: 5, name: 'Lisa Thompson', specialty: 'Pilates', experience: '7 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { id: 6, name: 'Alex Rodriguez', specialty: 'CrossFit', experience: '9 years', rating: 4.8, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { id: 7, name: 'Jessica Lee', specialty: 'Cardio Training', experience: '4 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face' },
    { id: 8, name: 'Ryan Wilson', specialty: 'Bodybuilding', experience: '12 years', rating: 4.9, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { id: 9, name: 'Maria Garcia', specialty: 'Dance Fitness', experience: '6 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' },
  ]

  return (
    <IonPage className="dark-page">
      <IonContent className="dark-content">
        <div className="fitlife-container">
          <div className="app-header">
            <img  src="/src/assets/image/Logo.png" alt="FitTalk" className="app-logo" />
          </div>
          <div className="header-divider"></div>
          
          <div className="experts-section">
            <h2>Fitness Experts</h2>
            <p className="section-subtitle">Choose your perfect trainer</p>
            
            <div className="experts-grid">
              {experts.map(expert => (
                <IonCard key={expert.id} className="expert-card" button onClick={() => handleExpertClick(expert.id, expert.name)}>
                  <IonCardContent>
                    <div className="expert-info">
                      <img src={expert.image} alt={expert.name} className="expert-image" />
                      <div className="expert-details">
                        <h3>{expert.name}</h3>
                        <p className="specialty">{expert.specialty}</p>
                        <div className="expert-meta">
                          <span className="experience">{expert.experience}</span>
                          <div className="rating">
                            <IonIcon icon={star} className="star-icon" />
                            <span>{expert.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </IonCardContent>
                </IonCard>
              ))}
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Chat