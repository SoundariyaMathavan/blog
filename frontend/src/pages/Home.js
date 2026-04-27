
import React from 'react';
import Layout from './Layout';
import './Home.css';

function Home() {
  return (
    <div>
      <section className="hero">
        <div>
          <h1>Welcome to My Blog</h1>
          <p>Read inspiring articles and stay updated with the latest posts.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=800 " alt="Hero" />
      </section>

      <Layout />
    </div>
  );
}
export default Home;
