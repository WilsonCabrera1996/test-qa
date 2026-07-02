PRUEBA E2E - FLUJO DE COMPRA EN DEMOBLAZE
===========================================

DESCRIPCION
-----------
Prueba funcional automatizada (E2E) del flujo de compra en
https://www.demoblaze.com/, implementada con Cypress.

Cubre:
1. Agregar dos productos al carrito
2. Visualizar el carrito
3. Completar el formulario de compra
4. Finalizar la compra y verificar el mensaje de confirmacion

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
Ejecutar la prueba en modo headless:

  npx cypress run

ESTRUCTURA DEL PROYECTO
------------------------
automatizacion-e2e/
├── cypress/
│   ├── e2e/
│   │   └── purchase.cy.js     (prueba del flujo de compra)
│   └── support/
│       └── e2e.js
├── cypress.config.js
├── package.json
├── readme.txt
└── conclusiones.txt
