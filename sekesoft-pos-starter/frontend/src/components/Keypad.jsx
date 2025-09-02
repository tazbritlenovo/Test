export default function Keypad({ onPress }){
  const keys = ['1','2','3','4','5','6','7','8','9','0','C']
  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map(k => (
        <button key={k} onClick={()=>onPress(k)} className="py-3 border rounded text-lg">{k}</button>
      ))}
    </div>
  )
}
