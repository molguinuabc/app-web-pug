const express = require('express');
const app = express();
const port = process.env.PORT || 3001;
const estudiantesController = require('./controllers/estudiantes');

app.use(express.static('public'));

// Configurar el motor de plantillas Pug
app.set('views', './views');
app.set('view engine', 'pug');

// Datos simulados (en una aplicación real, estos datos vendrían de una base de datos)
// Ruta principal
app.get('/', estudiantesController.list);

// Ruta para mostrar calificaciones de un estudiante en un curso específico
app.get('/calificaciones/:estudianteId', estudiantesController.getCalificaciones);

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});