import React from 'react';
import { ThemeProvider } from 'styled-components';
import { Helmet } from 'react-helmet-async';
import { darkTheme, lightTheme } from './styles/Theme';
import { GlobalStyles } from './styles/GlobalStyles';
import Navbar from './components/organisms/Navbar';
import Hero from './components/organisms/Hero';
import Loader from './components/organisms/Loader';
import WhatsAppFloat from './components/molecules/WhatsAppFloat';
import CursorEffect from './components/molecules/CursorEffect';
import CustomCursor from './components/molecules/CustomCursor';
import { content } from './data/content';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Lazy loading sections
const Experience = React.lazy(() => import('./components/organisms/Experience'));
const Skills = React.lazy(() => import('./components/organisms/Skills'));
const Services = React.lazy(() => import('./components/organisms/Services'));
const Education = React.lazy(() => import('./components/organisms/Education'));
const Quoter = React.lazy(() => import('./components/organisms/Quoter'));
const Footer = React.lazy(() => import('./components/organisms/Footer'));

function App() {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = React.useState(true);
  const [themeMode, setThemeMode] = React.useState('dark');

  const toggleTheme = () => {
    setThemeMode(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const currentTheme = themeMode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
        <AnimatePresence>
          {isLoading && <Loader onFinished={() => setIsLoading(false)} />}
        </AnimatePresence>
        
        <GlobalStyles />
        <Helmet>
          <title>{content.personalInfo.name} | {t('hero.title')}</title>
          <meta name="description" content={t('hero.about')} />
          <meta name="keywords" content="Software Engineer, Data Developer, Big Data, React, AI, Vibe Coding, Python, Cloudera, GCP" />
          <meta property="og:title" content={`${content.personalInfo.name} | Portfolio`} />
          <meta property="og:description" content={t('hero.about')} />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>
        
        <Navbar themeMode={themeMode} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <React.Suspense fallback={<div style={{ height: '100px' }} />}>
            <Experience />
            <Skills />
            <Services />
            <Education />
            <Quoter />
            <Footer />
          </React.Suspense>
        </main>
        <WhatsAppFloat />
        <CursorEffect />
        <CustomCursor />
      </ThemeProvider>
  );
}

export default App;
