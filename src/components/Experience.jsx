import React from 'react';
import "./Experience.css";

function Experience() {
  return (
    <main className="experience-page">
      <section className="experience-section">

        <div className="experience-card">
          <h1>Teaching Experience</h1>

          <ul className="experience-list">
            <li>
              <span className="term">Fall 2026</span>
              <span className="course">CS 331: Algorithms and Complexity</span>
            </li>
            
            <li>
              <span className="term">Spring 2026</span>
              <span className="course">CS 331: Algorithms and Complexity</span>
            </li>

            <li>
              <span className="term">Fall 2025</span>
              <span className="course">CS 331: Algorithms and Complexity</span>
            </li>

            <li>
              <span className="term">Spring 2025</span>
              <span className="course">CS 311: Discrete Mathematics for Computer Science</span>
            </li>

            <li>
              <span className="term">Fall 2024</span>
              <span className="course">CS 311: Discrete Mathematics for Computer Science</span>
            </li>

            <li>
              <span className="term">Spring 2024</span>
              <span className="course">CS 303E: Elements of Computer Programming</span>
            </li>

            <li>
              <span className="term">Fall 2023</span>
              <span className="course">CS 313E: Elements of Software Design</span>
            </li>

            <li>
              <span className="term">Summer 2023</span>
              <span className="course">CS 313E: Elements of Software Design</span>
            </li>

            <li>
              <span className="term">Spring 2023</span>
              <span className="course">CS 313E: Elements of Software Design</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="resume-section">
        <h1 className="resume-heading">Resume</h1>

        <div className="resume-preview-card">
            <iframe
            src="/documents/Brian_Jiang_Resume.pdf"
            title="Brian Jiang Resume"
            className="resume-preview"
            />

            <a
            href="/documents/Brian_Jiang_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-link"
            >
            Open Full Resume
            </a>
          </div>
        </section>
    </main>
  );
}

export default Experience;