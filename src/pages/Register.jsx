import React, {useState} from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { addRegistration } from '../utils/storage'

const Card = styled.div`
  border:1px solid #eee;
  padding:20px;
  border-radius:8px;
  background:#fff;
  box-shadow: 0 6px 18px rgba(0,0,0,0.03);
`
const Field = styled.div`
  display:flex;
  flex-direction:column;
  margin-bottom:12px;
`
const Label = styled.label`
  font-size:13px;
  margin-bottom:6px;
`
const Input = styled.input`
  padding:10px;
  border-radius:6px;
  border:1px solid #ddd;
  font-size:14px;
`
const Button = styled.button`
  padding:10px 14px;
  border-radius:6px;
  border:0;
  background:#111;
  color:#fff;
  font-weight:600;
  cursor:pointer;
`
const Small = styled.div`
  font-size:13px;
  color:#900;
  margin-bottom:12px;
`

export default function Register(){
  const [form, setForm] = useState({
    nome:'', sobrenome:'', nascimento:'', telefone:'', email:'', endereco:''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  function change(e){
    setForm(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  async function onSubmit(e){
    e.preventDefault()
    setLoading(true)
    setError(null)
   
    for (const [key, value] of Object.entries(form)) {
      if (!value.trim()) {
        setError('Por favor preencha todos os campos antes de enviar.')
        setLoading(false)
        return
      }
    }

    const payload = {...form, createdAt: new Date().toISOString()}
    
    const saved = addRegistration(payload)
    setLoading(false)
  
    navigate('/confirmacao', { state: { sent: saved } })
  }

  return (
    <Card>
      <h2 style={{marginTop:0}}>Formulário de Cadastro</h2>
      {error && <Small>{error}</Small>}
      <form onSubmit={onSubmit}>
        <Field>
          <Label>Nome *</Label>
          <Input name='nome' value={form.nome} onChange={change} required />
        </Field>
        <Field>
          <Label>Sobrenome *</Label>
          <Input name='sobrenome' value={form.sobrenome} onChange={change} required />
        </Field>
        <Field>
          <Label>Data de nascimento *</Label>
          <Input type='date' name='nascimento' value={form.nascimento} onChange={change} required />
        </Field>
        <Field>
          <Label>Telefone *</Label>
          <Input name='telefone' value={form.telefone} onChange={change} placeholder='(99) 99999-9999' required />
        </Field>
        <Field>
          <Label>E-mail *</Label>
          <Input type='email' name='email' value={form.email} onChange={change} required />
        </Field>
        <Field>
          <Label>Endereço *</Label>
          <Input name='endereco' value={form.endereco} onChange={change} required />
        </Field>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <Button type='submit' disabled={loading}>{loading ? 'Salvando...' : 'Salvar'}</Button>
          <Button type='button' onClick={()=>setForm({nome:'',sobrenome:'',nascimento:'',telefone:'',email:'',endereco:''})} style={{background:'#666'}}>Limpar</Button>
        </div>
      </form>
    </Card>
  )
}