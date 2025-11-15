import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonButton, IonIcon } from '@ionic/react'
import { sparkles, restaurant, fitness } from 'ionicons/icons'
import './Diet.css'

const Diet: React.FC = () => {
  const suggestions = [
    {
      id: 1,
      title: 'Personalized Meal Plan',
      description: 'Get AI-generated meal plans based on your fitness goals',
      icon: restaurant,
      action: 'Generate Plan'
    },
    {
      id: 2,
      title: 'Nutrition Analysis',
      description: 'Analyze your current diet and get improvement suggestions',
      icon: sparkles,
      action: 'Analyze Diet'
    },
    {
      id: 3,
      title: 'Workout Nutrition',
      description: 'Pre and post-workout meal recommendations',
      icon: fitness,
      action: 'Get Recommendations'
    }
  ]

  return (
    <IonPage className="dark-page">
      <IonHeader>
        <IonToolbar className="dark-toolbar">
          <IonTitle>AI Diet Assistant</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="dark-content">
        <div className="diet-container">
          <div className="welcome-section">
            <h2>Your AI Nutrition Coach</h2>
            <p>Get personalized diet recommendations powered by AI</p>
          </div>
          
          {suggestions.map(suggestion => (
            <IonCard key={suggestion.id} className="dark-card">
              <IonCardHeader>
                <div className="card-header-content">
                  <IonIcon icon={suggestion.icon} className="card-icon" />
                  <IonCardTitle>{suggestion.title}</IonCardTitle>
                </div>
              </IonCardHeader>
              
              <IonCardContent>
                <p>{suggestion.description}</p>
                <IonButton expand="block" className="ai-button">
                  {suggestion.action}
                </IonButton>
              </IonCardContent>
            </IonCard>
          ))}
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Diet