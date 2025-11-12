import {
  ServicesCurts,
  ServicesList,
  ServiceCard,
  ServiceTitle,
  ServicePrice,
  ServicesHeader
} from './styles'

const servicos = [
  { nome: 'Corte Masculino', preco: 'R$ 40,00' },
  { nome: 'Barba Completa', preco: 'R$ 30,00' },
  { nome: 'Corte + Barba', preco: 'R$ 60,00' },
  { nome: 'Sobrancelha', preco: 'R$ 15,00' },
  { nome: 'Pigmentação', preco: 'R$ 50,00' },
  { nome: 'Hidratação Capilar', preco: 'R$ 25,00' },
  { nome: 'Corte Infantil', preco: 'R$ 30,00' },
  { nome: 'Luzes/Mechas', preco: 'R$ 80,00' },
  { nome: 'Platinado', preco: 'R$ 120,00' },
  { nome: 'Relaxamento', preco: 'R$ 60,00' },
  { nome: 'Design de Barba', preco: 'R$ 35,00' },
  { nome: 'Massagem Facial', preco: 'R$ 20,00' }
]

export const Services = () => (
  <ServicesCurts>
    <div className="container">
      <ServicesHeader>
        <h2>Serviços</h2>
        <p>Conheça todos os nossos serviços e valores</p>
      </ServicesHeader>
      <ServicesList>
        {servicos.map((servico, idx) => (
          <ServiceCard key={idx}>
            <ServiceTitle>{servico.nome}</ServiceTitle>
            <ServicePrice>{servico.preco}</ServicePrice>
          </ServiceCard>
        ))}
      </ServicesList>
    </div>
  </ServicesCurts>
)

export default Services
