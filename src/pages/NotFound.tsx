import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <section>
      <h1>Page not found</h1>
      <p>We couldn&apos;t find the page you were looking for.</p>
      <Link to="/" className="btn">
        Back to home
      </Link>
    </section>
  );
};

export default NotFound;