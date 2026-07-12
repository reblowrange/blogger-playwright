module.exports = {
  default: {
    requireModule: ['tsx'],
    require: ['tests/cucumber/support/**/*.ts', 'tests/cucumber/step-definitions/**/*.ts'],
    paths: ['tests/cucumber/features/**/*.feature'],
    format: ['progress-bar', 'html:reports/cucumber-report.html'],
    publishQuiet: true,
  },
};
