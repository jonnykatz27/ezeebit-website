import { useState } from 'react'
import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import {
  Plug, Zap, Shield, BarChart3,
  CheckCircle, ArrowRight, ExternalLink
} from 'lucide-react'
import SEO from '../components/SEO'
import FaqBlock from '../components/FaqBlock'
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import OnlineHeroVisual from '../components/hero/OnlineHeroVisual'
import DarkBackdrop from '../components/DarkBackdrop'
import NewTab from '../components/NewTab'
import { TALK } from '../lib/solutions'
import { HERO_TRUST } from '../lib/heroTrust'

/** The questions this page answers, shown above the closing section and emitted as FAQPage data. */
const onlineFaqs = [
  { question: "Which store platforms have plugins?", answer: "Shopify has a ready-made plugin. For WooCommerce, Magento, or any other platform, the team can build a plugin with you, or you can use the API directly." },
  { question: "How do customers pay?", answer: "They choose crypto at checkout and pay from any wallet on-chain, through WalletConnect, or directly from Luno, VALR, or Binance. The order total carries over and the rate is locked when they pay." },
  { question: "What does it cost?", answer: "1% or less per payment, excluding VAT. There are no setup fees and no monthly platform fees." },
  { question: "When do I get paid?", answer: "The same day, in local currency or in stablecoin." },
  { question: "Are there chargebacks?", answer: "No. A confirmed crypto payment is final, so there are no chargebacks to fight." },
]

