import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from '../lib/motion'
import SEO from '../components/SEO'
import { TALK } from '../lib/solutions'

/** Where someone who landed on a dead address most likely wanted to go, the two front doors first. */
const ROUTES = [
  { to: '/platforms', title: 'Platforms', body: 'Pay-ins and payouts for your platform' },
  { to: '/in-store', title: 'In-store payments', body: 'Accept crypto at your counter' },
  { to: '/online', title: 'Online checkout', body: 'Add crypto checkout to your store' },
  { to: '/pricing', title: 'Pricing', body: 'The published rates' },
  { to: '/resources/faq', title: 'FAQ', body: 'Answers to common questions' },
  { to: TALK.to, title: TALK.label, body: 'About your platform or business' },
]

const NotFound = () => {
  return (
    <>
      <SEO
        title="Page not found"
        description="This page does not exist. Browse Ezeebit in-store ePOS, online payments, payouts, pricing and the developer API."
        canonicalUrl="/404"
        noindex
      />

      {/* The header is fixed, so the page starts below it; an address that matches no route cannot be told apart from a light page, so this stays light */}
      <div className="min-h-[70vh] bg-white px-4 pt-32 pb-20 lg:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold text-primary-600">Error 404</p>
          <h1 className="mb-4 text-4xl font-display font-bold text-neutral-900 md:text-5xl">Page not found</h1>
          <p className="mb-8 text-lg text-neutral-600">
            We couldn't find that page. It may have moved, or the address may have a typo.
          </p>

          <div className="mb-12 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn-primary inline-flex items-center justify-center">
              Back to the homepage
            </Link>
            <button type="button" onClick={() => window.history.back()} className="btn-outline inline-flex items-center justify-center">
              Go back
            </button>
          </div>

          <h2 className="mb-4 text-left text-xl font-semibold text-neutral-900">You might be looking for</h2>
          <ul className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
            {ROUTES.map((route) => (
              <li key={route.to}>
                <Link to={route.to} className="card group flex h-full items-center gap-3 p-4 hover:border-neutral-400">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-neutral-900">{route.title}</span>
                    <span className="block text-sm text-neutral-600">{route.body}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-400 group-hover:text-primary-600" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-neutral-600">
            Something that should be here is missing?{' '}
            <Link to="/contact" className="font-medium text-primary-600 hover:text-primary-700">Contact support</Link>
          </p>
        </motion.div>
      </div>
    </>
  )
}

export default NotFound
