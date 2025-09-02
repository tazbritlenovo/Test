import { useEffect, useState } from 'react'
import { api } from '../services/api'
import OrderPanel from '../components/OrderPanel'

export default function Tables({ user, onLogout }){
  const [tables, setTables] = useState([])
  const [selected, setSelected] = useState(null)

  const load = async ()=>{
    const { data } = await api.get('/tables')
    setTables(data)
  }

  useEffect(()=>{ load() }, [])

  return (
    <div className="min-h-screen flex">
      <div className="w-2/3 p-4">
        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-semibold">Tavolinat</h1>
          <div className="flex items-center gap-2">
            <span>{user?.name} ({user?.role})</span>
            <button onClick={onLogout} className="px-3 py-1 border rounded">Dil</button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {tables.map(t => (
            <button key={t._id} onClick={()=>setSelected(t)} className={"p-6 rounded shadow text-center " + (t.status==='free' ? 'bg-green-100' : t.status==='bill' ? 'bg-yellow-100' : 'bg-red-100')}>
              <div className="text-lg font-medium">{t.name}</div>
              <div className="text-sm">Vende: {t.seats}</div>
              <div className="text-xs">Status: {t.status}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="w-1/3 border-l p-4">
        <OrderPanel table={selected} />
      </div>
    </div>
  )
}
