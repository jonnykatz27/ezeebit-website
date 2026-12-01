import { useState } from 'react'
import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero, { HeroSearch, HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import DarkBackdrop from '../components/DarkBackdrop'
import NewTab from '../components/NewTab'
import { TALK } from '../lib/solutions'

/** The help centre: where each kind of help lives. "Includes" names what is really inside, nothing more. */
const TOPICS = [
  {
    title: 'User manual',
    description: 'Step-by-step guides for setting up and accepting payments: the ePOS, Ezeebit Pay QR codes and online checkout.',
    href: '/resources/user-manual',
    includes: ['Getting started', 'Accepting payments', 'Crypto basics', 'Downloads'],
  },
  {
    title: 'FAQ',
    description: 'Answers to the questions we are asked most, on fees, settlement, coins and compliance.',
    href: '/resources/faq',
    includes: ['Getting started', 'Payments', 'Security', 'Technical'],
  },
  {
    title: 'Legal',
    description: 'The Terms of Use, the Privacy Policy, and the regulatory status of the Ezeebit companies.',
    href: '/resources/legal',
    includes: ['Terms of Use', 'Privacy Policy', 'Compliance'],
  },
  {
    title: 'Blog',
    description: 'News, product notes and policy updates from Ezeebit.',
    href: '/resources/blog',
    includes: ['Product', 'Policy and regulation', 'Company news'],
  },
  {
    title: 'About us',
    description: 'Who we are, where we are going and who backs us.',
    href: '/resources/about',
    includes: ['Mission and values', 'Our journey', 'Co-founders', 'Investors'],
  },
]

/** Tools and ways to get help, as plain links. */
const TOOLS = [
  { name: 'API documentation', body: 'Endpoints, signing and webhooks', to: '/developers', external: false },
  { name: 'Merchant Portal', body: 'Log in to your account', to: 'https://merchant.ezeebit.com/#/login', external: true },
  { name: 'Status page', body: 'Live service status', to: 'https://status.ezeebit.com', external: true },
  { name: 'Contact support', body: 'Email, phone and WhatsApp', to: '/contact', external: false },
]

const Resources = () => {
  const [query, setQuery] = useState('')

  const needle = query.trim().toLowerCase()
  const matches = (parts: string[]) => !needle || parts.join(' ').toLowerCase().includes(needle)
  const visibleTopics = TOPICS.filter((topic) => matches([topic.title, topic.description, ...topic.includes]))
  const visibleTools = TOOLS.filter((tool) => matches([tool.name, tool.body]))
  const total = visibleTopics.length + visibleTools.length
  const q = encodeURIComponent(query.trim())

  return (
    <>
      <SEO
        title="Guides, FAQs, and support for merchants"
        description="Guides, FAQs, legal information, and the blog for merchants and platforms using Ezeebit for crypto and stablecoin payments."
        canonicalUrl="/resources"
        crumbs={[{ name: 'Resources', path: '/resources' }]}
        pageType="CollectionPage"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="overflow-hidden -mt-20"
    >
      {/* Hero Section */}
      <PageHero
        kicker="Help centre"
        title="Resources"
        accent="and support"
        description="Guides for setting up and accepting payments, answers to common questions, and the legal documents, in one place."
      >
        <HeroSearch
          placeholder="Search the help centre..."
          value={query}
          onChange={setQuery}
          status={needle ? `${total} ${total === 1 ? 'result' : 'results'} found` : undefined}
        />
      </PageHero>

      {/* Topics */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="sr-only">Browse by topic</h2>
          {needle && total === 0 && (
            <div className="mb-8 max-w-2xl">
              <p className="text-lg font-semibold text-neutral-900">Nothing here matches “{query.trim()}”.</p>
              <p className="mt-1 text-neutral-600">
                The answer may be inside a guide. Search the{' '}
                <Link to={`/resources/faq?q=${q}`} className="font-medium text-primary-600 hover:text-primary-700">FAQ</Link>
                {' '}or the{' '}
                <Link to={`/resources/user-manual?q=${q}`} className="font-medium text-primary-600 hover:text-primary-700">user manual</Link>
                {' '}for it, or{' '}
                <Link to="/contact" className="font-medium text-primary-600 hover:text-primary-700">contact support</Link>.
              </p>
            </div>
          )}
          {/* A row each on a phone; three across from lg. The name is the one way in to a card, a link stretched over it. */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {visibleTopics.map((topic, index) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card relative flex items-start gap-3 p-4 hover:border-neutral-400 md:block md:p-6"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-lg font-semibold text-neutral-900 md:mb-2 md:text-xl">
                    <Link to={topic.href} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-primary-500">
                      {topic.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-neutral-600 md:text-base">{topic.description}</p>
                  <p className="mt-3 hidden text-sm text-neutral-600 md:block">
                    <span className="font-medium text-neutral-900">Includes:</span> {topic.includes.join(', ')}
                  </p>
                </div>
                <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-neutral-400 md:hidden" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools and support */}
      {visibleTools.length > 0 && (
        <section className="section-padding bg-neutral-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-head"
            >
              <h2 className="section-title">Tools and support</h2>
              <p className="section-lead">Where to go to log in, check the service, read the API docs or reach a person.</p>
            </motion.div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
              {visibleTools.map((tool) => {
                const inner = (
                  <>
                    <span className="block font-semibold text-neutral-900">{tool.name}</span>
                    <span className="block text-sm text-neutral-600">{tool.body}</span>
                  </>
                )
                return tool.external ? (
                  <a key={tool.name} href={tool.to} target="_blank" rel="noopener noreferrer" className="card block p-5 hover:border-neutral-400">
                    {inner}
                    <NewTab />
                  </a>
                ) : (
                  <Link key={tool.name} to={tool.to} className="card block p-5 hover:border-neutral-400">
                    {inner}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden bg-neutral-950 text-white">
        <DarkBackdrop glow="left" />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Can't find it?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-neutral-300">
              Contact support, or talk to the team about your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className={HERO_PRIMARY}>
                Contact support
                <ArrowRight className="w-5 h-5 ml-2 inline" />
              </Link>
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

export default Resources
