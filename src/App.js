import React, { useState, useEffect } from 'react';
import './styles/polish.css';

import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastProvider } from './components/ToastProvider';
import { LoadingSpinner, LoadingOverlay, SkeletonCard } from './components/LoadingSpinner';
import { useToast } from './hooks/useToast';

const livingConditionsData = {
  vietnamese: {
    label: 'Vietnamese Teachers',
    opportunities: 'High - widespread across public and private institutions',
    quality: 'Strong local knowledge, bilingual proficiency',
    livingCost: 'Low - affordable housing and daily expenses'
  },
  american: {
    label: 'American Teachers',
    opportunities: 'High - high demand in international schools and training centers',
    quality: 'Generally high, especially in STEM and English language instruction',
    livingCost: 'Medium - comfortable but higher than Vietnamese teachers'
  },
  british: {
    label: 'British Teachers',
    opportunities: 'High - prestigious international schools seek British curriculum',
    quality: 'Very high - rigorous training and curriculum standards',
    livingCost: 'Medium-High - premium positions often come with better benefits'
  },
  australian: {
    label: 'Australian Teachers',
    opportunities: 'Medium-High - growing demand in international schools',
    quality: 'High - strong education background, adaptable teaching styles',
    livingCost: 'Medium - reasonable cost of living in Vietnam'
  },
  canadian: {
    label: 'Canadian Teachers',
    opportunities: 'Medium - steady demand but fewer positions',
    quality: 'High - well-regarded education system, student-centered approach',
    livingCost: 'Medium - affordable compared to Western countries'
  },
  european: {
    label: 'European Teachers (Non-British)',
    opportunities: 'Medium - varies by country and language skills',
    quality: 'Good - diverse teaching methodologies',
    livingCost: 'Medium - depends on specific country of origin'
  }
};

type SectionKey = keyof typeof livingConditionsData;

interface SectionProps {
  key: SectionKey;
  data: typeof livingConditionsData[SectionKey];
}

const Section = ({ key, data }: SectionProps) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Simulate async data fetch
  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchData = async () => {
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setLoading(false);
        showToast({
          type: 'success' as const,
          message: `Loaded section: ${data.label}`,
          duration: 3000
        });
      } catch (err) {
        setError('Failed to load section data');
        showToast({
          type: 'error' as const,
          message: 'Failed to load section. Please try again.',
          duration: 5000
        });
      }
    };
    fetchData();
  }, [key, showToast]);

  if (loading) {
    return (<LoadingOverlay><LoadingSpinner size="large" text={data.label} /></LoadingOverlay>);
  }

  if (error) {
    return (<ErrorBoundary><p>{error}</p></ErrorBoundary>);
  }

  return (
    <section style={{ padding: '1.5rem', background: '#e3f2fd', borderRadius: '8px', marginBottom: '2rem' }}>      <h2 style={{ color: '#1565c0', marginBottom: '0.75rem' }}>{key.charAt(0).toUpperCase() + key.slice(1)}</h2>
      <p style={{ lineHeight: '1.6', color: '#37474f' }}>
        {data.label}: {data.opportunities}. Quality: {data.quality}. Living cost: {data.livingCost}.
      </p>
    </section>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <main style={{ padding: '2rem' }}>
          <h1 style={{ color: '#1565c0', textAlign: 'center', marginBottom: '2rem' }}>Living Conditions of Foreign Teachers in Vietnam</h1>
          {Object.keys(livingConditionsData).map((key) => ({
            [key]: <Section key={key} data={livingConditionsData[key]} key={key} />
          }))}
        </main>
      </ToastProvider>
    </ErrorBoundary>
  );
};

export default App;