const Online = () => {
  const [activeTab, setActiveTab] = useState('shopify')

  // Shopify has a ready-made plugin. WooCommerce and Magento do not: they are
  // built to order with the team (confirmed 1 December 2026), so they are never
  // shown as "coming soon" or as something to install.
  const platforms = [
    {
      id: 'shopify',
      name: 'Shopify',
      logo: '/shopify-icon.png',
      live: true,
      description: 'One-click installation with full theme integration',
      features: ['Seamless checkout', 'Real-time rates', 'Works on mobile', 'Multi-currency'],
      installTime: '2 minutes'
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      logo: '/woocommerce-logo.png',
      live: false,
      description: 'A WordPress plugin built around your store, scoped and built with our team.',
      features: ['Built around your checkout', 'Scoped with the team on a call', 'Runs on the same API as every integration'],
      installTime: ''
    },
    {
      id: 'magento',
      name: 'Magento',
      logo: '/magento-logo.png',
      live: false,
      description: 'An extension built around your store and its rules, scoped and built with our team.',
      features: ['Built around your checkout', 'Scoped with the team on a call', 'Runs on the same API as every integration'],
      installTime: ''
    }
  ]

  const features = [
    {
      icon: <Plug className="w-6 h-6" />,
      title: "Zero-code integration",
      description: "Install the Shopify plugin in minutes with no technical knowledge, or build on the API for any other store"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Live rates",
      description: "Customers see the exchange rate and fees before they pay, and the rate is locked when they pay"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Checked and signed",
      description: "Wallet screening is handled for you, and signed webhooks let your store verify every payment notification"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Merchant Portal",
      description: "Balances, transactions, reports and withdrawals in one place"
    }
  ]

  return (
    <>
      <SEO
        title="Crypto checkout for Shopify and online stores"
        description="Add crypto and stablecoin checkout with the Shopify plugin or the API, or have the team build one for WooCommerce or Magento. 1% or less per payment, no chargebacks."
        canonicalUrl="/online"
        crumbs={[{ name: 'Online payments', path: '/online' }]}
        service={{ name: 'Online crypto checkout', serviceType: 'Crypto payment gateway' }}
        faqs={onlineFaqs}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="overflow-hidden -mt-20"
      >
        {/* Hero Section */}
      <PageHero
        kicker="Online checkout"
        title="Stablecoin checkout"
        accent="for your online store."
        description="Add stablecoin and crypto payments to your store with the Shopify plugin or our API. WooCommerce, Magento and other platforms can be built to order. Customers pay with Bitcoin, Ethereum, stablecoins, and more, and you're settled in ZAR, KES, NGN or USD."
        actions={
          <>
          <a href="https://merchant.ezeebit.com/#/signup" target="_blank" rel="noopener noreferrer" className={HERO_PRIMARY}>
            Get started free
            <ArrowRight className="w-5 h-5 ml-2" />
            <NewTab />
          </a>
          <Link to={TALK.to} className={HERO_SECONDARY}>
            {TALK.label}
          </Link>
          </>
        }
        trust={HERO_TRUST}
        visual={<OnlineHeroVisual />}
        itemProps
      />

      {/* Platform Integration */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-head"
          >
            <h2 className="section-title">
              Add it to the platform you already run
            </h2>
            <p className="section-lead">
              Use the Shopify plugin, have the team build one for your platform, or build on the API yourself.
            </p>
          </motion.div>

          {/* Platform Tabs: centred on a phone like the heading above, on its left edge from lg */}
          <div className="flex w-full justify-center lg:justify-start mb-6 md:mb-8">
            <div className="flex bg-neutral-100 rounded-lg p-1 w-full max-w-md md:max-w-none md:w-auto overflow-x-auto">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  type="button"
                  aria-pressed={activeTab === platform.id}
                  onClick={() => setActiveTab(platform.id)}
                  className={`px-3 md:px-6 py-2 md:py-3 min-h-[44px] rounded-md font-medium transition-all text-sm md:text-base whitespace-nowrap flex-shrink-0 ${
                    activeTab === platform.id
                      ? 'bg-white text-primary-500 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {platform.name}
                </button>
              ))}
            </div>
          </div>

          {/* Platform Details */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-4 md:p-8 max-w-4xl mx-auto lg:mx-0"
          >
            {platforms.map((platform) => (
              activeTab === platform.id && (
                <div key={platform.id} className="relative">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 items-center">
                  <div>
                    <div className="flex items-center mb-4 justify-center lg:justify-start">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mr-4">
                        {/* The name beside it is the label, so the logo is decoration */}
                        <img src={platform.logo} alt="" width={32} height={32} className="w-8 h-8 object-contain" />
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-neutral-900">{platform.name}</h3>
                        <p className="text-xs md:text-sm text-neutral-600">
                          {platform.live ? `Install time: ${platform.installTime}` : 'Built to order with the team'}
                        </p>
                      </div>
                    </div>
                    <img
                      src="/online-checkout.webp"
                      alt="The Ezeebit checkout open in an online store"
                      width={1500}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="w-full max-w-sm mx-auto my-4 lg:hidden"
                    />
                    <p className="text-sm md:text-base text-neutral-600 mb-4 md:mb-6 text-center lg:text-left">{platform.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 mb-4 md:mb-6">
                      {platform.features.map((feature) => (
                        <div key={feature} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-primary-500 mr-2" />
                          <span className="text-xs md:text-sm text-neutral-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                      {platform.live ? (
                        <>
                          <a
                            href="https://merchant.ezeebit.com/#/signup"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex items-center justify-center w-full sm:w-auto"
                          >
                            Get started free
                            <NewTab />
                          </a>
                          <a
                            href="https://youtu.be/nsju8wPu5oY?si=QTJfvOeNf8nV4b-l"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline flex items-center justify-center w-full sm:w-auto"
                          >
                            <ExternalLink aria-hidden="true" className="w-4 h-4 mr-2" />
                            Watch the install guide
                            <NewTab />
                          </a>
                        </>
                      ) : (
                        <>
                          <Link to={TALK.to} className="btn-primary flex items-center justify-center w-full sm:w-auto">
                            {TALK.label}
                          </Link>
                          <Link to="/developers" className="btn-outline flex items-center justify-center w-full sm:w-auto">
                            Build on the API
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                  <img
                    src="/online-checkout.webp"
                    alt="The Ezeebit checkout open in an online store"
                    width={1500}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="hidden lg:block lg:w-[120%] lg:max-w-none lg:-ml-16"
                  />
                  </div>
                </div>
              )
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-head"
          >
            <h2 className="section-title">
              Everything you need for online payments
            </h2>
            <p className="section-lead">
              Our comprehensive solution includes all the tools and features you need to accept stablecoin and crypto payments online.
            </p>
          </motion.div>

          <div className="feature-grid feature-grid-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card feature-card"
              >
                <div className="bg-neutral-950 rounded-xl flex items-center justify-center text-primary-400 [&_svg]:w-5 [&_svg]:h-5 lg:[&_svg]:w-6 lg:[&_svg]:h-6">
                  {feature.icon}
                </div>
                <h3 className="feature-title">
                  {feature.title}
                </h3>
                <p className="feature-text">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="pb-16 lg:pb-24 bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card p-8 md:p-10 max-w-5xl mx-auto flex flex-col md:flex-row md:items-center gap-6 text-center md:text-left"
          >
            <div className="flex-1">
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-neutral-900 mb-2">
                Running a platform or a gateway?
              </h2>
              <p className="text-neutral-600">
                Take deposits in crypto and pay users out in stablecoin, without holding either. We handle
                the compliance and the volatility. Sunbet already takes its deposits this way.
              </p>
            </div>
            <Link to="/platforms" className="btn-primary inline-flex items-center justify-center whitespace-nowrap">
              Ezeebit for platforms
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      <FaqBlock heading="Online payments: frequently asked questions" items={onlineFaqs} tone="white" />


      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden bg-neutral-950 text-white">
        <DarkBackdrop glow="left" />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Start accepting stablecoin and crypto payments today
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-neutral-300">
              Sign up and go live on your own with the Shopify plugin or the API, or talk to the team about a build for your platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://merchant.ezeebit.com/#/signup" target="_blank" rel="noopener noreferrer" className={HERO_PRIMARY}>
                Get started free
                <ArrowRight className="w-5 h-5 ml-2 inline" />
                <NewTab />
              </a>
              <Link to={TALK.to} className={HERO_SECONDARY}>
                {TALK.label}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      </motion.div>
    </>
  )
}

export default Online