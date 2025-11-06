export const API_BASE = 'https://jsonplaceholder.typicode.com'

export async function submitRegistration(payload){
  try{
    const res = await fetch(`${API_BASE}/posts`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    })
    if(!res.ok) throw new Error('Status ' + res.status)
    const data = await res.json()
    return { success:true, data }
  }catch(err){
    return { success:false, error: err.message }
  }
}

export async function fetchRegistrations(limit = 10){
  try{
    const res = await fetch(`${API_BASE}/posts?_limit=${limit}`)
    if(!res.ok) throw new Error('Status ' + res.status)
    const data = await res.json()
    
    const mapped = data.map(item => ({
      id: item.id,
      nome: item.title.split(' ')[0] || 'Nome',
      sobrenome: item.title.split(' ')[1] || 'Sobrenome',
      nascimento: '',
      telefone: '',
      email: (item.title.replace(/\s+/g,'.') + '@example.com').toLowerCase(),
      endereco: item.body.slice(0,60)
    }))
    return { success:true, data: mapped }
  }catch(err){
    return { success:false, error: err.message }
  }
}