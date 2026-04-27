import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { FaWhatsapp, FaGithub, FaLinkedin } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';
import { content } from '../../data/content';

const FooterWrapper = styled.footer`
  padding: 100px 0 40px;
  background: ${({ theme }) => theme.colors.background};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.primary}, transparent);
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 6rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const CTASection = styled.div`
  h2 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    line-height: 1.1;
    margin-bottom: 1.5rem;
    color: #fff;
    
    span {
      color: ${({ theme }) => theme.colors.primary};
      text-shadow: 0 0 20px ${({ theme }) => theme.colors.primary}66;
    }
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.1rem;
    max-width: 400px;
    margin-bottom: 2rem;
  }
`;

const ContactList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ContactItem = styled.li`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.9rem;
  transition: ${({ theme }) => theme.transitions.standard};

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }

  &:hover {
    color: #fff;
    transform: translateX(5px);
  }
`;

const SocialSection = styled.div`
  h3 {
    margin-bottom: 2rem;
    font-size: 1.2rem;
    color: #fff;
  }
`;

const SocialGrid = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialIcon = styled(motion.a)`
  width: 50px;
  height: 50px;
  background: ${({ theme }) => theme.colors.surfaceLight};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 20px ${({ theme }) => theme.colors.primary}44;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Copyright = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.8rem;
  font-family: ${({ theme }) => theme.fonts.mono};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const WhatsAppBtn = styled(motion.a)`
  background: #25d366;
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  box-shadow: 0 10px 20px rgba(37, 211, 102, 0.3);
  
  &:hover {
    box-shadow: 0 15px 30px rgba(37, 211, 102, 0.5);
  }
`;

const Footer = () => {
  const { t, i18n } = useTranslation();
  const { personalInfo } = content;

  return (
    <FooterWrapper id="contacto">
      <Container>
        <FooterGrid>
          <CTASection>
            <h2>
              {i18n.language === 'es' ? (
                <>¿Listo para <span>innovar?</span></>
              ) : (
                <>Ready to <span>innovate?</span></>
              )}
            </h2>
            <p>{t('footer.brand_desc')}</p>
            <WhatsAppBtn 
              href={`https://wa.me/${personalInfo.phone.replace(/\+/g, '').replace(/\s/g, '')}`}
              target="_blank"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp size={20} /> WhatsApp
            </WhatsAppBtn>
          </CTASection>

          <div>
            <SocialSection>
              <h3>{t('footer.contact')}</h3>
              <ContactList>
                <ContactItem as="a" href={`mailto:${personalInfo.email}`}>
                  <Mail size={18} /> {personalInfo.email}
                </ContactItem>
                <ContactItem as="a" href={`tel:${personalInfo.phone}`}>
                  <Phone size={18} /> {personalInfo.phone}
                </ContactItem>
                <ContactItem>
                  <MapPin size={18} /> {personalInfo.location}
                </ContactItem>
              </ContactList>
            </SocialSection>
          </div>

          <SocialSection>
            <h3>Social</h3>
            <SocialGrid>
              <SocialIcon 
                href={personalInfo.social.linkedin} 
                target="_blank"
                whileHover={{ y: -5 }}
              >
                <FaLinkedin />
              </SocialIcon>
            </SocialGrid>
          </SocialSection>
        </FooterGrid>

        <Copyright>
          <p>© {new Date().getFullYear()} Jhon Steven Giron Saavedra. {t('footer.rights')}</p>
          <p>System_Status: <span style={{ color: '#00ff41' }}>Online</span></p>
        </Copyright>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;
