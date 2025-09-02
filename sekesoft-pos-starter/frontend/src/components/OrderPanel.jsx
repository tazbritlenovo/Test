import { useEffect, useState } from 'react'
import { api } from '../services/api'

export default function OrderPanel({ table }){
  const [products, setProducts] = useState([])
  const [items, setItems] = useState([])
  const [order, setOrder] = useState(null)

  useEffect(()=>{
    const load = async ()=>{
      const { data } = await api.get('/products')
      setProducts(data)
    }
    load()
  }, [])

  const addItem = async (p) => {
    if (!table) return
    const { data } = await api.post('/orders/add-item', { tableId: table._id, productId: p._id, qty: 1 })
    setOrder(data)
    const newItems = [...(order?.items || []), { name: p.name, price: p.price, qty: 1 }]
    setItems(newItems)
  }

  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  const pay = async ()=>{
    if (!order?._id) return
    const { data } = await api.post(`/orders/${order._id}/pay`)
    window.open(`/api/orders/${order._id}/invoice`, '_blank')
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">{table ? `Tavolina ${table.name}` : 'Zgjidh tavolinë'}</h2>
      <div className="grid grid-cols-2 gap-2 mb-3">
        {products.map(p => (
          <button key={p._id} onClick={()=>addItem(p)} className="p-2 rounded border flex justify-between">
            <span>{p.name}</span>
            <span>{p.price} ALL</span>
          </button>
        ))}
      </div>
      <div className="border rounded p-2 h-56 overflow-auto">
        {(items.length===0) ? <div className="text-sm text-gray-500">Asnjë artikull</div> : items.map((it, idx)=>(
          <div key={idx} className="flex justify-between text-sm py-1">
            <span>{it.name} x{it.qty}</span>
            <span>{it.price} ALL</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-2 font-semibold">
        <span>Totali</span><span>{total} ALL</span>
      </div>
      <button onClick={pay} disabled={!order} className="mt-2 w-full py-2 rounded bg-black text-white disabled:opacity-50">Paguaj & Faturë</button>
    </div>
  )
}
