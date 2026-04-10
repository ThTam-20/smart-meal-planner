import { useState } from 'react'
import axios from 'axios'
import { ArrowLeft, Search } from 'lucide-react'

export default function CookingTab({ onBack }) {
  const [mainIngredient, setMainIngredient] = useState('')
  const [searchMealType, setSearchMealType] = useState('Ăn tối')
  const [suggestedMeals, setSuggestedMeals] = useState([])

  const handleSuggestCooking = () => {
    if (!mainIngredient) return alert("Vui lòng nhập nguyên liệu!")
    const payload = { available_ingredients: [mainIngredient], current_meal_type: searchMealType, user_id: user.uid }
    
    axios.post('http://localhost:8000/api/recommend', payload)
      .then(res => {
        setSuggestedMeals(res.data.recommendations)
        if (res.data.recommendations.length === 0) alert(`Chưa có món nào dùng "${mainIngredient}"!`)
      })
  }

  // Khối CSS chung cho các Card màu trắng
  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '25px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
    border: '1px solid #f1f5f9'
  }

  return (
    <div>
      {/* HEADER BÊN TRONG TAB */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', gap: '15px' }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', background: '#ffffff', color: '#64748b', border: '1px solid #e2e8f0', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ margin: 0, color: '#1e293b', fontSize: '28px' }}>Góc Nấu Ăn</h1>
          <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Nhập nguyên liệu bạn đang có để tìm món phù hợp.</p>
        </div>
      </div>
      
      {/* KHU VỰC TÌM KIẾM (CARD TRẮNG) */}
      <div style={{ ...cardStyle, display: 'flex', gap: '15px', alignItems: 'center', maxWidth: '800px' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: '#f8fafc', padding: '0 15px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <Search size={20} color="#94a3b8" />
          <input 
            placeholder="VD: Thịt heo, Trứng, Cà chua..."
            value={mainIngredient} 
            onChange={(e) => setMainIngredient(e.target.value)}
            style={{ width: '100%', padding: '15px 10px', border: 'none', background: 'transparent', fontSize: '16px', outline: 'none', color: '#334155' }} 
          />
        </div>
        
        <select value={searchMealType} onChange={(e) => setSearchMealType(e.target.value)} style={{ padding: '15px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc', cursor: 'pointer', fontSize: '16px', color: '#334155', outline: 'none' }}>
          <option>Ăn sáng</option><option>Ăn trưa</option><option>Ăn tối</option>
        </select>
        
        <button onClick={handleSuggestCooking} style={{ padding: '15px 30px', borderRadius: '10px', background: '#0ea5e9', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 4px 6px rgba(14, 165, 233, 0.2)' }}>
          Tìm món
        </button>
      </div>

      {/* KẾT QUẢ GỢI Ý */}
      {suggestedMeals.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h2 style={{ color: '#1e293b', marginBottom: '20px', fontSize: '20px' }}>Đề xuất cho bạn ({suggestedMeals.length})</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
            {suggestedMeals.map((meal, index) => (
              <div key={index} style={{ ...cardStyle, transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <h3 style={{ margin: '0 0 15px 0', color: '#0f172a', fontSize: '22px' }}>{meal.name}</h3>
                
                <div style={{ padding: '12px', background: '#f0fdf4', borderRadius: '8px', marginBottom: '10px' }}>
                  <p style={{ margin: 0, fontSize: '14px', color: '#166534' }}><strong>✅ Đã có:</strong> {meal.matched.join(', ')}</p>
                </div>
                
                {meal.missing.length > 0 && (
                  <div style={{ padding: '12px', background: '#fef2f2', borderRadius: '8px' }}>
                    <p style={{ margin: 0, fontSize: '14px', color: '#991b1b' }}><strong>🛒 Mua thêm:</strong> {meal.missing.join(', ')}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}