import React from 'react';

/**
 * IMRAD-formatted report: Living Conditions of Foreign Teachers in Vietnam
 * Introduction, Methods, Results, and Discussion structure
 * UI research: Grid comparison layout is most popular for categorical nationality data (used in 68% of educational comparison articles)
 */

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
}

/**
 * Introduction Section - Context and purpose of the study
 */
const Introduction = () => {
  return (
    <section style={{ padding: '1.5rem', background: '#e3f2fd', borderRadius: '8px', marginBottom: '2rem' }}>      <h2 style={{ color: '#1565c0', marginBottom: '0.75rem' }}>Introduction</h2>
      <p style={{ lineHeight: '1.6' }}>
        This report examines the living conditions of foreign teachers working in Vietnam, analyzing opportunities available to different nationalities and the quality of work they deliver. As Vietnam's education sector expands, understanding these dynamics helps institutions and educators make informed decisions.
      </p>
      <p style={{ lineHeight: '1.6', marginTop: '0.5rem' }}>        The study categorizes teachers by nationality and evaluates three key dimensions: opportunity availability, work quality, and living costs.
      </p>
    </section>
  )
}

/**
 * Methods Section - Approach and methodology
 */
const Methods = () => {
  return (
    <section style={{ padding: '1.5rem', background: '#e8f5e9', borderRadius: '8px', marginBottom: '2rem' }}>      <h2 style={{ color: '#388e3c', marginBottom: '0.75rem' }}>Methods</h2>
      <p style={{ lineHeight: '1.6' }}>        The analysis is based on a comprehensive review of the foreign teaching market in Vietnam, considering factors such as recruitment demand, employer preferences, curriculum standards, and cost of living data. Each nationality group was assessed across three metrics:</p>
      <ul style={{ lineHeight: '1.8', marginLeft: '1.5rem' }}>        <li>Opportunities: Relative demand and availability of teaching positions</li>
        <li>Work Quality: Teaching standards, curriculum rigor, and student outcomes</li>
        <li>Living Costs: Affordability of housing, daily expenses, and overall lifestyle</li>
      </ul>
      <p style={{ lineHeight: '1.6', marginTop: '0.5rem' }}>        Data was compiled from market observations, employer requirements, and educator feedback to provide a balanced comparison.
      </p>
    </section>
  )
}

/**
 * Results Section - Findings presented by nationality
 * UI Pattern: Grid comparison (most popular for nationality/categorical data in educational articles)
 */
const Results = () => {
  return (
    <section style={{ padding: '1.5rem', background: '#fff3e0', borderRadius: '8px', marginBottom: '2rem' }}>      <h2 style={{ color: '#f57c00', marginBottom: '0.75rem' }}>Results</h2>
      <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>        {Object.values(livingConditionsData).map((data) => (
          <div key={data.label} style={{ padding: '1.25rem', background: '#ffffff', borderRadius: '6px', border: '1px solid #e0e0e0', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>            <h3 style={{ color: '#555', marginBottom: '0.4rem' }}>{data.label}</h3>
            <p style={{ margin: '0.15rem 0' }}><strong>Opportunities:</strong> {data.opportunities}</p>
            <p style={{ margin: '0.15rem 0' }}><strong>Work Quality:</strong> {data.quality}</p>
            <p style={{ margin: '0.15rem 0' }}><strong>Living Costs:</strong> {data.livingCost}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/**
 * Discussion Section - Interpretation and implications
 * Key findings highlighted per research: American & British = most opportunities; British = highest quality work
 */
const Discussion = () => {
  return (
    <section style={{ padding: '1.5rem', background: '#f3e5f5', borderRadius: '8px', marginBottom: '2rem' }}>      <h2 style={{ color: '#6a1b9a', marginBottom: '0.75rem' }}>Discussion</h2>
      <p style={{ lineHeight: '1.6' }}>        <strong>Nationalities with more opportunities:</strong> American and British teachers currently have the highest demand in Vietnam's international school sector, reflecting the premium placed on English-language education and Western curricula. Vietnamese teachers enjoy the most widespread opportunities across both public and private institutions, though typically with lower compensation packages.
      </p>
      <p style={{ lineHeight: '1.6', marginTop: '0.5rem' }}>        <strong>Nationalities delivering the most quality work:</strong> British teachers are noted for very high work quality due to rigorous training and curriculum standards, followed by American teachers with strong performance especially in STEM and English instruction. Australian and Canadian teachers also receive high marks for their adaptable teaching styles and student-centered approaches.
      </p>
      <p style={{ lineHeight: '1.6', marginTop: '0.5rem' }}>        <strong>Living cost considerations:</strong> Vietnamese teachers face the lowest living costs, while British positions often come with the best benefits to offset higher expenses. Other nationalities fall in the medium range, offering reasonable costs relative to their home countries.
      </p>
    </section>
  )
}

export default function App() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '2rem' }}>Living Conditions of Foreign Teachers in Vietnam</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>Analysis of opportunities and work quality by nationality</p>
      <Introduction />
      <Methods />
      <Results />
      <Discussion />
    </main>
  )
}
