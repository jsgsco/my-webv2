import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';
import { SectionTitle } from '../atoms/SectionTitle';

const TerminalWrapper = styled.div`
  background: #000;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.primary}44;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  font-family: ${({ theme }) => theme.fonts.mono};
  max-width: 900px;
  margin: 3rem auto 0;
`;

const TerminalHeader = styled.div`
  background: #1a1a1a;
  padding: 10px 15px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Dot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.color};
`;

const TerminalTitle = styled.div`
  flex: 1;
  text-align: center;
  font-size: 0.8rem;
  color: #666;
  text-transform: lowercase;
`;

const TerminalBody = styled.div`
  padding: 20px;
  height: 400px;
  overflow-y: auto;
  color: ${({ theme }) => theme.colors.primary};
  line-height: 1.5;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #333;
  }
`;

const Prompt = styled.span`
  color: ${({ theme }) => theme.colors.secondary};
  margin-right: 10px;
`;

const InputArea = styled.div`
  display: flex;
  align-items: center;
  margin-top: 10px;
`;

const TerminalInput = styled.input`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  font-family: inherit;
  font-size: 1rem;
  flex: 1;
  outline: none;
`;

const CommandList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #222;
`;

const CommandBtn = styled.button`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 0.8rem;
  border: 1px solid ${({ theme }) => theme.colors.secondary}44;
  padding: 4px 8px;
  border-radius: 4px;
  
  &:hover {
    background: ${({ theme }) => theme.colors.secondary}22;
  }
`;

const Output = styled.div`
  margin-bottom: 15px;
  white-space: pre-wrap;
`;

const Skills = () => {
  const { t, i18n } = useTranslation();
  const [history, setHistory] = useState([
    { type: 'info', text: t('skills.terminal_welcome') }
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    // Reset history with welcome message in new language when language changes
    setHistory([{ type: 'info', text: t('skills.terminal_welcome') }]);
  }, [i18n.language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.toLowerCase().trim();
    let response = [];
    const categories = t('skills.categories', { returnObjects: true });

    if (cleanCmd === 'help' || cleanCmd === 'ayuda') {
      response = [t('skills.terminal_help')];
    } else if (cleanCmd === 'ls skills') {
      response = Array.isArray(categories) ? categories.map((s, i) => `${i + 1}. ${s.name}`) : [];
    } else if (cleanCmd.startsWith('cat ')) {
      const idx = parseInt(cleanCmd.split(' ')[1]) - 1;
      if (Array.isArray(categories) && categories[idx]) {
        response = [
          `${t('nav.experience')}: ${categories[idx].name}`,
          `-------------------------`,
          ...categories[idx].items.map(item => `* ${item}`)
        ];
      } else {
        response = ['Error: Category not found. Try "ls skills"'];
      }
    } else if (cleanCmd === 'clear' || cleanCmd === 'limpiar') {
      setHistory([]);
      return;
    } else if (cleanCmd === 'whoami') {
      response = [t('hero.title')];
    } else if (cleanCmd === '') {
      return;
    } else {
      response = [t('skills.terminal_not_found', { cmd: cleanCmd })];
    }

    setHistory(prev => [...prev, { type: 'cmd', text: cmd }, { type: 'res', text: response.join('\n') }]);
    setInputValue('');
  };

  const categories = t('skills.categories', { returnObjects: true });

  return (
    <section id="habilidades" style={{ padding: '100px 0' }}>
      <Container>
        <SectionTitle>{t('skills.title').replace('_', ' ')}</SectionTitle>
        <TerminalWrapper>
          <TerminalHeader>
            <Dot color="#ff5f56" />
            <Dot color="#ffbd2e" />
            <Dot color="#27c93f" />
            <TerminalTitle>guest@jsgs: ~/skills</TerminalTitle>
          </TerminalHeader>
          <TerminalBody ref={scrollRef}>
            {history.map((item, i) => (
              <Output key={i}>
                {item.type === 'cmd' && <Prompt>guest@jsgs:~$</Prompt>}
                {item.text}
              </Output>
            ))}
            <InputArea>
              <Prompt>guest@jsgs:~$</Prompt>
              <TerminalInput
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCommand(inputValue)}
              />
            </InputArea>
          </TerminalBody>
        </TerminalWrapper>
        <CommandList>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>{t('skills.terminal_suggestions')}</span>
          <CommandBtn onClick={() => handleCommand('help')}>help</CommandBtn>
          <CommandBtn onClick={() => handleCommand('ls skills')}>ls skills</CommandBtn>
          {Array.isArray(categories) && categories.map((_, i) => (
            <CommandBtn key={i} onClick={() => handleCommand(`cat ${i + 1}`)}>
              cat {i + 1}
            </CommandBtn>
          ))}
          <CommandBtn onClick={() => handleCommand('clear')}>clear</CommandBtn>
        </CommandList>
      </Container>
    </section>
  );
};

export default Skills;
