import { useRef } from "react"; // Import useRef
import "./App.css";

function App() {
  // 1. Create a reference for the roadmap section
  const roadmapRef = useRef(null);

  // 2. Function to handle the smooth scroll
  const scrollToRoadmap = () => {
    roadmapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="container">
      <section className="hero">
        <h1>Complete React Roadmap for Beginners 2026</h1>
        <p>
          Follow this step-by-step learning path to become a frontend or full
          stack developer.
        </p>
        {/* 3. Attach the function to the button */}
        <button onClick={scrollToRoadmap}>Start Learning</button>
      </section>

      {/* 4. Attach the ref to this section */}
      <section className="roadmap" ref={roadmapRef}>
        <h2>Step-by-Step Roadmap</h2>

        <div className="card">
          <h3>1. Learn HTML</h3>
          <p>Understand structure of web pages and semantic elements.</p>
        </div>

        <div className="card">
          <h3>2. Learn CSS</h3>
          <p>Master layouts, Flexbox, Grid, and responsive design.</p>
        </div>

        <div className="card">
          <h3>3. Learn JavaScript</h3>
          <p>Focus on ES6+, DOM manipulation, and async concepts.</p>
        </div>

        <div className="card">
          <h3>4. React Basics</h3>
          <p>Components, props, state, and project structure.</p>
        </div>

        <div className="card">
          <h3>5. Hooks</h3>
          <p>useState, useEffect, useContext, and custom hooks.</p>
        </div>

        <div className="card">
          <h3>6. Build Projects</h3>
          <p>Todo app, weather app, blog app, and portfolio.</p>
        </div>
      </section>

      <section className="resources">
        <h2>Recommended Resources</h2>
        <button className="resource-btn">Best React Course</button>
        <button className="resource-btn">Best Hosting for Practice</button>
      </section>

      <footer>
        <p>© 2026 CodeWithShree | Built with React</p>
      </footer>
    </div>
  );
}

export default App;