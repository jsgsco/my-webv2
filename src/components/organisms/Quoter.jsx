import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronLeft, Send, CheckCircle2 } from 'lucide-react';
import { Container } from '../atoms/Container';
import { SectionTitle } from '../atoms/SectionTitle';
import { Button } from '../atoms/Button';
import { content } from '../../data/content';

const QuoterWrapper = styled.section`
  padding: 100px 0;
  background: ${({ theme }) => theme.colors.surface};
`;

const QuoterCard = styled(motion.div)`
  background: #000;
  border: 1px solid ${({ theme }) => theme.colors.primary}33;
  border-radius: 20px;
  padding: 3rem;
  max-width: 700px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  }
`;

const StepIndicator = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 2rem;
`;

const StepDot = styled.div`
  height: 4px;
  flex: 1;
  background: ${({ active, theme }) => (active ? theme.colors.primary : theme.colors.surfaceLight)};
  border-radius: 2px;
  transition: all 0.3s ease;
`;

const Question = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: #fff;
  font-family: ${({ theme }) => theme.fonts.mono};
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const Option = styled.button`
  background: ${({ active, theme }) => (active ? theme.colors.primary + '22' : theme.colors.surfaceLight)};
  border: 1px solid ${({ active, theme }) => (active ? theme.colors.primary : theme.colors.border)};
  padding: 1.5rem;
  border-radius: 12px;
  color: ${({ active, theme }) => (active ? theme.colors.primary : '#fff')};
  text-align: left;
  transition: all 0.3s ease;
  font-weight: 600;
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-5px);
  }
`;

const NavButtons = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 3rem;
`;

const Quoter = () => {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    companySize: '',
    serviceType: '',
    budget: '',
  });

  const steps = [
    {
      id: 'companySize',
      question: i18n.language === 'es' ? '¿Para qué tipo de empresa es el proyecto?' : 'What type of company is the project for?',
      options: i18n.language === 'es' 
        ? ['Pequeña Empresa / Startup', 'Mediana / Grande Empresa']
        : ['Small Business / Startup', 'Medium / Large Enterprise']
    },
    {
      id: 'serviceType',
      question: i18n.language === 'es' ? '¿Qué tipo de solución necesitas?' : 'What type of solution do you need?',
      options: i18n.language === 'es'
        ? ['Desarrollo Web / App', 'Automatización de Procesos', 'Arquitectura de Datos', 'IA / Agentes Inteligentes']
        : ['Web / App Development', 'Process Automation', 'Data Architecture', 'AI / Intelligent Agents']
    },
    {
      id: 'budget',
      question: i18n.language === 'es' ? 'Prioridad del proyecto' : 'Project priority',
      options: i18n.language === 'es'
        ? ['Calidad Premium / Escalabilidad', 'Lanzamiento Rápido / MVP']
        : ['Premium Quality / Scalability', 'Fast Launch / MVP']
    }
  ];

  const handleSelect = (option) => {
    setSelections({ ...selections, [steps[step].id]: option });
    if (step < steps.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    }
  };

  const sendToWhatsApp = () => {
    const { phone } = content.personalInfo;
    const msg = i18n.language === 'es' 
      ? `Hola Jhon! Me gustaría cotizar un proyecto:%0A%0A- Empresa: ${selections.companySize}%0A- Solución: ${selections.serviceType}%0A- Prioridad: ${selections.budget}`
      : `Hello Jhon! I'd like to quote a project:%0A%0A- Company: ${selections.companySize}%0A- Solution: ${selections.serviceType}%0A- Priority: ${selections.budget}`;
    
    window.open(`https://wa.me/${phone.replace(/\+/g, '').replace(/\s/g, '')}?text=${msg}`, '_blank');
  };

  return (
    <QuoterWrapper id="cotizador">
      <Container>
        <SectionTitle>{i18n.language === 'es' ? 'Cotizador Express' : 'Express Quoter'}</SectionTitle>
        
        <QuoterCard
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <StepIndicator>
            {steps.map((_, i) => (
              <StepDot key={i} active={i <= step} />
            ))}
          </StepIndicator>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Question>{steps[step].question}</Question>
              <OptionsGrid>
                {steps[step].options.map((opt) => (
                  <Option
                    key={opt}
                    active={selections[steps[step].id] === opt}
                    onClick={() => handleSelect(opt)}
                  >
                    {opt}
                  </Option>
                ))}
              </OptionsGrid>
            </motion.div>
          </AnimatePresence>

          <NavButtons>
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                <ChevronLeft size={20} /> {i18n.language === 'es' ? 'Atrás' : 'Back'}
              </Button>
            ) : <div />}
            
            {step === steps.length - 1 && selections[steps[step].id] && (
              <Button onClick={sendToWhatsApp}>
                <Send size={20} /> {i18n.language === 'es' ? 'Enviar a WhatsApp' : 'Send to WhatsApp'}
              </Button>
            )}
          </NavButtons>
        </QuoterCard>
      </Container>
    </QuoterWrapper>
  );
};

export default Quoter;
