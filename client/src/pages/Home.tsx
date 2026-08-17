/**
 * JWTV Ceremonial Editorial design system:
 * midnight ink, parchment, Ember Orange; a welcoming processional layout
 * with Cormorant Garamond display type, DM Sans body type, and real congregation imagery.
 */
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  HeartHandshake,
  MapPin,
  Menu,
  Phone,
  Play,
  Quote,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";

const assets = {
  waymark: "/manus-storage/jwtvc-waymark_b655620e.png",
  emberPath: "/manus-storage/jwtvc-ember-path_7815bbe2.png",
  heroAbstract: "/manus-storage/jwtvc-hero-abstract_0024f16a.jpg",
  gatheringArt: "/manus-storage/jwtvc-gathering-art_eeffeec6.jpg",
  worshipJoy: "/manus-storage/worship-joy_f5f01fb2.jpeg",
  worshipPrayer: "/manus-storage/worship-prayer_e05c2532.jpeg",
  worshipGathering: "/manus-storage/worship-gathering_8b8648af.jpeg",
  pastors: "/manus-storage/pastors-richard-harriet_9a8675d0.jpeg",
  conference: "/manus-storage/mirror-conference_6974c5fa.png",
};

const navItems = [
  ["Our Church", "#our-church"],
  ["Gather", "#gather"],
  ["Leadership", "#leadership"],
  ["Conference", "#conference"],
];

