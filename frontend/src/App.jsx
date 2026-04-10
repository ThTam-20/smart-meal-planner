import { useState, useEffect } from 'react'
import { auth, provider } from './firebase'
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'

import HomeTab from './components/HomeTab'
import CookingTab from './components/CookingTab'
import EatingOutTab from './components/EatingOutTab'
import ManageTab from './components/ManageTab'

// 1. MANG COMPONENT CON RA NGOÀI APP
// Nhận thêm activeTab và setActiveTab từ bên ngoài truyền vào
const SidebarButton = ({ id, icon, label, activeTab, setActiveTab }) => (
  <button 
    onClick={() => setActiveTab(id)}
    style={{
      display: 'flex', alignItems: 'center', gap: '15px', width: '100%', padding: '12px 20px', 
      marginBottom: '10px', borderRadius: '10px', border: 'none', cursor: 'pointer',
      fontSize: '16px', fontWeight: 'bold', transition: 'all 0.2s',
      backgroundColor: activeTab === id ? '#0ea5e9' : 'transparent',
      color: activeTab === id ? 'white' : '#64748b'
    }}
  >
    <span style={{ fontSize: '20px' }}>{icon}</span> {label}
  </button>
)

// 2. COMPONENT CHÍNH
function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('home') 

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => setUser(currentUser))
    return () => unsubscribe()
  }, [])

  const handleLogin = () => signInWithPopup(auth, provider)
  const handleLogout = () => signOut(auth)

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'sans-serif' }}>
      
      {/* CỘT SIDEBAR BÊN TRÁI */}
      <div style={{ width: '260px', backgroundColor: '#ffffff', padding: '20px', display: 'flex', flexDirection: 'column', boxShadow: '2px 0 10px rgba(0,0,0,0.03)' }}>
        <h2 style={{ color: '#1e293b', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '28px' }}>🍽️</span> Meal Planner
        </h2>

        <div style={{ flex: 1 }}>
          {/* Truyền thêm state cho các nút bấm */}
          <SidebarButton id="home" icon="🏠" label="Dashboard" activeTab={activeTab} setActiveTab={setActiveTab} />
          <SidebarButton id="cooking" icon="🍳" label="Nấu ăn" activeTab={activeTab} setActiveTab={setActiveTab} />
          <SidebarButton id="eatingOut" icon="🛵" label="Ăn ngoài" activeTab={activeTab} setActiveTab={setActiveTab} />
          <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />
          <SidebarButton id="manage" icon="⚙️" label="Quản lý Data" activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* THÔNG TIN USER */}
        <div style={{ marginTop: 'auto', padding: '15px', backgroundColor: '#f8fafc', borderRadius: '12px' }}>
          {user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={user.photoURL} alt="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                <div>
                  <p style={{ margin: 0, fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}>{user.displayName}</p>
                </div>
              </div>
              <button onClick={handleLogout} style={{ width: '100%', padding: '8px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Đăng xuất</button>
            </div>
          ) : (
            <button onClick={handleLogin} style={{ width: '100%', padding: '10px', background: '#4285F4', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Đăng nhập Google</button>
          )}
        </div>
      </div>

      {/* KHU VỰC NỘI DUNG CHÍNH */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        {activeTab === 'home' && <HomeTab onSelectTab={setActiveTab} />}
        {activeTab === 'cooking' && <CookingTab onBack={() => setActiveTab('home')} />}
        {activeTab === 'eatingOut' && <EatingOutTab onBack={() => setActiveTab('home')} />}
        {activeTab === 'manage' && <ManageTab onBack={() => setActiveTab('home')} user={user} />}
      </div>

    </div>
  )
}

export default App