import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';
import { Button } from '../atoms/Button';
import { content } from '../../data/content';

const HeroWrapper = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 80px;
  background: radial-gradient(circle at 10% 20%, rgba(0, 255, 65, 0.03) 0%, transparent 40%),
              radial-gradient(circle at 90% 80%, rgba(0, 210, 255, 0.03) 0%, transparent 40%);
`;

const Content = styled.div`
  max-width: 800px;
`;

const Greeting = styled(motion.p)`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  letter-spacing: 2px;
  margin-bottom: 1rem;
  text-transform: uppercase;
  font-family: ${({ theme }) => theme.fonts.mono};
`;

const Name = styled(motion.h1)`
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.primary};
  text-shadow: 2px 2px ${({ theme }) => theme.colors.secondary}, -2px -2px ${({ theme }) => theme.colors.accent};
  position: relative;
  
  &::before {
    content: '${({ children }) => children}';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    color: ${({ theme }) => theme.colors.accent};
    overflow: hidden;
    clip: rect(0, 900px, 0, 0);
    animation: glitch 3s infinite linear alternate-reverse;
  }

  @keyframes glitch {
    0% { clip: rect(44px, 9999px, 56px, 0); }
    10% { clip: rect(12px, 9999px, 34px, 0); }
    20% { clip: rect(67px, 9999px, 89px, 0); }
    30% { clip: rect(23px, 9999px, 45px, 0); }
    40% { clip: rect(78px, 9999px, 12px, 0); }
    50% { clip: rect(34px, 9999px, 67px, 0); }
    100% { clip: rect(0, 9999px, 0, 0); }
  }
`;

const Title = styled(motion.h2)`
  font-size: clamp(1.2rem, 3vw, 2rem);
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 2rem;
  font-family: ${({ theme }) => theme.fonts.mono};
`;

const About = styled(motion.p)`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 3rem;
  line-height: 1.8;
`;



const SocialLinks = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  margin-top: 3rem;
`;

const SocialIcon = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: ${({ theme }) => theme.transitions.standard};
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-3px);
  }
`;

const Hero = () => {
  const { t } = useTranslation();
  const { personalInfo } = content;

  return (
    <HeroWrapper id="inicio">
      <Container>
        <Content>
          <Greeting
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {t('hero.greeting')}
          </Greeting>
          <Name
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {personalInfo.name}
          </Name>
          <Title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {t('hero.title')}
          </Title>
          <About
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {t('hero.about')}
          </About>
          <SocialLinks
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <SocialIcon href={personalInfo.social.linkedin} target="_blank"><FaLinkedin size={24} /></SocialIcon>
            <SocialIcon href={`mailto:${personalInfo.email}`}><Mail size={24} /></SocialIcon>
          </SocialLinks>
        </Content>
      </Container>
    </HeroWrapper>
  );
};

export default Hero;
