# Node.js CVE Test Project

This is a Node.js application intentionally built with vulnerable npm packages for testing CVE detection tools and security scanners.

## ⚠️ WARNING

**This project contains intentionally vulnerable dependencies and should NEVER be used in production or exposed to the internet. It is designed solely for testing CVE detection tools in a controlled environment.**

## Vulnerable Packages and CVEs

This project includes the following vulnerable packages with their associated CVEs:

### High Severity CVEs

1. **lodash@4.17.11**
   - CVE-2019-10744: Prototype Pollution vulnerability
   - CVE-2020-8203: Prototype Pollution in zipObjectDeep
   - CVSS Score: 9.8 (Critical)

2. **axios@0.18.0**
   - CVE-2020-28168: SSRF vulnerability
   - CVE-2021-3749: Regular Expression Denial of Service (ReDoS)
   - CVSS Score: 8.8 (High)

3. **handlebars@4.1.2**
   - CVE-2019-19919: Arbitrary Code Execution
   - CVE-2021-23369: Remote Code Execution
   - CVSS Score: 9.8 (Critical)

4. **serialize-javascript@1.7.0**
   - CVE-2019-16769: Cross-Site Scripting (XSS)
   - CVSS Score: 7.2 (High)

### Medium Severity CVEs

5. **express@4.16.4**
   - CVE-2022-24999: Open Redirect vulnerability
   - CVSS Score: 6.1 (Medium)

6. **jsonwebtoken@8.5.1**
   - CVE-2022-23529: Key confusion vulnerability
   - CVSS Score: 6.3 (Medium)

7. **bcrypt@3.0.6**
   - CVE-2020-28481: Regular Expression Denial of Service
   - CVSS Score: 5.9 (Medium)

8. **multer@1.4.2**
   - CVE-2022-24434: Path traversal vulnerability
   - CVSS Score: 5.3 (Medium)

### Low Severity CVEs

9. **minimist@1.2.0**
   - CVE-2020-7598: Prototype Pollution
   - CVSS Score: 3.3 (Low)

10. **request@2.88.0** (Deprecated)
    - Multiple vulnerabilities (deprecated package)
    - Various CVSS scores

11. **moment@2.24.0**
    - CVE-2022-24785: Path traversal
    - CVSS Score: 3.7 (Low)

12. **ws@6.2.1**
    - CVE-2021-32640: ReDoS vulnerability
    - CVSS Score: 3.7 (Low)

## Installation

1. Clone or download this project
2. Install dependencies (this will install vulnerable packages):

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

The application provides several endpoints that demonstrate the use of vulnerable packages:

- `GET /` - Home page showing basic info
- `GET /api/merge?key=value` - Demonstrates lodash prototype pollution
- `GET /api/fetch?url=<url>` - Demonstrates axios SSRF vulnerability
- `GET /api/request?url=<url>` - Demonstrates request package vulnerabilities
- `POST /api/login` - Demonstrates JWT vulnerabilities
- `POST /api/hash` - Demonstrates bcrypt vulnerabilities
- `POST /api/upload` - Demonstrates multer path traversal
- `GET /api/parse?args=<args>` - Demonstrates minimist prototype pollution
- `GET /api/serialize?data=<json>` - Demonstrates serialize-javascript XSS

## Testing CVE Detection

To test your CVE detection tools against this project:

1. Run security scanners like:
   - `npm audit`
   - `yarn audit`
   - Snyk CLI: `snyk test`
   - OWASP Dependency Check
   - GitHub Security Advisories
   - Your custom CVE detection tool

2. Expected results should include detection of all the CVEs listed above

## Sample npm audit output

```bash
npm audit
```

This should show numerous vulnerabilities across different severity levels.

## Security Scanner Commands

```bash
# NPM built-in audit
npm audit

# Yarn audit
yarn audit

# Snyk (requires account)
npx snyk test

# OWASP Dependency Check (requires Java)
dependency-check --project "CVE Test" --scan .
```

## Project Structure

```
nodejs-cve/
├── package.json          # Dependencies with known CVEs
├── app.js               # Main application with vulnerable code examples
├── README.md            # This file
├── uploads/             # Directory for file uploads (created automatically)
└── node_modules/        # Vulnerable dependencies (after npm install)
```

## Disclaimer

This project is created solely for educational and testing purposes. The vulnerabilities included are intentional and should never be deployed in a production environment. Always keep your dependencies up to date in real applications and regularly scan for vulnerabilities.

## License

MIT License - Use at your own risk for testing purposes only.
