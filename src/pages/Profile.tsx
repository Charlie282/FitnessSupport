import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonIcon, IonAvatar, IonButton } from '@ionic/react'
import { logOut } from 'ionicons/icons'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../store/index'
import { logout } from '../store/authSlice'
import './Profile.css'

const Profile: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user)
  const dispatch = useDispatch()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    dispatch(logout())
    window.location.reload()
  }

  return (
    <IonPage className="dark-page">
      <IonHeader>
        <IonToolbar className="dark-toolbar">
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="dark-content">
        <div className="profile-container">
          <div className="profile-header">
            <IonAvatar className="profile-avatar">
              <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=4CAF50&color=fff&size=120`} alt="Profile" />
            </IonAvatar>
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </div>
          
          <div className="logout-section">
            <IonButton 
              expand="block" 
              fill="clear" 
              className="logout-button"
              onClick={handleLogout}
            >
              <IonIcon icon={logOut} slot="start" />
              Logout
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Profile