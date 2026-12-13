# UnderFit — Gestión de Entrenamientos

Aplicación web académica desarrollada con React para consultar, registrar y seguir planes de entrenamiento físico. El proyecto integra REST mediante `fetch`, GraphQL mediante Apollo Client y datos simulados con Mock Service Worker (MSW), permitiendo ejecutar todas las funcionalidades sin depender de un backend externo.

## Características principales

- Visualización de planes de entrenamiento disponibles.
- Búsqueda de planes por título o categoría.
- Filtrado por categorías: Fuerza, Cardio, Combate y Funcional.
- Registro de nuevos entrenamientos desde un formulario validado.
- Vista de detalle con duración, descripción, nivel y categoría.
- Consulta de ejercicios y calorías estimadas mediante GraphQL.
- Marcado interactivo de ejercicios completados y seguimiento del progreso.
- Estados de carga, mensajes de error y opciones de reintento.
- Página 404 con navegación de retorno.
- Diseño responsivo con React, Tailwind CSS y Vite.
- Configuración preparada para despliegue en GitHub Pages.

## Tecnologías utilizadas

- React 19
- React Router
- Vite
- Tailwind CSS
- Apollo Client
- GraphQL
- Mock Service Worker (MSW)
- Jest y Testing Library
- Cypress
- ESLint
- GitHub Pages

## Arquitectura del proyecto

El proyecto aplica una organización basada en componentes y separación de responsabilidades:

```text
src/
├── components/
│   ├── atoms/          # Elementos visuales básicos
│   ├── molecules/      # Componentes compuestos
│   ├── organisms/      # Secciones funcionales
│   └── templates/      # Plantillas de página
├── __tests__/          # Pruebas unitarias e integración (Jest + RTL + MSW)
├── pages/              # Páginas y rutas principales
├── services/           # Servicios REST y consultas GraphQL
├── mocks/              # Datos simulados y handlers MSW
├── utils/              # Configuración y utilidades
├── App.jsx             # Configuración de rutas
└── main.jsx            # Inicialización de React y proveedores
```

Las operaciones REST se utilizan para listar, obtener y registrar entrenamientos. Apollo Client se utiliza para consultar el detalle de cada rutina, incluidos sus ejercicios y calorías quemadas. MSW intercepta las solicitudes y proporciona datos simulados, por lo que la aplicación puede ejecutarse de forma autónoma.

## Funcionalidades por ruta

| Ruta | Contenido |
|---|---|
| `/` | Catálogo de entrenamientos, búsqueda, filtros y formulario de registro |
| `/entrenamientos/:id` | Información del plan, rutina de ejercicios y progreso |
| `*` | Página de error 404 |

## Datos simulados

La aplicación incluye cuatro planes iniciales:

- All Day Training — Fuerza.
- Under Combat — Combate.
- HIIT Cardio Explosivo — Cardio.
- Core & Movilidad Funcional — Funcional.

Los nuevos registros permanecen disponibles durante la sesión actual de la aplicación. Al recargar la página, los datos vuelven al estado inicial definido en `src/mocks/data.js`.

## Requisitos

- Node.js LTS.
- npm.
- Navegador compatible con Service Workers para la simulación de datos.

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/Rai-Morroni/fitness-rainiero-morroni-pfy2202.git
cd fitness-rainiero-morroni-pfy2202
```

2. Instalar las dependencias:

```bash
npm install
```

3. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

4. Abrir la dirección indicada por Vite, normalmente:

```text
http://localhost:5173/
```

5. URL directa del sitio en Despliegue:

https://rai-morroni.github.io/fitness-rainiero-morroni-pfy2202/


## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción |
| `npm run lint` | Ejecuta ESLint |
| `npm test` | Ejecuta las pruebas unitarias y de integración |
| `npm run test:coverage` | Ejecuta pruebas y genera reporte de cobertura |
| `npm run cy:open` | Abre Cypress en modo interactivo |
| `npm run cy:run` | Ejecuta las pruebas E2E en modo terminal |
| `npm run test:e2e` | Levanta la aplicación y ejecuta el flujo E2E completo |
| `npm run deploy` | Publica el contenido de `dist/` en GitHub Pages |

## Pruebas

Los comentarios incluidos en las pruebas explican únicamente el propósito de cada escenario, mock o estado que se valida.

- Jest verifica componentes, servicios REST y utilidades de forma aislada.
- MSW integra REST y GraphQL con respuestas simuladas dentro de pruebas de integración.
- Cypress valida recorridos completos desde la interfaz del navegador.

### Jest

```bash
npm test
```

Para revisar cobertura:

```bash
npm run test:coverage
```

La configuración exige, de forma global, al menos:

- 90 % de sentencias.
- 80 % de ramas.
- 90 % de funciones.
- 90 % de líneas.

Los archivos de prueba de Jest se organizan en la carpeta `__tests__`, en paralelo con los módulos que verifican. Se utilizan extensiones como `.test.js` o `.test.jsx` para identificar pruebas unitarias y de integración.

Cada archivo de prueba incluye:

- **Descripción general** del módulo o componente.
- **Escenarios** que detallan casos de uso, entradas y salidas esperadas.
- **Mocks** para simular respuestas de API o estados específicos.
- **Aserciones** que validan el comportamiento y la interfaz.

### Cypress

Las pruebas E2E se agrupan en la carpeta `cypress/e2e`. Cada archivo representa un flujo completo de la aplicación, desde la carga inicial hasta la interacción con el usuario y la verificación de resultados.

```bash
npm run test:e2e
```

Las pruebas E2E verifican:

- Listado y filtrado de entrenamientos.
- Navegación al detalle.
- Carga de calorías y ejercicios desde GraphQL.
- Marcado de ejercicios completados.
- Registro de un nuevo entrenamiento.
- Manejo de rutas inexistentes.

## Calidad y buenas prácticas

- Componentes reutilizables organizados con Atomic Design.
- Uso de identificadores `data-testid` para pruebas automatizadas.
- Separación entre interfaz, servicios y datos simulados.
- Estados controlados para carga, error y contenido vacío.
- Navegación SPA mediante React Router.
- Validación del título antes de registrar un plan.
- Limpieza de efectos en solicitudes asíncronas.
- Diseño adaptativo para dispositivos móviles y escritorio.

## Despliegue

El proyecto está configurado para GitHub Pages. El prefijo de producción coincide con el nombre del repositorio:

```text
/fitness-rainiero-morroni-pfy2202/
```

Para generar y publicar:

```bash
npm run build
npm run deploy
```

Para otro entorno de alojamiento, ajustar `base` en `vite.config.js` y `BASE_URL` si corresponde.

## Autoría

Proyecto académico desarrollado para la asignatura Desarrollo Frontend II.
Rainiero Morroni — Desarrollo Frontend II (PFY2202)
