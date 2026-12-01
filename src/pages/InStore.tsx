import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import FaqBlock from '../components/FaqBlock'
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import InStoreHeroVisual from '../components/hero/InStoreHeroVisual'
import DarkBackdrop from '../components/DarkBackdrop'
import { Steps, type Step } from '../components/PayFlowSections'
import { faqPageNode } from '../lib/faqSchema'
import NewTab from '../components/NewTab'
import { FSCA, TALK } from '../lib/solutions'
import { HERO_TRUST } from '../lib/heroTrust'

const eposSteps: Step[] = [
  { title: 'Enter the amount', body: 'The cashier enters the amount in local currency.' },
  { title: 'Choose the coin and network', body: 'They select the coin and network the customer wants to use.' },
  { title: 'Accept the locked rate', body: 'They accept the locked rate and show the QR code.' },
  { title: 'The customer pays', body: 'The customer scans and pays from their wallet.' },
  { title: 'Receipt and settlement', body: 'The receipt prints, and settlement follows the same day, in stablecoin or local currency.' },
]

const staticQrSteps: Step[] = [
  { title: 'Scan the code', body: 'The customer scans the QR code displayed in your store.' },
  { title: 'Enter the amount', body: 'They enter the amount.' },
  { title: 'Choose a coin', body: 'They choose a coin.' },
  { title: 'Confirm', body: 'They confirm on their phone.' },
]

const inStoreFaqs = [
  {
    question: 'What is a crypto POS?',
    answer: 'A crypto POS is a point-of-sale device that lets a store accept cryptocurrency and stablecoin payments: the cashier enters the price in local currency and the customer pays by scanning a QR code with their wallet. Ezeebit\'s ePOS is an Android device that prints receipts and connects over WiFi, 4G or SIM, so it works wherever you have WiFi or mobile signal.',
  },
  {
    question: 'How do refunds work?',
    answer: 'Your store handles refunds directly. Confirmed crypto payments can\'t be reversed by the payer, so there are no chargebacks. If a customer returns an item, refund them in local currency or store credit under your own returns policy.',
  },
  {
    question: 'What does in-store crypto acceptance cost?',
    answer: '1% or less per payment, excluding VAT. There are no setup fees and no monthly platform fees. The ePOS is optional, at R150 a month per device, and an Ezeebit Pay QR code is free.',
  },
]

/** The two ways to take payment in a shop, side by side, with the same facts in the same order. */
const OPTIONS = [
  {
    name: 'Ezeebit ePOS',
    image: { src: '/epos-image.webp', width: 799, height: 2144, alt: 'The Ezeebit ePOS device' },
    lead: 'An Android device for the till, with printed receipts and cash-ups.',
    facts: [
      ['Price', 'R150 a month per device, optional'],
      ['Hardware', 'An Android device'],
      ['Connects over', 'WiFi, 4G or SIM'],
      ['Receipts', 'Printed, with cash-ups'],
    ],
  },
  {
    name: 'Ezeebit Pay QR code',
    image: { src: '/ezeebitpay-copy.webp', width: 6000, height: 4800, alt: 'An Ezeebit Pay QR code on a counter stand' },
    lead: 'A QR code you print or display. No device required.',
    facts: [
      ['Price', 'Free'],
      ['Hardware', 'None. Print the code or embed it'],
      ['Connects over', "The customer's phone"],
      ['Receipts', 'Digital'],
    ],
  },
]

/** Stores that take crypto through Ezeebit, from the approved merchant logos. */
const SHOPS = [
  { name: 'iStore', logo: '/partners/istore.webp', size: [464, 128] },
  { name: 'Le Creuset', logo: '/partners/le-creuset.webp', size: [456, 72] },
  { name: 'Diesel', logo: '/partners/diesel.webp', size: [469, 173] },
  { name: 'Amiri', logo: '/partners/amiri.webp', size: [455, 111] },
  { name: 'Scoin', logo: '/partners/scoin.webp', size: [480, 148] },
] as const

