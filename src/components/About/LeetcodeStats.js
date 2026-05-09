import React from "react";
import { Row, Col } from "react-bootstrap";

function LeetcodeStats() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px", color: "white" }}>
      <h1 className="project-heading pb-4">
        LeetCode <strong className="purple">Stats</strong>
      </h1>
      
      <Col md={10}>
        <div className="leetcode-card">
          <Row style={{ justifyContent: "center" }}>
            <Col xs={6} md={3} className="leetcode-stat-box">
              <h2 className="leetcode-number">0</h2>
              <p className="leetcode-label">Total Solved</p>
            </Col>
            <Col xs={4} md={2} className="leetcode-stat-box">
              <h2 className="leetcode-number easy">0</h2>
              <p className="leetcode-label">Easy</p>
            </Col>
            <Col xs={4} md={2} className="leetcode-stat-box">
              <h2 className="leetcode-number medium">0</h2>
              <p className="leetcode-label">Medium</p>
            </Col>
            <Col xs={4} md={2} className="leetcode-stat-box">
              <h2 className="leetcode-number hard">0</h2>
              <p className="leetcode-label">Hard</p>
            </Col>
          </Row>
          
          <div className="leetcode-rank">
            <p>Global Ranking: <strong className="purple">#-</strong></p>
          </div>

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <a 
              href="https://leetcode.com/u/yash_koparkar/" 
              target="_blank" 
              rel="noreferrer"
              className="leetcode-profile-btn"
            >
              View LeetCode Profile →
            </a>
          </div>
        </div>
      </Col>
    </Row>
  );
}

export default LeetcodeStats;