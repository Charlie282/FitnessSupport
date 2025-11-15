import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/react'
import { useState, useEffect } from 'react'
import './ProfilePage.css'

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<any>({})
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}')
    setUser(userData)
    setFirstName(userData.firstName || '')
    setLastName(userData.lastName || '')
    setEmail(userData.email || '')
    setAge(userData.age || '')
    setHeight(userData.height || '')
    setWeight(userData.weight || '')
  }, [])

  const handleSave = () => {
    const updatedUser = {
      ...user,
      firstName,
      lastName,
      email,
      age: age ? parseInt(age) : undefined,
      height: height ? parseInt(height) : undefined,
      weight: weight ? parseInt(weight) : undefined,
    }
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  return (
    <IonPage className="dark-page">
      <IonHeader>
        <IonToolbar className="dark-toolbar">
          <IonTitle>Edit Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="dark-content">
        <div className="profile-page-container">
          <IonCard className="dark-card">
            <IonCardHeader>
              <IonCardTitle>Personal Information</IonCardTitle>
            </IonCardHeader>
            
            <IonCardContent>
              <IonItem className="dark-item">
                <IonLabel position="stacked">First Name</IonLabel>
                <IonInput
                  value={firstName}
                  onIonInput={(e) => setFirstName(e.detail.value!)}
                  className="profile-input"
                />
              </IonItem>
              
              <IonItem className="dark-item">
                <IonLabel position="stacked">Last Name</IonLabel>
                <IonInput
                  value={lastName}
                  onIonInput={(e) => setLastName(e.detail.value!)}
                  className="profile-input"
                />
              </IonItem>
              
              <IonItem className="dark-item">
                <IonLabel position="stacked">Email</IonLabel>
                <IonInput
                  value={email}
                  onIonInput={(e) => setEmail(e.detail.value!)}
                  className="profile-input"
                />
              </IonItem>
            </IonCardContent>
          </IonCard>
          
          <IonCard className="dark-card">
            <IonCardHeader>
              <IonCardTitle>Physical Details</IonCardTitle>
            </IonCardHeader>
            
            <IonCardContent>
              <IonItem className="dark-item">
                <IonLabel position="stacked">Age</IonLabel>
                <IonInput
                  type="number"
                  value={age}
                  onIonInput={(e) => setAge(e.detail.value!)}
                  className="profile-input"
                />
              </IonItem>
              
              <IonItem className="dark-item">
                <IonLabel position="stacked">Height (cm)</IonLabel>
                <IonInput
                  type="number"
                  value={height}
                  onIonInput={(e) => setHeight(e.detail.value!)}
                  className="profile-input"
                />
              </IonItem>
              
              <IonItem className="dark-item">
                <IonLabel position="stacked">Weight (kg)</IonLabel>
                <IonInput
                  type="number"
                  value={weight}
                  onIonInput={(e) => setWeight(e.detail.value!)}
                  className="profile-input"
                />
              </IonItem>
            </IonCardContent>
          </IonCard>
          
          <IonButton expand="block" className="save-button" onClick={handleSave}>
            Save Changes
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default ProfilePage