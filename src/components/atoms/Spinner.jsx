export default function Spinner({ className = "" }) {
  return <span aria-label="Cargando" className={`spinner inline-block ${className}`} />;
}
