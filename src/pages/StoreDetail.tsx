import { useParams, Link } from 'react-router-dom'
import { motion } from '../lib/motion'
import { ExternalLink, MapPin } from 'lucide-react'
import { stores } from '../lib/stores'
import { storeDetailsMap } from '../lib/storeDetails'
import SEO from '../components/SEO'
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import { Steps, type Step } from '../components/PayFlowSections'
import { absoluteUrl } from '../lib/schema'
import NewTab from '../components/NewTab'
import { TALK } from '../lib/solutions'

const StoreDetail = () => {
  const { slug } = useParams<{ slug: string }>()
  const store = stores.find(s => s.slug === slug)
  const storeDetails = slug ? storeDetailsMap[slug] : null

  if (!store) {
    return (
      <>
        <SEO
          title="Store not found"
          description="This store page does not exist. See where you can pay with crypto through Ezeebit in South Africa."
          canonicalUrl="/resources/where-to-spend"
          noindex
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pt-20 min-h-screen flex items-center justify-center"
        >
          <div className="text-center">
            <h1 className="text-2xl font-bold text-neutral-900 mb-4">Store not found</h1>
            <Link to="/resources/where-to-spend" className="btn-primary">
              Back to where to spend
            </Link>
          </div>
        </motion.div>
      </>
    )
  }

  // The customer's side of a payment, in the order it happens. It reads the same in store and online except for the first step.
  const paymentSteps: Step[] = [
    { title: store.onlineOnly ? 'Choose crypto at checkout' : 'Choose crypto at the till or at checkout', body: 'Say you are paying with crypto, or pick it on the payment page.' },
    { title: 'Scan the QR code', body: 'With a wallet that supports your coin and network, through WalletConnect, or from Luno, VALR or Binance where the merchant has switched them on.' },
    { title: 'Confirm in your wallet', body: 'Check the amount and the network, then approve.' },
    { title: 'See the confirmation', body: 'Keep your receipt. Bitcoin can take longer than other coins, depending on network fees.' },
  ]

  return (
    <>
      <SEO
        title={`Pay with crypto at ${store.name}`}
        description={`Pay with Bitcoin, Ethereum or stablecoins at ${store.name} in South Africa through Ezeebit.`}
        canonicalUrl={`/resources/stores/${store.slug}`}
        crumbs={[
          { name: 'Where to spend', path: '/resources/where-to-spend' },
          { name: store.name, path: `/resources/stores/${store.slug}` },
        ]}
        extraNodes={[{
          '@type': 'Store',
          name: store.name,
          url: `https://ezeebit.com/resources/stores/${store.slug}`,
          image: absoluteUrl(store.image),
          description: `Pay with Bitcoin, Ethereum or stablecoins at ${store.name} in South Africa through Ezeebit.`,
          paymentAccepted: 'USDT, USDC, BTC, ETH',
          currenciesAccepted: 'ZAR',
          sameAs: store.websiteUrl,
        }]}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="overflow-hidden -mt-20"
      >
        {/* The kicker is the way back, so there is one back link and not a breadcrumb and a button saying the same thing */}
        <PageHero
          kicker={
            <>
              <Link to="/resources/where-to-spend" className="hover:underline">Where to spend</Link>
              <span aria-hidden="true"> · </span>
              {store.category}
            </>
          }
          title={store.name}
          description={store.excerpt}
          actions={
            <>
              <a href={store.websiteUrl} target="_blank" rel="noopener noreferrer" className={HERO_PRIMARY}>
                Visit store
                <ExternalLink aria-hidden="true" className="w-5 h-5 ml-2" />
                <NewTab />
              </a>
              <Link to="/resources/where-to-spend" className={HERO_SECONDARY}>
                Browse more stores
              </Link>
            </>
          }
          visual={
            // Above the fold, so it loads at once; the fallback is the page's own dark ground, not a photo from another site
            <img
              src={store.image}
              alt={`${store.name} store`}
              fetchPriority="high"
              decoding="async"
              className={`w-full ${store.detailImageHeight ?? 'h-72 sm:h-96'} object-cover rounded-2xl border border-white/10`}
              style={store.imagePosition ? { objectPosition: store.imagePosition } : undefined}
              onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
            />
          }
        />

        {/* About Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-head"
            >
              <h2 className="section-title">
                About {store.name}
              </h2>
              <div className="prose prose-lg max-w-none text-neutral-600">
                <p className="mb-6">
                  {store.about}
                </p>
                <p>
                  {store.partnerCopy ?? `${store.name} accepts stablecoin and crypto payments through Ezeebit.`}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How to Pay Section */}
        <section className="section-padding bg-neutral-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-head"
            >
              <h2 className="section-title">
                How to pay with Ezeebit
              </h2>
              <p className="section-lead">
                Pay with the crypto wallet you already use.
              </p>
            </motion.div>
            <div className="max-w-2xl">
              <Steps steps={paymentSteps} />
            </div>
          </div>
        </section>

        {/* Location Section */}
        {!store.onlineOnly && <section className="section-padding bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-head"
            >
              <h2 className="section-title">
                Where to find {store.name}
              </h2>
              <p className="section-lead">
                {storeDetails && storeDetails.locations.length > 1
                  ? `${store.name} is listed at these ${storeDetails.locations.length} locations.`
                  : `${store.name} is listed at this location.`
                }
              </p>
            </motion.div>

            {storeDetails ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {storeDetails.locations.map((location, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-6"
                  >
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-neutral-950 rounded-xl flex items-center justify-center flex-shrink-0 mr-4">
                        <MapPin aria-hidden="true" className="w-6 h-6 text-primary-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-neutral-900 mb-3">
                          {location.name}
                        </h3>
                        <p className="text-neutral-600 mb-3 leading-relaxed">
                          {location.address}<br />
                          {location.city}<br />
                          South Africa
                        </p>
                        {location.phone && (
                          <p className="text-sm text-neutral-600">
                            Phone: {location.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-neutral-600">Visit the store's website for location information.</p>
            )}
          </div>
        </section>}

        {/* Help, and a way in for a business that wants the same */}
        <section className="section-padding bg-neutral-50">
          <div className="container-custom">
            <div className="section-head">
              <h2 className="section-title">A payment did not go through?</h2>
              <p className="section-lead">
                Email <a href="mailto:support@ezeebit.com" className="font-medium text-primary-600 hover:text-primary-700">support@ezeebit.com</a> any time. Phone and WhatsApp are answered Monday to Friday, 8am to 6pm SAST.{' '}
                <Link to="/contact" className="font-medium text-primary-600 hover:text-primary-700">Contact support</Link>
              </p>
              <p className="mt-4 text-neutral-600">
                Run a business of your own? <Link to={TALK.to} className="font-medium text-primary-600 hover:text-primary-700">{TALK.label}</Link> about taking crypto and stablecoin payments.
              </p>
            </div>
          </div>
        </section>
      </motion.div>
    </>
  )
}

export default StoreDetail
