'use client';

import { FormEvent, useState } from 'react';

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '91XXXXXXXXXX';

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <path d="M24 4 5 42h9L24 22l10 20h9L24 4Z" fill="currentColor" />
        <path d="m17 35 7-13 7 13H17Z" fill="#DDE3E8" />
        <path d="M9 42h30l-5-7H14l-5 7Z" fill="#EAAA00" />
      </svg>
    </span>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow-mark" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function GraduationVisual() {
  return (
    <div className="hero-art" role="img" aria-label="A dimensional plum graduation cap floating above a metallic gold platform, surrounded by learning and achievement panels">
      <div className="art-grid" />
      <div className="art-ambient ambient-one" />
      <div className="art-ambient ambient-two" />
      <div className="art-halo art-halo-one" />
      <div className="art-halo art-halo-two" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-glow" />
      <div className="art-platform platform-back" />
      <div className="art-platform platform-front"><span>THE ELEVATE WAY</span></div>
      <div className="cap-wrap">
        <div className="cap-board"><span className="cap-board-shine" /></div>
        <div className="cap-base" />
        <div className="cap-button" />
        <div className="cap-tassel"><i /><b /></div>
      </div>
      <div className="orbit-chip chip-target"><span>◎</span><small>01 / FOCUS</small><b>Clear direction</b></div>
      <div className="orbit-chip chip-growth"><span>↗</span><small>02 / PROGRESS</small><b>Measure growth</b></div>
      <div className="orbit-chip chip-award"><span>✦</span><small>03 / OUTCOME</small><b>Own your progress</b></div>
      <div className="art-caption"><span className="caption-line" /> DREAM. PREPARE. ACHIEVE.</div>
      <div className="art-grain" />
    </div>
  );
}

const courses = [
  {
    number: '01',
    tag: 'ENGINEERING ENTRANCE',
    title: 'IIT JEE',
    description: 'Build rigorous concepts and problem-solving confidence for your engineering entrance journey.',
    icon: '⌬',
    tone: 'course-plum',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    number: '02',
    tag: 'MEDICAL ENTRANCE',
    title: 'NEET',
    description: 'Develop deep subject clarity with structured practice and a focused preparation plan.',
    icon: '＋',
    tone: 'course-gold',
    subjects: ['Physics', 'Chemistry', 'Biology'],
  },
  {
    number: '03',
    tag: 'EARLY PREPARATION',
    title: 'Foundation',
    description: 'Strengthen the fundamentals that help curious learners take on bigger challenges.',
    icon: '✳',
    tone: 'course-silver',
    subjects: ['Classes 6–10', 'Core concepts', 'Study habits'],
  },
];

const features = [
  { icon: '↗', title: 'Focused progress', text: 'A clear path for every learner' },
  { icon: '✦', title: 'Expert guidance', text: 'Support from experienced educators' },
  { icon: '◎', title: 'Personal plans', text: 'Learning shaped around your needs' },
  { icon: '▤', title: 'Useful resources', text: 'Structured material and practice' },
];

