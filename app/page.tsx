"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, Facebook, Play, Sparkles, Camera, Heart, CalendarDays, Check } from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90",
  wedding: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1100&q=85",
  engagement: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85",
  birthday: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85",
  decor: "https://images.unsplash.com/photo-1507504031003-b417219a0dfc?auto=format&fit=crop&w=1000&q=85",
  couple: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
};

const services = [
  { no: "01", title: "Wedding stories", desc: "A celebration of your forever, thoughtfully planned and beautifully remembered.", icon: Heart, image: photos.wedding },
  { no: "02", title: "Engagements", desc: "The beginning of your next chapter, captured with feeling and intention.", icon: Sparkles, image: photos.engagement },
  { no: "03", title: "Birthdays & soirées", desc: "Personal, joyful gatherings with details your guests will remember.", icon: CalendarDays, image: photos.birthday },
  { no: "04", title: "Photography & films", desc: "Honest moments, artful portraits and films made to revisit for a lifetime.", icon: Camera, image: photos.couple },
];

const work = [
  { title: "A golden hour kind of love", type: "Wedding · 2025", image: photos.couple, cls: "work-tall" },
  { title: "The beginning of always", type: "Engagement · 2025", image: photos.engagement, cls: "work-short" },
  { title: "A night to remember", type: "Celebration · 2025", image: photos.birthday, cls: "work-short" },
  { title: "The art of gathering", type: "Wedding design · 2025", image: photos.decor, cls: "work-tall" },
];

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: .75, ease: [0.22, 1, 0.36, 1] } } };

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const closeMenu = () => setMenuOpen(false);
  const nav = ["Services", "Our work", "Our approach", "Contact"];

  return (
    <main>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Flawlez home">
          <Image src="/flawlez-logo.png" alt="FLAWLEZ — Adding memories to life" width={210} height={95} priority />
        </a>
        <nav className="desktop-nav">
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</a>)}
        </nav>
        <a className="nav-cta" href="#contact">Let's create <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          {nav.map((item) => <a key={item} onClick={closeMenu} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}<ArrowUpRight size={18}/></a>)}
          <a className="mobile-menu-cta" onClick={closeMenu} href="#contact">Start a conversation <ArrowRight size={18}/></a>
        </motion.div>}
      </AnimatePresence>

      <section className="hero" id="top">
        <div className="hero-image" style={{ backgroundImage: `url(${photos.hero})` }} />
        <div className="hero-shade" />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .16, delayChildren: .2 } } }}>
          <motion.p className="eyebrow light" variants={fadeUp}><span /> EVENTS · PHOTOGRAPHY · FILMS</motion.p>
          <motion.h1 variants={fadeUp}>The feeling<br/>is <em>everything.</em></motion.h1>
          <motion.p className="hero-sub" variants={fadeUp}>We create celebrations worth remembering<br className="desktop-only"/> and preserve the moments that make them yours.</motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <a className="button button-light" href="#contact">Plan your moment <ArrowUpRight size={16}/></a>
            <a className="play-link" href="#our-work"><span><Play size={12} fill="currentColor"/></span> Explore our work</a>
          </motion.div>
        </motion.div>
        <div className="hero-bottom"><span>MADE WITH MEANING. REMEMBERED FOREVER.</span><a href="#services">SCROLL TO DISCOVER <ArrowDown size={13}/></a></div>
        <div className="hero-index">01 <i /> 04</div>
      </section>

      <section className="intro section-pad">
        <motion.div className="intro-kicker" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <span className="eyebrow"><span/> A LITTLE ABOUT US</span>
          <span className="intro-number">01 / THE EXPERIENCE</span>
        </motion.div>
        <motion.div className="intro-content" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={fadeUp}>
          <h2>Some days deserve<br/>to feel <em>like forever.</em></h2>
          <div className="intro-text"><p>At FLAWLEZ, we believe the best celebrations aren't simply seen. They're felt. From the first idea to the final photograph, we bring people, details and moments together with care.</p><a className="text-link" href="#our-approach">Discover our approach <ArrowUpRight size={16}/></a></div>
        </motion.div>
        <div className="intro-stamp"><span>F</span><small>THE FLAWLEZ<br/>PROMISE</small></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading">
          <div><span className="eyebrow"><span/> WHAT WE DO</span><h2>Made for your<br/><em>kind of magic.</em></h2></div>
          <p>Big milestones, intimate gatherings or the in-between moments. We make room for every kind of celebration.</p>
        </div>
        <div className="service-grid">
          {services.map((service, i) => <motion.a href="#contact" className="service-card" key={service.no} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp} transition={{ delay: i * .08 }}>
            <div className="service-photo"><Image src={service.image} alt={service.title} fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="service-arrow"><ArrowUpRight size={19}/></span></div>
            <div className="service-meta"><span>{service.no} / 04</span><service.icon size={18}/></div>
            <h3>{service.title}</h3><p>{service.desc}</p>
          </motion.a>)}
        </div>
      </section>

      <section className="statement">
        <div className="statement-image" style={{ backgroundImage: `url(${photos.hero})` }} />
        <div className="statement-overlay"/>
        <motion.div className="statement-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <span className="eyebrow light"><span/> THE FLAWLEZ WAY</span>
          <h2>Not just an event.<br/><em>Your story, beautifully told.</em></h2>
          <p>Thoughtful planning. A calm presence. An eye for the little things. The result is an experience that feels unmistakably yours.</p>
          <a className="button button-outline" href="#our-approach">How we make it happen <ArrowUpRight size={16}/></a>
        </motion.div>
      </section>

      <section className="portfolio section-pad" id="our-work">
        <div className="section-heading portfolio-heading">
          <div><span className="eyebrow"><span/> THE MOMENTS WE KEEP</span><h2>A glimpse of<br/><em>the magic.</em></h2></div>
          <a className="text-link" href="#contact">Create something together <ArrowUpRight size={16}/></a>
        </div>
        <div className="work-grid">
          {work.map((item, i) => <motion.a className={`work-card ${item.cls}`} href="#contact" key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7, delay: i * .08 }}>
            <div className="work-photo"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 100vw, 50vw"/><span><ArrowUpRight size={20}/></span></div>
            <div className="work-caption"><div><h3>{item.title}</h3><p>{item.type}</p></div><span>0{i+1}</span></div>
          </motion.a>)}
        </div>
      </section>

      <section className="approach section-pad" id="our-approach">
        <div className="approach-title"><span className="eyebrow"><span/> SIMPLE, THOUGHTFUL, PERSONAL</span><h2>From first hello<br/>to <em>forever.</em></h2><p>Every detail has a place. Every story has its own rhythm. Here's how we bring yours to life.</p></div>
        <div className="steps">
          {[["01","We listen","Your ideas, your people, your vision. It all starts with a conversation."],["02","We imagine","We shape the details into a thoughtful plan that feels like you."],["03","We bring it to life","We take care of the moving pieces, so you can be right there in the moment."],["04","You relive it","The photographs and films bring you back to how it all felt."]].map((step, i) => <motion.div className="step" key={step[0]} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i*.1 }}><span>{step[0]}</span><div><h3>{step[1]}</h3><p>{step[2]}</p></div><Check size={17}/></motion.div>)}
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-mark">“</span>
        <motion.blockquote initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>The best moments aren't perfect.<br/><em>They're perfectly yours.</em></motion.blockquote>
        <span className="quote-credit">THE FLAWLEZ PHILOSOPHY</span>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-left"><span className="eyebrow light"><span/> YOUR STORY STARTS HERE</span><h2>Let's make<br/><em>it unforgettable.</em></h2><p>Tell us a little about what you're dreaming up. We'd love to hear every detail.</p>
          <div className="contact-details"><span>HAVE A QUICK QUESTION?</span><a href="mailto:Flawlezevents6@gmail.com">Flawlezevents6@gmail.com<ArrowUpRight size={15}/></a><span>FOLLOW ALONG</span><div className="socials"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Facebook"><Facebook/></a></div></div>
        </div>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="form-heading"><span>01 —  LET'S CONNECT</span><p>We'll be in touch personally.</p></div>
          {sent ? <div className="success-state"><span><Check size={24}/></span><h3>Thank you for saying hello.</h3><p>Your enquiry is ready. Connect this form to your email or CRM to receive submissions.</p><button type="button" onClick={() => setSent(false)}>Send another enquiry</button></div> : <>
            <label>Your name<input required placeholder="What should we call you?"/></label>
            <label>Email address<input type="email" required placeholder="you@example.com"/></label>
            <div className="form-row"><label>What are you planning?<select defaultValue=""><option value="" disabled>Select an event</option><option>Wedding</option><option>Engagement</option><option>Birthday</option><option>Photography / Film</option><option>Something else</option></select></label><label>Event date<input type="date"/></label></div>
            <label>Tell us about it<textarea rows={3} placeholder="The ideas, the little details, the big dreams..."/></label>
            <button className="button button-dark" type="submit">Send your enquiry <ArrowUpRight size={16}/></button>
            <small className="form-note">By submitting, you agree to be contacted about your enquiry.</small>
          </>}
        </form>
      </section>

      <footer className="footer">
        <div className="footer-top"><a href="#top"><Image src="/flawlez-logo.png" alt="FLAWLEZ" width={180} height={82}/></a><p>Adding memories to life.<br/>One beautiful moment at a time.</p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={15}/></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} FLAWLEZ. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION <i>✳</i></span><span>EVENTS · PHOTOGRAPHY · FILMS</span></div>
      </footer>
    </main>
  );
}
