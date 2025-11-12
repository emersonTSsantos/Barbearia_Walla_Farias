import wallasPerfil from '../../assets/image/wallas_perfil.png'
import {
  Container,
  Description,
  Perfil,
  ButtonArea,
  AgendarButton
} from './styles'

export const Profile = () => (
  <div className="container">
    <Container>
      <div>
        <h1>
          ESTILO E <span>ELEGANCIA</span>{' '}
        </h1>
        <Description>
          Na Barbearia Wallas Farias, oferecemos serviços de excelência com
          atendimento personalizado. Experimente o melhor em cortes masculinos,
          barbas e tratamentos capilares.
        </Description>
        <ButtonArea>
          <AgendarButton>Agendar Horário</AgendarButton>
        </ButtonArea>
      </div>

      <div>
        <Perfil src={wallasPerfil} alt="Wallas Farias - Barbearia" />
      </div>
    </Container>
  </div>
)

export default Profile
