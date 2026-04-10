// frontend/src/components/HomeTab.jsx
export default function HomeTab({ onSelectTab }) {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px', backgroundColor: '#1a1a1a', borderRadius: '15px' }}>
      <h2 style={{ fontSize: '2rem', color: 'white', marginBottom: '10px' }}>Hôm nay bạn muốn ăn thế nào?</h2>
      <p style={{ color: '#aaa', marginBottom: '40px' }}>Hãy chọn một chế độ để hệ thống AI đưa ra gợi ý tốt nhất cho bạn.</p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
        <div 
          onClick={() => onSelectTab('cooking')}
          style={{ width: '250px', height: '200px', backgroundColor: '#2b8a3e', borderRadius: '15px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
        >
          <span style={{ fontSize: '60px' }}>🍳</span>
          <h3 style={{ color: 'white', marginTop: '15px' }}>Tự Nấu Ăn</h3>
        </div>

        <div 
          onClick={() => onSelectTab('eatingOut')}
          style={{ width: '250px', height: '200px', backgroundColor: '#d9480f', borderRadius: '15px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
        >
          <span style={{ fontSize: '60px' }}>🛵</span>
          <h3 style={{ color: 'white', marginTop: '15px' }}>Đi Ăn Ngoài</h3>
        </div>
      </div>
    </div>
  )
}