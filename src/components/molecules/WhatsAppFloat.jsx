import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { content } from '../../data/content';

const FloatWrapper = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
`;

const Tooltip = styled(motion.div)`
  background: white;
  color: #333;
  padding: 12px 20px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  font-size: 0.9rem;
  font-weight: 600;
  position: relative;
  white-space: nowrap;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    right: 20px;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid white;
  }
`;

const FloatingBtn = styled(motion.a)`
  width: 60px;
  height: 60px;
  background: #25d366;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  box-shadow: 0 10px 20px rgba(37, 211, 102, 0.3);
  text-decoration: none;
  
  &:hover {
    box-shadow: 0 15px 30px rgba(37, 211, 102, 0.5);
  }
`;

const WhatsAppFloat = () => {
  const { i18n } = useTranslation();
  const [showTooltip, setShowTooltip] = useState(false);
  const { phone } = content.personalInfo;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const message = i18n.language === 'es' ? '¿Hablamos de tu proyecto?' : 'Let\'s talk about your project!';

  return (
    <FloatWrapper>
      <AnimatePresence>
        {showTooltip && (
          <Tooltip
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {message}
          </Tooltip>
        )}
      </AnimatePresence>
      <FloatingBtn
        href={`https://wa.me/${phone.replace(/\+/g, '').replace(/\s/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <FaWhatsapp />
      </FloatingBtn>
    </FloatWrapper>
  );
};

export default WhatsAppFloat;
