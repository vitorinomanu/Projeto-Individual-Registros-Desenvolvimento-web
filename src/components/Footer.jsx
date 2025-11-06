import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background-color: #000;      
  color: #fff;                 
  text-align: center;
  padding: 15px 0;
  font-size: 14px;
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
`;

export default function Footer() {
  return (
    <FooterContainer>
       {new Date().getFullYear()} Manuella Vitorino — © Todos os direitos reservados.
    </FooterContainer>
  );
}