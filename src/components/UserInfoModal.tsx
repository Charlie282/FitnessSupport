import { useState } from 'react'
import { IonModal, IonContent, IonButton, IonInput, IonItem, IonLabel } from '@ionic/react'
import './UserInfoModal.css'

interface UserInfoModalProps {
  isOpen: boolean
  onComplete: (userInfo: UserInfo) => void
}

export interface UserInfo {
  age: string
  weight: string
  height: string
}

const UserInfoModal: React.FC<UserInfoModalProps> = ({ isOpen, onComplete }) => {
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [errors, setErrors] = useState<{ age?: string; weight?: string; height?: string }>({})

  const validateForm = () => {
    const newErrors: { age?: string; weight?: string; height?: string } = {}
    
    if (!age || parseInt(age) < 1 || parseInt(age) > 150) {
      newErrors.age = 'Please enter a valid age (1-150)'
    }
    
    if (!weight || parseFloat(weight) < 20 || parseFloat(weight) > 500) {
      newErrors.weight = 'Please enter a valid weight in kg (20-500)'
    }
    
    if (!height || parseFloat(height) < 50 || parseFloat(height) > 300) {
      newErrors.height = 'Please enter a valid height in cm (50-300)'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      const userInfo: UserInfo = { age, weight, height }
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      onComplete(userInfo)
      
      // Reset form
      setAge('')
      setWeight('')
      setHeight('')
      setErrors({})
    }
  }

  return (
    <IonModal isOpen={isOpen} backdropDismiss={false} className="user-info-modal">
      <IonContent className="user-info-content">
        <div className="user-info-container">
          <div className="modal-header">
            <div className="icon-container">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="user-icon">
                <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2>Complete Your Profile</h2>
            <p className="subtitle">Let's personalize your fitness journey</p>
          </div>

          <div className="form-container">
            <div className="input-group">
              <IonItem className={`custom-input ${errors.age ? 'error' : ''}`}>
                <IonLabel position="floating">
                  <span className="label-text">Age</span>
                  <span className="label-unit">(years)</span>
                </IonLabel>
                <IonInput
                  type="number"
                  value={age}
                  onIonChange={(e) => setAge(e.detail.value!)}
                  placeholder="Enter your age"
                  className="input-field"
                />
              </IonItem>
              {errors.age && <span className="error-text">{errors.age}</span>}
            </div>

            <div className="input-group">
              <IonItem className={`custom-input ${errors.weight ? 'error' : ''}`}>
                <IonLabel position="floating">
                  <span className="label-text">Weight</span>
                  <span className="label-unit">(kg)</span>
                </IonLabel>
                <IonInput
                  type="number"
                  value={weight}
                  onIonChange={(e) => setWeight(e.detail.value!)}
                  placeholder="Enter your weight"
                  className="input-field"
                />
              </IonItem>
              {errors.weight && <span className="error-text">{errors.weight}</span>}
            </div>

            <div className="input-group">
              <IonItem className={`custom-input ${errors.height ? 'error' : ''}`}>
                <IonLabel position="floating">
                  <span className="label-text">Height</span>
                  <span className="label-unit">(cm)</span>
                </IonLabel>
                <IonInput
                  type="number"
                  value={height}
                  onIonChange={(e) => setHeight(e.detail.value!)}
                  placeholder="Enter your height"
                  className="input-field"
                />
              </IonItem>
              {errors.height && <span className="error-text">{errors.height}</span>}
            </div>
          </div>

          <IonButton 
            expand="block" 
            className="submit-button" 
            onClick={handleSubmit}
          >
            <span className="button-text">Start Your Journey</span>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="arrow-icon">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </IonButton>
        </div>
      </IonContent>
    </IonModal>
  )
}

export default UserInfoModal
