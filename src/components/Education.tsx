// In src/components/Education.tsx

import React from 'react';
import './Education.css'; // We will create this CSS file next

const Education = () => {
  return (
    <section className="education section" id="education">
      <h2 className="section__title">
        My <span className="gradient-text">Education</span>
      </h2>
      <span className="section__subtitle">My personal academic journey</span>

      <div className="education__container container">
        <div className="timeline">
          {/* Timeline Item 1 */}
          <div className="timeline__item">
            <div className="timeline__dot"></div>
            <div className="timeline__content">
              <p className="timeline__date">2022 - 2026</p>
              <h3 className="timeline__title">B.E - Electronics And Communication Engineering</h3>
              <p className="timeline__university">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  AVS Engineering College,Salem.
                </a>
              </p>
              <p className="timeline__description">
                Completed my undergraduate studies with a strong focus on engineering principles and problem-solving. Developed strong foundational knowledge in electronics systems design and programming concepts.
              </p>
              <span className="timeline__cgpa">CGPA: 8.1</span>
            </div>
          </div>

          {/* Timeline Item 2 (Example) */}
          <div className="timeline__item">
            <div className="timeline__dot"></div>
            <div className="timeline__content">
              <p className="timeline__date">2022</p>
              <h3 className="timeline__title">Higher Secondary Education(12th)</h3>
              <p className="timeline__university">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Ashok mission's matriculations higher secondary school,Krishnagri.
                </a>
              </p>
              <p className="timeline__description">
                Focused on Maths Biology, building a strong foundation for my engineering studies.
              </p>
              <span className="timeline__cgpa">Percentage: 70%</span>
            </div>
          </div>
          <div className="timeline__item">
            <div className="timeline__dot"></div>
            <div className="timeline__content">
              <p className="timeline__date">2020</p>
              <h3 className="timeline__title">Secondary Education(10th)</h3>
              <p className="timeline__university">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Ashok mission's matriculations higher secondary school,Krishnagri.
                </a>
              </p>
              <p className="timeline__description">
                Completed my secondary education with a focus on foundational subjects, achieving a solid understanding of core concepts.
              </p>
              <span className="timeline__cgpa">Percentage: 98%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;