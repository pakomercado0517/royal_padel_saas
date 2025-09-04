# 🏆 Royal Padel SaaS

Una plataforma moderna y completa para la gestión de reservas de canchas de pádel, diseñada para ofrecer una experiencia premium tanto a jugadores como a administradores.

## 🌟 Características Principales

### ✨ Para Jugadores
- **Reserva de Canchas**: Sistema intuitivo para reservar canchas por fecha y hora
- **Gestión de Perfil**: Administra tu información personal y preferencias
- **Dashboard Personalizado**: Vista general de tus reservas y estadísticas
- **Torneos**: Participación en torneos y competencias
- **Encuentra Compañeros**: Sistema para conectar con otros jugadores

### 👑 Para Administradores
- **Panel de Administración**: Control total sobre la plataforma
- **Gestión de Usuarios**: Administrar jugadores, empleados y permisos
- **Gestión de Reservas**: Control completo sobre todas las reservas
- **Reportes y Analytics**: Estadísticas detalladas de uso y rendimiento
- **Gestión de Canchas**: Configuración de canchas y horarios disponibles
- **Configuración del Sistema**: Personalización completa de la plataforma

## 🛠️ Stack Tecnológico

### Frontend & Framework
- **[Next.js 14](https://nextjs.org/)** - React framework con App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety y mejor DX
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** - Componentes UI accesibles
- **[Framer Motion](https://www.framer.com/motion/)** - Animaciones fluidas

### Backend & Database
- **[Prisma ORM](https://www.prisma.io/)** - Type-safe database access
- **[PostgreSQL](https://www.postgresql.org/)** - Base de datos relacional
- **[NextAuth.js](https://next-auth.js.org/)** - Autenticación completa
- **API Routes de Next.js** - Backend integrado

### UI/UX & Styling
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes UI reutilizables
- **[Lucide Icons](https://lucide.dev/)** - Iconos modernos y consistentes
- **[Sonner](https://sonner.emilkowal.ski/)** - Notificaciones elegantes
- **Design System** - Paleta de colores emerald/teal/slate

### State Management & Utils
- **[Zustand](https://zustand.docs.pmnd.rs/)** - Estado global ligero
- **[Jotai](https://jotai.org/)** - Estado atómico granular
- **[React Hook Form](https://react-hook-form.com/)** - Manejo de formularios
- **[Zod](https://zod.dev/)** - Validación de esquemas TypeScript

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- PostgreSQL
- npm o yarn

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/royal-padel-saas.git
cd royal-padel-saas
```

### 2. Instalar Dependencias
```bash
npm install
# o
yarn install
```

### 3. Configurar Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto:

```env
# Database
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/royal_padel"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="tu-secret-key-super-seguro"

# OAuth (opcional)
GOOGLE_CLIENT_ID="tu-google-client-id"
GOOGLE_CLIENT_SECRET="tu-google-client-secret"
```

### 4. Configurar la Base de Datos
```bash
# Generar cliente Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma db push

# Sembrar datos iniciales (opcional)
npx prisma db seed
```

### 5. Iniciar el Servidor de Desarrollo
```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
royal-padel-saas/
├── app/                          # App Router de Next.js 14
│   ├── (public)/                 # Rutas públicas
│   │   ├── _components/          # Componentes de la landing
│   │   └── page.tsx              # Página principal
│   ├── auth/                     # Autenticación
│   │   ├── signin/               # Iniciar sesión
│   │   └── signup/               # Registro
│   ├── dashboard/                # Dashboard de usuario
│   ├── admin/                    # Panel de administración
│   ├── reservations/             # Gestión de reservas
│   ├── tournaments/              # Torneos
│   └── api/                      # API Routes
├── components/                   # Componentes reutilizables
│   ├── ui/                       # shadcn/ui components
│   ├── navigation.tsx            # Navegación principal
│   └── providers.tsx             # Context providers
├── lib/                          # Utilidades y configuración
│   ├── auth.ts                   # Configuración de NextAuth
│   ├── prisma.ts                 # Cliente de Prisma
│   └── utils.ts                  # Funciones auxiliares
├── prisma/                       # Esquema de base de datos
│   ├── schema.prisma             # Definición del esquema
│   └── seed.ts                   # Datos iniciales
├── public/                       # Archivos estáticos
│   └── assets/                   # Imágenes y recursos
└── styles/                       # Estilos globales
```

## 🎨 Sistema de Design

### Paleta de Colores
- **Primarios**: Emerald (500-600) y Teal (500-600)
- **Secundarios**: Slate (50-900) para textos y fondos
- **Acentos**: Blue (500) y Cyan (500) para gradientes
- **Estados**: Success (emerald), Warning (amber), Error (red)

### Tipografía
- **Font Family**: Inter (Google Fonts)
- **Jerarquía**: h1-h6 con tamaños responsive
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Componentes UI
- **Botones**: Gradientes emerald-teal con estados hover/disabled
- **Cards**: Bordes sutiles con sombras suaves
- **Inputs**: Estilo limpio con focus states
- **Navigation**: Navbar fijo con blur backdrop

## 🔐 Sistema de Autenticación

### Roles de Usuario
- **ADMIN**: Acceso completo a todas las funcionalidades
- **EMPLOYEE**: Gestión de reservas y usuarios básico
- **USER**: Funcionalidades de reserva y perfil

### Características de Seguridad
- Autenticación basada en JWT
- Middleware de protección de rutas
- Validación de roles en server-side
- Encriptación de contraseñas con bcrypt
- Sessions persistentes con NextAuth

## 📊 Base de Datos

### Modelos Principales
- **User**: Usuarios del sistema (admin, empleados, clientes)
- **Reservation**: Reservas de canchas
- **Court**: Canchas disponibles
- **Tournament**: Torneos y competencias
- **Payment**: Pagos y transacciones

### Relaciones
- Usuario → Múltiples Reservas (1:N)
- Cancha → Múltiples Reservas (1:N)
- Torneo → Múltiples Participantes (N:N)

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting con ESLint

# Base de datos
npm run db:generate  # Generar cliente Prisma
npm run db:push      # Aplicar cambios al schema
npm run db:migrate   # Crear nueva migración
npm run db:seed      # Sembrar datos iniciales
npm run db:studio    # Abrir Prisma Studio

# Utilidades
npm run type-check   # Verificar tipos TypeScript
```

## 🌐 Deployment

### Vercel (Recomendado)
1. Conecta tu repositorio con Vercel
2. Configura las variables de entorno
3. Deploy automático en cada push

### Railway/Render
1. Configura PostgreSQL
2. Establece variables de entorno
3. Deploy desde GitHub

### Docker
```bash
# Build imagen
docker build -t royal-padel .

# Ejecutar contenedor
docker run -p 3000:3000 royal-padel
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📝 Roadmap

### Versión 1.1
- [ ] Sistema de pagos (Stripe integration)
- [ ] Notificaciones push
- [ ] App móvil (React Native)
- [ ] Sistema de reviews y ratings

### Versión 1.2
- [ ] Integración con redes sociales
- [ ] Sistema de membresías
- [ ] Analytics avanzados
- [ ] API pública

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Equipo

- **Desarrollador Principal**: Tu Nombre
- **Diseño UI/UX**: Designer Name
- **Backend**: Backend Dev Name

## 📞 Soporte

¿Necesitas ayuda? Contáctanos:
- 📧 Email: soporte@royalpadel.com
- 🌐 Website: [royalpadel.com](https://royalpadel.com)
- 💬 Discord: [Royal Padel Community](https://discord.gg/royalpadel)

---

<div align="center">
  <p><strong>Hecho con ❤️ para la comunidad del pádel</strong></p>
  <p>© 2024 Royal Padel SaaS. Todos los derechos reservados.</p>
</div>
