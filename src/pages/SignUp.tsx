import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from '../lib/motion'
import SEO from '../components/SEO'
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import { Steps, type Step } from '../components/PayFlowSections'
import NewTab from '../components/NewTab'
import { TALK } from '../lib/solutions'
import { HERO_TRUST } from '../lib/heroTrust'

/** Confirmed in the production merchant bundle: hash history and path `/signup`. */
const PORTAL_SIGNUP = 'https://merchant.ezeebit.com/#/signup'
const PORTAL_LOGIN = 'https://merchant.ezeebit.com/#/login'

/** What happens after the button, in the order it happens. */
const STEPS: Step[] = [
  { title: 'Create your account', body: 'Sign up in the Merchant Portal with your business details.' },
  { title: 'Complete online KYC/KYB', body: 'We verify your business online. Wallet screening and Travel Rule data are handled for you.' },
  { title: 'Choose how to take payments', body: 'In store with the ePOS or an Ezeebit Pay QR code, online with a plugin or the API, or on your platform.' },
]

const SignUp = () => {
  return (
    <>
      <SEO
        title="Open an Ezeebit merchant account"
        description="Open an Ezeebit merchant account to accept crypto and stablecoin payments in-store, online, or on your platform. No setup fees."
        canonicalUrl="/signup"
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-hidden -mt-20">
        <PageHero
          kicker="Get started"
          title="Open a"
          accent="merchant account."
          description="Sign up in the Merchant Portal, verify your business online, then choose how to take payments. Go live on your own, or talk to the team first."
          actions={
            <>
              <a href={PORTAL_SIGNUP} target="_blank" rel="noopener noreferrer" className={HERO_PRIMARY}>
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
        />

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="section-title">What happens next</h2>
                <p className="section-lead mb-8">Three steps from sign-up to taking payments.</p>
                <Steps steps={STEPS} />
              </div>
              <div>
                <h2 className="section-title">What it costs</h2>
                <p className="section-lead mb-4">
                  Crypto In is 1% or less per payment and Crypto Out is $0.75 or less per payout, both excluding VAT.
                  There are no setup fees and no monthly platform fees.
                </p>
                <p className="text-neutral-600 mb-6">
                  The ePOS is optional, at R150 a month per device. An Ezeebit Pay QR code is free.
                </p>
                <Link to="/pricing" className="inline-flex items-center font-semibold text-primary-600 hover:text-primary-700">
                  See pricing
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-12 border-t border-neutral-200 pt-8 text-neutral-600">
              <p>
                Already have an account?{' '}
                <a href={PORTAL_LOGIN} target="_blank" rel="noopener noreferrer" className="font-medium text-primary-600 hover:text-primary-700">
                  Log in to the Merchant Portal
                  <NewTab />
                </a>
              </p>
              <p className="mt-3 text-sm">
                By signing up you accept the{' '}
                <Link to="/resources/legal#terms" className="font-medium text-primary-600 hover:text-primary-700">Terms of Use</Link>
                {' '}and the{' '}
                <Link to="/resources/legal#privacy" className="font-medium text-primary-600 hover:text-primary-700">Privacy Policy</Link>.
              </p>
            </div>
          </div>
        </section>
      </motion.div>
    </>
  )
}

export default SignUp
