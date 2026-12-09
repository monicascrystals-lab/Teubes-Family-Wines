import { useEffect, useRef, useState } from 'react'
import './App.css'
import CustomCursor from './CustomCursor.jsx'

const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'Our Story', id: 'story' },
  { label: 'Wine', id: 'wine' },
  { label: 'Menu', id: 'menu' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Accommodation', id: 'accommodation' },
  { label: 'Contact', id: 'contact' },
]

const wines = [
  { name: 'Syrah Grenache', image: '1_syrah-grenache.png' },
  { name: 'Merlot', image: '2_merlot.png' },
  { name: 'Cabernet Sauvignon', image: '3_cabernet-sauvignon.png' },
  { name: 'Malkopbaai', image: '4_malkopbaai.png' },
  { name: 'Sir Jambert Sauvignon Blanc', image: '5_sir-jambert-sauvignon-blanc.png' },
  { name: 'Teubes Sauvignon Blanc', image: '6_teubes-sauvignon-blanc.png' },
  { name: 'Karoobossie Brut', image: '7_karoobossie-brut.png' },
  { name: 'Karoobossie Brut Rosé', image: '8_karoobossie-brut-rose.png' },
]

const gallery = [
  {
    image: '/images/wine.jpg',
    alt: 'Teubes wine bottles displayed together',
    caption: 'A closer look at the collection',
    className: 'gallery-item--wide',
  },
  {
    image: '/images/files/teubes-in.jpg',
    alt: 'Dining room inside the Teubes estate',
    caption: 'A place to gather',
    className: 'gallery-item--tall',
  },
  {
    image: '/images/files/teubes-2.jpg',
    alt: 'A shared selection of food on a wooden board',
    caption: 'Good food, shared',
    className: '',
  },
  {
    image: '/images/files/teubes-in1.jpg',
    alt: 'A long communal table in the winery hospitality space',
    caption: 'Room for one more',
    className: 'gallery-item--wide',
  },
  {
    image: '/images/files/teubes-4.jpg',
    alt: 'A selection of food served on a board',
    caption: 'Gather around the table',
    className: '',
  },
  {
    image: '/images/files/teubes-1.jpg',
    alt: 'A bottle and glass on a wooden table in an outdoor seating area',
    caption: 'A place to pause',
    className: 'gallery-item--tall',
  },
]

const openingHours = [
  ['Monday', '10:00–17:00'],
  ['Tuesday', '10:00–17:00'],
  ['Wednesday', '10:00–17:00'],
  ['Thursday', '10:00–17:00'],
  ['Friday', '10:00–17:00'],
  ['Saturday', '10:00–17:00'],
  ['Sunday', 'Closed'],
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 24 24"
      fill="none"
      focusable="false"
    >
      {diagonal ? (
        <>
          <path d="M6 18 18 6M8 6h10v10" />
        </>
      ) : (
        <>
          <path d="M4 12h15M13 5l7 7-7 7" />
        </>
      )}
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      className="footer-social-icon"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg
      className="footer-social-icon footer-social-icon--facebook"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M13.2 21v-8.2h2.75l.41-3.2H13.2V7.55c0-.93.26-1.56 1.6-1.56h1.7V3.12c-.82-.09-1.65-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25V9.6H7.1v3.2h2.79V21h3.31z" />
    </svg>
  )
}

function BrandMark() {
  return (
    <a className="brand-mark" href="#home" aria-label="Teubes Family Wines home">
      <img className="brand-mark__logo" src="/images/files/teubes-logo1-cream.png" alt="" />
      <span className="brand-mark__family">FAMILY WINES</span>
    </a>
  )
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  return reducedMotion
}

function RevealImage({ children, className = '' }) {
  const imageRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const image = imageRef.current
    if (!image) return undefined

    if (reducedMotion || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(image)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <div
      ref={imageRef}
      className={`photo-reveal${isVisible ? ' photo-reveal--visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

function SiteHeader({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const updateHeader = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setIsScrolled(window.scrollY > 24))
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateHeader)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}${menuOpen ? ' site-header--menu-open' : ''}`}>
      <div className="site-header__inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              className={activeSection === item.id ? 'is-active' : ''}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {navigation.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={closeMenu}
            aria-current={activeSection === item.id ? 'location' : undefined}
          >
            <span>{item.label}</span>
            <span className="mobile-nav__index">0{index + 1}</span>
          </a>
        ))}
      </nav>
    </header>
  )
}

