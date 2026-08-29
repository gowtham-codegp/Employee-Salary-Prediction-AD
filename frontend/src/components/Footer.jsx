import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div>
          <h3>
            Salary<span>AI</span>
          </h3>

          <p>
            AI-powered employee salary prediction platform.
          </p>
        </div>

        <div className="footer-right">
          <p>Built with React & Machine Learning</p>
          <p>© 2026 SalaryAI. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}