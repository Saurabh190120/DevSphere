import React from "react";
import "../mycss/Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Learn Software Skills Anytime, Anywhere</h1>
          <p>Boost your career with hands-on learning, real-world projects, and expert guidance.</p>
          <Link className="get-started-btn" to='/login'>Get Started</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-boxes">

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2917/2917995.png" alt="Expert" />
            <h3>Expert Mentors</h3>
            <p>Learn from industry leaders with real work experience.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3595/3595455.png" alt="Projects" />
            <h3>Hands-on Projects</h3>
            <p>Build real projects to strengthen your portfolio.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/869/869636.png" alt="Certificates" />
            <h3>Certification</h3>
            <p>Earn certificates to showcase your skill and expertise.</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
