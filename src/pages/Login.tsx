import { IonButton, IonContent, IonInput, IonPage } from '@ionic/react'
import { useState } from 'react'
import { useLoginMutation } from '../store/api'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../store/authSlice'
import './Login.css'

interface LoginProps {
  onRegisterClick: () => void
  onLoginSuccess: () => void
}

const Login: React.FC<LoginProps> = ({ onRegisterClick, onLoginSuccess }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [login, { isLoading }] = useLoginMutation()
  const dispatch = useDispatch()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {

      const response = await login({ email, password }).unwrap()
      console.log("logon Details",response , { id: response.id, name: response.name, email: response.email })
      const user = { id: response.id, name: response.name, email: response.email }
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(user))
      // Set flag to indicate fresh login
      sessionStorage.setItem('justLoggedIn', 'true')
      dispatch(setCredentials({ user, token: response.token }))
      console.log('Login successful:', response)
      onLoginSuccess()
    } catch (err: any) {

      console.error('Login error:', err?.data?.message)
      setError(err?.data?.message || 'Invalid email or password')
    }
  }

  return (
    <IonPage>
      <IonContent scrollY={false}>
        <div className="login-container">
          <div className="background-section">
            <img 
              src="https://images.unsplash.com/photo-1685020111070-75ca9f85df32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHNreSUyMHN0YXJzJTIwcHVycGxlfGVufDF8fHx8MTc2MjY3ODgxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Background"
              className="background-image"
            />
            <div className="gradient-overlay"></div>
          </div>

          <div className="form-section">
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-header">
                <h1>Welcome Back</h1>
                <p>Sign in to continue</p>
                {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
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

              <IonButton type="submit" expand="block" className="login-button" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </IonButton>

              <div className="register-link">
                <p>
                  Don't have an account?{' '}
                  <button type="button" onClick={onRegisterClick}>
                    Register
                  </button>
                </p>
              </div>
            </form>
          </div>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Login