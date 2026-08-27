# EVS-IT-Issue-Analyzer

Tool that uses AI to analyze and classify a screenshot with a possible issue so the IT team can quickly understand what is happening.

## How it works

- Upload a screenshot.
- Add a comment that explains the user-reported issue.
- The app builds a description of the screenshot and uses keyword-based classification to place the issue into a category such as network, software, hardware, display, security, or login/auth.

## Run locally

From the repository root, serve the site with a simple web server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Test

```bash
npm test
```
