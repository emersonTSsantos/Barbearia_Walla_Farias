import { Lista, Container, Titulo } from './styles'

export const Home = () => (
  <Container>
    <div className="container">
      <Lista>
        <li>
          <a href="">QUEM SOMOS?</a>
        </li>

        <li>
          <a href="">SERVIÇOS</a>
        </li>

        <li>
          <a href="">REDE</a>
        </li>

        <li>
          <a href="">CONTATO</a>
        </li>
      </Lista>

      <Titulo>
        <h2>Barbearia Wallas Farias</h2>
        <img
          src="https://steemitimages.com/DQmdxTDohVcHMjkkSXtE2jkScCBczT1nVQHtFD2nPvjydef/separador%20de%20texto%202.png"
          alt=""
        />
      </Titulo>
    </div>
  </Container>
)

export default Home