function FolioLink({ number, label, href }) {
  return (
    <a className="folio-link" href={href}>
      <span className="folio-link__number">{number}</span>
      <span className="folio-link__label">{label}</span>
      <ArrowIcon diagonal />
    </a>
  )
}

function SiteNotice({ notice, setNotice }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (notice && !dialog.open) dialog.showModal()
    if (!notice && dialog.open) dialog.close()
  }, [notice])

  return (
    <dialog
      ref={dialogRef}
      className="notice-dialog"
      onClose={() => setNotice('')}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close()
          setNotice('')
        }
      }}
    >
      <button
        className="dialog-close"
        type="button"
        aria-label="Close notice"
        onClick={() => setNotice('')}
      >
        <span />
        <span />
      </button>
      <p className="dialog-label">A note from Teubes Family Wines</p>
      <p className="notice-dialog__copy">{notice}</p>
      <button className="text-link" type="button" onClick={() => setNotice('')}>
        Close <ArrowIcon />
      </button>
    </dialog>
  )
}

function GalleryLightbox({ selectedImage, setSelectedImage }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedImage && !dialog.open) dialog.showModal()
    if (!selectedImage && dialog.open) dialog.close()
  }, [selectedImage])

  const currentIndex = gallery.findIndex((item) => item.image === selectedImage)
  const showImage = (index) => {
    const nextIndex = (index + gallery.length) % gallery.length
    setSelectedImage(gallery[nextIndex].image)
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery-dialog"
      aria-label="Gallery image viewer"
      onClose={() => setSelectedImage('')}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close()
          setSelectedImage('')
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') showImage(currentIndex + 1)
        if (event.key === 'ArrowLeft') showImage(currentIndex - 1)
      }}
    >
      {currentIndex >= 0 && (
        <figure className="gallery-dialog__figure">
          <img src={gallery[currentIndex].image} alt={gallery[currentIndex].alt} />
          <figcaption>{gallery[currentIndex].caption}</figcaption>
        </figure>
      )}
      <button
        className="dialog-close"
        type="button"
        aria-label="Close image viewer"
        onClick={() => setSelectedImage('')}
      >
        <span />
        <span />
      </button>
      <div className="gallery-dialog__controls">
        <button type="button" onClick={() => showImage(currentIndex - 1)} aria-label="Previous image">
          <span aria-hidden="true">←</span>
          <span>Previous</span>
        </button>
        <button type="button" onClick={() => showImage(currentIndex + 1)} aria-label="Next image">
          <span>Next</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </dialog>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedImage, setSelectedImage] = useState('')
  const [notice, setNotice] = useState('')
  const [videoFailed, setVideoFailed] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting)
        if (visibleSections.length) {
          const current = visibleSections.sort(
            (first, second) => second.intersectionRatio - first.intersectionRatio,
          )[0]
          setActiveSection(current.target.id)
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <CustomCursor />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader activeSection={activeSection} />
      <main id="main-content">
        <section id="home" aria-labelledby="hero-title">
          <div className="hero">
            <div className="hero__image" aria-hidden="true">
              {!reducedMotion && !videoFailed && (
                <video
                  className="hero__video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="/images/files/teubes-in2.jpg"
                  onError={() => setVideoFailed(true)}
                >
                  <source src="/video/teubes.mp4" type="video/mp4" />
                </video>
              )}
            </div>
            <div className="hero__overlay" aria-hidden="true" />
            <div className="hero__content">
              <h1 id="hero-title">
                <span>Passion</span>
                <em>for perfection</em>
              </h1>
              <p className="hero__statement">
                Our passion for winemaking shows each time you open one of our fine wines.
              </p>
              <a className="button button--light" href="#wine">
                Explore our wines <ArrowIcon />
              </a>
            </div>
            <p className="hero__place">Rooted in the heart of the Western Cape.</p>
  
            <nav className="hero__folios" aria-label="Explore the estate">
              <FolioLink number="01" label="Wine" href="#wine" />
              <FolioLink number="02" label="Visit" href="#contact" />
              <FolioLink number="03" label="Stay" href="#accommodation" />
            </nav>
            <a className="scroll-cue" href="#introduction" aria-label="Scroll to introduction">
              <span className="scroll-cue__line" aria-hidden="true" />
            </a>
            <span className="hero__edition" aria-hidden="true">A FAMILY WINERY · VREDENDAL</span>
          </div>
          <section className="introduction section-pad" id="introduction">
            <div className="section-layout">
              <div className="introduction__copy">
                <h2>A passion rooted in the vineyard.</h2>
                <p className="introduction__lead">
                  Rooted in Vredendal, Teubes Family Wines is a family-owned winery on South
                  Africa’s Western Cape. Here, wine and welcome come together in a distinctly
                  West Coast setting.
                </p>
                <p>
                  Come to discover the wines, share a table, and make time for the people and
                  places that make a visit memorable.
                </p>
                <a className="text-link" href="#story">
                  Meet the family <ArrowIcon />
                </a>
              </div>
              <RevealImage className="introduction__photo">
                <video
                  autoPlay={!reducedMotion}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                >
                  <source src="/video/grape.mp4" type="video/mp4" />
                </video>
              </RevealImage>
            </div>
          </section>
        </section>

        <section className="story section-pad" id="story">
          <div className="story__image">
            <img
              src="/images/teubes-wines.jpg"
              alt="Teubes Family Wines estate building behind a vineyard"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="story__copy">
            <h2>A family. A passion. A legacy.</h2>
            <span className="story__established">EST. 1956</span>
            <p>
              Teubes is a family-owned winery shaped by a shared passion for wine and a
              warm West Coast welcome.
            </p>
            <p>
              The family’s story is best told by the family themselves. We’re gathering
              their words and verified details for this space.
            </p>
            <a className="button button--outline-light" href="#contact">
              Come visit us <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="wine-section section-pad" id="wine">
          <div className="section-heading section-heading--wine">
            <div>
              <h2>Discover our wines.</h2>
              <p>
                A first look at the Teubes collection. Product descriptions and variety
                details are being confirmed with the family.
              </p>
            </div>
            <a className="text-link" href="#contact">
              Ask us about the collection <ArrowIcon />
            </a>
          </div>
          <div className="wine-grid">
            {wines.map((wine, index) => (
              <article className="wine-item" key={wine.image}>
                <div className="wine-item__number">0{index + 1}</div>
                <div className="wine-item__bottle">
                  <img
                    src={`/images/files/${wine.image}`}
                    alt={`${wine.name} bottle by Teubes Family Wines`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="wine-item__details">
                  <h3>{wine.name}</h3>
                  <p className="wine-item__variety">Variety details to be confirmed</p>
                  <a href="tel:+27272132377" aria-label={`Call to ask about ${wine.name}`}>
                    Ask about this wine <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="wine-note">
            Official descriptions, tasting notes, and variety information will be added
            once confirmed.
          </p>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="section-layout menu-layout">
            <div className="menu-section__copy">
              <h2>Where good food meets great wine.</h2>
              <p>
                The current food and drinks menu is being confirmed with the family.
                Please call ahead for the latest offering.
              </p>
              <a className="button button--burgundy" href="tel:+27272132377">
                Call about the menu <ArrowIcon />
              </a>
              <p className="menu-section__note">Current menu and prices to be supplied.</p>
            </div>
            <figure className="menu-section__photo">
              <img
                src="/images/files/teubes-3.jpg"
                alt="Food served on a wooden board at Teubes"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Hospitality at Teubes</figcaption>
            </figure>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="gallery-heading">
            <h2>A glimpse into our world.</h2>
            <p>Small moments from the Teubes estate and its table.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <button
                className={`gallery-item ${item.className}`}
                key={item.image}
                type="button"
                onClick={() => setSelectedImage(item.image)}
                aria-label={`Open image ${index + 1}: ${item.caption}`}
              >
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <span className="gallery-item__caption">
                  <span>{item.caption}</span>
                  <ArrowIcon diagonal />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="stay-section section-pad" id="accommodation">
          <div className="stay-section__photo">
            <img
              src="/images/files/teubes-in2.jpg"
              alt="Outdoor seating beside the Teubes winery building"
              loading="lazy"
              decoding="async"
            />
            <span className="photo-caption photo-caption--light">A West Coast welcome</span>
          </div>
          <div className="stay-section__content">
            <h2>Stay a little longer.</h2>
            <p>
              We’re confirming the current accommodation offering, room details, and
              availability with the family. Please get in touch before making plans.
            </p>
            <dl className="stay-details">
              <div>
                <dt>Rooms</dt>
                <dd>Details to be confirmed</dd>
              </div>
              <div>
                <dt>Facilities</dt>
                <dd>Details to be confirmed</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>Please call to enquire</dd>
              </div>
            </dl>
            <a className="button button--olive" href="tel:+27272132377">
              Ask about a stay <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-heading">
            <h2>We would love to welcome you.</h2>
            <p>VREDENDAL · WESTERN CAPE · SOUTH AFRICA.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-details">
              <div className="contact-block">
                <h3>Come find us</h3>
                <address>
                  R363, Vredendal, 8160<br />
                  Western Cape, South Africa
                </address>
                <a
                  className="text-link"
                  href="https://www.google.com/maps/search/?api=1&query=R363%2C%20Vredendal%2C%208160%2C%20Western%20Cape%2C%20South%20Africa"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps <ArrowIcon diagonal />
                </a>
              </div>
              <div className="contact-block">
                <h3>Give us a call</h3>
                <a className="contact-phone" href="tel:+27272132377">027 213 2377</a>
                <a className="text-link" href="tel:+27272132377">
                  Call Teubes Family Wines <ArrowIcon />
                </a>
              </div>
              <div className="contact-block contact-block--hours">
                <h3>Opening hours</h3>
                <dl className="hours-list">
                  {openingHours.map(([day, hours]) => (
                    <div key={day}>
                      <dt>{day}</dt>
                      <dd>{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Map showing Teubes Family Wines on the R363 in Vredendal"
                src="https://www.google.com/maps?q=R363%2C%20Vredendal%2C%208160%2C%20Western%20Cape%2C%20South%20Africa&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                className="map-link"
                href="https://www.google.com/maps/search/?api=1&query=R363%2C%20Vredendal%2C%208160%2C%20Western%20Cape%2C%20South%20Africa"
                target="_blank"
                rel="noreferrer"
              >
                Open map <ArrowIcon diagonal />
              </a>
            </div>
          </div>
          <div className="visit-note">
            <span>Visits / tastings</span>
            <p>For current visit and tasting details, please call ahead.</p>
            <a href="tel:+27272132377" aria-label="Call to plan a visit">
              Plan your visit <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__main">
          <div className="footer-brand">
            <BrandMark />
            <p>
              Family-owned wines and a warm welcome in Vredendal, on South Africa’s
              Western Cape.
            </p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            {navigation.slice(1).map((item) => (
              <a key={item.id} href={`#${item.id}`}>{item.label}</a>
            ))}
          </div>
          <div className="footer-column footer-column--contact">
            <h2>Visit us</h2>
            <p>R363, Vredendal, 8160<br />Western Cape, South Africa</p>
            <a href="tel:+27272132377">027 213 2377</a>
            <p className="footer-hours">Monday–Saturday, 10:00–17:00<br />Sunday, closed</p>
          </div>
          <div className="footer-column footer-column--social">
            <h2>Stay in touch</h2>
            <p>Follow the Teubes story on social media.</p>
            <div className="footer-social-links">
              <a
                href="https://www.instagram.com/teubeswyne/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Teubes Family Wines on Instagram (opens in a new tab)"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/teubeswines"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Teubes Family Wines on Facebook (opens in a new tab)"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Teubes Family Wines</span>
          <span className="footer-location">Vredendal · Western Cape · South Africa</span>
          <div className="footer-legal">
            <button
              type="button"
              onClick={() => setNotice('The approved privacy policy will be published here once supplied.')}
            >
              Privacy policy
            </button>
            <button
              type="button"
              onClick={() => setNotice('The approved terms and conditions will be published here once supplied.')}
            >
              Terms &amp; conditions
            </button>
          </div>
        </div>
      </footer>

      <GalleryLightbox selectedImage={selectedImage} setSelectedImage={setSelectedImage} />
      <SiteNotice notice={notice} setNotice={setNotice} />
    </>
  )
}

export default App
