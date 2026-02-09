import React from "react";
import "./App.css";
import styled, { keyframes } from "styled-components";

const mover = keyframes`
  0% { transform: translateX(0); }
  50% { transform: translateX(50px); }
  100% { transform: translateX(0); }
`;

const Boton = styled.button`
  color: #9991eb;
  display: flex;
  align-self: center;
  justify-self: center;
  font-weight: bold;
  font-size: 1.3rem;
  background-color: #fff;
  border: 2px solid #9991eb;
  border-radius: 5px;
  padding: 1rem 2rem;
  cursor: pointer;
  transition: all 0.3s ease-in-out;

  &:hover {
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.3);
    background-color: #9991eb;
    color: #fff;
    animation: ${mover} 2s linear infinite;
  }
`;

// Herencia
const BotonPrimario = styled(Boton)`
  width: 90%;
  text-align: center;
  display: inline-block;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

// Cambio de Etiqueta
const BotonEnlace = styled(Boton)`
  text-decoration: none;
`;

export default function App() {
  return (
    <div>
      <h1>App</h1>
      <Container className="botones">
        <Boton>Enviar</Boton>
        <BotonPrimario>Soy un Boton con Herencia</BotonPrimario>
        <BotonEnlace as="a" href="index.html">
          Soy un boton enlace
        </BotonEnlace>
      </Container>
    </div>
  );
}
