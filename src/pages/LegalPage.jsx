import { Link } from "react-router-dom";
import SiteLayout from "../components/templates/SiteLayout.jsx";
import { useTranslation } from "../i18n/LanguageContext.jsx";

const pages = {
  es: {
    terms: {
      title: "Términos de uso",
      intro: "Estas condiciones explican el uso de las herramientas gratuitas de PictoFlow.",
      sections: [
        {
          title: "El servicio",
          paragraphs: [
            "PictoFlow es una herramienta gratuita para convertir y comprimir imágenes en tu navegador, sin crear una cuenta ni pagar.",
            "Las imágenes se procesan en tu dispositivo. PictoFlow no recibe ni guarda los archivos que seleccionas.",
          ],
        },
        {
          title: "Uso permitido y contenido",
          paragraphs: [
            "Utiliza el servicio conforme a la ley y no para vulnerar derechos de terceros, interferir con el funcionamiento del sitio o intentar acceder a sistemas ajenos.",
            "Conservas tus derechos sobre las imágenes que procesas. Debes contar con las autorizaciones necesarias para utilizarlas. No se adquieren derechos sobre tus archivos por usar PictoFlow.",
          ],
        },
        {
          title: "Propiedad intelectual",
          paragraphs: [
            "El nombre, diseño, textos y componentes originales de PictoFlow pertenecen a su titular o se utilizan con autorización. Las marcas y formatos de terceros pertenecen a sus respectivos titulares y se mencionan con fines descriptivos.",
          ],
        },
        {
          title: "Disponibilidad y responsabilidad",
          paragraphs: [
            "El servicio puede no estar disponible en todo momento ni ser compatible con todos los archivos o navegadores. Comprueba los resultados y conserva copias de tus originales.",
            "Nada en estas condiciones excluye derechos irrenunciables ni limita responsabilidades que no puedan limitarse conforme a la legislación aplicable.",
          ],
        },
        {
          title: "Privacidad y cookies",
          paragraphs: [
            "Consulta la Política de privacidad y la Política de cookies para conocer el tratamiento de datos técnicos del alojamiento y el almacenamiento local de la preferencia de idioma.",
          ],
        },
        {
          title: "Ley aplicable",
          paragraphs: [
            "Para usuarios en España, estas condiciones se rigen por la legislación española, sin limitar los derechos de protección al consumidor que sean irrenunciables.",
          ],
        },
      ],
      back: "Volver a PictoFlow",
    },
    privacy: {
      title: "Política de privacidad",
      intro: "Explica qué información puede tratarse al visitar PictoFlow y cómo funcionan sus herramientas.",
      sections: [
        {
          title: "Datos que trata la aplicación",
          paragraphs: [
            "La aplicación no solicita nombre, domicilio, teléfono ni correo, y no tiene cuentas, formularios, publicidad ni analítica propia. Las imágenes se procesan en tu navegador y no se envían a PictoFlow.",
            "La preferencia de idioma se guarda en el almacenamiento local de tu navegador. Las vistas previas se mantienen temporalmente en memoria y se liberan al cerrar o recargar la página.",
          ],
        },
        {
          title: "Registros técnicos del alojamiento",
          paragraphs: [
            "El proveedor que aloja PictoFlow puede recibir datos técnicos de conexión —por ejemplo, dirección IP, fecha y hora, navegador y registros de errores— para entregar y proteger la página. El tratamiento y el plazo de conservación dependen de dicho proveedor.",
          ],
        },
        {
          title: "Conservación y cambios",
          paragraphs: [
            "PictoFlow no almacena las imágenes procesadas. La preferencia de idioma se guarda en el almacenamiento local de tu navegador y puedes borrarla desde su configuración.",
            "PictoFlow no conserva las imágenes una vez que dejas de utilizar la página. La preferencia de idioma puede borrarse desde la configuración de almacenamiento de tu navegador.",
          ],
        },
      ],
      back: "Volver a PictoFlow",
    },
    cookies: {
      title: "Política de cookies",
      intro: "Estado actual de las cookies y tecnologías similares utilizadas por la aplicación.",
      sections: [
        {
          title: "Cookies de PictoFlow",
          paragraphs: [
            "La aplicación, tal como está implementada, no instala cookies propias de analítica, publicidad o seguimiento. La preferencia de idioma puede guardarse en el almacenamiento local del navegador (localStorage); este mecanismo no es una cookie y permanece en tu dispositivo.",
            "Las vistas previas de imágenes se gestionan temporalmente en memoria mediante direcciones locales del navegador. No son cookies ni transmiten las imágenes a un servidor.",
          ],
        },
        {
          title: "Servicios de terceros",
          paragraphs: [
            "El proveedor de alojamiento puede usar tecnologías necesarias para prestar y proteger el sitio. Consulta la política de privacidad del proveedor para más información.",
          ],
        },
        {
          title: "Cómo administrar cookies",
          paragraphs: [
            "Puedes consultar, bloquear o eliminar cookies desde la configuración de tu navegador. El bloqueo de cookies estrictamente necesarias de la infraestructura podría afectar la disponibilidad del sitio.",
            "Puedes borrar las cookies y los datos locales de PictoFlow desde la configuración de tu navegador.",
          ],
        },
      ],
      back: "Volver a PictoFlow",
    },
  },
  en: {
    terms: {
      title: "Terms of use",
      intro: "Basic terms for using PictoFlow, a free, non-commercial personal project.",
      sections: [
        {
          title: "About PictoFlow",
          paragraphs: [
            "PictoFlow is a free browser-based tool for converting and compressing images. No account or payment is required.",
          ],
        },
        {
          title: "The service",
          paragraphs: [
            "PictoFlow provides web tools for converting and compressing images. Available features and supported formats may change.",
            "Conversion and compression take place locally in your browser. You control the files you select and download.",
          ],
        },
        {
          title: "Acceptable use and content",
          paragraphs: [
            "Use the service lawfully. Do not use it to infringe third-party rights, interfere with the website, or attempt to access systems you are not authorized to use.",
            "You retain your rights to images you process and are responsible for having the permissions needed to use them. Using PictoFlow does not transfer rights in your files to the service provider.",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "PictoFlow's name, design, text and original components belong to their owner or are used with permission. Third-party brands and format names belong to their respective owners and are used descriptively.",
          ],
        },
        {
          title: "Availability and liability",
          paragraphs: [
            "The service may not always be available or support every file or browser. Check the output and keep copies of your originals.",
            "Nothing in these terms excludes non-waivable consumer rights or limits liability where such limitation is not permitted by applicable law.",
          ],
        },
        {
          title: "Privacy and cookies",
          paragraphs: [
            "See the Privacy Policy and Cookie Policy for information about hosting-related technical data and local storage of your language preference.",
          ],
        },
        {
          title: "Governing law",
          paragraphs: [
            "For users in Spain, these terms are governed by Spanish law, without limiting any mandatory consumer protection rights.",
          ],
        },
      ],
      back: "Back to PictoFlow",
    },
    privacy: {
      title: "Privacy policy",
      intro: "Explains what information may be processed when you visit PictoFlow and how its tools work.",
      sections: [
        {
          title: "Information handled by the app",
          paragraphs: [
            "The app does not ask for your name, address, or phone number and has no user accounts, contact forms, advertising, or first-party analytics. Images are processed locally in your browser and are not sent to PictoFlow.",
            "The language preference is stored in your browser's local storage. Image previews use temporary browser memory and object URLs.",
          ],
        },
        {
          title: "Hosting technical logs",
          paragraphs: [
            "The hosting provider may log technical request data, such as IP address, date and time, browser information, and errors, to deliver and secure the site. The provider and retention periods depend on the selected hosting service; see its privacy policy.",
          ],
        },
        {
          title: "Retention and changes",
          paragraphs: [
            "PictoFlow does not store processed images. Any technical logs are handled according to the hosting provider's configuration and policy.",
            "PictoFlow does not retain images after you finish using the page. You can clear the language preference through your browser's storage settings.",
          ],
        },
      ],
      back: "Back to PictoFlow",
    },
    cookies: {
      title: "Cookie policy",
      intro: "Current status of cookies and similar technologies used by the application.",
      sections: [
        {
          title: "PictoFlow cookies",
          paragraphs: [
            "As currently implemented, the application does not set first-party analytics, advertising or tracking cookies. Your language preference may be saved in browser local storage; this is not a cookie and stays on your device.",
            "Image previews are handled temporarily in memory using local browser object URLs. They are not cookies and do not send images to a server.",
          ],
        },
        {
          title: "Third-party services",
          paragraphs: [
            "The hosting provider may use technologies needed to deliver and secure the website. Check the provider's privacy policy for details.",
          ],
        },
        {
          title: "Managing cookies",
          paragraphs: [
            "You can review, block or delete cookies in your browser settings. Blocking cookies strictly required by the hosting infrastructure may affect website availability.",
            "You can delete cookies and local site data through your browser settings.",
          ],
        },
      ],
      back: "Back to PictoFlow",
    },
  },
};

export default function LegalPage({ type }) {
  const { language } = useTranslation();
  const content = (pages[language] || pages.es)[type];
  const homePath = language === "en" ? "/en" : "/";

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl rounded-xl border border-line bg-panel px-5 py-7 sm:px-8 sm:py-9">
        <Link
          to={homePath}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          <span aria-hidden="true">←</span> {content.back}
        </Link>
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent">PictoFlow / LEGAL</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{content.title}</h1>
        <p className="mt-3 leading-7 text-muted">{content.intro}</p>
        <div className="mt-8 space-y-8">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="leading-7 text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </SiteLayout>
  );
}
