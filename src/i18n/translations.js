/**
 * UI copy for PictoFlow. Keep keys in sync between both locales.
 * Interpolated values use {name} placeholders, e.g. t("queue.download", { name }).
 */
export const translations = {
  es: {
    "language.label": "Idioma",
    "language.spanish": "Español",
    "language.english": "Inglés",
    "language.switchTo": "Cambiar idioma a {language}",
    "a11y.languageSelector": "Seleccionar idioma",
    "a11y.languageSelectorHint": "El idioma actual es {language}.",

    "header.tagline": "Conversor de imágenes sencillo y privado",
    "footer.tagline": "Hecho para convertir sin complicaciones.",
    "footer.legalNotice": "Aviso legal",
    "footer.privacy": "Privacidad",
    "footer.cookies": "Cookies",
    "footer.terms": "Términos de uso",
    "navigation.home": "Inicio",
    "navigation.legalNotice": "Aviso legal",
    "navigation.privacy": "Política de privacidad",
    "navigation.cookies": "Política de cookies",
    "navigation.terms": "Términos de uso",

    "home.badge": "Rápido · Gratis · En tu dispositivo",
    "home.convertTitle": "Convierte tus imágenes",
    "home.compressTitle": "Comprime tus imágenes",
    "home.titleEnding": "en segundos.",
    "home.convertDescription":
      "Sube una o varias imágenes, elige el formato y descarga tus archivos por separado o todos juntos en un ZIP.",
    "home.compressDescription":
      "Reduce el peso de tus imágenes conservando sus dimensiones. Descárgalas por separado o en un ZIP.",

    "tabs.convert": "Convertir formato",
    "tabs.compress": "Comprimir imágenes",
    "a11y.imageTools": "Herramientas de imagen",

    "format.convertTo": "Convertir a",
    "format.compatibility":
      "Compatible con PNG, JPG, JPEG, WEBP y otros formatos del navegador.",

    "dropzone.selectOrDrop": "Seleccionar o soltar imágenes",
    "dropzone.prompt": "Arrastra tus imágenes aquí",
    "dropzone.or": "o",
    "dropzone.choose": "selecciónalas desde tu dispositivo",
    "dropzone.multiple": "Puedes elegir varios archivos a la vez",
    "button.addImages": "Añadir imágenes",

    "queue.imageList": "Lista de imágenes",
    "queue.compression": "Cola de compresión",
    "queue.yourImages": "Tus imágenes",
    "queue.processing": "Procesadas {completed} de {total} imágenes…",
    "queue.readyToConvert": "Listas para convertir",
    "queue.readyToCompress": "Listas para comprimir",
    "queue.convertedOne": "{count} imagen convertida",
    "queue.convertedMany": "{count} imágenes convertidas",
    "queue.compressedOne": "{count} imagen optimizada",
    "queue.compressedMany": "{count} imágenes optimizadas",
    "queue.withErrors": "{count} con error",
    "queue.pending": "Pendiente",
    "queue.noFurtherReduction": "No se pudo reducir más",
    "queue.removeAll": "Eliminar todas",
    "queue.download": "Descargar",
    "queue.downloadFile": "Descargar {name}",
    "queue.removeFile": "Quitar {name}",
    "queue.convertButton": "Convertir a {format}",
    "queue.compressButton": "Comprimir imágenes",
    "queue.converting": "Convirtiendo…",
    "queue.compressing": "Comprimiendo…",
    "queue.downloadAll": "Descargar todo (.zip)",
    "queue.conversionPrivacy":
      "Tus archivos nunca se suben a un servidor; la conversión se hace aquí.",
    "queue.compressionNote":
      "Se conserva el formato y el tamaño en píxeles de cada imagen.",

    "compression.heading": "Reduce el peso de tus imágenes",
    "compression.description":
      "Conserva el formato y las dimensiones originales; los archivos se procesan en tu dispositivo.",
    "compression.qualityNote":
      "PNG mantiene los píxeles sin pérdida. JPG y WEBP se vuelven a codificar con calidad alta: conservan resolución, pero la recompresión puede producir una pérdida visual mínima.",
    "compression.qualitySummary": "JPEG 90% · WEBP 92% · PNG sin pérdida",

    "status.loading": "Cargando",
    "status.convertedCount": "{count} convertida",
    "status.convertedCountPlural": "{count} convertidas",
    "status.compressedCount": "{count} comprimida",
    "status.compressedCountPlural": "{count} comprimidas",

    "toast.rejectedImages": "Se omitieron archivos que no son imágenes.",
    "toast.duplicateImages": "Esas imágenes ya están en la lista.",
    "toast.unsupportedCompression":
      "Solo se pueden comprimir imágenes PNG, JPG o WEBP.",
    "toast.convertedOne": "{count} imagen convertida.",
    "toast.convertedMany": "{count} imágenes convertidas.",
    "toast.nothingConverted": "No se pudo convertir ninguna imagen.",
    "toast.compressionUnchanged":
      "No se ha podido reducir más el tamaño; se conserva el original.",
    "toast.compressed": "{count} comprimida{suffix}{errors}.",
    "toast.zipReady": "Tu archivo ZIP está listo.",
    "toast.zipError": "No se pudo crear el archivo ZIP.",

    "error.conversionCanvas": "No se pudo crear el lienzo de conversión.",
    "error.compressionCanvas": "No se pudo crear el lienzo de compresión.",
    "error.unsupportedFormat": "Este formato no es compatible con el navegador.",
    "error.readImage": "No se pudo leer la imagen.",
    "error.conversion": "Error de conversión.",
    "error.compression": "Error de compresión.",
    "error.noConvertedImages": "No hay imágenes convertidas para descargar.",
    "error.noCompressedImages": "No hay imágenes comprimidas para descargar.",

    "a11y.selectOrDropImages": "Seleccionar o soltar imágenes",
    "a11y.imageList": "Lista de imágenes",
    "a11y.compressionQueue": "Cola de compresión",
    "a11y.removeImage": "Quitar {name}",
    "a11y.downloadImage": "Descargar {name}",
    "a11y.loading": "Cargando",

    "legal.noticeTitle": "Aviso legal",
    "legal.noticeIntro":
      "Este aviso identifica a la persona o entidad responsable de este sitio. Completa los campos entre corchetes antes de publicar esta plantilla.",
    "legal.publisherTitle": "Titular del sitio",
    "legal.publisherName": "Nombre o razón social: [PLACEHOLDER]",
    "legal.publisherAddress": "Domicilio: [PLACEHOLDER]",
    "legal.publisherRegistration": "Datos de registro, si corresponden: [PLACEHOLDER]",
    "legal.contactEmail": "Correo electrónico de contacto: [PLACEHOLDER]",
    "legal.jurisdiction": "Jurisdicción y normativa aplicable: [PLACEHOLDER]",
    "legal.intellectualPropertyTitle": "Propiedad intelectual",
    "legal.intellectualPropertyBody":
      "Los nombres, marcas y elementos propios del sitio pertenecen a sus respectivos titulares. Las imágenes que procesas siguen siendo tuyas; PictoFlow no adquiere derechos sobre ellas.",
    "legal.responsibilityTitle": "Responsabilidad",
    "legal.responsibilityBody":
      "PictoFlow se ofrece como herramienta informativa y puede cambiar o dejar de estar disponible. Comprueba los resultados y conserva copias de tus archivos originales.",
    "legal.backHome": "Volver al inicio",
    "legal.privacyTitle": "Política de privacidad",
    "legal.privacyUpdated": "Última actualización: {date}",
    "legal.privacyIntro":
      "Esta política explica qué información se trata cuando visitas PictoFlow. Las imágenes se procesan localmente en tu dispositivo y no se envían a PictoFlow.",
    "legal.dataTitle": "Datos que se procesan",
    "legal.dataBody":
      "Las imágenes que seleccionas se procesan en tu navegador para convertirlas o comprimirlas. La aplicación no las carga ni las almacena en nuestros servidores. Los archivos resultantes se generan en tu dispositivo.",
    "legal.noAnalyticsTitle": "Sin analítica por defecto",
    "legal.noAnalyticsBody":
      "PictoFlow no utiliza herramientas de analítica ni tecnologías publicitarias por defecto. Si esto cambia, esta política deberá actualizarse y se solicitará consentimiento cuando la normativa aplicable lo requiera.",
    "legal.hostingLogsTitle": "Registros técnicos del alojamiento",
    "legal.hostingLogsBody":
      "El proveedor que aloja este sitio puede recibir datos técnicos necesarios para servir y proteger la página, como dirección IP, fecha y hora de la solicitud, URL solicitada e información básica del navegador. Estos registros pueden conservarse temporalmente conforme a las políticas del proveedor.",
    "legal.controllerTitle": "Responsable del tratamiento",
    "legal.controllerBody":
      "Responsable: [PLACEHOLDER]. Dirección: [PLACEHOLDER]. Contacto para cuestiones de privacidad: [PLACEHOLDER].",
    "legal.storageTitle": "Almacenamiento local",
    "legal.storageBody":
      "La preferencia de idioma se guarda en el almacenamiento local de tu navegador para recordarla en futuras visitas. No se envía al servidor.",
    "legal.cookiesTitle": "Cookies y terceros",
    "legal.cookiesBody":
      "PictoFlow no instala cookies ni utiliza analítica o publicidad por defecto. El almacenamiento local empleado para recordar el idioma no es una cookie. El proveedor de alojamiento puede procesar registros técnicos de conexión, tal como se explica en esta política.",
    "legal.contactTitle": "Contacto",
    "legal.contactBody": "Si tienes preguntas sobre esta política, escribe a [PLACEHOLDER].",
    "legal.retentionTitle": "Conservación",
    "legal.retentionBody":
      "No conservamos las imágenes procesadas. Los registros técnicos del alojamiento, si los hubiera, se conservan durante el tiempo definido por el proveedor y según las obligaciones aplicables.",
    "legal.rightsTitle": "Tus derechos",
    "legal.rightsBody":
      "Puedes contactar con [PLACEHOLDER] para consultas o solicitudes relacionadas con tus datos personales. También puedes acudir a la autoridad de protección de datos competente en [PLACEHOLDER].",
    "legal.cookiesTitlePage": "Política de cookies",
    "legal.cookiesIntro":
      "Esta página explica el uso de cookies y tecnologías similares en PictoFlow. El sitio funciona sin cookies, analítica ni publicidad por defecto.",
    "legal.cookiesUseTitle": "Uso actual",
    "legal.cookiesUseBody":
      "PictoFlow no establece cookies por defecto. La preferencia de idioma se recuerda mediante almacenamiento local del navegador, no mediante una cookie, y permanece en tu dispositivo.",
    "legal.cookiesThirdPartyTitle": "Alojamiento y registros técnicos",
    "legal.cookiesThirdPartyBody":
      "El proveedor de alojamiento puede registrar datos técnicos de las solicitudes para prestar y proteger el servicio. Estos registros del servidor no son cookies de PictoFlow; consulta la política del proveedor para más información.",
    "legal.cookiesControlTitle": "Cómo gestionar el almacenamiento",
    "legal.cookiesControlBody":
      "Puedes borrar los datos del sitio desde la configuración de tu navegador. Al hacerlo, también se olvidará tu preferencia de idioma. Si en el futuro se incorporan cookies no esenciales, esta política se actualizará y se solicitará consentimiento cuando sea necesario.",
    "legal.termsTitle": "Términos de uso",
    "legal.termsIntro":
      "Al utilizar PictoFlow, aceptas estos términos. La herramienta se ofrece para ayudarte a convertir y comprimir imágenes en tu dispositivo.",
    "legal.termsUseTitle": "Uso de la herramienta",
    "legal.termsUseBody":
      "Eres responsable de contar con los derechos necesarios sobre las imágenes que procesas y de comprobar que los archivos resultantes satisfacen tus necesidades.",
    "legal.termsAvailabilityTitle": "Disponibilidad y resultados",
    "legal.termsAvailabilityBody":
      "La herramienta se ofrece tal cual. La compatibilidad y la calidad de los resultados pueden variar según el navegador, el formato y el archivo original.",
    "legal.termsLiabilityTitle": "Limitación",
    "legal.termsLiabilityBody":
      "Conserva copias de seguridad de tus archivos originales. En la medida permitida por la ley, PictoFlow no se hace responsable de pérdidas derivadas del uso de la herramienta.",
    "legal.termsJurisdiction":
      "La legislación y jurisdicción aplicables son las de [PLACEHOLDER], sin perjuicio de los derechos irrenunciables que te correspondan.",

    "notFound.title": "Página no encontrada",
    "notFound.description":
      "La página que buscas no existe o se ha movido.",
    "notFound.home": "Ir al inicio",
  },

  en: {
    "language.label": "Language",
    "language.spanish": "Spanish",
    "language.english": "English",
    "language.switchTo": "Switch language to {language}",
    "a11y.languageSelector": "Select language",
    "a11y.languageSelectorHint": "The current language is {language}.",

    "header.tagline": "A simple, private image converter",
    "footer.tagline": "Made to make converting effortless.",
    "footer.legalNotice": "Legal notice",
    "footer.privacy": "Privacy",
    "footer.cookies": "Cookies",
    "footer.terms": "Terms of use",
    "navigation.home": "Home",
    "navigation.legalNotice": "Legal notice",
    "navigation.privacy": "Privacy policy",
    "navigation.cookies": "Cookie policy",
    "navigation.terms": "Terms of use",

    "home.badge": "Fast · Free · On your device",
    "home.convertTitle": "Convert your images",
    "home.compressTitle": "Compress your images",
    "home.titleEnding": "in seconds.",
    "home.convertDescription":
      "Upload one or more images, choose a format, and download files individually or together in a ZIP.",
    "home.compressDescription":
      "Reduce your image file sizes while keeping their dimensions. Download them individually or in a ZIP.",

    "tabs.convert": "Convert format",
    "tabs.compress": "Compress images",
    "a11y.imageTools": "Image tools",

    "format.convertTo": "Convert to",
    "format.compatibility":
      "Works with PNG, JPG, JPEG, WEBP, and other formats supported by your browser.",

    "dropzone.selectOrDrop": "Select or drop images",
    "dropzone.prompt": "Drag your images here",
    "dropzone.or": "or",
    "dropzone.choose": "choose them from your device",
    "dropzone.multiple": "You can select multiple files at once",
    "button.addImages": "Add images",

    "queue.imageList": "Image list",
    "queue.compression": "Compression queue",
    "queue.yourImages": "Your images",
    "queue.processing": "Processed {completed} of {total} images…",
    "queue.readyToConvert": "Ready to convert",
    "queue.readyToCompress": "Ready to compress",
    "queue.convertedOne": "{count} image converted",
    "queue.convertedMany": "{count} images converted",
    "queue.compressedOne": "{count} image optimized",
    "queue.compressedMany": "{count} images optimized",
    "queue.withErrors": "{count} with errors",
    "queue.pending": "Pending",
    "queue.noFurtherReduction": "Could not reduce any further",
    "queue.removeAll": "Remove all",
    "queue.download": "Download",
    "queue.downloadFile": "Download {name}",
    "queue.removeFile": "Remove {name}",
    "queue.convertButton": "Convert to {format}",
    "queue.compressButton": "Compress images",
    "queue.converting": "Converting…",
    "queue.compressing": "Compressing…",
    "queue.downloadAll": "Download all (.zip)",
    "queue.conversionPrivacy":
      "Your files are never uploaded to a server; conversion happens right here.",
    "queue.compressionNote":
      "Each image keeps its format and pixel dimensions.",

    "compression.heading": "Reduce your image file sizes",
    "compression.description":
      "Keep the original format and dimensions; files are processed on your device.",
    "compression.qualityNote":
      "PNG preserves pixels losslessly. JPG and WEBP are re-encoded at high quality: resolution is preserved, but recompression may cause minimal visual loss.",
    "compression.qualitySummary": "JPEG 90% · WEBP 92% · PNG lossless",

    "status.loading": "Loading",
    "status.convertedCount": "{count} converted",
    "status.convertedCountPlural": "{count} converted",
    "status.compressedCount": "{count} optimized",
    "status.compressedCountPlural": "{count} optimized",

    "toast.rejectedImages": "Non-image files were skipped.",
    "toast.duplicateImages": "Those images are already in the list.",
    "toast.unsupportedCompression":
      "Only PNG, JPG, or WEBP images can be compressed.",
    "toast.convertedOne": "{count} image converted.",
    "toast.convertedMany": "{count} images converted.",
    "toast.nothingConverted": "Could not convert any images.",
    "toast.compressionUnchanged":
      "The file size could not be reduced any further; the original is kept.",
    "toast.compressed": "{count} compressed{suffix}{errors}.",
    "toast.zipReady": "Your ZIP file is ready.",
    "toast.zipError": "Could not create the ZIP file.",

    "error.conversionCanvas": "Could not create the conversion canvas.",
    "error.compressionCanvas": "Could not create the compression canvas.",
    "error.unsupportedFormat": "This format is not supported by your browser.",
    "error.readImage": "Could not read the image.",
    "error.conversion": "Conversion error.",
    "error.compression": "Compression error.",
    "error.noConvertedImages": "There are no converted images to download.",
    "error.noCompressedImages": "There are no compressed images to download.",

    "a11y.selectOrDropImages": "Select or drop images",
    "a11y.imageList": "Image list",
    "a11y.compressionQueue": "Compression queue",
    "a11y.removeImage": "Remove {name}",
    "a11y.downloadImage": "Download {name}",
    "a11y.loading": "Loading",

    "legal.noticeTitle": "Legal notice",
    "legal.noticeIntro":
      "This notice identifies the person or entity responsible for this website. Fill in the bracketed fields before publishing this template.",
    "legal.publisherTitle": "Website owner",
    "legal.publisherName": "Name or legal entity: [PLACEHOLDER]",
    "legal.publisherAddress": "Address: [PLACEHOLDER]",
    "legal.publisherRegistration": "Registration details, if applicable: [PLACEHOLDER]",
    "legal.contactEmail": "Contact email: [PLACEHOLDER]",
    "legal.jurisdiction": "Applicable jurisdiction and law: [PLACEHOLDER]",
    "legal.intellectualPropertyTitle": "Intellectual property",
    "legal.intellectualPropertyBody":
      "The site's names, marks, and original elements belong to their respective owners. Images you process remain yours; PictoFlow does not acquire rights to them.",
    "legal.responsibilityTitle": "Responsibility",
    "legal.responsibilityBody":
      "PictoFlow is provided as an informational tool and may change or become unavailable. Check your results and keep copies of your original files.",
    "legal.backHome": "Back to home",
    "legal.privacyTitle": "Privacy policy",
    "legal.privacyUpdated": "Last updated: {date}",
    "legal.privacyIntro":
      "This policy explains what information is handled when you visit PictoFlow. Images are processed locally on your device and are not sent to PictoFlow.",
    "legal.dataTitle": "Data we process",
    "legal.dataBody":
      "Images you select are processed in your browser to convert or compress them. The app does not upload or store them on our servers. Resulting files are created on your device.",
    "legal.noAnalyticsTitle": "No analytics by default",
    "legal.noAnalyticsBody":
      "PictoFlow does not use analytics tools or advertising technologies by default. If this changes, this policy must be updated, and consent will be requested where applicable law requires it.",
    "legal.hostingLogsTitle": "Hosting provider technical logs",
    "legal.hostingLogsBody":
      "The provider hosting this website may receive technical data needed to deliver and secure the page, such as IP address, request date and time, requested URL, and basic browser information. These logs may be retained temporarily under the provider's policies.",
    "legal.controllerTitle": "Data controller",
    "legal.controllerBody":
      "Controller: [PLACEHOLDER]. Address: [PLACEHOLDER]. Privacy contact: [PLACEHOLDER].",
    "legal.storageTitle": "Local storage",
    "legal.storageBody":
      "Your language preference is saved in your browser's local storage so it can be remembered on future visits. It is not sent to the server.",
    "legal.cookiesTitle": "Cookies and third parties",
    "legal.cookiesBody":
      "PictoFlow does not set cookies or use analytics or advertising by default. The local storage used to remember your language is not a cookie. The hosting provider may process technical connection logs as described in this policy.",
    "legal.contactTitle": "Contact",
    "legal.contactBody": "If you have questions about this policy, email [PLACEHOLDER].",
    "legal.retentionTitle": "Retention",
    "legal.retentionBody":
      "We do not retain processed images. Any technical hosting logs are kept for the period defined by the provider and in accordance with applicable obligations.",
    "legal.rightsTitle": "Your rights",
    "legal.rightsBody":
      "You can contact [PLACEHOLDER] with questions or requests concerning your personal data. You may also contact the relevant data protection authority in [PLACEHOLDER].",
    "legal.cookiesTitlePage": "Cookie policy",
    "legal.cookiesIntro":
      "This page explains the use of cookies and similar technologies on PictoFlow. By default, the site works without cookies, analytics, or advertising.",
    "legal.cookiesUseTitle": "Current use",
    "legal.cookiesUseBody":
      "PictoFlow does not set cookies by default. Your language preference is remembered using your browser's local storage, not a cookie, and stays on your device.",
    "legal.cookiesThirdPartyTitle": "Hosting and technical logs",
    "legal.cookiesThirdPartyBody":
      "The hosting provider may log technical request data to deliver and secure the service. These server logs are not PictoFlow cookies; check the provider's policy for more information.",
    "legal.cookiesControlTitle": "Managing local storage",
    "legal.cookiesControlBody":
      "You can clear site data in your browser settings. This will also clear your language preference. If non-essential cookies are added in the future, this policy will be updated and consent will be requested where required.",
    "legal.termsTitle": "Terms of use",
    "legal.termsIntro":
      "By using PictoFlow, you agree to these terms. The tool is provided to help you convert and compress images on your device.",
    "legal.termsUseTitle": "Using the tool",
    "legal.termsUseBody":
      "You are responsible for having the necessary rights to the images you process and for checking that the resulting files meet your needs.",
    "legal.termsAvailabilityTitle": "Availability and results",
    "legal.termsAvailabilityBody":
      "The tool is provided as is. Compatibility and output quality may vary depending on your browser, format, and original file.",
    "legal.termsLiabilityTitle": "Limitation",
    "legal.termsLiabilityBody":
      "Keep backups of your original files. To the extent permitted by law, PictoFlow is not responsible for losses resulting from use of the tool.",
    "legal.termsJurisdiction":
      "The applicable law and jurisdiction are those of [PLACEHOLDER], without prejudice to any non-waivable rights you may have.",

    "notFound.title": "Page not found",
    "notFound.description":
      "The page you are looking for does not exist or has moved.",
    "notFound.home": "Go to home",
  },
};

export const supportedLanguages = ["es", "en"];
export const defaultLanguage = "es";
export const languageStorageKey = "pictoflow-language";
