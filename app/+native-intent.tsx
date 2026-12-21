/** Enlaces del sistema: «Compartir → Comodín» llega como comodin://dataUrl=comodinShareKey…
 *  No es una ruta; se manda al inicio y ShareIntentHandler abre la pantalla del video. */
export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  try {
    if (path.includes("dataUrl=comodinShareKey")) return "/";
    return path;
  } catch {
    return "/";
  }
}
