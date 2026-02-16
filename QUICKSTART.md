# 🚀 QUICK START - SmartBudget

Guía rápida para ejecutar el proyecto en 5 minutos.

## ⚡ Pasos Rápidos

### 1️⃣ Instalar Dependencias (2 min)

```bash
# Backend
cd server
npm install

# Frontend (en otra terminal)
cd client
npm install
```

### 2️⃣ Configurar PostgreSQL (1 min)

```bash
# Crear base de datos
createdb smartbudget

# O si no tienes createdb:
psql -U postgres
CREATE DATABASE smartbudget;
\q
```

### 3️⃣ Configurar Variables de Entorno (1 min)

```bash
cd server
cp .env.example .env
```

**Edita `server/.env`** con tus datos:
```env
PORT=5000
DB_HOST=localhost
DB_USER=postgres              # Tu usuario de PostgreSQL
DB_PASSWORD=tu_password       # Tu contraseña de PostgreSQL
DB_NAME=smartbudget
JWT_SECRET=mi_secreto_123     # Cualquier string secreto
OPENAI_API_KEY=sk-xxx         # Tu API key de OpenAI
CLIENT_URL=http://localhost:5173
```

### 4️⃣ Iniciar Servers (1 min)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

Deberías ver:
```
✅ Database connection established successfully.
✅ Database synced successfully
🚀 Server running on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Deberías ver:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

### 5️⃣ Abrir en Navegador

Abre: **http://localhost:5173**

---

## 🎯 Primer Uso

1. **Registrarte** (`/register`)
   - Nombre: Tu nombre
   - Email: test@test.com
   - Password: 123456

2. **Ir al Dashboard**
   - Verás balance $0

3. **Agregar una transacción**
   - Click "Nueva Transacción"
   - Tipo: Gasto
   - Descripción: "Uber al trabajo"
   - Monto: 150
   - ✨ **Click en el ícono de Sparkles** para auto-categorizar con AI
   - Guardar

4. **Ver AI Insights**
   - Click en "AI Insights" en el menu
   - Verás análisis, sugerencias y predicciones

---

## ❌ Problemas Comunes

### Error: "Cannot connect to database"
```bash
# Verifica que PostgreSQL esté corriendo
brew services list              # Mac
sudo service postgresql status  # Linux

# Verifica credenciales en .env
```

### Error: "OpenAI API error"
```bash
# Verifica que tu API key sea válida
# Obtén una en: https://platform.openai.com/api-keys
# Asegúrate que tenga créditos disponibles
```

### Puerto 5000 ya en uso
```bash
# Cambia el puerto en server/.env
PORT=5001

# Y en client/vite.config.js actualiza el proxy
```

### No aparecen las categorías
```bash
# Las categorías se crean automáticamente al registrarte
# Si no aparecen, revisa la consola del backend
```

---

## 📝 Comandos Útiles

### Reiniciar Base de Datos
```bash
psql -U postgres
DROP DATABASE smartbudget;
CREATE DATABASE smartbudget;
\q

# Reinicia el backend
cd server
npm run dev
```

### Ver Logs del Backend
```bash
cd server
npm run dev
# Verás todos los requests y respuestas
```

### Build para Producción
```bash
# Frontend
cd client
npm run build
npm run preview

# Backend
cd server
NODE_ENV=production npm start
```

---

## 🎨 Probar Features

### 1. Auto-categorización con AI
1. Agregar transacción
2. Descripción: "Pizza Dominos"
3. Click ✨ Sparkles
4. Debería sugerir "Food & Dining"

### 2. Análisis de Patrones
1. Agrega al menos 5 transacciones variadas
2. Ve a "AI Insights"
3. Verás patrones y recomendaciones

### 3. Gráficas
1. Dashboard muestra pie chart de gastos
2. Necesitas al menos 1 gasto para verlo

### 4. Dark Mode
1. Click en el ícono de sol/luna (arriba derecha)
2. La preferencia se guarda automáticamente

---

## 🔧 Configuración Opcional

### Cambiar modelo de AI
En `server/services/aiService.js`:
```javascript
model: 'gpt-4'  // Más inteligente pero más caro
// o
model: 'gpt-3.5-turbo'  // Más rápido y económico (default)
```

### Personalizar categorías por defecto
En `server/controllers/authController.js`:
```javascript
const defaultCategories = [
  { name: 'Mi Categoría', type: 'expense', color: '#ff0000', icon: '🎯' },
  // ...
];
```

### Cambiar moneda
Por ahora está hardcoded a MXN. Para cambiar:
- `client/src/utils/format.js`
- `server/models/User.js` (currency field)

---

## 📞 ¿Necesitas Ayuda?

1. Revisa el `README.md` completo
2. Verifica los logs del backend
3. Abre la consola del navegador (F12)
4. Busca errores específicos

---

## ✅ Checklist de Funcionalidad

- [ ] Backend corriendo en puerto 5000
- [ ] Frontend corriendo en puerto 5173
- [ ] PostgreSQL conectado
- [ ] Puedo registrarme
- [ ] Puedo login
- [ ] Dashboard muestra stats
- [ ] Puedo agregar transacción
- [ ] Auto-categorización funciona (necesita OpenAI key)
- [ ] AI Insights funciona (necesita OpenAI key)
- [ ] Gráficas se visualizan
- [ ] Dark mode funciona

---

**🎉 ¡Listo! Ahora tienes SmartBudget corriendo.**

Si todo funciona, este proyecto está listo para:
- Agregarlo a tu portfolio
- Mostrarlo en entrevistas
- Subirlo a GitHub
- Deployar en producción

**💜 Happy Coding!**
