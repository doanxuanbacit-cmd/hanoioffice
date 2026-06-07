import { GA_ID, FB_PIXEL_ID, GTM_ID, LEAD_WEBHOOK_URL } from "./site-config";

// Inject cấu hình + script analytics vào <head> khi SSR.
// Tất cả đều có điều kiện: không đặt env tương ứng thì không render gì cả.
export function Analytics() {
  return (
    <>
      {/* Cấu hình runtime cho main.js (webhook lead, cờ analytics) */}
      <script
        dangerouslySetInnerHTML={{
          __html: `window.__HNO__=${JSON.stringify({
            webhook: LEAD_WEBHOOK_URL,
            ga: GA_ID,
            fbq: FB_PIXEL_ID,
          })};`,
        }}
      />

      {/* Google Tag Manager */}
      {GTM_ID ? (
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      ) : null}

      {/* Google Analytics 4 */}
      {GA_ID ? (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
            }}
          />
        </>
      ) : null}

      {/* Meta (Facebook) Pixel */}
      {FB_PIXEL_ID ? (
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${FB_PIXEL_ID}');fbq('track','PageView');`,
          }}
        />
      ) : null}
    </>
  );
}
