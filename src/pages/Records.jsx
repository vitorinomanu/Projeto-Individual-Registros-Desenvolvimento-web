import React, {useEffect, useState} from 'react'
import styled from 'styled-components'
import { loadRegistrations, removeRegistration, updateRegistration } from '../utils/storage'
import Modal from '../components/Modal'

const Card = styled.div`
  border:1px solid #eee;
  padding:16px;
  border-radius:8px;
  background:#fff;
`
const Table = styled.table`
  width:100%;
  border-collapse:collapse;
`
const Th = styled.th`
  text-align:left;
  padding:8px;
  border-bottom:1px solid #f0f0f0;
  font-size:13px;
  color:#333;
`
const Td = styled.td`
  padding:8px;
  border-bottom:1px dashed #f5f5f5;
  font-size:14px;
`
const Action = styled.button`
  padding:6px 8px;
  margin-right:6px;
  border-radius:6px;
  border:0;
  cursor:pointer;
  font-size:13px;
`
const EditInput = styled.input`
  padding:6px;
  font-size:13px;
  border:1px solid #ddd;
  border-radius:6px;
`

export default function Records(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingItem, setEditingItem] = useState(null)

  useEffect(()=>{
    const regs = loadRegistrations()
    setItems(regs)
    setLoading(false)
  },[])

  function refresh(){
    setItems(loadRegistrations())
  }

  function handleDelete(id){
    const ok = window.confirm('Tem certeza que deseja excluir este registro?')
    if(!ok) return
    removeRegistration(id)
    refresh()
  }

  function startEdit(item){
    setEditingItem({...item})
  }

  function cancelEdit(){
    setEditingItem(null)
  }

  function saveEdit(){
    
    const required = ['nome','sobrenome','email','telefone','endereco','nascimento']
    for(const k of required){
      if(!editingItem[k] || !String(editingItem[k]).trim()){
        setError('Por favor preencha todos os campos no editor antes de salvar.')
        return
      }
    }
    updateRegistration(editingItem.id, editingItem)
    setEditingItem(null)
    refresh()
  }

  if(loading) return <Card>Carregando registros...</Card>
  if(error) return <Card>Erro: {error}</Card>

  return (
    <Card>
      <h2 style={{marginTop:0}}>Registros</h2>
      {items.length === 0 ? <p>Nenhum registro encontrado.</p> : (
        <Table>
          <thead>
            <tr>
              <Th>ID</Th>
              <Th>Nome</Th>
              <Th>E-mail</Th>
              <Th>Telefone</Th>
              <Th>Ações</Th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <Td>{item.id}</Td>
                <Td><strong>{item.nome} {item.sobrenome}</strong></Td>
                <Td>{item.email}</Td>
                <Td>{item.telefone}</Td>
                <Td>
                  <Action onClick={()=>startEdit(item)} style={{background:'#0b74de', color:'#fff'}}>Editar</Action>
                  <Action onClick={()=>handleDelete(item.id)} style={{background:'#c33', color:'#fff'}}>Excluir</Action>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {editingItem && (
        <Modal onClose={cancelEdit}>
          <h3 style={{marginTop:0}}>Editar registro #{editingItem.id}</h3>
          <div style={{display:'grid', gap:8}}>
            <label>Nome</label>
            <EditInput value={editingItem.nome} onChange={e=>setEditingItem(prev=>({...prev, nome:e.target.value}))} />
            <label>Sobrenome</label>
            <EditInput value={editingItem.sobrenome} onChange={e=>setEditingItem(prev=>({...prev, sobrenome:e.target.value}))} />
            <label>Data de nascimento</label>
            <EditInput type='date' value={editingItem.nascimento} onChange={e=>setEditingItem(prev=>({...prev, nascimento:e.target.value}))} />
            <label>Telefone</label>
            <EditInput value={editingItem.telefone} onChange={e=>setEditingItem(prev=>({...prev, telefone:e.target.value}))} />
            <label>E-mail</label>
            <EditInput type='email' value={editingItem.email} onChange={e=>setEditingItem(prev=>({...prev, email:e.target.value}))} />
            <label>Endereço</label>
            <EditInput value={editingItem.endereco} onChange={e=>setEditingItem(prev=>({...prev, endereco:e.target.value}))} />
            <div style={{display:'flex', gap:8, marginTop:10, justifyContent:'flex-end'}}>
              <Action onClick={saveEdit} style={{background:'#111', color:'#fff'}}>Salvar</Action>
              <Action onClick={cancelEdit} style={{background:'#666', color:'#fff'}}>Cancelar</Action>
            </div>
          </div>
        </Modal>
      )}
    </Card>
  )
}