import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';
import { SectionTitle } from '../atoms/SectionTitle';

const EducationWrapper = styled.section`
  padding: 100px 0;
  background: ${({ theme }) => theme.colors.surface};
`;

const EduGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 800px;
  margin: 2rem auto 0;
`;

const EduCard = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  background: ${({ theme }) => theme.colors.background};
  padding: 2rem;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const IconBox = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
`;

const Institution = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
`;

const Degree = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
  margin-bottom: 0.25rem;
`;

const Year = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const Education = () => {
  const { t } = useTranslation();
  const items = t('education.items', { returnObjects: true });

  return (
    <EducationWrapper id="educacion">
      <Container>
        <SectionTitle>{t('education.title')}</SectionTitle>
        <EduGrid>
          {Array.isArray(items) && items.map((edu, index) => (
            <EduCard
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <IconBox><GraduationCap size={32} /></IconBox>
              <div>
                <Institution>{edu.institution}</Institution>
                <Degree>{edu.degree}</Degree>
                <Year>{edu.period}</Year>
              </div>
            </EduCard>
          ))}
        </EduGrid>
      </Container>
    </EducationWrapper>
  );
};

export default Education;
