# PictoFlow

Conversor de imágenes en el navegador construido con React, Vite y Tailwind CSS. Los archivos no se envían a ningún servidor.

Incluye conversión de formato y compresión local de PNG, JPG y WEBP. La compresión conserva las dimensiones y mantiene el original cuando la nueva codificación no reduce el tamaño. PNG se vuelve a codificar sin pérdida de píxeles; JPG y WEBP se codifican con calidad alta, pero la recomprensión de estos formatos puede tener una pérdida visual mínima.

La interfaz está disponible en español e inglés, con rutas indexables por idioma; la preferencia se recuerda en el navegador. También incluye términos de uso, privacidad, cookies y una página 404. Revisa las políticas según la configuración real del alojamiento, que podría conservar datos técnicos como la IP.

**Nombre provisional:** “PictoFlow” se eligió tras una búsqueda web preliminar, no tras una búsqueda formal de marcas. Antes de registrar el nombre o publicar comercialmente, comprueba marcas similares, dominios y derechos en los países y clases pertinentes.

## Desarrollo

```bash
npm install
npm run dev
```

Para generar y probar la versión de producción:

```bash
npm run build
npm run preview
```

`npm run dev`, `npm run build` y `npm run preview` usan SSR. Para producción, el servidor SSR sirve las páginas y los archivos estáticos. Configura `SITE_URL` con el origen canónico real al desplegar para que canonical, sitemap y robots apunten al dominio público correcto.

Las versiones en inglés tienen rutas indexables propias: `/en`, `/en/compress`, `/en/terms`, `/en/privacy` y `/en/cookies`.

## Estructura

La interfaz sigue Atomic Design:

- `src/components/atoms`: piezas visuales pequeñas reutilizables.
- `src/components/molecules`: controles compuestos, como el selector de formato y la zona de carga.
- `src/components/organisms`: secciones completas, como la cola de imágenes.
- `src/components/templates`: estructura común de página.
- `src/pages`: composición de la página y estado de presentación.
- `src/hooks`: estado y acciones del flujo de conversión.
- `src/services`: conversión de imágenes y descargas.
- `src/constants`: formatos admitidos y configuración compartida.

## Licencia

El código de este proyecto se publica bajo **PolyForm Noncommercial License 1.0.0** (ver [`LICENSE`](./LICENSE)). Permite uso, modificación y redistribución para fines no comerciales, sujetos a sus términos. No permite explotación comercial sin una autorización separada del titular.

Esta licencia no es una licencia Open Source aprobada por OSI, precisamente porque restringe el uso comercial. Las dependencias de terceros mantienen sus propias licencias.
