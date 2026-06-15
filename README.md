# Eben Ezer Aviation — Web V3 (Actualizado desde V2)

Sitio web completo premium (futurista + Apple) para Eben Ezer Aviation y el Centro de Ciencias de Sinaloa.

## Cambios implementados en Web V3 (solo los solicitados)

1. **Índices de Mercado Aeroespacial**
   - Widget compacto y elegante (pequeño panel discreto que muestra resumen de ~6 + contador de 15+ índices).
   - Al hacer clic se abre un modal grande profesional con tabla completa de **15+ índices** (LMT, BA, EADSY, NOC, RTX, NVDA, TSLA, SPCE, HON, GE, SAFRY, GD, LHX, SPX-SIM, ARTMS y más), precios, cambios verde/rojo, volumen y sparks en vivo.
   - Cierre fácil del modal.

2. **Fondo**
   - Eliminado completamente el traje de astronauta.
   - Nuevo fondo: espacio profundo casi negro con estrellas sutiles + estrellas fugaces / meteoros moviéndose lentamente (canvas JS).
   - Capa estática de alta calidad "satélite con Tierra de fondo" al 30% de opacidad (usando imagen generada local satellite-earth-bg.jpg con mix-blend y opacity).

3. **Imágenes**
   - Galería expandida significativamente (12+ imágenes).
   - Incluye 5 imágenes locales de alta calidad generadas (niños en talleres STEAM construyendo cohetes, Space Camp, clases de aerodinámica, lanzamientos, satélite).
   - + múltiples fotos reales de NASA (ISS, Artemis, lanzamientos, Orion, Mission Control) y educativas de calidad.
   - Todas las imágenes verificadas para cargar correctamente (rutas relativas + URLs públicas confiables).

4. **Iconos**
   - Agregados muchos más iconos relacionados (🚀 🛸 🌍 ✈️ 🛰️ 📡 🧪 👨‍🚀 🤖 🔬 🛠️ 🎤 👨‍🏫 🤝 etc.) a lo largo de todo el sitio: títulos de sección, tarjetas, botones, valores, actividades, proyectos, etc.

5. **Responsive y Escalado**
   - Optimizado para verse excelente al 100% de zoom en escritorio y móviles.
   - Ajustes en hero (escalado responsivo), widget de mercado, modales, paddings, fuentes y contenedores.
   - Media queries adicionales para desktop grande y móvil.

6. **Nueva Sección "Nuestros Valores y Fundamentos"**
   - Sección completa elegante y motivadora insertada después de "Sobre Nosotros".
   - 6 tarjetas de valores + bloques de Misión y Visión.
   - Enfocada en educación STEAM, misión ("Cerrando la brecha..."), visión Sinaloa 2030 y valores de la organización (Excelencia, Sostenibilidad, Colaboración, Pasión por el espacio, etc.).
   - Diseño limpio con iconos grandes.

## Todo lo demás conservado
- Estilo premium Apple + futurista intacto.
- Logo EEA oficial grande y visible.
- Acceso protegido a Dominius (contraseña exacta **DominiusByAS** → redirección).
- Todas las secciones anteriores (actividades detalladas de los PDFs, proyectos, conferencias, tutorías, convenios, blog con 5 papers EEEI interactivos, entrada con Tierra Three.js + logo centrado, etc.).
- Todos los menús funcionando.
- Archivos 100% planos en la raíz (sin subcarpetas) listos para GitHub Pages (main).

## Archivos (flat root)
index.html • style.css • main.js • three-earth.js • eea-logo.png • satellite-earth-bg.jpg • steam-*.jpg (4) • README.md

## Subir a GitHub Pages
Sube **todos** los archivos de esta carpeta directamente a la raíz de la rama `main`. Configura Pages desde esa rama. Listo.

© 2026 Eben Ezer Aviation S.A. de C.V. — "A la altura de nuestra identidad".