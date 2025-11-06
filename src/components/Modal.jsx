import React from 'react'
import styled from 'styled-components'

const Backdrop = styled.div`
  position:fixed;
  inset:0;
  background: rgba(0,0,0,0.4);
  display:flex;
  align-items:center;
  justify-content:center;
  z-index:60;
`
const Box = styled.div`
  background:#fff;
  padding:18px;
  border-radius:10px;
  width:420px;
  max-width:92%;
  box-shadow:0 10px 30px rgba(0,0,0,0.2);
`

export default function Modal({children, onClose}){
  return (
    <Backdrop onClick={onClose}>
      <Box onClick={e=>e.stopPropagation()}>{children}</Box>
    </Backdrop>
  )
}