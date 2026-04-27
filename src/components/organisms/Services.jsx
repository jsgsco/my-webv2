import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Code, Database, Rocket } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';
import { SectionTitle } from '../atoms/SectionTitle';

const ServicesWrapper = styled.section`
  padding: 100px 0;
  background: ${({ theme }) => theme.colors.background};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ServiceCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  padding: 3rem 2rem;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
  transition: ${({ theme }) => theme.transitions.standard};
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  }
`;

const IconWrapper = styled.div`
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const iconMap = [
  <Code size={32} />,
  <Database size={32} />,
  <Rocket size={32} />
];

const Services = () => {
  const { t } = useTranslation();
  const items = t('services.items', { returnObjects: true });

  return (
    <ServicesWrapper id="servicios">
      <Container>
        <SectionTitle>{t('services.title')}</SectionTitle>
        <Grid>
          {Array.isArray(items) && items.map((service, index) => (
            <ServiceCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <IconWrapper>{iconMap[index]}</IconWrapper>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
            </ServiceCard>
          ))}
        </Grid>
      </Container>
    </ServicesWrapper>
  );
};

export default Services;
