# Proyecto de Automatización con Cypress

Este proyecto contiene pruebas automatizadas utilizando Cypress para validar la funcionalidad de una aplicación web.

## Estructura del Proyecto

```
├── cypress/
│   ├── e2e/            # Archivos de pruebas
│   ├── fixtures/       # Datos de prueba
│   ├── pages/          # Page Objects (POM)
│   ├── screenshots/    # Capturas de pantalla generadas durante las pruebas
│   └── support/        # Comandos personalizados y configuración
├── cypress.config.js   # Configuración de Cypress
├── package.json        # Dependencias del proyecto
└── README.md           # Este archivo
```

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## Instalación

1. Clona este repositorio o descarga los archivos
2. Abre una terminal en la carpeta del proyecto
3. Instala las dependencias:

```bash
npm install
```

## Ejecución de Pruebas

### Abrir Cypress Test Runner

Para abrir la interfaz gráfica de Cypress:

```bash
npx cypress open
```

Esto abrirá el Test Runner de Cypress donde podrás seleccionar y ejecutar las pruebas individualmente.

### Ejecutar Pruebas en Modo Headless

Para ejecutar todas las pruebas en modo headless (sin interfaz gráfica):

```bash
npx cypress run
```

Para ejecutar un archivo de prueba específico:

```bash
npx cypress run --spec "cypress/e2e/spec.cy.js"
```

## Page Object Model (POM)

Este proyecto utiliza el patrón Page Object Model para organizar el código de pruebas:

- `LoginPage.js`: Contiene los selectores y métodos para interactuar con la página de inicio de sesión
- `DashboardPage.js`: Contiene los selectores y métodos para interactuar con el dashboard
- `CollaboratorPage.js`: Contiene los selectores y métodos para interactuar con la página de colaboradores

## Dependencias Principales

- Cypress: Framework de pruebas end-to-end
- cypress-real-events: Plugin para simular eventos reales del usuario como hover, focus, etc.