const InStore = () => {
  return (
    <>
      <SEO
        title="In-store crypto payments: ePOS and QR codes"
        description="Take crypto and stablecoin payments at the till with the Ezeebit ePOS or a free Ezeebit Pay QR code. The rate is locked at checkout and you settle the same day."
        canonicalUrl="/in-store"
        crumbs={[{ name: 'In-store ePOS', path: '/in-store' }]}
        extraNodes={[faqPageNode('https://ezeebit.com/in-store#faq', inStoreFaqs)]}
        service={{ name: 'In-store crypto payments', serviceType: 'Crypto point of sale' }}
      />
      <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-hidden -mt-20"
    >
      {/* Hero Section */}
      <PageHero
        kicker="In-store payments"
        title="Accept stablecoins"
        accent="at the counter."
        description="Take stablecoin and crypto payments in your store with an ePOS device or an Ezeebit Pay QR code. Every payment is hedged the moment it is made and settled in ZAR, KES, NGN or USD."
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
        visual={<InStoreHeroVisual />}
      />

      {/* The two ways to take payment, side by side */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-head"
          >
            <h2 className="section-title">Two ways to take payment in store</h2>
            <p className="section-lead">Rent an ePOS for the till, or print a QR code and start today. Choose one, or use both.</p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {OPTIONS.map((option, index) => (
              <motion.article
                key={option.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6 lg:p-8"
              >
                <div className="flex items-center gap-5">
                  <img
                    src={option.image.src}
                    alt={option.image.alt}
                    width={option.image.width}
                    height={option.image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-32 w-auto shrink-0 object-contain !mx-0"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 lg:text-2xl">{option.name}</h3>
                    <p className="mt-1 text-neutral-600">{option.lead}</p>
                  </div>
                </div>
                <dl className="mt-6 divide-y divide-neutral-200 border-t border-neutral-200">
                  {option.facts.map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <dt className="text-sm font-medium text-neutral-600">{label}</dt>
                      <dd className="font-semibold text-neutral-900 sm:text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.article>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-neutral-600">
            Both take 9 cryptocurrencies from any wallet, hedge every payment as it is made, and settle the same day in stablecoin or local currency. Both cost 1% or less per payment, excluding VAT, with no setup fees.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-head"
          >
            <h2 className="section-title">
              How in-store crypto payments work
            </h2>
            <p className="section-lead">
              Take payment with an Android ePOS, or with a static QR code.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {([
              { title: 'With the ePOS', steps: eposSteps },
              { title: 'With a static QR (Ezeebit Pay)', steps: staticQrSteps },
            ] as const).map((group) => (
              <div key={group.title}>
                <h3 className="mb-6 text-xl font-display font-bold text-neutral-900 lg:text-2xl">{group.title}</h3>
                <Steps steps={[...group.steps]} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who already takes payments this way */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="section-title mb-8">Taking payments with Ezeebit</h2>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {SHOPS.map((shop) => (
              <li key={shop.name}>
                <img
                  src={shop.logo}
                  alt={shop.name}
                  width={shop.size[0]}
                  height={shop.size[1]}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto object-contain !mx-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqBlock heading="In-store: frequently asked questions" items={inStoreFaqs} />


      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden bg-neutral-950 text-white">
        <DarkBackdrop glow="left" />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Ready to accept stablecoin and crypto payments?
            </h2>
            <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
              Get started with no setup fees. {FSCA}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://merchant.ezeebit.com/#/signup"
                target="_blank"
                rel="noopener noreferrer"
                className={HERO_PRIMARY}
              >
                Get started free
                <ArrowRight className="w-5 h-5 ml-2 inline" />
                <NewTab />
              </a>
              <Link
                to={TALK.to}
                className={HERO_SECONDARY}
              >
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

export default InStore
