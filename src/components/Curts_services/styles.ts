import styled from 'styled-components'
import { cores } from '../../styles'

export const ServicesCurts = styled.section`
  color: ${cores.preto};
  padding: 60px 0 40px 0;
  background: ${cores.cizaEscuro};
  min-height: 60vh;
`

export const ServicesHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
  h2 {
    font-size: 2.5rem;
    color: ${cores.Branca};
    margin-bottom: 8px;
    font-weight: 700;
    letter-spacing: 1px;
  }
  p {
    color: ${cores.amarelo};
    font-size: 1.1rem;
    font-weight: 400;
  }
`

export const ServicesList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  justify-content: center;

  @media (max-width: 768px) {
    width: 90%;
    margin: 0 auto;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`

export const ServiceCard = styled.div`
  background: ${cores.Branca};
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.07);
  padding: 32px 20px 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: box-shadow 0.2s;
  border: 1px solid #ececec;
  &:hover {
    box-shadow: 0 4px 24px rgba(237, 170, 0, 0.15);
    border-color: ${cores.amarelo};
  }

  @media (max-width: 768px) {
    padding: 10px 8px 12px 8px;
    min-width: 0;
    max-width: 100%;
  }
`

export const ServiceTitle = styled.h3`
  font-size: 1.2rem;
  color: ${cores.cizaEscuro};
  font-weight: 600;
  margin-bottom: 12px;
  text-align: center;
`

export const ServicePrice = styled.span`
  font-size: 1.1rem;
  color: ${cores.amarelo};
  font-weight: 700;
  letter-spacing: 1px;
`
