import { useEffect, useState } from 'react'
import { api, setToken } from './services/api'
import Login from './pages/Login'
import Tables from './pages/Tables'

export default function App() {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    if (token) setToken(token)
    return token ? { token, user: JSON.parse(user || '{}') } : null
  })

  if (!auth) return <Login onSuccess={(data)=>{ 
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token);
    setAuth(data);
  }}/>

  return <Tables user={auth.user} onLogout={()=>{
    localStorage.clear();
    setAuth(null);
  }}/>
}
