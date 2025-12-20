import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/react'
import { IonReactRouter } from '@ionic/react-router'
import { Route, Redirect, useLocation } from 'react-router-dom'
import { chatbubbles, nutrition, person } from 'ionicons/icons'
import { useState, useEffect } from 'react'
import Chat from './Chat'
import Diet from './Diet'
import Profile from './Profile'
import ProfilePage from './ProfilePage'
import ChatScreen from './ChatScreen'
import './Home.css'

const TabBarWrapper: React.FC<{ activeTab: number; setActiveTab: (tab: number) => void }> = ({ activeTab, setActiveTab }) => {
  const location = useLocation()
  const isChatScreen = location.pathname.startsWith('/chat')
  
  if (isChatScreen) return null
  
  return (
    <div className="tab-bar-wrapper">
      <div className="tab-slider" style={{ transform: `translateX(${activeTab * 100}%)` }}></div>
      <IonTabBar slot="bottom" className="dark-tab-bar">
        <IonTabButton tab="experts" href="/home/experts" onClick={() => setActiveTab(0)}>
          <IonIcon icon={chatbubbles} />
          <IonLabel>Experts</IonLabel>
        </IonTabButton>
        
        <IonTabButton tab="diet" href="/home/diet" onClick={() => setActiveTab(1)}>
          <IonIcon icon={nutrition} />
          <IonLabel>AI Diet</IonLabel>
        </IonTabButton>
        
        <IonTabButton tab="profile" href="/home/profile" onClick={() => setActiveTab(2)}>
          <IonIcon icon={person} />
          <IonLabel>Profile</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </div>
  )
}

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0)
  console.log('activeTab', activeTab)

  useEffect(() => {
    // Check if user just logged in
    const justLoggedIn = sessionStorage.getItem('justLoggedIn')
    if (justLoggedIn === 'true') {
      // Clear the flag
      sessionStorage.removeItem('justLoggedIn')
      // Force navigation to experts page
      window.history.replaceState(null, '', '/home/experts')
    }
  }, [])

  return (
    <>
    <svg style={{ display: 'none' }}>
      <filter
        id="glass-distortion"
        x="0%"
        y="0%"
        width="100%"
        height="100%"
        filterUnits="objectBoundingBox"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.01 0.01"
          numOctaves="1"
          seed="5"
          result="turbulence"
        />
        <feComponentTransfer in="turbulence" result="mapped">
          <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
          <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
          <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
        </feComponentTransfer>
        <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
        <feSpecularLighting
          in="softMap"
          surfaceScale="5"
          specularConstant="1"
          specularExponent="100"
          lightingColor="white"
          result="specLight"
        >
          <fePointLight x="-200" y="-200" z="300" />
        </feSpecularLighting>
        <feComposite
          in="specLight"
          operator="arithmetic"
          k1="0"
          k2="1"
          k3="1"
          k4="0"
          result="litImage"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="softMap"
          scale="150"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/chat/:expertId/:expertName/:specialty" component={ChatScreen} />
        <Route path="/home">
          <IonTabs className="dark-tabs">
            <IonRouterOutlet>
              <Route exact path="/home/experts" component={Chat} />
              <Route exact path="/home/chat" component={Chat} />
              <Route exact path="/home/diet" component={Diet} />
              <Route exact path="/home/profile" component={Profile} />
              <Route exact path="/home/profile-edit" component={ProfilePage} />
              <Route exact path="/home">
                <Redirect to="/home/experts" />
              </Route>
            </IonRouterOutlet>
            
            <TabBarWrapper activeTab={activeTab} setActiveTab={setActiveTab} />
          </IonTabs>
        </Route>
        <Route exact path="/">
          <Redirect to="/home/experts" />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
    </>
  )
}

export default Home