import React, { ReactNode } from 'react';

interface FactCardProps {
  title: string;
  yearRange: string;
  children: ReactNode;
}

const FactCard: React.FC<FactCardProps> = ({ title, yearRange, children }) => {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="card__meta">{yearRange}</p>
      <p>{children}</p>
    </article>
  );
};

export default FactCard;