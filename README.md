## Prerequisites
    -NodeJS Installed in your machine.
    -NPM Installed in your machine.
    -(Recommended) IDE for code edition, such as Visual Studio Code.

## Installation Instructions
    1. Create a folder in which you wish to install your cypress project, and copy the address.
    2. Open a new terminal in your PC (search for terminal in windows menu).
    3. type "cd (your copied address)" and click enter, this will get you into your folder from within the terminal.
    4. Type "npm init -y" and click enter to initiate npm in this folder.
    5. Type "npm install cypress --save-dev" and click enter to install cypress and all of its dependencies in your folder.
    6. Type "npx cypress open" to start cypress.
    7. When cypress opens, select E2E testing and Chrome browser, then click the button that says "Start E2E Testing in Chrome".

## Execution commands
    UI vs API
        Thanks to Cypress and its friendly UI, once cypress is opened, the "Specs" option should be selected in the left menu. Here, the existing tests will show. 
        the UI tests are in the "e2eInterview.cy.js" file, and the API tests are in the "APIInterview.cy.js" file, you can simply click any of them and the tests will start running.
    
    Headless vs UI
        To run the tests in Headless mode, open a terminal in your project root (In this case, in the "cypress_interview" folder, you can follow steps 1-3 of installation instructions to get there). Once here, type any of the following commands in your terminal:
            1. npx cypress run
                    Runs every single test present in the folder.
            
            2. npx cypress run --spec "cypress/e2e/api/APIInterview.cy.js"
                    Runs the API tests in the project.

            3. npx cypress run --spec "cypress/e2e/ui/e2eInterview.cy.js"
                    Runs the e2e tests in the project.

## Explanation of framework architecture
    Cypress is an "all-in-one" tool which holds the framework in a default structure which looks as follows:
        cypress/
            e2e/
                api/                 API specs
                ui/                  UI specs
            fixtures/              static test data
            support/
                commands.js          custom commands (login, getByTestId)
                e2e.js               global imports and hooks
        cypress.config.js        baseUrl, retries, env, reporter, tasks (DB, files)