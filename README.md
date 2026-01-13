# ExoticaBikinis - Landing Page

Landing page moderna y profesional para ExoticaBikinis, diseñada con un enfoque minimalista y elegante.

## Características

- ✨ Diseño moderno y minimalista
- 🎨 Paleta de colores: Blanco y #253721
- 📱 Totalmente responsive
- 🎭 Animaciones suaves al hacer scroll
- 🛍️ Catálogo completo de productos con precios
- 📱 Integración con Instagram y WhatsApp
- 📧 Formulario de contacto funcional
- ⚡ Optimizado para rendimiento

## Estructura del Proyecto

```
ExoticaBikinisFinal/
├── index.html          # Página principal
├── styles.css          # Estilos y animaciones
├── script.js           # Funcionalidad JavaScript
└── README.md          # Este archivo
```

## Personalización

### Cambiar Productos

Edita el array `productos` en `script.js` para agregar, modificar o eliminar productos:

```javascript
const productos = [
    {
        id: 1,
        nombre: "Nombre del Bikini",
        descripcion: "Descripción del producto",
        precio: 12500,
        imagen: "URL_de_la_imagen",
        instagram: "https://instagram.com/tu_cuenta",
        whatsapp: "https://wa.me/tu_numero"
    },
    // ... más productos
];
```

### Cambiar Enlaces de Contacto

1. **WhatsApp**: El número configurado es 1132350022 (Argentina). Para cambiarlo, busca `541132350022` en los archivos.
2. **Instagram**: Busca `https://instagram.com/exoticabikinis` y reemplázalo con tu cuenta
3. **Email**: Busca `info@exoticabikinis.com` y reemplázalo con tu email

### Cambiar Imágenes

Reemplaza las URLs de las imágenes en:
- Hero section (línea ~40 en `index.html`)
- Sección "Sobre Nosotros" (línea ~95 en `index.html`)
- Array de productos en `script.js`

### Cambiar Precios

Los precios están en pesos argentinos (ARS). Para cambiar la moneda, modifica la función `formatPrice` en `script.js`.

## Cómo Usar

1. Abre `index.html` en tu navegador
2. O sube los archivos a tu servidor web
3. Personaliza los productos, precios e imágenes según necesites

## Tecnologías Utilizadas

- HTML5
- CSS3 (con animaciones y efectos modernos)
- JavaScript (ES6+)
- Google Fonts (Inter y Playfair Display)

## Notas

- Las imágenes actuales son de ejemplo (Unsplash). Reemplázalas con fotos reales de tus productos.
- Asegúrate de actualizar todos los enlaces de contacto antes de publicar.
- El formulario de contacto redirige a WhatsApp con el mensaje prellenado.

## Soporte

Para cualquier duda o modificación, contacta al desarrollador.

---

© 2024 ExoticaBikinis. Todos los derechos reservados.
