export const ButtonArea = styled.div`
  margin-top: 24px;
  display: flex;
  justify-content: flex-start;
  @media (max-width: 768px) {
    justify-content: center;
  }
`

export const AgendarButton = styled.button`
  background: #e0a800;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 32px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: background 0.2s, box-shadow 0.2s;
  &:hover {
    background: #c89600;
    box-shadow: 0 4px 16px rgba(224, 168, 0, 0.15);
  }
`
import { styled } from 'styled-components'

export const Container = styled.div`
  margin: 0 auto;
  padding: 20px;
  font-family: 'Arial, sans-serif';
  color: #333;
  display: flex;
  gap: 52px;

  div {
    margin-bottom: 16px;
    font-size: 1.2rem;
    span {
      color: #e0a800;
    }
  }

  div:first-child {
    font-size: 1.5rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0;
    div {
      margin-bottom: 0;
    }
    div:last-child {
      margin-bottom: 24px;
    }
  }
`
export const Description = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  margin-top: 8px;
`

export const Perfil = styled.img`
  width: 320px;
  height: 320px;
  border-radius: 10%;
  object-fit: cover;
  margin-left: 24px;
  @media (max-width: 768px) {
    margin: 0 auto 24px auto;
    display: block;
  }
`
