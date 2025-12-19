import { IonContent, IonPage, IonCard, IonCardContent, IonSkeletonText } from '@ionic/react'
import { useHistory } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useState, useEffect, useMemo } from 'react'
import { apiService } from '../services/api'
import type { Expert } from '../services/api'
import './Chat.css'
import { env } from '../config/env'
import Logo from '../assets/image/Logo.png'
import AVT1 from '../assets/image/AVT1.png'
import AVT2 from '../assets/image/AVT2.png'

const Chat: React.FC = () => {
  const history = useHistory()
  const token = useSelector((state: any) => state.auth.token)
  const [experts, setExperts] = useState<Expert[]>([])
  const [loading, setLoading] = useState(true)
  const baseUrl = env.baseUrl
  
  useEffect(() => {
    if (token) {
      apiService.getExperts(token)
        .then(data => {
          setExperts(data)
          setLoading(false)
        })
        .catch(error => {
          console.error('Failed to fetch experts:', error)
          setLoading(false)
        })
    }
  }, [token])

  const expertList  = useMemo(() => {
    if (!experts) return []
    return experts.map(expert => ({
      id: expert._id,
      name: expert.name,
      expertId: expert.expertId,
      description: expert.description,
      specialty: expert.specialty,
      imageUrl: `${baseUrl}${expert.imageUrl}`
    }))
  }, [experts])
  console.log("experts list" , expertList)
  
  const handleExpertClick = (expertId: string, name: string, specialty: string) => {
    // Navigate directly to chat since physical details are now mandatory during registration
    history.push(`/chat/${expertId}/${encodeURIComponent(name)}/${encodeURIComponent(specialty)}`)
  }

  return (
    <IonPage className="dark-page">
      <IonContent className="dark-content">
        <div className="fitlife-container">
          <div className="app-header">
            <img src={Logo} alt="FitTalk" className="app-logo" />
          </div>
          <div className="header-divider"></div>
          
          <div className="experts-section">
            <h2>Fitness Experts</h2>
            <p className="section-subtitle">Choose your perfect trainer</p>
            
            <div className="experts-grid">
              {loading ? (
                <>
                  {[1, 2].map((index) => (
                    <IonCard key={index} className="expert-card skeleton-card">
                      <IonCardContent>
                        <div className="skeleton-image">
                          <IonSkeletonText animated style={{ width: '100%', height: '230px', borderRadius: '16px 16px 0 0' }} />
                        </div>
                        <div className="expert-details">
                          <IonSkeletonText animated style={{ width: '40%', height: '24px', marginBottom: '8px' }} />
                          <IonSkeletonText animated style={{ width: '60%', height: '16px', marginBottom: '12px' }} />
                          <IonSkeletonText animated style={{ width: '100%', height: '14px', marginBottom: '6px' }} />
                          <IonSkeletonText animated style={{ width: '80%', height: '14px' }} />
                        </div>
                      </IonCardContent>
                    </IonCard>
                  ))}
                </>
              ) : (
                expertList.map(expert => (
                  <IonCard key={expert.id} className="expert-card" button onClick={() => handleExpertClick(expert.expertId, expert.name, expert.specialty)}>
                    <IonCardContent>
                      <img 
                        src={expert.name === 'Rahul' ? AVT1 : expert.name === 'Kriti' ? AVT2 : expert.imageUrl} 
                        alt={expert.name} 
                        className="expert-image"
                      />
                     <div className="expert-details">
                        <h3>{expert.name}</h3>
                        <p className="languages">{expert.specialty}</p>
                        <p className="description">{expert.description}</p>
                      </div>
                    </IonCardContent>
                  </IonCard>
                ))
              )}
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Chat