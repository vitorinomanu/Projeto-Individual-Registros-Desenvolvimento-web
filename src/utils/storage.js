const KEY = 'cadastros_v1'

export function loadRegistrations(){
  try{
    const raw = localStorage.getItem(KEY)
    if(!raw) return []
    return JSON.parse(raw)
  }catch(e){
    console.error('loadRegistrations', e)
    return []
  }
}

export function saveRegistrations(arr){
  try{
    localStorage.setItem(KEY, JSON.stringify(arr))
  }catch(e){
    console.error('saveRegistrations', e)
  }
}

export function addRegistration(reg){
  const all = loadRegistrations()
  const id = all.length ? Math.max(...all.map(r=>r.id)) + 1 : 1
  const item = {...reg, id}
  all.unshift(item)
  saveRegistrations(all)
  return item
}

export function updateRegistration(id, updates){
  const all = loadRegistrations()
  const updated = all.map(r => r.id === id ? {...r, ...updates} : r)
  saveRegistrations(updated)
  return updated.find(r => r.id === id)
}

export function removeRegistration(id){
  const all = loadRegistrations().filter(r => r.id !== id)
  saveRegistrations(all)
  return all
}