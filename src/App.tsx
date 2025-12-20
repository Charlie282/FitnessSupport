import { IonApp } from '@ionic/react'
import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setCredentials } from './store/authSlice'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'

// import { StatusBar, Style } from '@capacitor/status-bar' 
// actually, we can't use this plugin because it fails to install.
// We will rely on CSS safe areas.

function App() {
  const [showLogin, setShowLogin] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const dispatch = useDispatch()
  console.log('isAuthenticated' , isAuthenticated)
  
  useEffect(() => {
    // StatusBar initialization removed due to install failure

    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    console.log('Checking auth - token:', token, 'user:', user)
    
    if (token && user && user !== 'undefined' && user !== 'null') {
      try {
        const parsedUser = JSON.parse(user)
        console.log('Parsed user:', parsedUser)
        dispatch(setCredentials({ user: parsedUser, token }))
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    } else {
      console.log('No valid auth data found')
    }
    setIsLoading(false)
  }, [dispatch])

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
  }

  if (isLoading) {
    return <IonApp className="safe-area-top safe-area-bottom"></IonApp>
  }

  if (isAuthenticated) {
    console.log('Authenticated - rendering Home')
    return (
      <IonApp className="safe-area-top safe-area-bottom">
        <Home />
      </IonApp>
    )
  }

  return (
    <IonApp className="safe-area-top safe-area-bottom">
      {showLogin ? (
        <Login onRegisterClick={() => setShowLogin(false)} onLoginSuccess={handleAuthSuccess} />
      ) : (
        <Register onLoginClick={() => setShowLogin(true)} onRegisterSuccess={handleAuthSuccess} />
      )}
    </IonApp>
  )
}

export default App
