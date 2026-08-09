# El Solar Odontología — Landing Page

Landing page de una sola página (SPA estática) para la clínica dental **El Solar** (Arequipa, Perú), con secciones de presentación, equipo, espacios, tecnología, servicios, casos de implantología y contacto, más un botón flotante de WhatsApp.

---

## Stack técnico

| Elemento | Versión / Detalle |
|---|---|
| Framework | React 19 (`react`, `react-dom`) |
| Bundler | Vite 6 |
| Lenguaje | TypeScript 5.8 (`react-jsx`, `noEmit`) |
| Estilos | Tailwind CSS vía CDN (`cdn.tailwindcss.com`) + CSS embebido en `index.html` |
| Tipografías | Google Fonts (Montserrat, Dancing Script) |
| Imágenes | Alojadas externamente en `cdn.builder.io` |
| Backend | Ninguno — 100 % estático |

El resultado del build son **archivos estáticos**: no requiere Node en el servidor, ni base de datos, ni API.

---

## Estructura del proyecto

```
solarodontologia/
├── index.html              # HTML raíz: Tailwind CDN, fuentes, CSS global y animaciones
├── index.tsx               # Punto de entrada: monta React en #root
├── App.tsx                 # Composición de secciones + botón flotante de WhatsApp
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Team.tsx
│   ├── Spaces.tsx
│   ├── Technology.tsx
│   ├── Services.tsx
│   ├── ImplantologyCases.tsx
│   └── ContactFooter.tsx   # Sedes Bustamante y Yanahuara, redes sociales
├── vite.config.ts          # Puerto 3000, alias "@", plugin React
├── tsconfig.json
├── package.json
└── metadata.json           # Metadatos descriptivos del proyecto
```

---

## Requisitos previos

- **Node.js 18 o superior** (verificado con Node 24.16.0)
- **npm 9+** (verificado con npm 11.13.0)

Comprobar:

```bash
node -v
npm -v
```

---

## Instalación y ejecución en local

```bash
# 1. Situarse en la carpeta del proyecto
cd c:\www\solarodontologia

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

La app queda disponible en **http://localhost:3000**.

El servidor escucha en `0.0.0.0`, por lo que también es accesible desde otros dispositivos de la red local usando la IP del equipo (por ejemplo `http://192.168.1.50:3000`), útil para probar en móvil.

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con hot reload en el puerto 3000 |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el contenido de `dist/` para validar el build |

---

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/`:

```
dist/
├── index.html
└── assets/
    └── index-[hash].js     (~285 kB · ~79 kB gzip)
```

Validar el resultado antes de subirlo:

```bash
npm run preview
```

> **Importante:** todo lo que hay que desplegar es el **contenido de `dist/`**, no la carpeta `dist` en sí. El archivo `index.html` debe quedar en la raíz del sitio.

---

## Despliegue

### Opción A — Hosting compartido / cPanel / FTP (Apache, Nginx, LiteSpeed)

1. Ejecutar `npm run build` en local.
2. Subir **el contenido** de `dist/` (el `index.html` y la carpeta `assets/`) a la carpeta pública del servidor: `public_html/`, `www/` o `htdocs/`.
3. Verificar que `index.html` esté en la raíz del dominio.

No hace falta configuración adicional: es un sitio de una sola página cuya navegación usa anclas (`#seccion`), no rutas de servidor.

### Opción B — Vercel

```bash
npm i -g vercel
vercel
```

Configuración que detecta automáticamente (o a introducir manualmente):

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install`

También se puede conectar el repositorio desde el panel de Vercel para despliegue automático en cada push.

### Opción C — Netlify

Desde la interfaz web, o creando un archivo `netlify.toml` en la raíz:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Alternativa por CLI:

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Opción D — GitHub Pages

GitHub Pages sirve el sitio bajo una subruta (`https://usuario.github.io/repositorio/`), por lo que **hay que definir `base`** en `vite.config.ts` (ver la sección siguiente) antes de compilar.

```bash
npm run build
npx gh-pages -d dist
```

### Opción E — Nginx (VPS propio)

```nginx
server {
    listen 80;
    server_name elsolarodontologia.com www.elsolarodontologia.com;
    root /var/www/solarodontologia;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Caché de los assets con hash en el nombre
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Copiar el contenido de `dist/` a `/var/www/solarodontologia` y recargar Nginx con `sudo nginx -s reload`.

---

## Despliegue en un subdirectorio

Por defecto el build genera rutas **absolutas** (`/assets/index-[hash].js`), lo que solo funciona si el sitio vive en la raíz del dominio. Para publicarlo en una subcarpeta (por ejemplo `https://midominio.com/clinica/`), añadir `base` en [vite.config.ts](vite.config.ts):

```ts
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      base: '/clinica/',        // ← ruta pública del sitio
      server: { port: 3000, host: '0.0.0.0' },
      plugins: [react()],
      // ...resto de la configuración
    };
});
```

Usar `base: './'` si se quieren rutas relativas (útil para abrir el sitio desde el sistema de archivos o para hostings con ruta variable).

---

## Variables de entorno

El proyecto **no necesita variables de entorno para funcionar**. `vite.config.ts` declara `process.env.API_KEY` y `process.env.GEMINI_API_KEY` a partir de `GEMINI_API_KEY`, pero ningún componente las utiliza actualmente: es un remanente del andamiaje inicial y puede quedarse vacío o eliminarse.

Si en el futuro se usan, crear un archivo `.env` en la raíz (y **no** subirlo al repositorio):

```
GEMINI_API_KEY=tu_clave_aqui
```

> Advertencia: `define` incrusta el valor en el bundle del navegador en texto plano. Nunca poner ahí claves privadas de un sitio público.

---

## Checklist antes de publicar

- [ ] `npm run build` termina sin errores.
- [ ] `npm run preview` muestra el sitio correctamente.
- [ ] Los números de WhatsApp son los vigentes: **+51 940 491 201** (Sede Bustamante) y **+51 903 579 500** (Sede Yanahuara).
- [ ] Las imágenes de `cdn.builder.io` cargan correctamente en producción.
- [ ] Se sirve por **HTTPS** (obligatorio para el correcto funcionamiento de fuentes y CDN).
- [ ] Revisado en móvil, tablet y escritorio.

---

## Notas y mejoras pendientes

- **`/index.css` no existe.** `index.html` incluye `<link rel="stylesheet" href="/index.css">` pero el archivo no está en el proyecto; el build lo advierte y en producción genera un **404 sin efectos visuales** (todos los estilos propios están embebidos en `index.html`). Conviene eliminar esa línea de [index.html](index.html#L97) o crear el archivo.
- **Tailwind por CDN.** `cdn.tailwindcss.com` está pensado para desarrollo: compila las clases en el navegador, lo que penaliza el rendimiento y añade una dependencia externa. Para producción es recomendable migrar a Tailwind instalado como dependencia con PostCSS.
- **`importmap` inerte.** El `<script type="importmap">` de `index.html` apunta React a `esm.sh`, pero Vite empaqueta React desde `node_modules`, así que ese bloque no se usa. Se puede eliminar sin impacto.
- **Imágenes externas.** Todas las fotos se cargan desde `cdn.builder.io`. Si ese CDN cambia o caduca, el sitio se queda sin imágenes; considerar alojarlas en el propio servidor bajo `public/`.
- **Sin control de versiones.** La carpeta no es un repositorio Git. Para inicializarlo:

  ```bash
  git init
  printf "node_modules\ndist\n.env\n" > .gitignore
  git add .
  git commit -m "Versión inicial"
  ```
