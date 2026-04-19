// PASO 1: Importar dependencias
// - Importa express: framework para crear servidores web
const express = require('express');
// - Importa las rutas personalizadas del proyecto
const routerApi = require('./routes/rutas');

// PASO 2: Crear la aplicación Express
// - Crea una instancia de la aplicación que manejará las solicitudes HTTP
const app = express();
// - Define el puerto donde escuchará el servidor
const port = 3000;

// PASO 3: Configurar middleware
// - Configura el middleware para parsear automáticamente JSON en el cuerpo de las solicitudes
app.use(express.json());

// PASO 4: Definir ruta de prueba
// - Define una ruta GET en la raíz (/) que responde cuando se accede a la URL principal
app.get('/', (req, res) => {
  // - Envía una respuesta de texto al cliente indicando que la API está funcionando
  res.send('API Endpoints running');
});

// PASO 5: Registrar todas las rutas
// - Integra todas las rutas definidas en ./routes/rutas.js a la aplicación
routerApi(app);

// PASO 6: Iniciar el servidor
// - Hace que la aplicación escuche en el puerto 3000 y espere solicitudes
app.listen(port, () => {
  // - Muestra un mensaje en la consola confirmando que el servidor está activo
  console.log('Server running on port ' + port);
});