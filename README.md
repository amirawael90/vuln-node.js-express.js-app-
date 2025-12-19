# Secure Software Development – Full-Spectrum Web App Hardening

## Project Overview
This project is part of the **Secure Software Development** course (Cybersecurity Program – Faculty of Computers and Data Science).

The goal of this project is to assess, exploit, fix, and validate security vulnerabilities in a deliberately vulnerable **Node.js + Express.js** web application using a full-spectrum approach:
- Dynamic Application Security Testing (DAST)
- Static Application Security Testing (SAST) with Semgrep
- Secure code remediation
- Re-testing and validation

> ⚠️ **Warning**  
> This application is intentionally vulnerable and **must NOT be used in production environments**.

---

## Target Application
Base vulnerable application used for this project:  
https://github.com/SirAppSec/vuln-node.js-express.js-app

The repository was used as a **security testing lab** and modified to:
- Exploit real vulnerabilities
- Apply secure coding fixes
- Validate improvements using DAST and SAST tools

---

## Environment & Tools
- **Node.js** (Express.js backend)
- **SQLite + Sequelize**
- **OWASP ZAP** (DAST)
- **Postman** (manual exploitation)
- **Semgrep** (SAST – built-in and custom rules)
- **Git** (version control)
- **Splunk** (bonus phase – traffic analysis)

---

## Installation & Running the Application

### 1. Clone the Repository
```bash
git clone https://github.com/SirAppSec/vuln-node.js-express.js-app.git
cd vuln-node.js-express.js-app

2. Install Dependencies
npm install
npm install nodemon

3. Run the Application
npm run dev


The application will start locally on:

http://localhost:3000

Phase A – Dynamic Testing (DAST)
Automated Scan (OWASP ZAP)

The application was scanned using OWASP ZAP to identify potential vulnerabilities.

How ZAP was used:

Start OWASP ZAP

Launch the application locally

Run a Spider + Active Scan against:

http://localhost:3000


Review alerts and identify candidate vulnerabilities

Manual Testing

Manual exploitation was performed using Postman to confirm vulnerabilities such as:

SQL Injection

XSS

Broken Access Control

IDOR

Insecure JWT handling

Captured requests and responses are documented in the security report.

Phase B – Static Analysis (SAST) with Semgrep
Install Semgrep
pip install semgrep

Run Semgrep with Built-in Rules
semgrep --config "p/javascript" --config "p/nodejs" --error


This scan identifies common insecure patterns in JavaScript and Node.js applications.

Run Semgrep with Custom Rules

Custom rules were written to detect application-specific vulnerabilities.

semgrep --config semgrep-rules/ --error


Custom rules are stored in the semgrep-rules/ directory

These rules match insecure patterns observed during DAST

After fixes, custom rules produce zero findings

Phase C – Fixes & Re-testing

Identified vulnerabilities were fixed using secure coding practices, including:

Parameterized SQL queries

Proper JWT verification

Input validation and output encoding

Secure session cookie configuration

Removal of unsafe deserialization and template rendering

After fixes:

DAST attacks were re-run and failed

Semgrep findings were reduced or eliminated

Security posture significantly improved

Repository Structure
.
├── src/                # Application source code
├── semgrep-rules/      # Custom Semgrep rules
├── README.md           # Project documentation
└── Security_Project_Report.pdf

Disclaimer

This project is intended for educational and academic purposes only.
All testing was performed on a local lab environment.

References

OWASP Top 10

OWASP ZAP Documentation

Semgrep Documentation

Node.js & Express.js Security Best Practices