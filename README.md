# 🐾 Misha la Gata Viral

Proyecto web Full Stack inspirado en mi gata Misha. Nació como práctica de HTML, CSS y JavaScript en el curso de Desarrollo Front-End del Ministerio de Trabajo y Promoción del Empleo, y evolucionó a una tienda online con usuarios, pedidos y base de datos en la nube.

🔗 **[Ver proyecto en vivo](https://angelcaldasdev.github.io/Misha-Gata-Viral/)**

> El servidor usa el plan gratuito de Render: tras 15 minutos sin actividad, el primer acceso puede tardar hasta un minuto.

## ✨ Funcionalidades

- **Contenido:** portada, historia de Misha, línea de tiempo, galería en carrusel y donaciones con Yape.
- **Tienda:** 15 productos con tallas, carrito persistente, pedidos por WhatsApp y pago manual con Yape.
- **Cuentas:** registro, inicio de sesión con JWT, historial de pedidos, edición de datos y cambio de contraseña.
- **Comunidad:** suscripción por correo sin duplicados.
- **Diseño:** responsivo, con transiciones, menú activo y botón para volver arriba.

## 🧱 Tecnologías

| Componente | Tecnologías | Alojamiento |
|---|---|---|
| Front End | HTML5, CSS3, JavaScript | GitHub Pages |
| Back End | Node.js, Express | Render |
| Base de datos | SQLite | Turso |
| Seguridad | JWT, bcryptjs | — |

## 🔐 Seguridad

- Contraseñas con hash y sesiones con token.
- Validaciones en cliente y servidor, y consultas preparadas.
- Precios y totales calculados en el servidor.
- CORS, límite de peticiones y secretos en variables de entorno.

## 🔌 API REST

| Método | Endpoint | Sesión |
|---|---|---|
| GET | `/api/salud` | No |
| POST | `/api/suscribirse`, `/api/registro`, `/api/login` | No |
| GET / PUT | `/api/perfil` | Sí |
| PUT | `/api/clave` | Sí |
| POST | `/api/pedidos` | Sí |
| GET | `/api/mis-pedidos` | Sí |

## 🚀 Ejecución local

Requiere Node.js 22 o 24 y la extensión Live Server.

```bash
git clone https://github.com/angelcaldasdev/Misha-Gata-Viral.git
cd Misha-Gata-Viral/misha-servidor
npm install
cp .env.example .env   # completar JWT_SECRETO
node server.js
```

Luego abre `index.html` con Live Server. Sin credenciales de Turso se usa la base local `misha.db`.

## 📁 Estructura

```text
Misha-Gata-Viral/
├── index.html
├── styles.css
├── mejoras.css
├── funciones.js
├── mejoras.js
├── img/
└── misha-servidor/
    ├── server.js
    ├── db.js
    ├── productos.js
    ├── ver-*.js
    ├── .env.example
    └── package.json
```

## ⚠️ Limitaciones y próximas mejoras

- Pagos manuales → integrar una pasarela en modo de pruebas.
- Sin verificación ni recuperación por correo → implementarlas.
- Sin gestión de estados de pedidos → crear un panel administrativo.
- Nueva versión con **Java, Spring Boot y Angular**.

## 👨‍💻 Autor

**Angel Caldas** · Estudiante de Ingeniería de Sistemas (UPN), en formación Full Stack.

📷 [Instagram de Misha](https://www.instagram.com/misha.gataviral/)

---

Hecho por **ArcoDev** 🐾