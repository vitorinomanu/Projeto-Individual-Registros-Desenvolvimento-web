import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Card = styled.div`
  border: 1px solid #eee;
  padding: 20px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.03);
  max-width: 450px;
  margin: 40px auto;
`

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px dashed #f0f0f0;
  font-size: 14px;
`

const Key = styled.div`color: #666;`
const Value = styled.div`font-weight: 600;`

const Button = styled.button`
  padding: 10px 14px;
  border-radius: 6px;
  border: 0;
  background: #111;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #333;
  }
`

export default function Confirmation() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state || !state.sent) {
    return (
      <Card>
        <h2>Nenhum cadastro encontrado</h2>
        <p>Volte ao formulário para enviar um novo cadastro.</p>
        <div style={{ marginTop: 12 }}>
          <Button onClick={() => navigate('/')}>Ir para formulário</Button>
        </div>
      </Card>
    )
  }

  const { sent } = state

  return (
    <Card>
      <h2>Cadastro salvo com sucesso!</h2>
      <div style={{ marginTop: 12 }}>
        <Row><Key>Nome</Key><Value>{sent.nome} {sent.sobrenome}</Value></Row>
        <Row><Key>Data de nascimento</Key><Value>{sent.nascimento || '-'}</Value></Row>
        <Row><Key>Telefone</Key><Value>{sent.telefone || '-'}</Value></Row>
        <Row><Key>E-mail</Key><Value>{sent.email}</Value></Row>
        <Row><Key>Endereço</Key><Value>{sent.endereco || '-'}</Value></Row>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'center' }}>
        <Button onClick={() => navigate('/')}>Novo cadastro</Button>
        <Button onClick={() => navigate('/registros')} style={{ background: '#666' }}>
          Ver registros
        </Button>
      </div>
    </Card>
  )
}