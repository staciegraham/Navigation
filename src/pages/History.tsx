import React from 'react';
import FactCard from '../components/FactCard';

// <-- TypeScript function with types
const formatYearRange = (startYear: number, endYear?: number): string => {
  if (endYear && endYear < startYear) {
    return `${endYear}–${startYear}`;
  }
  return endYear ? `${startYear}–${endYear}` : `${startYear}–present`;
};

const History: React.FC = () => {
  return (
    <section>
      <h1>How Cable Television Was Invented</h1>
      <p>
        Cable television was not created in a single moment by one person. It&apos;s the result of
        decades of experiments carried out by many inventors. 
      </p>

      <div className="card-grid">
        <FactCard title="First Known System" yearRange={formatYearRange(1940, 1948)}>
          Cable television began as a solution to poor reception in rural areas and enventually became cultural force in American media.
        </FactCard>

        <FactCard title="CATV" yearRange={formatYearRange(1960, 1970)}>
          During the 1960s they were introduced in many large metropolitan areas where local television reception is degraded by the reflection of signals from tall buildings. 
        </FactCard>

        <FactCard title="Special Services" yearRange={formatYearRange(1970, 2025)}>
          Since the mid-1970s there has been a proliferation of cable-television systems offering special services. Besides bringing high-quality signals to subscribers, the systems provide additional television channels.
        </FactCard>
      </div>
    </section>
  );
};

export default History;