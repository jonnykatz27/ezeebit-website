import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from '../lib/motion'
import SEO from '../components/SEO'
import PageHero from '../components/hero/PageHero'
import CalendlyEmbed from '../components/CalendlyEmbed'

/**
 * The team's Calendly routing form. It asks about the business, then sends
 * the visitor to the right person's calendar to pick a time, so the answers
 * and the routing both live in Calendly, not on the site.
 */
const ROUTING_FORM = 'https://calendly.com/d/dvcz-95m-9mt?primary_color=0074e4'

/**
 * Book a call with sales: the page every "Talk to sales" and "Book a call"
 * button leads to. The routing form is set into the page and loads as soon as
 * it opens. Nothing is stored by the site. The Contact page keeps support.
 */
const BookCall = () => {
  const [booked, setBooked] = useState(false)

  return (
    <>
      <SEO
        title="Book a call with the Ezeebit team"
        description="Tell us about your business and pick a time to talk to the Ezeebit team about crypto and stablecoin pay-ins, payouts, and pricing."
        canonicalUrl="/book-a-call"
        crumbs={[{ name: 'Book a call', path: '/book-a-call' }]}
      />
      {/* Open the connection to Calendly while this page's own script is still loading */}
      <Helmet>
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="preconnect" href="https://assets.calendly.com" />
      </Helmet>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-hidden -mt-20">
        <PageHero
          kicker="Talk to sales"
          title="Book a call"
          accent="with the team."
          description="Tell us a little about your business, then pick a time that suits you. We will walk you through pay-ins, payouts, and pricing on a short call."
          itemProps
        />

        <section id="booking" className="relative scroll-mt-20 bg-white py-10 lg:py-16">
          <div className="container-custom">
            <div className="mx-auto max-w-3xl">
              {booked && (
                <p className="mb-6 rounded-2xl bg-neutral-50 px-5 py-3 text-center text-sm text-neutral-700" role="status">
                  Your call is booked. Calendly has sent the details to your email.
                </p>
              )}
            </div>

            <div className="mx-auto max-w-5xl">
              <CalendlyEmbed url={ROUTING_FORM} show title="Book a call with Ezeebit sales" onScheduled={() => setBooked(true)} />
            </div>

            <p className="mt-8 text-center text-sm text-neutral-600">
              Need help with an account instead?{' '}
              <Link to="/contact" className="font-semibold text-primary-600 hover:underline">Contact support</Link>
            </p>
          </div>
        </section>
      </motion.div>
    </>
  )
}

export default BookCall
