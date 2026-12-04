import { useState } from 'react'
import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import {
  Search, ExternalLink, ArrowRight
} from 'lucide-react'
import { stores, categories } from '../lib/stores'
import { storeDetailsMap } from '../lib/storeDetails'
import SEO from '../components/SEO'
import PageHero, { HeroSearch, HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import DarkBackdrop from '../components/DarkBackdrop'
import NewTab from '../components/NewTab'
import { TALK } from '../lib/solutions'

/** Where a store can be found, in a line: online only, or in store with how many locations are listed. */
const whereLine = (slug: string, onlineOnly?: boolean) => {
  if (onlineOnly) return 'Online only'
  const count = storeDetailsMap[slug]?.locations.length ?? 0
  return count > 1 ? `In store, ${count} locations listed` : count === 1 ? 'In store, 1 location listed' : 'In store'
}

const WhereToSpend = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const needle = searchTerm.trim().toLowerCase()
  const filteredStores = stores
    .filter(store => {
      const matchesCategory = selectedCategory === 'All' || store.category === selectedCategory
      // A branch's name, street and suburb count too, so "Sandton" finds the stores that have one there
      const where = (storeDetailsMap[store.slug]?.locations ?? []).map(l => `${l.name} ${l.address} ${l.city}`).join(' ')
      const matchesSearch = !needle ||
        store.name.toLowerCase().includes(needle) ||
        store.excerpt.toLowerCase().includes(needle) ||
        store.category.toLowerCase().includes(needle) ||
        where.toLowerCase().includes(needle)
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => a.order - b.order) // Preserve initial order

  return (
    <>
      <SEO
        title="Where to spend crypto in South Africa"
        description="Stores in South Africa where you can pay with Bitcoin, USDT, and other crypto through Ezeebit, in-store and online."
        crumbs={[{ name: 'Where to spend', path: '/resources/where-to-spend' }]}
        canonicalUrl="/resources/where-to-spend"
        pageType="CollectionPage"
      />
      <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-clip -mt-20"
    >
      {/* Hero Section */}
      <PageHero
        kicker="Where to spend crypto"
        title="Where to"
        accent="spend crypto"
        description="Stores across South Africa where you can pay with crypto through Ezeebit."
      >
        <HeroSearch
          placeholder="Search by store, category or place..."
          value={searchTerm}
          onChange={setSearchTerm}
          status={needle ? `${filteredStores.length} ${filteredStores.length === 1 ? 'store' : 'stores'} found` : undefined}
        />
      </PageHero>

      {/* How to pay: the question every visitor here has, answered once, above the list */}
      <section className="bg-neutral-50 border-b border-neutral-200">
        <div className="container-custom py-5">
          <p className="max-w-3xl text-neutral-700">
            Pay from any wallet that holds a supported coin, through WalletConnect, or straight from Luno, VALR or Binance where the merchant has switched them on. No Ezeebit account or app is needed.{' '}
            <Link to="/resources/user-manual#payments" className="font-medium text-primary-600 hover:text-primary-700">Supported coins and networks</Link>
          </p>
        </div>
      </section>

      {/* Categories: separate chips lined up with the store grid. They wrap on a wide screen and scroll sideways on a phone. */}
      <section className="bg-white border-b border-neutral-200">
        <div className="container-custom py-4">
          <div
            role="group"
            aria-label="Category"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category) => {
              const on = selectedCategory === category
              const count = category === 'All' ? stores.length : stores.filter((store) => store.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    on
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:text-neutral-900'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`min-w-[1.25rem] rounded-full px-1.5 text-center text-xs font-semibold tabular-nums ${on ? 'bg-white/15 text-white' : 'bg-neutral-100 text-neutral-600'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Store Grid */}
      <section className="py-8 md:py-16 bg-white">
        <div className="container-custom">
          {filteredStores.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 bg-neutral-950 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary-400">
                <Search aria-hidden="true" className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-2">No stores found</h2>
              <p className="text-neutral-600 mb-6">
                Try a different word, or browse another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                }}
                className="btn-primary"
              >
                Show all stores
              </button>
            </div>
          ) : (
            <>
            <h2 className="sr-only">Stores that accept crypto</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {filteredStores.map((store, index) => (
                <motion.article
                  key={store.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.25, delay: Math.min(index % 6, 2) * 0.05 }}
                  className="card store-card relative overflow-hidden hover:border-neutral-400 transition-colors"
                >
                  {/* Store Image */}
                  <div className="relative h-44 md:h-48 overflow-hidden bg-neutral-100">
                    <img
                      src={store.image}
                      alt=""
                      className="w-full h-full object-cover"
                      style={store.imagePosition ? { objectPosition: store.imagePosition } : undefined}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                    />
                    <div className="absolute top-3 md:top-4 left-3 md:left-4">
                      <span className="bg-neutral-950 text-white px-2.5 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                        {store.category}
                      </span>
                    </div>
                  </div>

                  {/* Store Content: the name is the one way in to the card (a link stretched over it), and the store's own site is a quieter link above that */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-lg md:text-xl font-semibold text-neutral-900 mb-1">
                      <Link
                        to={store.moreInfoRoute}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-primary-500 focus-visible:after:rounded-2xl"
                      >
                        {store.name}
                      </Link>
                    </h3>
                    <p className="text-sm font-medium text-neutral-600 mb-3">{whereLine(store.slug, store.onlineOnly)}</p>
                    <p className="text-neutral-600 mb-4 text-sm leading-relaxed line-clamp-3">
                      {store.excerpt}
                    </p>
                    <a
                      href={store.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex min-h-[44px] items-center text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      Visit {store.name}
                      <ExternalLink aria-hidden="true" className="w-4 h-4 ml-1.5" />
                      <NewTab />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 relative overflow-hidden bg-neutral-950 text-white">
        <DarkBackdrop glow="left" />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white mb-3 md:mb-4">
              Want to accept stablecoin and crypto payments?
            </h2>
            <p className="text-base md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto text-neutral-300">
              Sign up and go live on your own, or talk to the team about your business.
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

export default WhereToSpend
