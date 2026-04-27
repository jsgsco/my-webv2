import styled from 'styled-components';
import { motion } from 'framer-motion';

export const Button = styled(motion.button)`
  background: ${({ variant, theme }) => 
    variant === 'outline' ? 'transparent' : `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`
  };
  color: ${({ theme }) => theme.colors.text};
  border: ${({ variant, theme }) => 
    variant === 'outline' ? `1px solid ${theme.colors.primary}` : 'none'
  };
  padding: 0.8rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: ${({ theme }) => theme.transitions.standard};
  
  &:hover {
    box-shadow: ${({ variant, theme }) => 
      variant === 'outline' ? `0 0 15px ${theme.colors.primary}44` : `0 10px 20px ${theme.colors.secondary}44`
    };
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;
