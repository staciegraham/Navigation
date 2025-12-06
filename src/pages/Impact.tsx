import React from 'react';

const Impact: React.FC = () => {
  return (
    <section>
      <h1>Impact on Society</h1>
      <p>
        Cable television has had a profound impact on society, influencing various aspects of life and culture.
      </p>

      <div className="card-grid">
        <article className="card">
          <h3>Access to Information</h3>
          <p>
Cable television has provided access to a wide range of channels and programs, including news, sports, education, and lifestyles, which were previously not avaiable in many areas.          </p>
        </article>

        <article className="card">
          <h3>Cultural Influence</h3>
          <p>
Cable television has played a significant role in shaping cultural trends and influencing the way people think about social issues such as race, gender, and class.          </p>
        </article>

        <article className="card">
          <h3>Educational Benefits</h3>
          <p>
            Cable television has been a valuable tool for education, offering dedicated channels for news, sports, and educational programming. 
          </p>
        </article>
      </div>
    </section>
  );
};

export default Impact;