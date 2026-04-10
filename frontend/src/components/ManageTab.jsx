// frontend/src/components/ManageTab.jsx
import { useState, useEffect } from 'react'
import axios from 'axios'
import { ArrowLeft } from 'lucide-react'

export default function ManageTab({ onBack, user }) {
  const [meals, setMeals] = useState([])
  const [name, setName] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [prepTime, setPrepTime] = useState('')
  const [mealType, setMealType] = useState('Ăn trưa')

  const fetchMeals = () => {
    axios.get('http://localhost:8000/api/meals')
      .then(response => setMeals(response.data.data))
      .catch(error => console.error("Lỗi:", error))
  }

  useEffect(() => {
    fetchMeals()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!user) return alert("Bạn cần đăng nhập để thêm món!")
    
    const newMeal = {
      name, 
      ingredients: ingredients.split(',').map(item => item.trim()), 
      prep_time: parseInt(prepTime), 
      meal_type: mealType
    }
    
    axios.post('http://localhost:8000/api/meals', newMeal).then(() => {
        alert("Đã thêm thành công!")
        fetchMeals()
        setName('')
        setIngredients('')
        setPrepTime('')
    }).catch(() => alert("Có lỗi xảy ra!"))
  }

  return (
    <div style={{ position: 'relative', paddingTop: '40px' }}>
      
      <button onClick={onBack} style={{ position: 'absolute', top: '0', left: '0', display: 'flex', alignItems: 'center', gap: '5px', background: 'transparent', color: '#aaa', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
        <ArrowLeft size={20} /> Quay lại trang chủ
      </button>

      <div style={{ display: 'flex', gap: '30px', marginTop: '20px' }}>
        <div style={{ flex: 1, backgroundColor: '#242424', padding: '20px', borderRadius: '10px' }}>
          <h2 style={{ color: '#ff6b6b', marginTop: 0 }}>➕ Nhập Món Mới</h2>
          {user ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input required placeholder="Tên món (VD: Thịt heo luộc)" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #555', background: '#333', color: 'white' }} />
              <input required placeholder="Nguyên liệu (VD: Thịt heo, Bánh tráng)" value={ingredients} onChange={(e) => setIngredients(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #555', background: '#333', color: 'white' }} />
              <input required type="number" placeholder="Thời gian nấu (phút)" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #555', background: '#333', color: 'white' }} />
              <select value={mealType} onChange={(e) => setMealType(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #555', background: '#333', color: 'white' }}>
                <option>Ăn sáng</option><option>Ăn trưa</option><option>Ăn tối</option>
              </select>
              <button type="submit" style={{ padding: '12px', borderRadius: '5px', background: '#2b8a3e', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Lưu vào hệ thống</button>
            </form>
          ) : (
            <p style={{ color: '#888', fontStyle: 'italic' }}>Bạn cần đăng nhập để nhập dữ liệu.</p>
          )}
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ color: '#ff6b6b', marginTop: 0 }}>📋 Dữ liệu món ăn</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '500px', overflowY: 'auto', paddingRight: '10px' }}>
            {meals.map((meal) => (
              <div key={meal._id} style={{ border: '1px solid #444', padding: '15px', borderRadius: '8px', backgroundColor: '#1a1a1a' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#51cf66' }}>{meal.name} <span style={{ fontSize: '14px', color: '#888' }}>({meal.meal_type})</span></h3>
                <p style={{ margin: '5px 0', fontSize: '14px' }}><strong>🛒 Nguyên liệu:</strong> {meal.ingredients.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}