const faqs = [
  { question: 'Which programmes does Elevate Academy offer?',answer: "Elevate Academy offers specialised coaching for IIT JEE, NEET and Foundation programmes for students in Classes 6–10." },
  { question: 'How can I enquire about a programme?', answer: 'Use the enquiry form and select the programme you are interested in. The form prepares a WhatsApp message for the academy.' },
  { question: 'Can I speak with someone before choosing a programme?', answer: 'Yes. Submit an enquiry with “Not sure yet” selected, and the academy can help you understand the available options.' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  function handleEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const phone = String(form.get('phone') || '').trim();
    const interest = String(form.get('interest') || 'Not specified');
    const number = whatsappNumber.replace(/\D/g, '');

    if (number.length < 10 || number.includes('XXXXXXXXXX')) {
      setFormError('Enquiries are not connected yet. Add the academy WhatsApp number in .env.local to activate this form.');
      return;
    }

    const message = `Hello Elevate Academy, my name is ${name}. I would like to know more about ${interest}. My contact number is ${phone}.`;
    const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="top-note"><span className="note-dot" /> ADMISSIONS ENQUIRIES NOW OPEN <span className="note-separator">/</span> BUILD YOUR NEXT CHAPTER</div>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Elevate Academy home">
          <BrandMark />
          <span className="brand-lockup"><span className="brand-name">elevate<span>.</span></span><small>ACADEMY</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-controls="primary-navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#courses" onClick={closeMenu}>Programmes</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#why-elevate" onClick={closeMenu}>Why Elevate</a>
          <a href="#faqs" onClick={closeMenu}>FAQs</a>
        </nav>
        <a className="header-cta" href="#contact" onClick={closeMenu}>Enquire now <Arrow diagonal /></a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> LEARN WITH DIRECTION</div>
          <h1>Build the clarity.<br /><span>Earn the confidence.</span></h1>
          <p className="hero-description">
  Personalised coaching for IIT JEE, NEET and Foundation students, combining expert guidance, structured practice and individual attention.
</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#courses">Explore programmes <Arrow diagonal /></a>
            <a className="button button-secondary" href="#approach">How we teach <Arrow /></a>
          </div>
          <div className="hero-proof"><span className="proof-seal">✧</span><p><strong>A learning-first approach</strong><br />Build understanding before chasing outcomes.</p></div>
        </div>
        <GraduationVisual />
        <div className="hero-bottomline"><span>01 — A CLEARER WAY FORWARD</span><a href="#courses">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section className="feature-strip" id="approach" aria-label="The Elevate learning approach">
        {features.map((feature) => <div className="feature-item" key={feature.title}><span className="feature-icon">{feature.icon}</span><div><strong>{feature.title}</strong><small>{feature.text}</small></div></div>)}
      </section>

      <section className="courses-section section-shell" id="courses">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> FIND YOUR DIRECTION</div><h2>Programmes built<br />around <em>possibility.</em></h2></div>
          <p>Whether you are beginning your preparation or ready to go deeper, find a learning path that meets you where you are.</p>
        </div>
        <div className="course-grid">
          {courses.map((course) => <article className={`course-card ${course.tone}`} key={course.title}>
            <div className="course-top"><span className="course-number">{course.number} / 03</span><span className="course-symbol" aria-hidden="true">{course.icon}</span></div>
            <p className="course-tag">{course.tag}</p><h3>{course.title}</h3><p className="course-description">{course.description}</p>
            <div className="subject-list">{course.subjects.map((subject) => <span key={subject}>{subject}</span>)}</div>
            <a
  className="course-link"
  href="#contact"
  onClick={() => {
    const dropdown = document.querySelector<HTMLSelectElement>(
      'select[name="interest"]'
    );

    if (dropdown) {
      const option = Array.from(dropdown.options).find(
        (item) => item.text.trim() === course.title.trim()
      );

      if (option) dropdown.value = option.value;
    }
  }}
>
  Explore programme <Arrow diagonal />
</a>
            <div className="card-decoration" aria-hidden="true" />
          </article>)}
        </div>
      </section>

      <section className="approach-section section-shell" id="why-elevate">
        <div className="approach-visual" aria-label="Elevate's learning philosophy visual">
          <div className="approach-orbit orbit-a" /><div className="approach-orbit orbit-b" />
          <div className="approach-orb"><span>EA</span><i>✦</i></div>
          <div className="approach-label">CLARITY / CONSISTENCY / CONFIDENCE</div>
          <div className="approach-mini-card"><span>THE ELEVATE METHOD</span><b>Understand. Practise. Progress.</b></div>
        </div>
        <div className="approach-copy"><div className="eyebrow"><span className="eyebrow-line" /> THE ELEVATE APPROACH</div><h2>Less noise.<br /><em>More meaning.</em></h2><p>Good preparation is not about doing everything at once. It is about understanding what matters, building a consistent rhythm and having the right guidance along the way.</p><div className="approach-points"><div><b>01</b><span><strong>Understand deeply</strong><small>Build concepts that stay with you.</small></span></div><div><b>02</b><span><strong>Practise deliberately</strong><small>Turn learning into confident action.</small></span></div><div><b>03</b><span><strong>Keep moving forward</strong><small>Measure progress and keep improving.</small></span></div></div></div>
      </section>

      <section className="faq-section section-shell" id="faqs">
        <div className="section-heading faq-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</div><h2>Questions, <em>answered.</em></h2></div><p>A few details to help you take the next step with confidence.</p></div>
        <div className="faq-list">{faqs.map((faq, index) => <details className="faq-item" key={faq.question} open={index === 0}><summary><span>{faq.question}</span><i aria-hidden="true">+</i></summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-intro"><div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT STEP STARTS HERE</div><h2>Ready to take<br /><em>the next step?</em></h2><p>Tell us what you are preparing for. Our team can help you understand the programmes and find the right starting point.</p><div className="contact-note"><span>✦</span> A conversation can make the next step clearer.</div></div>
        <form className="enquiry-form" onSubmit={handleEnquiry}>
          <div className="form-heading"><span>ENQUIRY / 001</span><strong>Let&apos;s start a conversation.</strong></div>
          <label>Your name<input name="name" placeholder="Enter your full name" required minLength={2} autoComplete="name" /></label>
          <label>Phone number<input name="phone" type="tel" placeholder="10-digit mobile number" required minLength={10} maxLength={18} pattern="[0-9+() -]{10,18}" autoComplete="tel" /></label>
          <label>Interested in<select name="interest" defaultValue="" required><option value="" disabled>Select a programme</option><option>IIT JEE</option><option>NEET</option><option>Foundation</option><option>Not sure yet</option></select></label>
          <button className="button button-primary form-submit" type="submit">Send enquiry <Arrow diagonal /></button>
          {formError && <p className="form-feedback form-error" role="alert">{formError}</p>}
          {submitted && <p className="form-feedback" role="status">Your WhatsApp enquiry has been prepared. Thank you for reaching out.</p>}
          <small className="form-privacy">Your details are used only to respond to your enquiry.</small>
        </form>
      </section>

      <footer className="site-footer"><a href="#home" className="brand footer-brand"><BrandMark /><span className="brand-lockup"><span className="brand-name">elevate<span>.</span></span><small>ACADEMY</small></span></a><p>Prepare with purpose. Achieve with confidence.</p><span>© {new Date().getFullYear()} Elevate Academy. Demo concept website.</span></footer>
    </main>
  );
}
