const res = await fetch('http://localhost:3001/api/v2-lead', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Тест', phone: '+375291234567', segment: 'Для бизнеса', source: 'debug' }),
})
const data = await res.json()
console.log('Status:', res.status)
console.log('Body:', JSON.stringify(data, null, 2))
