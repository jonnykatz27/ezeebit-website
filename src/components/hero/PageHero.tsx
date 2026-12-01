import type { ReactNode } from 'react'
import { Search } from 'lucide-react'
import HeroBackdrop from './HeroBackdrop'

/** Button sizes shared by every hero, on top of the site's btn-* styles. */
export const HERO_PRIMARY = 'btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 flex items-center justify-center'
/**
 * The secondary hero button is an outline on the dark hero, so Ezeebit Blue
 * stays the one filled button the eye goes to.
 */
export const HERO_SECONDARY =
  'rounded-xl font-medium text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] flex items-center justify-center'

/**
 * The search field some heroes carry, styled the same on every page. Pass
 * `status` ("3 questions found") and it is announced as the results change,
 * for people who cannot see the list update underneath.
 */
export const HeroSearch = ({ placeholder, value, onChange, status }: { placeholder: string; value?: string; onChange?: (value: string) => void; status?: string }) => (
  <div className="max-w-2xl mx-auto" role="search">
    <div className="relative">
      <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-5 h-5" />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={onChange && ((e) => onChange(e.target.value))}
        // Neutral 500 on white is 4.8:1; the browser's grey placeholder is 2.5:1
        className="w-full pl-12 pr-4 py-3.5 md:py-4 rounded-xl border border-white/10 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-base md:text-lg placeholder:text-neutral-500"
      />
    </div>
    <p role="status" className="sr-only">{status}</p>
  </div>
)

type PageHeroProps = {
  /** The first line of the headline. */
  title: ReactNode
  /** The second line, in Blue Mid. */
  accent?: ReactNode
  description?: ReactNode
  /** Buttons, laid out in a row. */
  actions?: ReactNode
  /** Short reassurance points under the buttons. */
  trust?: { icon: ReactNode; label: string }[]
  /** An illustration. With one, the hero splits into two columns. */
  visual?: ReactNode
  /** Anything else under the description, such as a search field. */
  children?: ReactNode
  /** Adds schema.org itemProps to the headline and description. */
  itemProps?: boolean
  /**
   * Lets the visual run into the page margin on wide screens, for a hero
   * whose product visual is the focal point. Only as far as the margin
   * allows: into the container padding at xl, and the wider gutter at 2xl.
   */
  bleedVisual?: boolean
  /**
   * Centres a larger headline over the visual instead of beside it, with the
   * glow coming from the top, for the homepage, where the headline leads.
   */
  stacked?: boolean
  /** Small label above the headline. */
  kicker?: ReactNode
  /**
   * A full-width block under the headline, not capped at the illustration
   * width.
   */
  wideVisual?: ReactNode
  id?: string
}

/**
 * The hero at the top of every page, on Near Black: the same backdrop,
 * headline scale, and spacing everywhere. Nothing in it waits on
 * JavaScript to appear: it is the first thing a visitor sees. Pages with an
 * illustration get text on the left and the visual on the right; the rest
 * are centred. The real product UI in the illustrations reads as white
 * cards against the dark.
 */
const PageHero = ({ title, accent, description, actions, trust, visual, children, itemProps, bleedVisual, stacked, kicker, wideVisual, id }: PageHeroProps) => {
  const split = Boolean(visual) && !stacked
  const align = split ? 'text-center lg:text-left' : 'text-center'
  const justify = split ? 'justify-center lg:justify-start' : 'justify-center'

  const text = (
    <div className={`${align} ${split ? 'lg:col-span-6' : stacked ? 'max-w-7xl mx-auto' : 'max-w-3xl mx-auto'}`}>
      {/*
        hero-title opts out of the site-wide phone rule that pins every h1 to
        30px. The phone clamp
        is a step below the old 10vw size so "Stablecoin payments," stays on
        one line at 390px.
      */}
      {kicker && (
        <p className="hero-kicker text-xs font-semibold uppercase tracking-[0.14em] text-primary-400 mb-4">
          {kicker}
        </p>
      )}
      <h1
        itemProp={itemProps ? 'name' : undefined}
        // Balanced, so a line that wraps splits evenly instead of leaving one word behind
        className={`hero-title font-display font-bold text-white mb-5 sm:mb-6 !leading-[1.04] tracking-[-0.03em] [text-wrap:balance] ${
          split
            ? 'text-[clamp(1.7rem,8.2vw,2.15rem)] sm:text-6xl lg:text-[3rem] xl:text-[3.75rem]'
            : stacked
              // Sized so "Stablecoin payments," holds one line on a phone
              ? 'text-[clamp(1.9rem,9vw,2.6rem)] sm:text-6xl lg:text-7xl xl:text-[5.25rem]'
              : 'text-[clamp(1.7rem,8.2vw,2.15rem)] sm:text-[3.25rem] lg:text-[3.75rem]'
        }`}
      >
        <span className="block">{title}</span>
        {/* The space is for anything that reads the heading as one line of text: "Get in touch with our team", not "touchwith" */}
        {accent && ' '}
        {accent && <span className="block text-primary-400">{accent}</span>}
      </h1>

      {description && (
        <p
          itemProp={itemProps ? 'description' : undefined}
          className={`hero-lead text-lg lg:text-xl text-neutral-300 leading-relaxed mb-8 ${split ? 'max-w-xl mx-auto lg:mx-0' : stacked ? 'max-w-3xl mx-auto' : 'max-w-2xl mx-auto'}`}
        >
          {description}
        </p>
      )}

      {/*
        The buttons, any search field, and the trust row paint with the page,
        as the headline does. Fading them in after hydration left the main
        call to action invisible until the JavaScript had loaded.
      */}
      {actions && (
        <div className={`hero-actions flex flex-col sm:flex-row gap-3 mb-8 ${justify}`}>
          {actions}
        </div>
      )}

      {children}

      {trust && (
        <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-400 ${justify}`}>
          {/* The icon sits in the line of text, so a label that wraps keeps it beside its first word, centred or not */}
          {trust.map((t) => (
            <div key={t.label} className="[&>svg]:inline-block [&>svg]:w-4 [&>svg]:h-4 [&>svg]:mr-1.5 [&>svg]:align-[-0.2em] [&>svg]:text-primary-400">
              {t.icon}
              {t.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <section id={id} className={`relative overflow-hidden ${stacked ? 'hero-stacked pt-[9.5rem] lg:pt-[10.5rem]' : 'pt-[9.5rem] lg:pt-[11.5rem]'} ${split ? 'pb-14 lg:pb-24' : 'pb-12 lg:pb-20'}`}>
      <HeroBackdrop glow={stacked ? 'top' : 'side'} />
      <div className="container-custom relative z-10">
        {split ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {text}
            <div className={`lg:col-span-6 ${bleedVisual ? 'xl:-mr-6 2xl:-mr-20' : ''}`}>{visual}</div>
          </div>
        ) : (
          <>
            {text}
            {wideVisual && <div className="hero-wide mt-12 lg:mt-16">{wideVisual}</div>}
            {visual && <div className="mt-12 lg:mt-16 mx-auto max-w-[620px]">{visual}</div>}
          </>
        )}
      </div>
    </section>
  )
}

export default PageHero
