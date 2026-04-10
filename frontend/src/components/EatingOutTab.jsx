// frontend/src/components/EatingOutTab.jsx
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

export default function EatingOutTab({ onBack }) {
  const [searchMealType, setSearchMealType] = useState('Ăn tối')
  const [suggestedMeals, setSuggestedMeals] = useState([])

  const handleSuggestEatingOut = () => {
    const outMeals = {
      'Ăn sáng': [
        { name: 'Phở bò', matched: ['Nóng hổi, đậm đà'], missing: ['Quán Phở gần nhà'] },
        { name: 'Bánh mì chảo', matched: ['Nhanh gọn, đủ chất'], missing: ['Quán đầu ngõ'] },
        { name: 'Xôi mặn', matched: ['Chắc bụng'], missing: ['Xe xôi vỉa hè'] }
      ],
      'Ăn trưa': [
        { name: 'Cơm tấm sườn bì', matched: ['No lâu, hấp dẫn'], missing: ['Quán cơm tấm nổi tiếng'] },
        { name: 'Bún đậu mắm tôm', matched: ['Đổi vị, lạ miệng'], missing: ['Quán cô chủ vui tính'] }
      ],
      'Ăn tối': [
        { name: 'Lẩu bò / Lẩu Thái', matched: ['Phù hợp tụ tập'], missing: ['Nên đặt bàn trước nhé'] },
        { name: 'Thịt nướng Hàn Quốc', matched: ['Xèo xèo hấp dẫn'], missing: ['Nhớ mang tạp dề'] },
        { name: 'Sushi / Sashimi', matched: ['Thanh mát, nhẹ bụng'], missing: ['Nhà hàng đồ Nhật'] }
      ]
    };
    const mealsForTime = outMeals[searchMealType] || outMeals['Ăn tối'];
    const shuffled = [...mealsForTime].sort(() => 0.5 - Math.random());
    setSuggestedMeals(shuffled.slice(0, 2));
  }

  return (
    <div style={{ backgroundColor: '#d9480f', padding: '30px', borderRadius: '15px', position: 'relative', textAlign: 'center' }}>
      
      <button onClick={onBack} style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', alignItems: 'center', gap: '5px', background: 'transparent', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
        <ArrowLeft size={20} /> Quay lại
      </button>

      <h2 style={{ color: 'white', marginTop: '10px', fontSize: '24px' }}>🛵 Cùng xem hôm nay có quán gì ngon!</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', margin: '20px 0' }}>
        <select value={searchMealType} onChange={(e) => setSearchMealType(e.target.value)} style={{ width: '200px', padding: '15px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '16px' }}>
          <option>Ăn sáng</option><option>Ăn trưa</option><option>Ăn tối</option>
        </select>
        <button onClick={handleSuggestEatingOut} style={{ padding: '15px 30px', borderRadius: '8px', background: '#212529', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
          🎲 Quay số ngẫu nhiên
        </button>
      </div>

      {suggestedMeals.length > 0 && (
        <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {suggestedMeals.map((meal, index) => (
            <div key={index} style={{ minWidth: '300px', backgroundColor: 'white', color: 'black', padding: '20px', borderRadius: '10px', textAlign: 'left', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#d9480f', fontSize: '20px' }}>{meal.name}</h3>
              <p style={{ margin: '5px 0' }}><strong>✨ Điểm nhấn:</strong> <span style={{ color: '#e67700', fontWeight: 'bold' }}>{meal.matched.join(', ')}</span></p>
              <p style={{ margin: '5px 0', color: '#2b8a3e' }}><strong>📍 Lưu ý:</strong> {meal.missing.join(', ')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}