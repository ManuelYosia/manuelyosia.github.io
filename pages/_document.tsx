import { Html, Head, Main, NextScript } from 'next/document';
import { siteConfig } from '@/data/siteConfig';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {siteConfig.analytics.goatCounterCode && (
          // GoatCounter: privacy-friendly analytics (no cookies). Ignores localhost automatically.
          <script
            async
            data-goatcounter={`https://${siteConfig.analytics.goatCounterCode}.goatcounter.com/count`}
            src="//gc.zgo.at/count.js"
          />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
