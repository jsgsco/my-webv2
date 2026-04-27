import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const LoaderWrapper = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #000;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  color: ${({ theme }) => theme.colors.primary};
  padding: 2rem;
`;

const Terminal = styled.div`
  max-width: 600px;
  width: 100%;
`;

const Line = styled(motion.div)`
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
  
  &::before {
    content: '> ';
  }
`;

const Cursor = styled(motion.span)`
  display: inline-block;
  width: 10px;
  height: 20px;
  background: ${({ theme }) => theme.colors.primary};
  margin-left: 5px;
  vertical-align: middle;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 2px;
  background: ${({ theme }) => theme.colors.surfaceLight};
  margin-top: 2rem;
  position: relative;
  overflow: hidden;
`;

const Progress = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: ${({ theme }) => theme.colors.primary};
  width: 100%;
`;

const Loader = ({ onFinished }) => {
  const { t } = useTranslation();
  const [lines, setLines] = useState([]);
  const fullLines = t('loader.lines', { returnObjects: true });

  useEffect(() => {
    if (!Array.isArray(fullLines) || fullLines.length === 0) return;
    
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < fullLines.length) {
        setLines(prev => [...prev, fullLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(onFinished, 1000);
      }
    }, 400);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onFinished]);

  return (
    <LoaderWrapper
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Terminal>
        <AnimatePresence>
          {lines.map((line, i) => (
            <Line
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {line}
            </Line>
          ))}
        </AnimatePresence>
        <Cursor
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <ProgressBar>
          <Progress
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />
        </ProgressBar>
      </Terminal>
    </LoaderWrapper>
  );
};

export default Loader;
