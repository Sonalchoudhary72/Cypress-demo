# Cypress-demo  
Cypress project with Mochawesome and GitHub Actions pre-configured by Sonal Choudhary
  
🔐 Key Features Included  
✅ Token-Based Authentication  
token_auth_spec.js: Logs in via API and uses the token to access protected endpoints.  
🔁 Refresh Token Handling   
refresh_token_spec.js: Uses a refresh token to get a new access token and validate access.  
🧩 UI + API Hybrid Authentication  
hybrid_auth_spec.js: Logs in via UI, extracts token from localStorage, and uses it in API requests.  
🧰 Utility Functions  
authUtils.js: Reusable function to get access tokens via API.  
🧪 Custom Commands  
commands.js: Adds a Cypress command to log in via API and store token in localStorage.  
📦 Fixtures  
loginData.json: Sample user credentials for data-driven testing.  
📊 Mochawesome reporting setup  
⚙️ GitHub Actions CI/CD configuration  
  
📁 Folder Structure  
cypress/  
├── integration/  
│   ├── api/  
│   │   ├── token_auth_spec.js  
│   │   ├── refresh_token_spec.js  
│   ├── ui/  
│   │   └── hybrid_auth_spec.js  
├── support/  
│   ├── commands.js  
│   └── index.js  
├── utils/  
│   └── authUtils.js  
├── fixtures/  
│   └── loginData.json  
  
📦 What's Inside  
cypress.config.js – Cypress + Mochawesome setup  
package.json – Scripts for test + report generation  
.github/workflows/cypress.yml – GitHub Actions pipeline  
cypress/integration/api/ – Token & refresh token tests  
cypress/integration/ui/ – Hybrid UI/API test  
cypress/utils/ – Auth utility functions  
cypress/support/ – Custom commands  
cypress/fixtures/ – Sample login data  


