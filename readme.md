# WDIO SauceDemo Automation Framework

Framework de automatización de pruebas End-to-End (E2E) para [SauceDemo](https://www.saucedemo.com/) construido con **WebdriverIO**, **TypeScript** y **Mocha**. Implementa las mejoras de alta prioridad: **Wait Utilities**, **Environment Configuration**, **Test Data Management** y **Custom Logger**.

---

## 🚀 Requisitos Previos

- [Node.js](https://nodejs.org/) (versión 16 o superior)
- [Java Development Kit (JDK)](https://www.oracle.com/java/technologies/downloads/) (para reportes Allure)
- Chrome Browser instalado

---

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd wdio_framework

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

---

## 🏗️ Estructura del Proyecto

```
wdio_framework/
├── POM/                          # Page Object Models
│   ├── page.ts                   # Clase base con métodos comunes
│   └── saucedemo/                # Page Objects de SauceDemo
│       ├── login.page.ts         # Página de login
│       └── inventory.page.ts     # Página de inventario
├── test/
│   └── specs/
│       └── saucedemo/            # Tests de SauceDemo
│           ├── auth.success.test.ts    # Tests de autenticación exitosa
│           ├── auth.failure.test.ts    # Tests de autenticación fallida
│           └── inventory.test.ts       # Tests de inventario
├── utils/                        # Utilidades del framework
│   ├── config.ts                 # Configuración desde .env
│   ├── logger.ts                 # Logger personalizado con colores
│   └── wait.helper.ts            # Helpers de espera inteligentes
├── test-data/                    # Datos de prueba
│   ├── users.json                # Usuarios de prueba
│   └── test-data.loader.ts       # Cargador de datos
├── screenshots/                  # Capturas de pantalla
├── allure-results/               # Resultados de Allure
├── .env                          # Variables de entorno (no commitear)
├── .env.example                  # Template de variables de entorno
├── wdio.conf.ts                  # Configuración de WebdriverIO
├── tsconfig.json                 # Configuración de TypeScript
└── package.json                  # Dependencias y scripts
```

---

## ⚙️ Configuración

### Variables de Entorno (`.env`)

```bash
# Application Configuration
BASE_URL=https://www.saucedemo.com

# Timeouts (in milliseconds)
DEFAULT_TIMEOUT=10000
EXPLICIT_TIMEOUT=15000
PAGE_LOAD_TIMEOUT=30000

# Logging
LOG_LEVEL=info  # debug, info, warn, error

# Browser Configuration
HEADLESS=false
BROWSER=chrome

# Test Configuration
MAX_INSTANCES=1
RETRY_COUNT=2
```

---

## 🎯 Mejoras Implementadas

### 1. ⏱️ **Wait Utilities** - Esperas Inteligentes

Eliminamos `browser.pause()` hardcodeado y usamos esperas explícitas:

```typescript
// ❌ Antes (mala práctica)
await browser.pause(2000);

// ✅ Ahora (espera inteligente)
await WaitHelper.waitForDisplayed(element);
await WaitHelper.waitForClickable(element);
await WaitHelper.waitForUrlContains('/inventory.html');
```

**Métodos disponibles:**

- `waitForDisplayed()` - Esperar que elemento sea visible
- `waitForClickable()` - Esperar que elemento sea clickeable
- `waitForText()` - Esperar texto específico
- `waitForUrlContains()` - Esperar cambio de URL
- `waitForExist()` - Esperar que elemento exista en DOM
- `waitForDisappear()` - Esperar que elemento desaparezca
- `retryWithBackoff()` - Reintentar acción con backoff exponencial

### 2. ⚙️ **Environment Configuration** - Configuración Flexible

Configuración centralizada usando variables de entorno:

```typescript
import { Config } from './utils/config';

// Acceso tipado a configuración
const url = Config.baseUrl;
const timeout = Config.defaultTimeout;
const browser = Config.browser;
```

### 3. 📊 **Test Data Management** - Gestión de Datos

Sistema centralizado para cargar datos de prueba:

```typescript
import { TestDataLoader } from './test-data/test-data.loader';

// Cargar usuario desde JSON
const user = TestDataLoader.getUser('valid', 'standard_user');

// Cargar todos los usuarios válidos
const validUsers = TestDataLoader.getValidUsers();

// Aplicar overrides
const customUser = TestDataLoader.applyOverrides(baseUser, { password: 'new_pass' });
```

**Usuarios disponibles en `test-data/users.json`:**

| Tipo | Usuario | Propósito |
|------|---------|-----------|
| ✅ Valid | `standard_user` | Login exitoso |
| ✅ Valid | `performance_glitch_user` | Testing de performance |
| ✅ Valid | `problem_user` | Testing de problemas UI |
| ❌ Invalid | `locked_out_user` | Usuario bloqueado |
| ❌ Invalid | `wrong_credentials` | Credenciales inválidas |
| ❌ Invalid | `empty_username` | Campo username vacío |
| ❌ Invalid | `empty_password` | Campo password vacío |

### 4. 📝 **Custom Logger** - Logging Estructurado

Logger con niveles, colores y timestamps:

```typescript
import { Logger } from './utils/logger';

Logger.info('Opening login page', 'LoginPage');
Logger.debug('Element found', 'Page');
Logger.warn('Using hardcoded pause', 'WaitHelper');
Logger.error('Login failed', 'Test', error);

// Logs especiales para tests
Logger.step('Login form submitted');
Logger.action('Clicking login button');
Logger.assertion('User logged in successfully');
```

**Niveles de log:** `debug` | `info` | `warn` | `error`

---

## 🏃‍♂️ Ejecución de Pruebas

### Ejecutar todos los tests

```bash
npm test
```

### Ejecutar suite específica

```bash
# Tests de autenticación exitosa
npx wdio run ./wdio.conf.ts --spec ./test/specs/saucedemo/auth.success.test.ts

# Tests de autenticación fallida
npx wdio run ./wdio.conf.ts --spec ./test/specs/saucedemo/auth.failure.test.ts

# Tests de inventario
npx wdio run ./wdio.conf.ts --spec ./test/specs/saucedemo/inventory.test.ts
```

### Generar y abrir reporte Allure

```bash
npm run report
```

---

## 🧪 Casos de Prueba Implementados

### ✅ **Autenticación Exitosa** (`auth.success.test.ts`)

1. Login con `standard_user` → Verificar redirección a inventario
2. Login con `performance_glitch_user` → Verificar login exitoso
3. Verificar nombres de productos después de login
4. Login y logout completo

### ❌ **Autenticación Fallida** (`auth.failure.test.ts`)

1. Usuario bloqueado → Error: "Sorry, this user has been locked out"
2. Credenciales inválidas → Error: "Username and password do not match"
3. Username vacío → Error: "Username is required"
4. Password vacío → Error: "Password is required"
5. Ambos campos vacíos → Error: "Username is required"
6. Cerrar mensaje de error

### 📦 **Inventario** (`inventory.test.ts`)

1. Verificar título de página "Products"
2. Verificar 6 items en inventario
3. Agregar item al carrito → Badge actualizado
4. Agregar múltiples items al carrito
5. Verificar nombres de todos los productos
6. Navegar a página del carrito
7. Ordenar productos A-Z
8. Ordenar productos Z-A

---

## 📊 Reportes

### Screenshots Automáticos

- **En fallos:** Se toman automáticamente con nombre descriptivo
- **Formato:** `FAILED_<test_name>_<timestamp>.png`
- **Ubicación:** `./screenshots/`

### Allure Reports

- **Configuración:** Integración completa con hooks
- **Screenshots:** Adjuntados automáticamente en fallos
- **Logs:** Incluidos en el reporte
- **Generar:** `npm run report`

---

## 🔍 Características Principales

### Base Page Mejorada

La clase `Page` incluye métodos comunes:

```typescript
// Navegación
await page.open('path');
await page.refresh();
await page.goBack();

// Interacciones
await page.clickElement(element);
await page.setInputValue(element, 'value');
await page.clearAndSetValue(element, 'value');

// Validaciones
const text = await page.getElementText(element);
const isDisplayed = await page.isElementDisplayed(element);

// Utilidades
await page.takeScreenshot('screenshot_name');
await page.scrollToElement(element);
```

### Hooks Avanzados

- `onPrepare` - Log de configuración inicial
- `before` - Log de inicio de archivo de test
- `beforeSuite` - Log de inicio de suite
- `beforeTest` - Log de inicio de test
- `afterTest` - Screenshot automático en fallos
- `afterSuite` - Log de fin de suite
- `onComplete` - Log de resumen final

---

## 🎨 Ejemplo de Uso

```typescript
import { expect } from '@wdio/globals';
import LoginPage from '../../../POM/saucedemo/login.page';
import InventoryPage from '../../../POM/saucedemo/inventory.page';
import { TestDataLoader } from '../../../test-data/test-data.loader';
import { Logger } from '../../../utils/logger';

describe('Mi Test Suite', () => {
    it('should login successfully', async () => {
        // Arrange
        const user = TestDataLoader.getUser('valid', 'standard_user');
        Logger.info(`Testing login with ${user.username}`, 'MyTest');

        // Act
        await LoginPage.open();
        await LoginPage.login(user.username, user.password);

        // Assert
        await InventoryPage.verifyPageLoaded();
        Logger.assertion('Login successful');
    });
});
```

---

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit de cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

---

## 📝 Notas Importantes

> **⚠️ Seguridad:** El archivo `.env` está en `.gitignore` y NO debe commitearse. Usa `.env.example` como template.

> **💡 Tip:** Ajusta `LOG_LEVEL=debug` en `.env` para ver logs más detallados durante desarrollo.

> **🎯 Best Practice:** Usa siempre los helpers de espera (`WaitHelper`) en lugar de `browser.pause()`.

---

## 📚 Recursos

- [WebdriverIO Docs](https://webdriver.io/)
- [SauceDemo](https://www.saucedemo.com/)
- [Allure Reports](https://docs.qameta.io/allure/)
- [TypeScript](https://www.typescriptlang.org/)

---

## 👤 Autor

**Sergio Villagomez Ortega**

---

## 📄 Licencia

ISC
