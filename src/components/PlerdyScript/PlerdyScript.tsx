'use client';

import Script from 'next/script';
import { useConsent } from '@/hooks/useConsent';

// Публічні ідентифікатори сайту в Plerdy (не секрети: вони й так видні в браузері).
const PLERDY_SITE_HASH = 'e40841c8bbe5b7e718160adc93b7ec14';
const PLERDY_SITE_ID = 84317;

// Код встановлення з панелі Plerdy без змін, лише ID винесені в константи.
const PLERDY_SNIPPET = `(function(w,d){
  if(w.__plerdyCode)return;
  w.__plerdyCode=1;
  w._protocol=w.location.protocol=="https:"?"https://":"http://";
  w._site_hash_code="${PLERDY_SITE_HASH}";
  w._suid=${PLERDY_SITE_ID};
  var s=d.createElement("script");
  s.async=true;
  s.referrerPolicy="strict-origin-when-cross-origin";
  s.src="https://a.plerdy.com/public/js/click/main.js?v="+Math.random();
  d.head.appendChild(s);
})(window,document);`;

// Аналітика кліків і прокрутки — лише після «Akceptuję» у плашці згоди.
export const PlerdyScript = () => {
  const consent = useConsent();

  if (consent !== 'granted') return null;

  return (
    <Script id="plerdy" strategy="afterInteractive">
      {PLERDY_SNIPPET}
    </Script>
  );
};
