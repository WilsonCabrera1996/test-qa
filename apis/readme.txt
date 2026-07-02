PRUEBAS DE API - DEMOBLAZE (SIGNUP Y LOGIN)
=============================================

DESCRIPCION
-----------
Este proyecto contiene pruebas automatizadas de los servicios REST de
Demoblaze (signup y login), implementadas con Cypress (cy.request).

Se cubren 4 casos:
1. Crear un nuevo usuario en signup
2. Intentar crear un usuario ya existente
3. Login con usuario y password correcto
4. Login con usuario y password incorrecto

REQUISITOS
----------
- Node.js 16 o superior
- npm

INSTALACION
-----------
1. Clonar el repositorio
2. Ejecutar: npm install

En Linux sin interfaz grafica (ej. Cloud Shell, servidores headless),
instalar tambien las dependencias del sistema que requiere Cypress:

  sudo apt-get update
  sudo apt-get install -y xvfb libgtk2.0-0 libgtk-3-0 libgbm-dev \
    libnotify-dev libnss3 libxss1 libasound2t64 libatk-bridge2.0-0

EJECUCION
---------
Ejecutar todas las pruebas en modo headless:

  npx cypress run

Ejecutar solo el archivo de pruebas de API:

  npx cypress run --spec cypress/e2e/api-demoblaze.cy.js

EVIDENCIA
---------
Cada caso guarda automaticamente su petición (request) y respuesta
(status + body) en un archivo JSON dentro de:

  cypress/api-results/
    caso1-signup-nuevo.json
    caso2-signup-existente.json
    caso3-login-correcto.json
    caso4-login-incorrecto.json

ESTRUCTURA DEL PROYECTO
------------------------
apis/
├── cypress/
│   ├── e2e/
│   │   └── api-demoblaze.cy.js   (pruebas de los 4 casos)
│   ├── support/
│   │   └── e2e.js
│   └── api-results/              (evidencia JSON generada al correr)
├── cypress.config.js
├── package.json
├── readme.txt
└── conclusiones.txt
