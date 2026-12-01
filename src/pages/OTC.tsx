import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, ShieldCheck, Banknote, Clock, UserCheck,
  TrendingUp, Lock
} from 'lucide-react'
import SEO from '../components/SEO'
import FaqBlock from '../components/FaqBlock'
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import OTCHeroVisual from '../components/hero/OTCHeroVisual'
import DarkBackdrop from '../components/DarkBackdrop'
import NewTab from '../components/NewTab'
import { FSCA, TALK } from '../lib/solutions'
import { HERO_TRUST } from '../lib/heroTrust'

/** The questions this page answers, shown above the closing section and emitted as FAQPage data. */
const otcFaqs = [
  { question: "What is the OTC desk for?", answer: "Large crypto trades that would move the market on an exchange. It is a desk rather than a self-serve product, so it starts with a conversation." },
  { question: "How is the price set?", answer: "Your dealer gives you a firm quote for the full size, and it is locked the moment you accept it." },
  { question: "When do we settle?", answer: "The same day, in ZAR, KES, NGN, or USD." },
  { question: "Who handles the trade?", answer: "A dedicated dealer, from quote to settlement." },
]

const OTC = () => {
  const features = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Built for large trades",
      description: "Get a firm quote for the full size from a dealer, instead of working an order on an exchange."
    },
    {
      icon: <Banknote className="w-6 h-6" />,
      title: "A locked price",
      description: "Get a firm quote upfront. The rate you accept is the rate you settle at."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Same-day settlement",
      description: "Settled the same day in ZAR, KES, NGN or USD."
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Dedicated dealer",
      description: "Work one-on-one with a named OTC dealer who handles your trade from quote to settlement."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Regulated",
      description: FSCA
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Compliance handled",
      description: "KYC/KYB, wallet screening and Travel Rule data are handled for you."
    }
  ]

  const steps = [
    {
      number: "01",
      title: "Request a quote",
      description: "Tell your dealer the asset, amount, and direction. We respond with a firm, all-in price."
    },
    {
      number: "02",
      title: "Lock the rate",
      description: "Accept the quote and the price is locked. No slippage, no surprises between agreement and settlement."
    },
    {
      number: "03",
      title: "Settle and receive",
      description: "Send the crypto (or the fiat) and we settle the other side to your nominated account, same day."
    }
  ]

  return (
    <>
      <SEO
        title="OTC desk for large crypto trades"
        description="Buy or sell crypto at scale through Ezeebit's OTC desk. A named dealer gives a firm quote, the rate locks when you accept, and you settle the same day."
        canonicalUrl="/otc"
        crumbs={[{ name: 'OTC desk', path: '/otc' }]}
        service={{ name: 'OTC desk', serviceType: 'OTC crypto trading' }}
        faqs={otcFaqs}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="overflow-hidden -mt-20"
      >
        {/* Hero Section */}
        <PageHero
          kicker="OTC desk"
          title="Move large volumes"
          accent="of crypto."
          description="Buy or sell crypto at scale without moving the market. Get a firm quote, lock the rate, and settle the same day in ZAR, KES, NGN or USD, with a dedicated dealer handling every trade."
          actions={
            <>
            {/* A desk product starts with a conversation, so the call leads and sign-up is the quieter option */}
            <Link to={TALK.to} className={HERO_PRIMARY}>
              {TALK.label}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <a href="https://merchant.ezeebit.com/#/signup" target="_blank" rel="noopener noreferrer" className={HERO_SECONDARY}>
              Get started free
              <NewTab />
            </a>
            </>
          }
          trust={HERO_TRUST}
          visual={<OTCHeroVisual />}
          itemProps
        />

        {/* Features Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-head"
            >
              <h2 className="section-title">
                A desk built for size
              </h2>
              <p className="section-lead">
                When the amounts get large, exchanges fall short. Our OTC desk gives you pricing,
                liquidity, and settlement designed for serious volume.
              </p>
            </motion.div>

            <div className="feature-grid feature-grid-3">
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

        {/* How It Works */}
        <section className="section-padding bg-neutral-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-head"
            >
              <h2 className="section-title">
                How it works
              </h2>
              <p className="section-lead">
                Three steps from quote to settled funds, with a dealer alongside you the whole way.
              </p>
            </motion.div>

            <div className="feature-grid md:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="card step-card h-full">
                    <div className="font-display font-bold text-gradient">
                      {step.number}
                    </div>
                    <h3 className="feature-title">
                      {step.title}
                    </h3>
                    <p className="feature-text">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        <FaqBlock heading="OTC desk: frequently asked questions" items={otcFaqs} tone="white" />


        {/* CTA Section */}
        <section className="section-padding relative overflow-hidden bg-neutral-950 text-white">
          <DarkBackdrop glow="left" />
          <div className="relative container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
                Ready to trade at scale?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto text-neutral-300">
                Speak to our OTC desk about your next trade, and we'll get you onboarded and quoting.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to={TALK.to} className={HERO_PRIMARY}>
                  {TALK.label}
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </Link>
                <a
                  href="https://merchant.ezeebit.com/#/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={HERO_SECONDARY}
                >
                  Get started free
                  <NewTab />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  )
}

export default OTC
