import { useState, useMemo } from 'react'
import { motion } from '../lib/motion'
import { Link } from 'react-router-dom'
import {
  Calendar, Clock, ArrowRight
} from 'lucide-react'
import SEO from '../components/SEO'
import PageHero, { HeroSearch, HERO_PRIMARY, HERO_SECONDARY } from '../components/hero/PageHero'
import DarkBackdrop from '../components/DarkBackdrop'
import NewTab from '../components/NewTab'

/**
 * A post's date as the post itself shows it, "November 10, 2026". The locale
 * and time zone are fixed, so the pre-rendered page and the visitor's browser
 * print the same thing and React keeps the pre-rendered page.
 */
const postDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  type BlogPostItem = {
    id: string
    title: string
    excerpt: string
    author: string
    date: string
    readTime: string
    category: string
    categoryId: string
    image: string
    views: string
    featured: boolean
    hero?: boolean
    externalUrl?: string
  }

  const blogPosts: BlogPostItem[] = [
    {
      id: 'restricted-wallets-and-platforms',
      title: "Which wallets and platforms can't Ezeebit accept payments from or send funds to?",
      excerpt: "Most crypto payments go through without any issues. A small number can't, because the wallet or platform is linked to sanctions or other serious financial-crime risks. Here's why, what we check, and how to check a counterparty yourself.",
      author: 'Jonathan Katz',
      date: '2026-11-10',
      readTime: '5 min read',
      category: 'Policy & Regulation',
      categoryId: 'policy',
      image: '/blog/restricted-wallets-cover.webp',
      views: '0',
      featured: false
    },
    {
      id: 'crypto-deposits-igaming-sunbet',
      title: "Crypto deposits for iGaming: inside the Sunbet integration",
      excerpt: "Sunbet — a subsidiary of JSE-listed Sun International — is one of the first online gaming platforms in South Africa to accept crypto deposits. Here's the complexity behind letting any user fund their account from any wallet, how we kept compliance and innovation at the forefront, and why the same deposit rail extends to FX, trading, and any platform that takes deposits.",
      author: 'Daniel Katz',
      date: '2026-07-03',
      readTime: '6 min read',
      category: 'Product',
      categoryId: 'product',
      image: '/blog/sunbet-launch-cover.webp',
      views: '0',
      featured: false
    },
    {
      id: 'most-comprehensive-crypto-payment-gateway-africa',
      title: "A crypto checkout for Africa that takes any wallet",
      excerpt: "A single integration that accepts payments from any wallet, 700+ wallets via WalletConnect, and directly from Luno, VALR, and Binance. Merchants settle the same day, in stablecoins or local currency, with zero crypto volatility exposure.",
      author: 'Jonathan Katz',
      date: '2026-05-13',
      readTime: '5 min read',
      category: 'Product',
      categoryId: 'product',
      image: '/blog/checkout-launch-cover.webp',
      views: '0',
      featured: false,
      hero: true
    },
    {
      id: 'capital-flow-management-regulations',
      title: "Ezeebit's position on the draft Capital Flow Management Regulations",
      excerpt: "South Africa is replacing its Exchange Control framework for the first time in 65 years — and for the first time, crypto assets are explicitly part of that picture. We welcome the direction, and we intend to help shape the outcome.",
      author: 'Daniel Katz',
      date: '2026-04-29',
      readTime: '1 min read',
      category: 'Policy & Regulation',
      categoryId: 'policy',
      image: '/blog/cfm-regulation-cover.webp',
      views: '0',
      featured: false
    },
    {
      id: 'mybroadband-r35-million-backing',
      title: 'South African stablecoin and crypto payments startup attracts R35-million backing from top investors',
      excerpt: 'MyBroadband covers Ezeebit\'s R34.9-million seed round, led by Raba Partnership and joined by David Frankel\'s Founder Collective — early backers of Uber, The Trade Desk, and Flutterwave — alongside strategic angels from Visa, Talos, Revolut, and BVNK.',
      author: 'MyBroadband',
      date: '2025-12-09',
      readTime: '4 min read',
      category: 'Company News',
      categoryId: 'company',
      image: '/David-Frankel-speaking-at-Founder-Collective.jpg',
      views: '0',
      featured: true,
      externalUrl: 'https://mybroadband.co.za/news/cryptocurrency/622384-south-african-stablecoin-and-crypto-payments-startup-attracts-r35-million-backing-from-top-investors.html'
    },
    {
      id: 'ezeebit-raises-r35-million',
      title: 'We Just Raised $2.05M to Build Africa\'s Stablecoin Payment Infrastructure',
      excerpt: 'Growing up in South Africa, my brothers Jonathan, David, and I saw something that didn\'t make sense: merchants trapped in payment systems that were slow, expensive, and built for a different era. That gap became our mission.',
      author: 'Daniel Katz',
      date: '2025-12-09',
      readTime: '2 min read',
      category: 'Company News',
      categoryId: 'company',
      image: '/ezeebit-blog.webp',
      views: '3.8k',
      featured: false
    },
    {
      id: 'mybroadband-crypto-payments-mainstream',
      title: 'Crypto payments becoming mainstream in South Africa',
      excerpt: 'MyBroadband on how crypto payments are going mainstream in South Africa — with Ezeebit emerging from stealth alongside iStore, Scoin, Diesel, Amiri, and Le Creuset, and COO Jonathan Katz on why utility is replacing hype: faster settlement, lower fees, and easier cross-border payments.',
      author: 'MyBroadband',
      date: '2025-10-18',
      readTime: '4 min read',
      category: 'Company News',
      categoryId: 'company',
      image: '/Bitcoin-crypto-rand.jpg',
      views: '0',
      featured: true,
      externalUrl: 'https://mybroadband.co.za/news/cryptocurrency/614650-crypto-payments-becoming-mainstream-in-south-africa.html'
    },
    {
      id: 'pundi-x-rebrand',
      title: 'Pundi X South Africa Rebrands To Ezeebit And Makes Key Acquisitions',
      excerpt: 'Pundi X South Africa Rebrands to Ezeebit and Acquires Advanced Cryptocurrency Wallet, Payment, and Exchange Infrastructure, Pioneering a New Era for Crypto Adoption in Africa and Beyond.',
      author: 'Daniel Katz',
      date: '2025-01-27',
      readTime: '5 min read',
      category: 'Company News',
      categoryId: 'company',
      image: '/blog-rebranding.webp',
      views: '5.2k',
      featured: false
    }
  ]

  const categories = [
    { id: 'all', name: 'All Posts', count: blogPosts.length },
    { id: 'product', name: 'Product', count: blogPosts.filter(p => p.categoryId === 'product').length },
    { id: 'policy', name: 'Policy & Regulation', count: blogPosts.filter(p => p.categoryId === 'policy').length },
    { id: 'company', name: 'Company News', count: blogPosts.filter(p => p.categoryId === 'company').length }
  ]

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesCategory = selectedCategory === 'all' || post.categoryId === selectedCategory
      const matchesSearch = searchTerm === '' ||
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchTerm])

  const featuredPost = filteredPosts.find(post => post.hero) || filteredPosts.find(post => post.featured) || filteredPosts[0]
  // The featured post has its own card above, so it is not listed a second time below
  const gridPosts = featuredPost ? filteredPosts.filter(post => post.id !== featuredPost.id) : filteredPosts

  return (
    <>
      <SEO
        title="Ezeebit blog: crypto and stablecoin payment news"
        description="News, product notes, and guides from Ezeebit on crypto and stablecoin payments for merchants and platforms."
        canonicalUrl="/resources/blog"
        crumbs={[{ name: 'Blog', path: '/resources/blog' }]}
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
        kicker="Blog"
        title="News and insights"
        accent="from Ezeebit"
        description="News, product notes and policy updates from Ezeebit, on stablecoin and crypto payments in Africa."
      >
        <HeroSearch
          placeholder="Search articles..."
          value={searchTerm}
          onChange={setSearchTerm}
          status={searchTerm.trim() ? `${filteredPosts.length} ${filteredPosts.length === 1 ? 'post' : 'posts'} found` : undefined}
        />
      </PageHero>

      {/* Categories: the same dark pill bar as the FAQ. On a phone the chips wrap into rows and scroll away with the page, so none sits past the edge; from sm up the strip sticks. */}
      <section className="bg-white border-b border-neutral-200 sm:sticky sm:top-14 lg:top-[4.5rem] z-40">
        <div className="container-custom py-3">
          <div role="group" aria-label="Post category" className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-3xl bg-neutral-950 p-1 sm:flex-nowrap sm:overflow-x-auto sm:rounded-full sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const on = selectedCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    on ? 'bg-primary-500 text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className={`text-xs font-medium ${on ? 'text-white' : 'text-neutral-400'}`}>{category.count}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-8 md:py-16 lg:py-24 bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="card overflow-hidden mb-8 md:mb-12"
            >
              <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
                <div className="relative">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-48 md:h-64 lg:h-full object-contain bg-neutral-950"
                  />
                  {featuredPost.featured && (
                    <div className="absolute top-3 left-3 md:top-4 md:left-4">
                      <span className="bg-neutral-950 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 md:p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm text-neutral-500 mb-3 md:mb-4">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                      {postDate(featuredPost.date)}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  {featuredPost.externalUrl ? (
                    <a href={featuredPost.externalUrl} target="_blank" rel="noopener noreferrer">
                      <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-neutral-900 mb-3 md:mb-4 hover:text-primary-500 transition-colors cursor-pointer">
                        {featuredPost.title}
                      </h2>
                      <NewTab />
                    </a>
                  ) : (
                    <Link to={`/blog/${featuredPost.id}`}>
                      <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-neutral-900 mb-3 md:mb-4 hover:text-primary-500 transition-colors cursor-pointer">
                        {featuredPost.title}
                      </h2>
                    </Link>
                  )}
                  <p className="text-sm md:text-base text-neutral-600 mb-4 md:mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div className="flex items-center space-x-3">
                      {/* Initials only for a person; a publication such as MyBroadband would show as "M" */}
                      {featuredPost.author.includes(' ') && (
                        <div aria-hidden="true" className="w-8 h-8 md:w-10 md:h-10 bg-primary-700 rounded-full flex items-center justify-center text-white font-semibold text-sm md:text-base">
                          {featuredPost.author.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-neutral-900 text-sm md:text-base">{featuredPost.author}</div>
                        <div className="text-xs md:text-sm text-neutral-500">{featuredPost.category}</div>
                      </div>
                    </div>
                    {featuredPost.externalUrl ? (
                      <a
                        href={featuredPost.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center justify-center space-x-2 text-sm md:text-base px-4 md:px-6 py-2 md:py-3 w-full sm:w-auto"
                        aria-label={`Read the full article about ${featuredPost.title}`}
                      >
                        <span>Read the full article</span>
                        <ArrowRight className="w-4 h-4 flex-shrink-0" />
                        <NewTab />
                      </a>
                    ) : (
                      <Link
                        to={`/blog/${featuredPost.id}`}
                        className="btn-primary flex items-center justify-center space-x-2 text-sm md:text-base px-4 md:px-6 py-2 md:py-3 w-full sm:w-auto"
                        aria-label={`Read the full article about ${featuredPost.title}`}
                      >
                        <span>Read the full article</span>
                        <ArrowRight className="w-4 h-4 flex-shrink-0" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-8 md:py-16 bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6 md:mb-8">
            {selectedCategory === 'all' ? 'All Posts' : categories.find(c => c.id === selectedCategory)?.name || 'Posts'}
          </h2>
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-neutral-600 text-lg">No posts match that search.</p>
              <p className="mt-1 text-neutral-600">Try a different word, or browse every post.</p>
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); setSearchTerm(''); }}
                className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
              >
                Clear filters
              </button>
            </div>
          ) : gridPosts.length === 0 ? null : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {gridPosts.map((post) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card overflow-hidden group hover:border-neutral-400 transition-colors duration-300"
              >
                <div className="relative overflow-hidden bg-neutral-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-48 object-contain"
                  />
                  {post.featured && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-neutral-950 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 mb-3">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {postDate(post.date)}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  {post.externalUrl ? (
                    <a href={post.externalUrl} target="_blank" rel="noopener noreferrer">
                      <h3 className="text-lg font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors cursor-pointer">
                        {post.title}
                      </h3>
                      <NewTab />
                    </a>
                  ) : (
                    <Link to={`/blog/${post.id}`}>
                      <h3 className="text-lg font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors cursor-pointer">
                        {post.title}
                      </h3>
                    </Link>
                  )}
                  <p className="text-sm text-neutral-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center">
                    <div className="flex items-center space-x-2">
                      {post.author.includes(' ') && (
                        <div aria-hidden="true" className="w-8 h-8 bg-primary-700 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                          {post.author.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-medium text-neutral-900">{post.author}</div>
                        <div className="text-xs text-neutral-500">{post.category}</div>
                      </div>
                    </div>
                  </div>
                  {post.externalUrl ? (
                    <a
                      href={post.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center text-primary-500 hover:text-primary-700 font-medium text-sm group"
                      aria-label={`Read more: ${post.title}`}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      <NewTab />
                    </a>
                  ) : (
                    <Link
                      to={`/blog/${post.id}`}
                      className="mt-4 inline-flex items-center text-primary-500 hover:text-primary-700 font-medium text-sm group"
                      aria-label={`Read more: ${post.title}`}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
          )}
        </div>
      </section>

      <section className="section-padding relative overflow-hidden bg-neutral-950 text-white">
        <DarkBackdrop glow="left" />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Start with Ezeebit
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-neutral-300">
              Sign up and go live on your own, or talk to the team about your platform. There are no setup fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://merchant.ezeebit.com/#/signup"
                target="_blank"
                rel="noopener noreferrer"
                className={HERO_PRIMARY}
              >
                Get started free
                <ArrowRight className="w-5 h-5 ml-2" />
                <NewTab />
              </a>
              <Link to="/book-a-call" className={HERO_SECONDARY}>
                Talk to the team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </motion.div>
    </>
  )
}

export default Blog