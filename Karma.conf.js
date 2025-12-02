// karma.conf.js
module.exports = function(config) {
  config.set({
    frameworks: ['jasmine'],

    // AQUÍ ESTÁ LA CLAVE: 
    // Cargamos explícitamente solo nuestros 2 archivos nuevos.
    // Ignoramos todo lo demás que tenga imports de React.
    files: [
      'src/final_logica.js',      // 1. Carga la lógica
      'src/final_test.spec.js'    // 2. Carga los tests
    ],

    // Quitamos configuraciones complejas para evitar errores
    preprocessors: {},
    
    browsers: ['Chrome'], 
    reporters: ['progress'],
    
    // False para que veas el navegador abrirse
    singleRun: false 
  })
}