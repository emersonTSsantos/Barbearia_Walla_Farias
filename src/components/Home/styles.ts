import styled from 'styled-components'
import { cores } from '../../styles'

export const Container = styled.div`
  position: relative;
  background-image: url('https://img.cdndsgni.com/preview/11222201-m.jpg');
  background-size: cover;
  background-position: center;
  height: 70vh;
  clip-path: polygon(0 0, 100% 0, 100% 90%, 50% 100%, 0 90%);

  /* Pseudo-elemento para aplicar a sombra */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(
      0,
      0,
      0,
      0.7
    ); /* Agora os valores estão em linhas separadas */
    z-index: 0; /* Overlay abaixo do conteúdo */
  }

  /* Garantir que o conteúdo dentro do Container fique acima da imagem */
  .container {
    position: relative;
    z-index: 1;
  }
`

export const Lista = styled.ul`
  padding: 30px 0px;
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;

  a {
    color: ${cores.Branca};

    &:hover {
      color: ${cores.amarelo}; /* Ajuste a cor do hover conforme necessário */
    }
  }
`

export const Titulo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 200px;

  h2 {
    margin-bottom: 20px;
  }

  img {
    height: 50px;
  }
`
