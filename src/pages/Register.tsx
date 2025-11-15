import { IonButton, IonContent, IonInput, IonPage, IonToast } from '@ionic/react'
import { useState } from 'react'
import { useRegisterMutation, useSubmitPhysicalDetailsMutation } from '../store/api'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../store/authSlice'
import './Register.css'

interface RegisterProps {
  onLoginClick: () => void
  onRegisterSuccess: () => void
}

const Register: React.FC<RegisterProps> = ({ onLoginClick, onRegisterSuccess }) => {
  const [step, setStep] = useState(1)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [age, setAge] = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [error, setError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [register, { isLoading: isRegistering }] = useRegisterMutation()
  const [submitPhysicalDetails, { isLoading: isSubmittingDetails }] = useSubmitPhysicalDetailsMutation()
  const dispatch = useDispatch()
  const [userId, setUserId] = useState('')

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {
      const response = await register({
        firstName,
        lastName,
        email,
        password,
      }).unwrap()
      
      const user = { id: response.id, name: response.name, email: response.email }
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(user))
      dispatch(setCredentials({ user, token: response.token }))
      setUserId(response.id)
      setStep(2)
    } catch (err) {
      setShowToast(true)
    }
  }

  const handlePhysicalDetails = async (e: React.FormEvent) => {
    e.preventDefault()
    await submitPhysicalDetailsData()
  }

  const handleSkip = async () => {
    onRegisterSuccess()
  }

  const submitPhysicalDetailsData = async () => {
    setError('')
    
    try {
      await submitPhysicalDetails({
        userId,
        age: age ? parseInt(age) : undefined,
        height: height ? parseInt(height) : undefined,
        weight: weight ? parseInt(weight) : undefined,
      }).unwrap()
      
      onRegisterSuccess()
    } catch (err) {
      setShowToast(true)
    }
  }

  return (
    <IonPage>
      <IonContent scrollY={false}>
        <div className="register-container">
          <div className="background-section">
            <img 
              src="https://images.unsplash.com/photo-1685020111070-75ca9f85df32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHNreSUyMHN0YXJzJTIwcHVycGxlfGVufDF8fHx8MTc2MjY3ODgxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Background"
              className="background-image"
            />
            <div className="gradient-overlay"></div>
          </div>

          <div className="form-section">
            {step === 1 ? (
              <form onSubmit={handleRegister} className="register-form">
                <div className="form-header">
                  <h1>Create Account</h1>
                  <p>Sign up to get started</p>
                  {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
                </div>

                <div className="input-group">
                  <label>First Name</label>
                  <IonInput
                    type="text"
                    placeholder="Enter your first name"
                    value={firstName}
                    onIonInput={(e) => setFirstName(e.detail.value!)}
                    className="custom-input"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Last Name</label>
                  <IonInput
                    type="text"
                    placeholder="Enter your last name"
                    value={lastName}
                    onIonInput={(e) => setLastName(e.detail.value!)}
                    className="custom-input"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <IonInput
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onIonInput={(e) => setEmail(e.detail.value!)}
                    className="custom-input"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Password</label>
                  <IonInput
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onIonInput={(e) => setPassword(e.detail.value!)}
                    className="custom-input"
                    required
                  />
                </div>



                <IonButton type="submit" expand="block" className="register-button" disabled={isRegistering}>
                  {isRegistering ? 'Creating Account...' : 'Register'}
                </IonButton>

                <div className="login-link">
                  <p>
                    Already have an account?{' '}
                    <button type="button" onClick={onLoginClick}>
                      Login
                    </button>
                  </p>
                </div>
              </form>
            ) : (
              <form onSubmit={handlePhysicalDetails} className="register-form">
                <div className="form-header">
                  <h1>Physical Details</h1>
                  <p>Help us personalize your experience</p>
                  {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
                </div>

                <div className="input-group">
                  <label>Age</label>
                  <IonInput
                    type="number"
                    placeholder="Enter your age"
                    value={age}
                    onIonInput={(e) => setAge(e.detail.value!)}
                    className="custom-input"
                  />
                </div>

                <div className="input-group">
                  <label>Height (cm)</label>
                  <IonInput
                    type="number"
                    placeholder="Enter your height"
                    value={height}
                    onIonInput={(e) => setHeight(e.detail.value!)}
                    className="custom-input"
                  />
                </div>

                <div className="input-group">
                  <label>Weight (kg)</label>
                  <IonInput
                    type="number"
                    placeholder="Enter your weight"
                    value={weight}
                    onIonInput={(e) => setWeight(e.detail.value!)}
                    className="custom-input"
                  />
                </div>

                <IonButton type="submit" expand="block" className="register-button" disabled={isSubmittingDetails}>
                  {isSubmittingDetails ? 'Saving Details...' : 'Continue'}
                </IonButton>

                <IonButton 
                  type="button" 
                  expand="block" 
                  fill="clear" 
                  onClick={handleSkip}
                  className="skip-button"
                  disabled={isSubmittingDetails}
                >
                  Skip for now
                </IonButton>
              </form>
            )}
          </div>
        </div>
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Registration failed. Please try again."
          duration={3000}
          color="danger"
        />
      </IonContent>
    </IonPage>
  )
}

export default Register