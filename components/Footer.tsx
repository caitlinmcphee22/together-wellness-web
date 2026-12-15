'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Acknowledgement } from './Acknowledgement'
import type { Settings } from '@/content/types'
import { credits, policyLinks, services } from '@/content/site'

const policyShort: Record<string, string> = {
  '/membership': 'Membership',
  '/sustainability': 'Sustainability',
  '/privacy': 'Privacy',
}

export function Footer({ settings }: { settings: Settings }) {
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [showCredits, setShowCredits] = useState(false)
  const year = new Date().getFullYear()
  // Switched in Sanity (Site settings > Footer style). The community version is for the card campaign.
  const community = settings.footerStyle === 'community'

  async function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    const data = new FormData(form)
    // Mailchimp: posts to the waitlist audience form once its action URL is set in Site settings.
    if (settings.mailchimpAction) {
      try {
        await fetch(settings.mailchimpAction, { method: 'POST', mode: 'no-cors', body: data })
      } catch {
        setError('Something went wrong. Please try again.')
        return
      }
    }
    form.reset()
    setDone(true)
  }

  return (
    <>
      <section className="tw-bm">
        <p className="brand-message">{settings.brandMessage}</p>
      </section>
      <footer id="contact" className="tw-footer tw-label">
        <div className={community ? 'tw-fd-row tw-fd-row-community' : 'tw-fd-row'}>
          <ul className="tw-fd-col tw-fd-site">
            <li><h2 className="tw-fd-k">Site</h2></li>
            {services.map((s) => (
              <li key={s.href}><Link className="tw-fd-l" href={s.href}>{s.label}</Link></li>
            ))}
            <li><Link className="tw-fd-l" href="/our-space">Our Space</Link></li>
            <li><Link className="tw-fd-l" href="/book-now">Book now</Link></li>
          </ul>

          <ul className="tw-fd-col tw-fd-info">
            <li className="tw-fd-head"><h2 className="tw-fd-k">Information</h2></li>
            {policyLinks.map((l) => (
              <li key={l.href}><Link className="tw-fd-l" href={l.href}>{policyShort[l.href] ?? l.label}</Link></li>
            ))}
            <li><Acknowledgement text={settings.acknowledgement} /></li>
            <li className="tw-fd-cred">
              {showCredits ? (
                <button
                  type="button"
                  className="tw-fd-tick"
                  aria-expanded="true"
                  aria-label={`Credits. ${credits.join('. ')}. Select to close.`}
                  onClick={() => setShowCredits(false)}
                >
                  <span className="tw-fd-track">
                    {credits.map((c) => <span key={c}>{c}</span>)}
                    {credits.map((c) => <span key={`${c}-again`} aria-hidden="true">{c}</span>)}
                  </span>
                </button>
              ) : (
                <button type="button" className="tw-fd-l" aria-expanded="false" onClick={() => setShowCredits(true)}>
                  Credits
                </button>
              )}
            </li>
          </ul>

          <ul className="tw-fd-col tw-fd-contact">
            <li><h2 className="tw-fd-k">Contact</h2></li>
            <li><p className="tw-fd-l">{settings.address}</p></li>
            <li><a className="tw-fd-l" href={`mailto:${settings.email}`}>Email</a></li>
            {settings.phone ? (
              <li><a className="tw-fd-l" href={`tel:${settings.phone.replace(/\s/g, '')}`}>Call</a></li>
            ) : null}
            <li><a className="tw-fd-l" href={settings.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>

          <div id="subscribe" className={community ? 'tw-fd-sub tw-fd-community' : 'tw-fd-sub'} style={{ scrollMarginTop: 120 }}>
            <div className="tw-fd-community-main">
            <h2 className="tw-fd-k">{community ? 'Together Community' : 'Subscribe'}</h2>
            {community ? (
              <p className="tw-fd-intro">Be part of something. Together. Be the first to hear about our opening, memberships and what&rsquo;s to come.</p>
            ) : null}
            <form className="tw-form" onSubmit={subscribe} action={settings.mailchimpAction || undefined} method="post">
              <label>
                <span className="sr-only">First name</span>
                <input className="tw-finput" type="text" name="FNAME" autoComplete="given-name" placeholder="First name" />
              </label>
              <label>
                <span className="sr-only">Email</span>
                <input className="tw-finput" type="email" name="EMAIL" autoComplete="email" placeholder="Email" required />
              </label>
              {done ? (
                <p style={{ margin: '12px 0 0' }} role="status">Got it. Thanks!</p>
              ) : (
                <button type="submit" className="tw-label tw-fsubmit">Submit</button>
              )}
              {error ? <p role="alert" style={{ margin: '8px 0 0' }}>{error}</p> : null}
            </form>
            {community ? (
              <p className="tw-fd-note">
                What does wellness mean to you? Draw yours on a blank Together Wellness card.{' '}
                {settings.communityLink ? <a href={settings.communityLink}>The community artwork project</a> : null}
              </p>
            ) : null}
            </div>
            {community ? (
              <div className="tw-fd-stack" aria-hidden="true">
                <img className="b1" src="/images/cards/card-plant.jpg" alt="" />
                <img className="b2" src="/images/cards/card-stretch.jpg" alt="" />
              </div>
            ) : null}
          </div>
        </div>

        <div className="tw-fd-base">
          <p>&copy; {year} Together Wellness</p>
          <p>Modern Physiotherapy, Pilates and Wellness</p>
        </div>
      </footer>
    </>
  )
}
