import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../molecules/ThemeToggle';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: ${({ $isScrolled, theme }) => ($isScrolled ? theme.colors.glass : 'transparent')};
  backdrop-filter: ${({ $isScrolled }) => ($isScrolled ? 'blur(10px)' : 'none')};
  border-bottom: 1px solid ${({ $isScrolled, theme }) => ($isScrolled ? theme.colors.glassBorder : 'transparent')};
  z-index: 1000;
  display: flex;
  align-items: center;
  transition: ${({ theme }) => theme.transitions.standard};
`;

const NavContainer = styled(Container)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;



const NavContent = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const LanguageSwitcher = styled.div`
  display: flex;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  padding: 4px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const FlagBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 15px;
  background: ${({ $active }) => ($active ? 'rgba(0, 255, 65, 0.2)' : 'transparent')};
  border: ${({ $active }) => ($active ? '1px solid #00ff41' : '1px solid transparent')};
  transition: all 0.3s ease;
  
  img {
    border-radius: 2px;
    filter: ${({ $active }) => ($active ? 'none' : 'grayscale(100%)')};
    opacity: ${({ $active }) => ($active ? '1' : '0.5')};
  }

  &:hover {
    transform: scale(1.1);
    img {
      filter: none;
      opacity: 1;
    }
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 80px;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => theme.colors.background};
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  z-index: 999;
`;

const Navbar = ({ themeMode, toggleTheme }) => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const links = [
    { name: t('nav.home'), href: '#inicio' },
    { name: t('nav.experience'), href: '#experiencia' },
    { name: t('nav.skills'), href: '#habilidades' },
    { name: t('nav.services'), href: '#servicios' },
    { name: t('nav.education'), href: '#educacion' },
    { name: i18n.language === 'es' ? 'Cotizar' : 'Get Quote', href: '#cotizador' },
    { name: t('nav.contact'), href: '#contacto' },
  ];

  return (
    <Nav $isScrolled={isScrolled}>
      <NavContainer>
        <NavContent style={{ width: '100%', justifyContent: 'space-between' }}>
          <NavLinks>
            {links.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.name}
              </NavLink>
            ))}
          </NavLinks>
          
          <LanguageSwitcher>
            <FlagBtn 
              $active={i18n.language === 'es'} 
              onClick={() => changeLanguage('es')}
              title="Español"
            >
              <img src="https://flagcdn.com/w40/co.png" alt="CO" width="20" />
            </FlagBtn>
            <FlagBtn 
              $active={i18n.language === 'en'} 
              onClick={() => changeLanguage('en')}
              title="English"
            >
              <img src="https://flagcdn.com/w40/us.png" alt="US" width="20" />
            </FlagBtn>
          </LanguageSwitcher>
          <ThemeToggle theme={themeMode} toggleTheme={toggleTheme} />

          <MobileMenuBtn onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </MobileMenuBtn>
        </NavContent>
      </NavContainer>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween' }}
          >
            {links.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ fontSize: '1.5rem' }}
              >
                {link.name}
              </NavLink>
            ))}
          </MobileMenu>
        )}
      </AnimatePresence>
    </Nav>
  );
};

export default Navbar;
