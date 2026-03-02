import { useRef, useEffect } from "react";
import "./App.css";

function App() {
  const roadmapRef = useRef(null);

  const scrollToRoadmap = () => {
    roadmapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Simple fade-in animation on scroll
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="container">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content fade-in">
          <h1>
            Master React in 2026
            <span> The Complete Beginner Roadmap</span>
          </h1>
          <p>
            A structured, step-by-step guide to becoming a confident
            frontend or full stack developer.
          </p>
          <button onClick={scrollToRoadmap}>Start Learning</button>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats fade-in">
        <div className="stat">
          <h3>6+</h3>
          <p>Core Learning Steps</p>
        </div>
        <div className="stat">
          <h3>10+</h3>
          <p>Projects to Build</p>
        </div>
        <div className="stat">
          <h3>2026</h3>
          <p>Updated Learning Path</p>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="roadmap fade-in" ref={roadmapRef}>
        <h2>Step-by-Step Roadmap</h2>

        <div className="cards">
          <div className="card">
            <h3>1. HTML</h3>
            <p>Learn structure, forms, semantic elements.</p>
          </div>
          <div className="card">
            <h3>2. CSS</h3>
            <p>Flexbox, Grid, Responsive design mastery.</p>
          </div>
          <div className="card">
            <h3>3. JavaScript</h3>
            <p>ES6+, DOM, async, API calls.</p>
          </div>
          <div className="card">
            <h3>4. React Basics</h3>
            <p>Components, props, state, lifecycle.</p>
          </div>
          <div className="card">
            <h3>5. Hooks</h3>
            <p>useState, useEffect, custom hooks.</p>
          </div>
          <div className="card">
            <h3>6. Projects</h3>
            <p>Build real apps & portfolio projects.</p>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="resources fade-in">
        <h2>Recommended Resources</h2>
        <div className="resource-cards">
          <div className="resource-card">
            <h3>Best React Course</h3>
            <p>Structured course to master React fast.</p>
            <a href="#" target="_blank">Explore Course →</a>
          </div>
          <div className="resource-card">
            <h3>Hosting for Practice</h3>
            <p>Deploy your projects easily & affordably.</p>
            <a href="#" target="_blank">Get Hosting →</a>
          </div>
        </div>
      </section>

      <footer>
        © 2026 CodeWithShree • Built with React • Designed for Growth
      </footer>
    </div>
  );
}

export default App;