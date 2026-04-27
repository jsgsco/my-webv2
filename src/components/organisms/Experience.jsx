import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Calendar, Lock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';
import { SectionTitle } from '../atoms/SectionTitle';
import { Button } from '../atoms/Button';
import { content } from '../../data/content';

const ExperienceWrapper = styled.section`
  padding: 100px 0;
`;

const Timeline = styled.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 20px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${({ theme }) => theme.colors.border};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      left: 15px;
    }
  }
`;

const ExpItem = styled(motion.div)`
  position: relative;
  padding-left: 60px;
  margin-bottom: 4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: 45px;
  }
`;

const ExpDot = styled.div`
  position: absolute;
  left: 11px;
  top: 0;
  width: 20px;
  height: 20px;
  background: ${({ theme }) => theme.colors.background};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  z-index: 1;
  box-shadow: 0 0 10px ${({ theme }) => theme.colors.primary};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    left: 6px;
  }
`;

const ExpCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 2rem;
  border-radius: 15px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 10px 30px rgba(0, 255, 65, 0.1);
  }
`;

const LockedOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;
  padding: 2rem;
  text-align: center;
  border-radius: 15px;
  border: 1px solid ${({ theme }) => theme.colors.primary}44;

  svg {
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 1rem;
    filter: drop-shadow(0 0 10px ${({ theme }) => theme.colors.primary});
  }

  p {
    font-size: 0.9rem;
    color: #fff;
    margin-bottom: 1.5rem;
    font-family: ${({ theme }) => theme.fonts.mono};
  }
`;

const LockedButton = styled(motion.button)`
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  padding: 10px 20px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 1rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #000;
    box-shadow: 0 0 20px ${({ theme }) => theme.colors.primary}66;
  }

  svg {
    margin: 0;
  }
`;

const Role = styled.h3`
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const Company = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Period = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const Experience = () => {
  const { t, i18n } = useTranslation();
  const experiences = t('experience.items', { returnObjects: true });
  const { phone } = content.personalInfo;

  const handleRequestAccess = () => {
    const msg = i18n.language === 'es' 
      ? `Hola Jhon! Vi tu perfil y me gustaría conocer más sobre tu trayectoria y experiencia laboral actual.`
      : `Hello Jhon! I saw your profile and I'd like to know more about your current professional experience and career path.`;
    
    window.open(`https://wa.me/${phone.replace(/\+/g, '').replace(/\s/g, '')}?text=${msg}`, '_blank');
  };

  return (
    <ExperienceWrapper id="experiencia">
      <Container>
        <SectionTitle>{t('experience.title')}</SectionTitle>
        <Timeline>
          {Array.isArray(experiences) && experiences.map((exp, index) => (
            <ExpItem
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <ExpDot />
              <ExpCard>
                {exp.locked && (
                  <LockedOverlay>
                    <Lock size={30} />
                    <p>
                      {i18n.language === 'es' 
                        ? 'Perdón por bloquear mi experiencia, pero por seguridad mejor contáctame.' 
                        : 'Sorry for locking this experience, but for security reasons, please reach out to me.'}
                    </p>
                    <LockedButton 
                      onClick={handleRequestAccess}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShieldCheck size={16} /> {i18n.language === 'es' ? 'SABER MÁS' : 'LEARN MORE'}
                    </LockedButton>
                  </LockedOverlay>
                )}
                <Role>{exp.role}</Role>
                <Company>{exp.company}</Company>
                <Period>
                  <Calendar size={16} /> {exp.period}
                </Period>
                <Description>{exp.description}</Description>
              </ExpCard>
            </ExpItem>
          ))}
        </Timeline>
      </Container>
    </ExperienceWrapper>
  );
};

export default Experience;
