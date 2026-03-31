module.exports = {
  testEnvironment: 'node',
  testTimeout: 30000,
  reporters: [
    'default',
    ['jest-html-reporter', {
      pageTitle: 'Reporte de Pruebas',
      outputPath: './reports/reporte.html',
      includeFailureMsg: true,
      includeConsoleLog: true
    }]
  ]
};