import React from 'react'
import styled from 'styled-components'
import { Link, useLocation } from 'react-router-dom'

const Wrap = styled.header`
  border-bottom:1px solid #eee;
  padding:12px 16px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  background:#000;
  color:#fff;
`
const Title = styled.h1`
  margin:0;
  font-size:18px;
  font-weight:700;
`
const NavLinks = styled.nav`
  display:flex;
  gap:12px;
  align-items:center;
`
const NavA = styled(Link)`
  color: #fff;
  padding:6px 10px;
  border-radius:6px;
  font-size:14px;
  opacity:0.95;
  &[aria-current='page']{
    background: rgba(255,255,255,0.08);
  }
`

export default function NavBar(){
  const loc = useLocation()
  return (
    <Wrap>
      <Title>Junte-se a nós</Title>
      <NavLinks>
        <NavA to='/' aria-current={loc.pathname === '/' ? 'page' : undefined}>Cadastro</NavA>
        <NavA to='/registros' aria-current={loc.pathname === '/registros' ? 'page' : undefined}>Registros</NavA>
      </NavLinks>
    </Wrap>
  )
}