module.exports = {
  // Default: runs all tests (API + UI)
  default: {
    requireModule: ['tsx'],
    require: [
      'tests/cucumber/api/support/**/*.ts',
      'tests/cucumber/api/step-definitions/**/*.ts',
      'tests/cucumber/ui/support/**/*.ts',
      'tests/cucumber/ui/step-definitions/**/*.ts',
    ],
    paths: [
      'tests/cucumber/api/features/**/*.feature',
      'tests/cucumber/ui/features/**/*.feature',
    ],
    format: ['progress-bar', 'html:reports/cucumber-report.html'],
    publishQuiet: true,
  },

  // API-only profile: runs only API/backend tests
  api: {
    requireModule: ['tsx'],
    require: ['tests/cucumber/api/support/**/*.ts', 'tests/cucumber/api/step-definitions/**/*.ts'],
    paths: ['tests/cucumber/api/features/**/*.feature'],
    format: ['progress-bar', 'html:reports/api-report.html'],
    publishQuiet: true,
  },

  // UI-only profile: runs only browser/UI tests
  ui: {
    requireModule: ['tsx'],
    require: ['tests/cucumber/ui/support/**/*.ts', 'tests/cucumber/ui/step-definitions/**/*.ts'],
    paths: ['tests/cucumber/ui/features/**/*.feature'],
    format: ['progress-bar', 'html:reports/ui-report.html'],
    publishQuiet: true,
  },
};
