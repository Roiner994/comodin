import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

// HTML raíz de la versión web (solo web). Igual al de Expo por defecto, más el título
// y Cloudflare Web Analytics (sin cookies; el token es público).
export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>Comodín</title>
        <ScrollViewStyleReset />
      </head>
      <body>
        {children}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "69216bca4b564ce9aeb4405eae1111f3"}'
        />
      </body>
    </html>
  );
}
