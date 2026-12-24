# Emiliano Allende — Portafolio de Ingeniería de Software

[English](README.md) | Español

Desarrollador de Software Full-Stack y orientado a IA, enfocado en aplicaciones web, APIs y sistemas de automatización de flujos.

- **GitHub:** [github.com/EmilianoAllende/portfolio](https://github.com/EmilianoAllende/portfolio)
- **LinkedIn:** [linkedin.com/in/emiliano-allende](https://www.linkedin.com/in/emiliano-allende/)
- **Landing del Portafolio:** [portfolio-emiliano.netlify.app](https://portfolio-emiliano.netlify.app) ([`./Landing/`](Landing/))
- **Configuración de Despliegue:** [`docs/deployment-guide.md`](docs/deployment-guide.md)

---

## Resumen y Nota de Alcance

Este repositorio público consolida, de forma directa y factual, proyectos académicos, clones simplificados de flujos de trabajo y la página landing que los presenta. Para total transparencia frente a evaluadores técnicos, el contenido se divide en tres categorías bien diferenciadas:

1. **Proyectos del Bootcamp Henry (`projects/henry/`):** Copias de los proyectos de cada módulo del bootcamp Full Stack de Henry, con ajustes menores de CSS en modo oscuro para unificar la presentación y un atajo de login demo en `ProyMod3` para facilitar la revisión sin depender de una base de datos precargada.
2. **Clones Simplificados / Simulados (`projects/ai-clones/`):** Demostraciones sanitizadas (solo frontend) inspiradas en trabajo de CRM y automatización con chatbots. Las llamadas al backend, lecturas de base de datos y flujos de `n8n` están reemplazados por respuestas mockeadas/hardcodeadas y latencia simulada. Actualmente este repositorio no incluye capturas de pantalla ni grabaciones.
3. **Patrones Arquitectónicos de Alto Nivel (Conceptual):** La sección de arquitectura y *trade-offs* más abajo resume criterios de diseño y temas tratados en entrevistas técnicas; **no** se presentan como sistemas productivos completamente implementados dentro de este repositorio.

> **Nota sobre Open Source:** Este repositorio **no** contiene contribuciones a proyectos open-source de terceros ni pull requests externos.

---

## Contenido del Repositorio

| Proyecto | Origen / Categoría | Stack (según manifiestos del repo) | Estado Actual |
| :--- | :--- | :--- | :--- |
| [`Landing/`](Landing/) | Contenedor del portafolio | React 19, Vite 8, `lucide-react`, `oxlint` | Timeline estático con proyectos y badges de tecnologías |
| [`projects/henry/ProyMod1/`](projects/henry/ProyMod1/) | Bootcamp Henry — Módulo 1 (copia) | HTML5, CSS3, Vanilla JS, Jasmine, `live-server` | Ejecutable en local como sitio estático + specs de Jasmine |
| [`projects/henry/ProyMod2/`](projects/henry/ProyMod2/) | Bootcamp Henry — Módulo 2 (copia) | Vanilla JS, Webpack 5, Axios, Express 4, MongoDB/Mongoose 8 | Front + Back + `challenge-testing/`; requiere MongoDB para persistencia real |
| [`projects/henry/ProyMod3/`](projects/henry/ProyMod3/) | Bootcamp Henry — Módulo 3 (copia) | React 18, Vite 5, Redux Toolkit, Styled Components, Express 5, TypeScript, TypeORM, PostgreSQL | App full-stack de turnos; incluye validación demo `admin`/`admin` en el controlador del backend |
| [`projects/henry/ProyMod4/`](projects/henry/ProyMod4/) | Bootcamp Henry — Módulo 4 (copia) | Next.js 14.2, React 18, TypeScript, Tailwind CSS 3, Express 4, TypeORM, PostgreSQL, JWT, `bcrypt`, Swagger | E-commerce full-stack; requiere PostgreSQL + configuración `.env` |
| [`projects/henry/ProyModFinal/`](projects/henry/ProyModFinal/) | Bootcamp Henry — Proyecto Final / `api_nivo` (copia) | NestJS 11, TypeScript, TypeORM 1.1, PostgreSQL, Stripe SDK, Google OAuth2, Socket.IO, Next.js 16.3, React 19, Tailwind CSS 4, Zustand 5, Formik/Yup, ApexCharts | Plataforma POS / e-commerce multi-tenant (`api_nivo` + front Next.js); requiere PostgreSQL y variables de servicios externos |
| [`projects/ai-clones/MailDashCRM/`](projects/ai-clones/MailDashCRM/) | Clon Simplificado / Simulado (inspirado en automatización CRM) | React 19, Create React App (`react-scripts` 5), Tailwind CSS 3, Recharts 3, Axios | Frontend sanitizado y mockeado (`src/api/apiClient.js`, `src/api/adjudicatariosClient.js`); login demo acepta `admin`/`admin`; flujos `n8n` simulados |
| [`projects/ai-clones/SmartbotAI/`](projects/ai-clones/SmartbotAI/) | Clon Simplificado / Simulado (inspirado en chatbot técnico) | HTML5, CSS3 y Vanilla JS en un solo archivo | Respuestas mockeadas por palabras clave con latencia simulada de 1.5s; no ejecuta llamadas a LLM ni webhooks reales |

_Nota sobre enlaces en vivo:_ [`Landing/src/components/Timeline.jsx`](Landing/src/components/Timeline.jsx) referencia URLs de despliegue para cada proyecto (`proymod1.netlify.app`, `proymod2.netlify.app`, `proymod3.netlify.app`, `proymod4.vercel.app`, `proyectofinal-sigma-one.vercel.app`, `maildash-crm.netlify.app`, `smartbot-eiel.netlify.app`). Tras esta reorganización, es necesario actualizar el *Base Directory* / *Root Directory* en Netlify y Vercel según [`docs/deployment-guide.md`](docs/deployment-guide.md).

---

## Arquitectura y Trade-offs de Herramientas (Alto Nivel)

> Los puntos siguientes reflejan criterio de diseño y temas de conversación técnica de alto nivel, distintos del código de los proyectos de bootcamp y los clones simulados incluidos arriba.

### Clean Architecture + CQRS (Enfoque Python / Diseño de Servicios)

- **Separación de Commands y Queries:** Dividir operaciones que mutan estado (comandos) de proyecciones de lectura (consultas) permite evolucionar validaciones, efectos secundarios y optimizaciones de lectura de forma independiente.
- **Límites con `Protocol`:** Definir contratos estructurales con `typing.Protocol` desacopla los casos de uso de drivers de base de datos, clientes HTTP y proveedores de LLM, facilitando pruebas unitarias con *fakes*.
- **Validación estricta con Pydantic:** Validar entradas externas y salidas estructuradas de LLMs con esquemas estrictos detecta desviaciones de contrato en los bordes antes de contaminar el dominio.
- **Manejo explícito con `Result`:** Retornar resultados explícitos de éxito/error (en lugar de depender de excepciones no tipadas para errores de negocio esperables) hace visibles los caminos de fallo tanto para el llamador como para el verificador de tipos.
- **Mentalidad `mypy --strict`:** Tratar el tipado estático estricto como un contrato de diseño reduce errores en runtime, clarifica responsabilidades entre capas y vuelve más confiable la refactorización asistida por IA.

### Trade-offs de LLMs y Orquestación

| Dimensión | Criterios de Selección / Trade-offs |
| :--- | :--- |
| **Proveedores LLM (Claude vs. GPT vs. Gemini)** | **Claude:** destacada síntesis de código, adherencia a instrucciones y razonamiento cuidadoso en contexto largo. **GPT:** ecosistema maduro de salidas estructuradas, amplia integración con herramientas y alta fiabilidad general. **Gemini:** buena capacidad de contexto, soporte multimodal y opciones competitivas en costo para alto volumen. La elección depende del presupuesto de latencia, precisión en evaluaciones con prompts del dominio, condiciones de privacidad y costo por unidad. |
| **Orquestación: `n8n` vs. `FastAPI`** | **`n8n`:** prototipado visual rápido, conectores SaaS/webhook listos y poco *boilerplate* inicial — más débil en code review por git, pruebas automatizadas, tipado estricto y ramificación compleja con estado. **`FastAPI`:** contratos tipados, tests unitarios y de integración deterministas, CI/CD limpio, observabilidad y límites claros de dominio — mayor esfuerzo inicial. Un enfoque pragmático consiste en prototipar integraciones en `n8n` y migrar los flujos críticos, con estado o de alto volumen a `FastAPI`. |

---

## Mapa de Carpetas

```text
portfolio/
├── .gitignore
├── README.md                     # Documentación en inglés (página principal)
├── README.es.md                  # Traducción al español
├── docs/
│   └── deployment-guide.md       # Mapeo de directorios para Netlify / Vercel / Render
├── Landing/                      # UI de timeline del portafolio (React 19 + Vite 8)
└── projects/
    ├── henry/                    # Copias de proyectos del Bootcamp Henry
    │   ├── ProyMod1/             # M1 — Landing estática + specs Jasmine
    │   ├── ProyMod2/             # M2 — Movies tracker (front / back / challenge-testing)
    │   ├── ProyMod3/             # M3 — Gestor de turnos (front / back)
    │   ├── ProyMod4/             # M4 — E-commerce (front / back)
    │   └── ProyModFinal/         # Final — NIVO POS / E-commerce multi-tenant
    │       ├── front/
    │       │   ├── front/        # Frontend Next.js 16
    │       │   └── api-documentation.md
    │       └── back/             # Backend NestJS 11 (api_nivo)
    └── ai-clones/                # Clones sanitizados y simulados (sin backends activos)
        ├── MailDashCRM/          # Clon CRM React 19 + apiClient mockeado
        │   ├── netlify.toml
        │   └── src/
        └── SmartbotAI/           # Clon chatbot UI (HTML/CSS/JS)
            ├── index.html
            └── gran_canaria.png
```

---

## Verificación y Limitaciones

### Qué Corre en Local vs. Qué Está Simulado

| Proyecto | Ejecución Local | Requisitos Externos / Limitaciones |
| :--- | :--- | :--- |
| `Landing/` | `npm install && npm run dev` | Totalmente ejecutable en local; datos estáticos en `Timeline.jsx`. |
| `projects/henry/ProyMod1/` | `npm install && npm start` (`npm test` corre Jasmine) | Totalmente ejecutable en local; no requiere backend. |
| `projects/henry/ProyMod2/` | Front: `npm run build` / `npm start` · Back: `npm start` | El backend requiere cadena de conexión MongoDB en `back/.env`. |
| `projects/henry/ProyMod3/` | Front: `npm run dev` · Back: `npm start` | El backend requiere PostgreSQL en `back/.env`. Incluye un atajo intencional de login demo `admin`/`admin` en [`users.controllers.ts`](projects/henry/ProyMod3/back/src/controllers/users.controllers.ts). |
| `projects/henry/ProyMod4/` | Front: `npm run dev` · Back: `npm start` | Requiere PostgreSQL y variables de entorno (ver `.env.example` en `back/` y `front/`). |
| `projects/henry/ProyModFinal/` | Back: `npm run start:dev` · Front (`front/front/`): `npm run dev` | La API NestJS multi-tenant requiere PostgreSQL, secretos JWT y variables opcionales de Stripe / Google OAuth2 / SMTP. `auth.service.ts` **no** contiene un bypass `admin`/`admin`. |
| `projects/ai-clones/MailDashCRM/` | `npm install && npm start` (o `CI=false npm run build`) | **Simulado:** `apiClient.js` y `adjudicatariosClient.js` devuelven datos mockeados con demoras artificiales. El login acepta `admin`/`admin`. Los webhooks usan variables de entorno opcionales sin dominios productivos hardcodeados. |
| `projects/ai-clones/SmartbotAI/` | Abrir `index.html` en el navegador o servir estáticamente | **Simulado:** usa coincidencia hardcodeada por palabras clave (`sendMessage`) con demora de 1.5s. No invoca APIs de IA ni webhooks externos en ejecución. |

### Limitaciones Conocidas

- No se incluyen capturas de pantalla, GIFs ni videos demo en el repositorio.
- No existe un pipeline de CI en la raíz ni una suite E2E transversal para todos los proyectos.
- Los proyectos full-stack del bootcamp dependen de bases de datos externas y configuración `.env` fuera del control de versiones.
- `ProyMod3` y `MailDashCRM` incluyen atajos de login demo `admin`/`admin` únicamente para exploración del portafolio; **nunca** deben usarse en producción.

---

## Nota de Sanitización

- No se incluyen carpetas internas/privadas (como `backend-notas-can`), exportaciones crudas de tablas (`Tablas`), JSONs crudos de automatizaciones (`Flujos`), archivos `.env` reales ni claves de API activas en este repositorio.
- El árbol de trabajo actual fue sanitizado para remover dominios internos de webhooks hardcodeados, correos personales o de organizaciones en datos mock, contraseñas locales en `.env.example`, el archivo residual `bash.exe.stackdump` y metadatos `.git` anidados previamente trackeados en `SmartbotAI/`.
- _Nota sobre historial de git:_ El historial del repositorio fue reescrito con `git filter-repo` para limpiar esos endpoints heredados, correos electrónicos, contraseñas locales en `.env.example`, `bash.exe.stackdump` y metadatos git anidados en commits previos.
