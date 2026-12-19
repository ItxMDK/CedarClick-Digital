import { useEffect } from 'react'
import Script from 'next/script'
import { trackEvent } from '../lib/analytics'

// Analytics is opt-in through environment variables. With no IDs configured,
// no analytics scripts are loaded at all. Consent management should be added by
// the site owner where required by local law.

export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN

  // Passive, site-wide click tracking:
  //   - mailto: links        -> contact_email_click
  //   - consultation/audit   -> primary_cta_click (unless the link already
  //                             fired it in its own onClick handler and is
  //                             marked with data-cta-explicit="true")
  useEffect(() => {
    const onClick = (event) => {
      const target = event.target && event.target.closest ? event.target.closest('a[href]') : null
      if (!target) return
      const href = target.getAttribute('href') || ''
      const pathname = typeof window !== 'undefined' ? window.location.pathname : 'unknown'

      if (href.startsWith('mailto:')) {
        trackEvent('contact_email_click', {
          location: target.getAttribute('data-track-location') || pathname,
        })
        return
      }

      if (target.getAttribute('data-cta-explicit') === 'true') return

      const clean = href.split('?')[0].split('#')[0]
      if (clean === '/consultation' || clean === '/website-audit') {
        trackEvent('primary_cta_click', {
          placement: target.getAttribute('data-track-location') || pathname,
          label: (target.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
          destination: clean,
        })
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return (
    <>
      {gtmId ? (
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : null}

      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      ) : null}

      {plausibleDomain ? (
        <Script
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}
    </>
  )
}