function SectionMark({ label }: { label: string }) {
  return (
    <div className="section-mark">
      <span className="section-mark__rule" />
      <span className="section-mark__dot" />
      <span>{label}</span>
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f0e4] text-[#171a28]">
      <header className="site-header">
        <a href="#top" className="brand" aria-label="JWTV Church home">
          <img src={assets.waymark} alt="" className="brand__mark" />
          <span className="brand__type">
            <strong>JWTV</strong>
            <small>Victory Church</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        <a href="#visit" className="header-action">
          Plan a visit <ArrowUpRight size={16} strokeWidth={1.8} />
        </a>

        <button
          className="menu-toggle"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`mobile-menu ${isMenuOpen ? "mobile-menu--open" : ""}`}>
          <div className="mobile-menu__inner">
            {navItems.map(([label, href], index) => (
              <a key={label} href={href} onClick={closeMenu} style={{ transitionDelay: `${index * 40}ms` }}>
                <span>0{index + 1}</span>
                {label}
                <ChevronRight size={20} />
              </a>
            ))}
            <a className="mobile-menu__visit" href="#visit" onClick={closeMenu}>
              Plan your visit <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div
            className="hero-abstract"
            style={{ backgroundImage: `url(${assets.heroAbstract})` }}
            aria-hidden="true"
          />
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-intro reveal-up">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow__ring" /> Kampala, Uganda
              </div>
              <h1>
                A place to <em>know</em> Jesus, worship freely, and find your people.
              </h1>
              <p>
                Jesus Is the Way, the Truth, and Life Victory Church is a community gathered around the Word,
                prayer, and the transforming presence of God.
              </p>
              <div className="hero-actions">
                <a href="#visit" className="button button--ember">
                  Join us this Sunday <ArrowUpRight size={18} />
                </a>
                <a href="#our-church" className="text-link text-link--light">
                  Discover our story <ArrowDown size={16} />
                </a>
              </div>
            </div>

            <div className="hero-photo-wrap reveal-photo">
              <div className="hero-photo__halo" aria-hidden="true" />
              <img className="hero-photo" src={assets.worshipJoy} alt="Members of JWTV Church worshipping together" />
              <div className="hero-photo__caption">
                <span>Worship is our response</span>
                <span className="caption-dot" />
                <span>Every gathering</span>
              </div>
            </div>
          </div>
          <a className="hero-scroll" href="#our-church" aria-label="Scroll to learn about JWTV Church">
            <span>Scroll to enter</span>
            <ArrowDown size={18} />
          </a>
        </section>

        <section id="our-church" className="intro-section section-shell">
          <div className="intro-aside">
            <SectionMark label="A Church for the journey" />
            <div className="intro-aside__icon"><Sparkles size={23} strokeWidth={1.5} /></div>
          </div>
          <div className="intro-copy">
            <p className="lede">
              We believe every person is invited into a living relationship with Christ. Here, faith is shared in
              <em> worship, truth, and practical love.</em>
            </p>
            <div className="intro-foot">
              <p>
                Whether you are taking a first step, returning to faith, or looking for a church family, there is room
                for you at JWTV.
              </p>
              <a href="#gather" className="text-link">
                Experience community <ArrowDown size={16} />
              </a>
            </div>
          </div>
        </section>

        <section id="gather" className="rhythm-section">
          <div className="rhythm-top section-shell">
            <div>
              <SectionMark label="The rhythm of our house" />
              <h2>Come close.<br /><em>Grow deep.</em></h2>
            </div>
            <p>
              A simple rhythm shapes our life together: we gather in worship, build one another in the Word, and carry
              the love of Jesus into our neighbourhoods.
            </p>
          </div>

          <div className="rhythm-rail section-shell">
            <article className="rhythm-card rhythm-card--ink">
              <span className="rhythm-card__number">01</span>
              <HeartHandshake size={26} strokeWidth={1.4} />
              <h3>Worship together</h3>
              <p>Joyful praise, expectant prayer, and space for the presence of God.</p>
              <a href="#visit" aria-label="Plan your Sunday visit"><ArrowUpRight size={19} /></a>
            </article>
            <article className="rhythm-card rhythm-card--image">
              <img src={assets.worshipPrayer} alt="A moment of prayer during worship at JWTV Church" />
              <div className="image-shade" />
              <div className="rhythm-card__image-copy">
                <span>Every Sunday</span>
                <h3>There is a seat<br />for you.</h3>
              </div>
            </article>
            <article className="rhythm-card rhythm-card--paper">
              <span className="rhythm-card__number">02</span>
              <UsersRound size={26} strokeWidth={1.4} />
              <h3>Walk in community</h3>
              <p>Encouragement, discipleship, and real people walking life out together.</p>
              <a href="#leadership" aria-label="Meet the leadership"><ArrowUpRight size={19} /></a>
            </article>
          </div>
        </section>

        <section id="leadership" className="leaders-section">
          <div className="leaders-accent" aria-hidden="true">
            <img src={assets.emberPath} alt="" />
          </div>
          <div className="leaders-layout section-shell">
            <div className="leaders-image-wrap">
              <div className="leaders-image-frame">
                <img src={assets.pastors} alt="Pastor Richard and Harriet Ssozi Mukisa" />
              </div>
              <div className="leader-name-plate">
                <span>Our hosts</span>
                <strong>Pastor Richard &amp;<br />Harriet Ssozi Mukisa</strong>
              </div>
            </div>
            <div className="leaders-copy">
              <SectionMark label="Pastoral leadership" />
              <Quote className="quote-mark" size={45} strokeWidth={1.2} />
              <h2>“We long to see every life find its <em>victory</em> in Jesus.”</h2>
              <p>
                Our leadership is committed to teaching the Scriptures faithfully, raising people in prayer, and
                cultivating a church family marked by compassion and courage.
              </p>
              <a href="#visit" className="text-link">
                Meet us in person <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="gallery-section">
          <div className="gallery-heading section-shell">
            <SectionMark label="In the room" />
            <h2>Faith has a<br /><em>living sound.</em></h2>
            <p>Moments from a congregation that comes ready to seek God together.</p>
          </div>
          <div className="gallery-strip">
            <figure className="gallery-figure gallery-figure--one">
              <img src={assets.worshipGathering} alt="Church community worshipping at JWTV" />
              <figcaption>Gathered in praise</figcaption>
            </figure>
            <figure className="gallery-figure gallery-figure--two">
              <img src={assets.gatheringArt} alt="A warm artistic representation of joyful worship" />
              <figcaption>One house, many stories</figcaption>
            </figure>
            <div className="gallery-callout">
              <Play size={17} fill="currentColor" />
              <span>Make room<br />for worship.</span>
            </div>
          </div>
        </section>

        <section id="conference" className="conference-section">
          <div className="conference-layout section-shell">
            <div className="conference-copy">
              <SectionMark label="Save the date" />
              <div className="conference-title-line">
                <span className="conference-title-line__year">2026</span>
                <h2>8<sup>th</sup> Mirror<br /><em>Conference</em></h2>
              </div>
              <p className="conference-blurb">
                Three days set apart to examine the way you are in Christ, go deeper in the Word, and meet God together.
              </p>
              <div className="conference-details">
                <div><CalendarDays size={18} /><span><strong>27–29 August</strong><small>Thursday to Saturday</small></span></div>
                <div><Clock3 size={18} /><span><strong>9 AM – 5 PM</strong><small>Daily sessions</small></span></div>
              </div>
              <a href="#visit" className="button button--dark">
                Plan to attend <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="poster-wrap">
              <div className="poster-glow" />
              <img src={assets.conference} alt="8th Mirror Conference poster, 27th to 29th August 2026" />
              <span className="poster-note">JWTV Church<br />Kawempe Lugoba</span>
            </div>
          </div>
        </section>

        <section id="visit" className="visit-section">
          <div className="visit-panel section-shell">
            <div className="visit-panel__copy">
              <SectionMark label="Your place is waiting" />
              <h2>Let’s worship<br /><em>together.</em></h2>
              <p>Bring your questions, bring your hope, and come exactly as you are.</p>
            </div>
            <div className="visit-panel__info">
              <div className="visit-info-row">
                <MapPin size={21} strokeWidth={1.5} />
                <p><strong>Find us in Kawempe Lugoba</strong><span>Business Centre Road, after Nezer Motel</span></p>
              </div>
              <div className="visit-info-row">
                <Phone size={21} strokeWidth={1.5} />
                <p><strong>Call or WhatsApp us</strong><a href="tel:+256775360707">+256 775 360 707</a></p>
              </div>
              <a href="tel:+256775360707" className="button button--ember button--wide">
                Call the church office <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-top">
          <a href="#top" className="footer-brand">
            <img src={assets.waymark} alt="" />
            <span>Jesus Is the Way, the Truth, and Life<br /><strong>Victory Church</strong></span>
          </a>
          <p>Jesus is the way, the truth, and the life.<br />John 14:6</p>
          <a href="#top" className="footer-top-link">Back to top <ArrowUpRight size={16} /></a>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} JWTV Church</span>
          <span>Made to gather, grow and go.</span>
        </div>
      </footer>
    </div>
  );
}
