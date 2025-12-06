import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <section className="hero">
        <div>
              <img src="https://media.istockphoto.com/id/492681611/photo/remote-control-and-smart-tv.jpg?s=612x612&w=0&k=20&c=TMNyQpkkiyc2eRAXT3cTIvqTuyta7neKnblkZ5aLthQ="/>
      </div>
      <div className="hero__content">
        
        <h1>Cable Television</h1>
        <p className="hero__subtitle">
          Discover how one brilliant invention has significantly changed lives by enabling efficient power distribution and communication..
        </p>

        <div className="hero__actions">
          <Link to="/history" className="btn">
            Explore the history
          </Link>
          <Link to="/impact" className="btn btn--secondary">
            See its impact
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;