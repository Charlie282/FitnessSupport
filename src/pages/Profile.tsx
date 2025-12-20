import { IonContent, IonPage, IonIcon, IonAvatar, IonInput, IonButton, IonToast, IonHeader, IonToolbar, IonTitle, IonSelect, IonSelectOption } from '@ionic/react'
import { logOut, create, person, mail, fitness, scale, maleFemale } from 'ionicons/icons'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../store/index'
import { logout } from '../store/authSlice'
import { useState, useEffect } from 'react'
import { useSubmitPhysicalDetailsMutation } from '../store/api'
import './Profile.css'

const Profile: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user)
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  
  // Physical details state
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [gender, setGender] = useState('')
  
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [submitPhysicalDetails] = useSubmitPhysicalDetailsMutation()

  useEffect(() => {
    // Load physical details from localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser)
        setAge(userData.age?.toString() || '')
        setWeight(userData.weight?.toString() || '')
        setHeight(userData.height?.toString() || '')
        setGender(userData.gender?.toString().toLowerCase() || '')
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    dispatch(logout())
    // Replace current history entry to prevent navigation back to profile
    window.location.replace('/')
  }

  const handleSave = async () => {
    try {
      // Submit to backend
      await submitPhysicalDetails({
        userId: user?.id || '',
        age: age ? parseInt(age) : undefined,
        height: height ? parseInt(height) : undefined,
        weight: weight ? parseInt(weight) : undefined,
        gender: gender?.toLowerCase() || undefined,
      }).unwrap()

      // Update localStorage
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        const updatedUser = {
          ...userData,
          age: age ? parseInt(age) : undefined,
          weight: weight ? parseInt(weight) : undefined,
          height: height ? parseInt(height) : undefined,
          gender: gender || undefined,
        }
        localStorage.setItem('user', JSON.stringify(updatedUser))
      }

      setToastMessage('Profile updated successfully!')
      setShowToast(true)
      setIsEditing(false)
    } catch (error) {
      setToastMessage('Failed to update profile')
      setShowToast(true)
    }
  }

  return (
    <IonPage className="profile-page dark-page">
      <IonHeader>
        <IonToolbar className="dark-toolbar">
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="profile-content dark-content">
        <div className="profile-wrapper">
          {/* Header with Avatar and Name */}
          <div className="profile-hero">
            <IonAvatar className="profile-avatar-large">
              <img 
                src={`https://ui-avatars.com/api/?name=${user?.name}&background=random&size=200`} 
                alt="Profile" 
              />
            </IonAvatar>
            <h1 className="profile-name">{user?.name}</h1>
            <span className="profile-badge">Gold member</span>
          </div>

          {/* Contact Information */}
          <div className="profile-section">
            <div className="info-row">
              <IonIcon icon={mail} className="info-icon" />
              <span className="info-label">Mail</span>
              <span className="info-value">{user?.email}</span>
            </div>
          </div>

          {/* Physical Details Section */}
          <div className="profile-section physical-details">
            <div className="section-header">
              <h3>Physical Details</h3>
              {!isEditing ? (
                <IonButton 
                  fill="clear" 
                  size="small"
                  onClick={() => setIsEditing(true)}
                  className="edit-btn"
                >
                  <IonIcon icon={create} slot="icon-only" />
                </IonButton>
              ) : null}
            </div>

            <div className="details-grid">
              <div className="detail-card">
                <IonIcon icon={person} className="detail-icon" />
                <span className="detail-label">Age</span>
                {isEditing ? (
                  <IonInput
                    type="number"
                    value={age}
                    onIonInput={(e) => setAge(e.detail.value!)}
                    placeholder="-"
                    className="detail-input"
                  />
                ) : (
                  <span className="detail-value">{age}</span>
                )}
                <span className="detail-unit">years</span>
              </div>

              <div className="detail-card">
                <IonIcon icon={scale} className="detail-icon" />
                <span className="detail-label">Weight</span>
                {isEditing ? (
                  <IonInput
                    type="number"
                    value={weight}
                    onIonInput={(e) => setWeight(e.detail.value!)}
                    placeholder="-"
                    className="detail-input"
                  />
                ) : (
                  <span className="detail-value">{weight}</span>
                )}
                <span className="detail-unit">kg</span>
              </div>

              <div className="detail-card">
                <IonIcon icon={fitness} className="detail-icon" />
                <span className="detail-label">Height</span>
                {isEditing ? (
                  <IonInput
                    type="number"
                    value={height}
                    onIonInput={(e) => setHeight(e.detail.value!)}
                    placeholder="-"
                    className="detail-input"
                  />
                ) : (
                  <span className="detail-value">{height}</span>
                )}
                <span className="detail-unit">cm</span>
              </div>

              <div className="detail-card">
                <IonIcon icon={maleFemale} className="detail-icon" />
                <span className="detail-label">Gender</span>
                {isEditing ? (
                  <IonSelect
                    value={gender}
                    onIonChange={(e) => setGender(e.detail.value!)}
                    placeholder="Select"
                    className="detail-input"
                    interface="popover"
                  >
                    <IonSelectOption value="Male">Male</IonSelectOption>
                    <IonSelectOption value="Female">Female</IonSelectOption>
                    <IonSelectOption value="Other">Other</IonSelectOption>
                  </IonSelect>
                ) : (
                  <span className="detail-value">{gender || '-'}</span>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="edit-actions">
                <IonButton 
                  expand="block" 
                  onClick={handleSave}
                  className="save-btn"
                >
                  Save Changes
                </IonButton>
                <IonButton 
                  expand="block" 
                  fill="clear"
                  onClick={() => setIsEditing(false)}
                  className="cancel-btn"
                >
                  Cancel
                </IonButton>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <div className="logout-section">
            <IonButton 
              expand="block" 
              fill="outline"
              className="logout-btn"
              onClick={handleLogout}
            >
              <IonIcon icon={logOut} slot="start" />
              Logout
            </IonButton>
          </div>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
          position="top"
        />
      </IonContent>
    </IonPage>
  )
}

export default Profile