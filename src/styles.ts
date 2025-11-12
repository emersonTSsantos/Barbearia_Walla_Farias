import { createGlobalStyle } from 'styled-components'

export const cores = {
  Branca: '#F1F1F3',
  cizaEscuro: '#1C1C1C',
  amarelo: '#EDAA00',
  preto: '#030303ff'
}

export const GlobalCss = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Montserrat', sans-seriF;
    text-decoration: none;
    list-style: none;

    body {
      background-color: ${cores.Branca};
      color: ${cores.Branca};
    }

    .container {
      max-width: 1023px;
      width: 100%;
      margin: 0 auto;
    }
  }
`
