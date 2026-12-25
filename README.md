# SAPUI5 Developer Quiz

Extract the ZIP. In VS Code use File > Open Folder and select sapui5-quiz (the folder containing package.json). Install Node.js 22.12+ or 24 LTS with npm. Open Terminal > New Terminal.

    npm ci
    npm start

Open http://localhost:8080/index.html if the browser does not open. Stop with Ctrl+C. On Windows, use Command Prompt if PowerShell blocks npm.ps1. The local UI5 CLI is installed by npm ci. No SAP login or backend is required. Internet access is needed for npm and the SAPUI5 runtime at ui5.sap.com. Opening index.html directly from disk will not work.

## Customize

Edit webapp/model/questions.json and refresh the browser. Each object needs a topic, prompt, options array, answer (zero-based option index), and why (explanation). Use short options for phones. The total adjusts automatically. Each correct choice earns one point. Refreshing resets the attempt. Answers are visible in the client source, so use this for practice.

The XML layout is in webapp/view/Main.view.xml. The controller in webapp/controller/Main.controller.js loads questions and manages the JSONModel. Change colors in webapp/css/style.css.

## Build and check

Run npm run build to generate dist. To smoke test, choose Controller for question one, check the answer and verify one point. Advance and verify no selection. Finish the remaining questions and choose See results, then Try again to reset.
