import { useState } from 'react'
import { api } from '../services/api'
import Keypad from '../components/Keypad'

export default function Login({ onSuccess }){
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setLoading(true); setError('')
    try {
      const { data } = await api.post('/auth/login-pin', { pin })
      onSuccess(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Gabim serveri')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h1 className="text-xl font-semibold mb-4 text-center">Hyrje me PIN</h1>
        <input value={pin} onChange={(e)=>setPin(e.target.value)} type="password" placeholder="PIN" className="border w-full p-2 rounded mb-3 text-center text-2xl" />
        <Keypad onPress={(d)=>setPin(p=> (d==='C'? '' : p + d))} />
        {error && <div className="text-red-600 text-sm mt-2">{error}</div>}
        <button onClick={handleSubmit} disabled={loading} className="mt-3 w-full py-2 rounded bg-black text-white">{loading? 'Duke u futur...' : 'Futu'}</button>
      </div>
    </div>
  )
}
