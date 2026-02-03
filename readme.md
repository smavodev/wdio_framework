# WDIO Automation Framework

Este proyecto es un framework de automatización de pruebas End-to-End (E2E) construido con [WebdriverIO](https://webdriver.io/), utilizando TypeScript y Mocha como runner de pruebas. Implementa el patrón Page Object Model (POM) para una mejor estructura y mantenibilidad.

## 🚀 Requisitos Previos

- [Node.js](https://nodejs.org/) (versión 16 o superior recomendada)
- [Java Development Kit (JDK)](https://www.oracle.com/java/technologies/downloads/) (necesario si deseas generar reportes de Allure)

## 🛠️ Instalación

Clona este repositorio y navega al directorio del proyecto. Luego, instala las dependencias necesarias:

```bash
npm install
```

## 🏗️ Estructura del Proyecto

```
wdio_framework/
├── POM/                    # Page Objects (Modelos de página)
│   ├── login.page.ts       # Ejemplo de página de login
│   └── secure.page.ts      # Ejemplo de página segura
├── test/
│   └── specs/              # Archivos de prueba (Tests)
│       └── test.e2e.ts     # Ejemplo de prueba E2E
├── screenshots/            # Capturas de pantalla generadas
├── wdio.conf.ts            # Configuración principal de WebdriverIO
├── package.json            # Dependencias y scripts
└── tsconfig.json           # Configuración de TypeScript
```

## 🏃‍♂️ Ejecución de Pruebas

Para ejecutar las pruebas configuradas en el proyecto:

```bash
npm run wdio
```

O directamente usando el comando de WDIO:

```bash
npx wdio run ./wdio.conf.ts
```

## 📝 Scripts Disponibles

En el `package.json` encontrarás los siguientes scripts:

- `wdio`: Ejecuta la suite de pruebas completa usando la configuración predeterminada.

## 📊 Reportes

Actualmente, el proyecto utiliza el reporter `spec` para la salida en consola. El proyecto tiene dependencias para otros reportes (Allure, Mochawesome) que pueden ser configurados en `wdio.conf.ts`.

## 🔍 Características Principales

- **WebdriverIO & Mocha**: Framework robusto y flexible.
- **TypeScript**: Tipado estático para un código más seguro y mantenible.
- **Page Object Model (POM)**: Separación de la lógica de prueba de la estructura de la página.
- **Visual Testing**: Soporte para pruebas visuales (Snapshots).

## 🤝 Contribución

1. Haz un Fork del proyecto.
2. Crea tu rama de feature (`git checkout -b feature/AmazingFeature`).
3. Haz Commit de tus cambios (`git commit -m 'Add some AmazingFeature'`).
4. Haz Push a la rama (`git push origin feature/AmazingFeature`).
5. Abre un Pull Request.
