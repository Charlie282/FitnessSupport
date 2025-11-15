import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/react'
import { IonReactRouter } from '@ionic/react-router'
import { Route, Redirect } from 'react-router-dom'
import { chatbubbles, nutrition, person } from 'ionicons/icons'
import Chat from './Chat'
import Diet from './Diet'
import Profile from './Profile'
import ProfilePage from './ProfilePage'
import ChatScreen from './ChatScreen'
import './Home.css'

const Home: React.FC = () => {
  return (
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/chat/:expertId/:expertName" component={ChatScreen} />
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
            
            <IonTabBar slot="bottom" className="dark-tab-bar">
              <IonTabButton tab="experts" href="/home/experts">
                <IonIcon icon={chatbubbles} />
                <IonLabel>Experts</IonLabel>
              </IonTabButton>
              
              <IonTabButton tab="diet" href="/home/diet">
                <IonIcon icon={nutrition} />
                <IonLabel>AI Diet</IonLabel>
              </IonTabButton>
              
              <IonTabButton tab="profile" href="/home/profile">
                <IonIcon icon={person} />
                <IonLabel>Profile</IonLabel>
              </IonTabButton>
            </IonTabBar>
          </IonTabs>
        </Route>
        <Route exact path="/">
          <Redirect to="/home/experts" />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  )
}

export default Home