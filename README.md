# 🐾 Misha la Gata Viral

**Misha la Gata Viral** es un proyecto web Full Stack inspirado en mi gata Misha. Nació como una práctica de HTML, CSS y JavaScript durante el curso de Desarrollo Front-End del Ministerio de Trabajo y Promoción del Empleo, y evolucionó hasta convertirse en una aplicación con tienda online, carrito de compras, autenticación de usuarios, gestión de pedidos y base de datos en la nube.

🔗 **[Ver proyecto en vivo](https://angelcaldasdev.github.io/Misha-Gata-Viral/)**

> **Nota sobre la demo:** El servidor utiliza el plan gratuito de Render, que se suspende después de 15 minutos sin actividad. El primer registro o inicio de sesión puede tardar hasta un minuto mientras el servidor se reactiva. Durante ese proceso se muestra el aviso «Despertando el servidor…».

---

## 📸 Sobre el proyecto

Misha es mi gata y la protagonista de esta página. Lo que comenzó como un ejercicio académico se convirtió en una oportunidad para aprender cómo se construye una aplicación completa: desde la interfaz que utiliza el usuario hasta el servidor, la base de datos y el despliegue en la nube.

## ✨ Funcionalidades principales

### 🐱 Contenido y galería
- Portada con fotografías destacadas.
- Historia de Misha y etiquetas generadas con JavaScript.
- Línea de tiempo de sus actividades diarias.
- Galería con carrusel, indicadores y navegación táctil.
- Enlace a Instagram y sección de donaciones mediante Yape.

### 🛍️ Tienda online
- Catálogo de 15 productos.
- Selección de tallas y cantidades.
- Visualización ampliada de productos.
- Carrito lateral con actualización de cantidades y cálculo de totales.
- Persistencia del carrito mediante `localStorage`.
- Registro de pedidos en el servidor.
- Envío del resumen de compra por WhatsApp y pago manual mediante Yape.

### 👤 Gestión de usuarios
- Registro con validación de nombres, apellidos, celular peruano, correo y contraseña.
- Inicio de sesión mediante tokens JWT.
- Persistencia de sesión al recargar la página.
- Historial de pedidos con fechas, estados y detalles de productos.
- Edición de datos personales.
- Cambio de contraseña con verificación de la contraseña actual.

### 💌 Comunidad
- Suscripción por correo electrónico.
- Almacenamiento de suscriptores en la base de datos.
- Prevención de correos duplicados.

### 📱 Diseño y experiencia
- Diseño responsivo para celulares, tablets y computadoras.
- Indicadores de conexión con el servidor.
- Manejo de la reactivación del servidor cuando se encuentra suspendido.

---

## 🧱 Tecnologías utilizadas

| Componente | Tecnologías |
|---|---|
| Front End | HTML5, CSS3 y JavaScript |
| Back End | Node.js y Express |
| Base de datos | SQLite y Turso |
| Autenticación | JWT y bcryptjs |
| Comunicación | API REST, Fetch y JSON |
| Herramientas | Git, GitHub y npm |

### Arquitectura del proyecto

La aplicación utiliza una arquitectura de tres componentes:

**GitHub Pages → Render → Turso**

- **GitHub Pages:** aloja la interfaz web.
- **Render:** ejecuta el servidor Node.js y Express.
- **Turso:** almacena los datos mediante SQLite en la nube.

El servidor también permite trabajar con una base de datos SQLite local cuando no se configuran las credenciales de Turso.

### Base de datos

Se utilizan cuatro tablas principales:

| Tabla | Información almacenada |
|---|---|
| `suscriptores` | Correos electrónicos registrados. |
| `usuarios` | Datos personales y contraseñas almacenadas mediante hash. |
| `pedidos` | Compras, usuarios, totales, estados y fechas. |
| `detalle_pedido` | Productos, cantidades, tallas y precios de cada compra. |

---

## 🔐 Seguridad

Se implementaron diferentes medidas para proteger los datos y las operaciones de la aplicación:

- **bcryptjs:** almacenamiento de contraseñas mediante hash.
- **JWT:** autenticación y control de sesiones.
- **Validaciones dobles:** los datos se verifican en el Front End y nuevamente en el servidor.
- **Consultas preparadas:** prevención de inyección SQL.
- **Control de pedidos:** los precios y totales se calculan en el servidor, sin confiar en los valores enviados por el navegador.
- **Protección de información:** cada usuario accede únicamente a sus propios pedidos.
- **Transacciones SQL:** garantizan el registro completo de cada pedido.
- **CORS:** acceso restringido a los orígenes autorizados.
- **express-rate-limit:** límite de 20 intentos de registro, inicio de sesión o suscripción cada 15 minutos.
- **Variables de entorno:** las credenciales y secretos se mantienen fuera del repositorio.
- **Validación de peticiones:** límite de 20 KB y mensajes de error controlados.

---

## 🔌 API REST

El servidor dispone de las siguientes rutas:

| Método | Endpoint | Descripción | Sesión |
|---|---|---|---|
| GET | `/api/salud` | Estado del servidor | No |
| POST | `/api/suscribirse` | Registrar suscriptor | No |
| POST | `/api/registro` | Crear cuenta | No |
| POST | `/api/login` | Iniciar sesión | No |
| GET | `/api/perfil` | Consultar perfil | Sí |
| PUT | `/api/perfil` | Actualizar datos personales | Sí |
| PUT | `/api/clave` | Cambiar contraseña | Sí |
| POST | `/api/pedidos` | Registrar pedido | Sí |
| GET | `/api/mis-pedidos` | Consultar historial de pedidos | Sí |

---

## 🚀 Instalación y ejecución local

### Requisitos
- Node.js (probado con versiones 22 y 24).
- Visual Studio Code.
- Extensión Live Server.

### 1. Clonar el repositorio

```bash
git clone https://github.com/angelcaldasdev/Misha-Gata-Viral.git
cd Misha-Gata-Viral/misha-servidor
npm install
```

### 2. Configurar las variables de entorno

Crear el archivo `.env` a partir de la plantilla:

```powershell
copy .env.example .env
```

Generar un secreto para JWT:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Copiar el resultado en la variable `JWT_SECRETO` del archivo `.env`.

### 3. Iniciar el servidor

```bash
node server.js
```

Si no se configuran las credenciales de Turso, se utilizará automáticamente la base de datos local `misha.db`.

### 4. Abrir la página web

Abrir el archivo `index.html` mediante Live Server en Visual Studio Code.

La aplicación detecta el entorno local y utiliza automáticamente el servidor `http://localhost:3000`.

### Variables de entorno

| Variable | Función |
|---|---|
| `JWT_SECRETO` | Firma de los tokens de autenticación. |
| `TURSO_DATABASE_URL` | Dirección de la base de datos en la nube. |
| `TURSO_AUTH_TOKEN` | Credencial de acceso a Turso. |
| `ORIGENES_PERMITIDOS` | Orígenes autorizados para utilizar la API. |

`JWT_SECRETO` es obligatorio. Las credenciales de Turso solo son necesarias cuando se utiliza la base de datos en la nube.

---

## ☁️ Despliegue en la nube

| Servicio | Componente | Configuración |
|---|---|---|
| GitHub Pages | Front End | Publicación desde la rama `main`. |
| Render | Back End | Web Service con `npm install` y `node server.js`. |
| Turso | Base de datos | SQLite en la nube. |

El servidor y la base de datos se encuentran en la misma región para reducir la latencia de las consultas.

La aplicación selecciona automáticamente el servidor local o el publicado en Render según el entorno de ejecución.

---

## 📁 Estructura del proyecto

```text
Misha-Gata-Viral/
│
├── index.html
├── styles.css
├── funciones.js
├── img/
│
└── misha-servidor/
    ├── server.js
    ├── db.js
    ├── productos.js
    ├── ver-suscriptores.js
    ├── ver-usuarios.js
    ├── ver-pedidos.js
    ├── .env.example
    └── package.json
```

---

## ⚠️ Limitaciones actuales

- El servidor gratuito de Render se suspende después de 15 minutos sin actividad.
- Los pagos se realizan manualmente mediante Yape y WhatsApp.
- No se ha implementado la verificación de correo electrónico.
- No existe recuperación de contraseña mediante correo.
- Las sesiones activas continúan siendo válidas hasta que vence el token JWT (7 días).
- El cambio de estado de los pedidos todavía no está disponible desde la interfaz.

## 🗺️ Próximas mejoras

- Integrar una pasarela de pagos en modo de pruebas (*sandbox*).
- Desarrollar un panel administrativo para gestionar los pedidos.
- Implementar recuperación de contraseña y verificación de correo.
- Desarrollar una nueva versión de la tienda utilizando **Java, Spring Boot y Angular**.

## 📚 Aprendizajes obtenidos

Este proyecto me permitió reforzar conocimientos y adquirir experiencia práctica en:

- Desarrollo de interfaces web con HTML, CSS y JavaScript.
- Construcción de servidores y API REST con Node.js y Express.
- Diseño y administración de bases de datos SQLite.
- Consultas SQL, relaciones, claves foráneas y transacciones.
- Autenticación y seguridad mediante JWT y bcryptjs.
- Comunicación entre Front End, Back End y base de datos.
- Configuración de variables de entorno y despliegue en la nube.
- Control de versiones con Git y GitHub.

---

## 👨‍💻 Autor

**Angel Caldas**

Estudiante de Ingeniería de Sistemas Computacionales — UPN.

En formación hacia el desarrollo **Full Stack**, con enfoque en Java, Spring Boot, Angular y TypeScript.

📷 [Instagram de Misha](https://www.instagram.com/misha.gataviral/)

---

🐾 *Misha la Gata Viral: un proyecto personal que comenzó como una práctica de Front End y se convirtió en una experiencia de desarrollo Full Stack.*