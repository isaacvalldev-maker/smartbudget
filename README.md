# 💰 SmartBudget - AI Budget Tracker

Un gestor de presupuesto inteligente con análisis financiero potenciado por IA. Rastrea tus ingresos, gastos y recibe recomendaciones personalizadas para mejorar tu salud financiera.

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Características Principales

### 🔥 Core Features
- ✅ Registro e inicio de sesión con JWT
- ✅ Dashboard interactivo con balance en tiempo real
- ✅ Gestión completa de transacciones (CRUD)
- ✅ Categorías personalizables con iconos y colores
- ✅ Gráficas de visualización de datos
- ✅ Filtros por fecha, categoría y tipo

### 🤖 Inteligencia Artificial
- ✅ **Auto-categorización**: Describe un gasto y la IA sugiere la categoría automáticamente
- ✅ **Análisis de patrones**: Identifica tus hábitos de gasto
- ✅ **Sugerencias de ahorro**: Recomendaciones personalizadas basadas en tu comportamiento
- ✅ **Predicción de gastos**: Predice cuánto gastarás el próximo mes

### 🎨 UI/UX
- ✅ Diseño moderno y minimalista
- ✅ Dark mode
- ✅ 100% responsive
- ✅ Animaciones suaves
- ✅ Iconos de Lucide React

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- PostgreSQL + Sequelize ORM
- JWT Authentication
- OpenAI API
- Bcrypt

### Frontend
- React 18
- Vite
- Tailwind CSS
- Chart.js
- React Router
- Axios
- date-fns

## 📋 Prerequisitos

- Node.js v16 o superior
- PostgreSQL v12 o superior
- OpenAI API Key ([Obtener aquí](https://platform.openai.com/api-keys))

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <tu-repo>
cd smartbudget
```

### 2. Configurar Backend

```bash
cd server

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales:

```env
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=smartbudget
JWT_SECRET=tu_secret_super_seguro
OPENAI_API_KEY=sk-tu-api-key
CLIENT_URL=http://localhost:5173
```

### 3. Crear Base de Datos

```bash
# Conectar a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE smartbudget;

# Salir
\q
```

### 4. Iniciar Backend

```bash
# Desde /server
npm run dev
```

El servidor estará corriendo en `http://localhost:5000`

### 5. Configurar Frontend

```bash
cd ../client

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev
```

El frontend estará corriendo en `http://localhost:5173`

## 📱 Uso

### 1. Registro de Usuario
- Ve a `http://localhost:5173/register`
- Crea tu cuenta con nombre, email y contraseña
- Se crearán automáticamente 10 categorías por defecto

### 2. Dashboard
- Vista general de tu balance, ingresos y gastos
- Gráfica de gastos por categoría
- Transacciones recientes

### 3. Transacciones
- **Agregar transacción**: Click en "Nueva Transacción"
- **Categorización con IA**: Escribe la descripción y click en el ícono ✨
- **Editar/Eliminar**: Usa los botones en cada transacción

### 4. AI Insights
- **Análisis automático** de tus patrones de gasto
- **Sugerencias personalizadas** para ahorrar
- **Predicciones** de gastos futuros
- Click en "Actualizar Análisis" para generar nuevo reporte

## 🎯 Casos de Uso

### Ejemplo 1: Auto-categorización
```
Descripción: "Comida en McDonald's"
IA Sugiere: 🍔 Food & Dining
```

### Ejemplo 2: Análisis de Patrones
```
Input: Últimas 30 transacciones
Output: "Gastas principalmente en comida (45%) y transporte (30%).
         Te recomendamos reducir comidas fuera en 20%"
```

### Ejemplo 3: Predicción
```
Input: Historial de 3 meses
Output: "Basado en tu patrón, gastarás ~$15,000 MXN el próximo mes"
```

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register      - Registrar usuario
POST   /api/auth/login         - Login
GET    /api/auth/me            - Obtener usuario actual
```

### Transactions
```
GET    /api/transactions       - Listar transacciones
POST   /api/transactions       - Crear transacción
PUT    /api/transactions/:id   - Actualizar transacción
DELETE /api/transactions/:id   - Eliminar transacción
GET    /api/transactions/summary - Resumen financiero
```

### Categories
```
GET    /api/categories         - Listar categorías
POST   /api/categories         - Crear categoría
PUT    /api/categories/:id     - Actualizar categoría
DELETE /api/categories/:id     - Eliminar categoría
```

### AI
```
POST   /api/ai/categorize      - Auto-categorizar transacción
GET    /api/ai/analyze         - Analizar patrones
GET    /api/ai/suggestions     - Obtener sugerencias
GET    /api/ai/predict         - Predecir gastos
```

## 🏗️ Estructura del Proyecto

```
smartbudget/
├── server/                 # Backend
│   ├── config/            # Configuración DB
│   ├── controllers/       # Lógica de negocio
│   ├── middleware/        # Auth middleware
│   ├── models/            # Modelos Sequelize
│   ├── routes/            # Rutas API
│   ├── services/          # Servicios (AI)
│   └── server.js          # Entry point
│
├── client/                # Frontend
│   ├── public/
│   └── src/
│       ├── components/    # Componentes reutilizables
│       ├── context/       # Context API (Auth)
│       ├── pages/         # Páginas principales
│       ├── services/      # API calls
│       ├── utils/         # Utilidades
│       └── App.jsx        # Router principal
│
└── README.md              # Este archivo
```

## 🎨 Screenshots

*(Aquí puedes agregar screenshots de tu aplicación)*

## 🚀 Deploy en Producción

### Backend (Railway/Render)
1. Crear cuenta en Railway o Render
2. Conectar repositorio
3. Configurar variables de entorno
4. Deploy automático

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build

# Deploy en Vercel
vercel --prod

# O en Netlify
netlify deploy --prod
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Por favor:
1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Próximas Mejoras

- [ ] Exportar reportes a PDF
- [ ] Metas de ahorro personalizadas
- [ ] Notificaciones por email
- [ ] Multi-currency support
- [ ] Gráficas de tendencias temporales
- [ ] Modo offline (PWA)
- [ ] Compartir presupuestos con familia
- [ ] Integración con bancos (opcional)

## 🐛 Bugs Conocidos

Ninguno por el momento. Si encuentras uno, por favor abre un issue.

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 👨‍💻 Autor

**Isaac Valle Ramos**
- Email: isaacvallrm@gmail.com
- LinkedIn: [linkedin.com/in/isaacvalle](https://linkedin.com/in/isaacvalle)
- GitHub: [github.com/isaacvalle](https://github.com/isaacvalle)

---

⭐ Si este proyecto te fue útil, dale una estrella!

💜 Hecho con amor y mucho café por Isaac Valle
