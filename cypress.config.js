import { defineConfig } from "cypress";
import cypressMochawesomeReporter from "cypress-mochawesome-reporter/plugin.js";

export default defineConfig({
  downloadsFolder: "cypress/downloads" ,
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: false,
    json: true,
    saveJson: true,  
    reportFilename: "mochawesome",
    reportPageTitle: "Test Report",
    embeddedScreenshots: true,
    inlineAssets: true
  },
  e2e: {
    setupNodeEvents(on, config) {
      console.log("Setting up cypress-mochawesome-reporter");
      cypressMochawesomeReporter(on);
      return config;
    },
    screenshotOnRunFailure: true,
    video: false
  },
});
