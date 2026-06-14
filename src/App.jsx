import { useEffect, useMemo, useState } from 'react'
import './App.css'
import businessPreview from './assets/pieter-joki-academic-partner.png'
import profilePhoto from './assets/fotowill.png'

const profile = {
  name: 'Williem Pieterson Junior',
  headline: 'IT Operations • Software Development • Technology Education',
  location: 'DKI Jakarta, Indonesia',
  email: 'pietersonwill9@gmail.com',
  phone: '+62 877-6592-8173',
  linkedin: 'https://www.linkedin.com/in/liempy',
  github: 'https://www.github.com/liemqt77',
  businessWebsite: 'https://websitepieter.vercel.app/',
  businessName: 'Pieter Joki',
  businessDescription: 'Professional academic and digital support service',
  motto: 'If the scope and budget align, I’m ready to make it happen.'
}

const navItems = [
  { label: 'Home', href: '#home', icon: '⌂' },
  { label: 'Expertise', href: '#expertise', icon: '✦' },
  { label: 'Experience', href: '#experience', icon: '◷' },
  { label: 'Projects', href: '#projects', icon: '▣' },
  { label: 'Skills', href: '#skills', icon: '⚙' },
  { label: 'Personal', href: '#personal', icon: '♡' },
  { label: 'Contact', href: '#contact', icon: '✉' }
]

const expertise = [
  {
    number: '01',
    icon: '🛠️',
    title: 'IT Operations & ERP',
    text: 'Managing digital operations, Odoo ERP, vendor coordination, infrastructure, software maintenance, and hardware support.'
  },
  {
    number: '02',
    icon: '💻',
    title: 'Web & App Development',
    text: 'Developing websites, dashboards, transaction systems, Android applications, and business tools using modern technologies.'
  },
  {
    number: '03',
    icon: '🎓',
    title: 'Technology Education',
    text: 'Teaching programming, informatics, robotics logic, AI fundamentals, game development, and data science foundations.'
  }
]

const experiences = [
  {
    role: 'IT Operational Manager',
    company: 'Lightrees Group',
    period: 'Nov 2025 — Apr 2026',
    tags: ['Odoo ERP', 'IT Infrastructure', 'Vendor Management'],
    points: [
      'Managed Odoo ERP systems for operational and business processes.',
      'Developed attendance management applications integrated with Odoo.',
      'Maintained company websites and coordinated IT vendor services.',
      'Handled network configuration, software maintenance, and hardware management.'
    ]
  },
  {
    role: 'Advance Teacher',
    company: 'PT. Edu Teknologi Anugerah — Koding Next',
    period: 'Feb 2024 — Nov 2025',
    tags: ['Teaching', 'Python', 'AI Basics'],
    points: [
      'Taught informatics, software, hardware, basic networking, and emerging technologies.',
      'Guided student game projects using Roblox Studio and Lua.',
      'Introduced AI, machine learning, data science, TensorFlow, OpenCV, Pandas, and Matplotlib.'
    ]
  },
  {
    role: 'Freelance Developer',
    company: 'DBSolution',
    period: 'Mar 2023 — Present',
    tags: ['Web Development', 'Android', 'Database'],
    points: [
      'Built e-commerce, booking, fuel transaction, cashier, and internal business systems.',
      'Developed Android applications using Kotlin, Java, Dart, MongoDB, and Supabase.',
      'Created desktop applications using Visual Basic 6.0 and Microsoft Access.'
    ]
  },
  {
    role: 'IT Staff & Project Supervisor',
    company: 'Cendana Residence',
    period: 'Oct 2021 — Mar 2022',
    tags: ['IT Support', 'Social Media', 'Database'],
    points: [
      'Resolved software-related issues and provided daily IT support.',
      'Managed transaction data, internal websites, databases, and digital promotional assets.',
      'Supervised project operations to support smooth on-site execution.'
    ]
  }
]

const projects = [
  {
    title: 'Odoo Attendance Management',
    category: 'ERP Integration',
    description: 'Attendance management application integrated with Odoo ERP to support operational reporting.',
    stack: ['Odoo', 'Web App', 'Database']
  },
  {
    title: 'Fuel Transaction System',
    category: 'Business System',
    description: 'A web-based system for ship fuel transactions using PHP, HTML, CSS, JavaScript, and MySQL.',
    stack: ['PHP', 'JavaScript', 'MySQL']
  },
  {
    title: 'Event Hall Booking System',
    category: 'Reservation Platform',
    description: 'Booking platform for managing hall reservations, schedules, and transaction records.',
    stack: ['PHP', 'CSS', 'MySQL']
  },
  {
    title: 'Bible Application',
    category: 'Mobile Application',
    description: 'Android application with Bible notes and motivational content.',
    stack: ['Kotlin', 'Java', 'MongoDB']
  },
  {
    title: 'GBI Lebakwangi ONE App',
    category: 'Community App',
    description: 'Mobile application built to support church and community digital activities.',
    stack: ['Dart', 'Supabase']
  },
  {
    title: 'Cashier Website',
    category: 'POS System',
    description: 'Cashier web application for transaction management and daily business operations.',
    stack: ['Python', 'Flask']
  }
]

const skillGroups = [
  {
    title: 'Programming',
    icon: '⌘',
    items: ['React.js', 'Node.js', 'JavaScript', 'Python', 'PHP', 'Kotlin', 'Java', 'Dart', 'Flutter', 'Lua', 'C/C++']
  },
  {
    title: 'Database & Systems',
    icon: '▦',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Server', 'Microsoft Access', 'Supabase', 'Odoo ERP']
  },
  {
    title: 'Tools',
    icon: '✺',
    items: ['WordPress', 'Canva', 'Xendit', 'Kommo AI', 'Google Workspace', 'Microsoft Office', 'SPSS', 'ArcGIS']
  }
]

const exploreCards = [
  {
    icon: '🚀',
    title: 'See real projects',
    text: 'Browse systems, websites, mobile apps, and operational tools I have worked on.',
    href: '#projects'
  },
  {
    icon: '🏢',
    title: 'Visit my business',
    text: 'Open Pieter Joki as my professional academic and digital support service.',
    href: profile.businessWebsite,
    external: true
  },
  {
    icon: '☕',
    title: 'Know my personal side',
    text: 'A short look at my hobbies, interests, and the things that keep me curious.',
    href: '#personal'
  }
]

const hobbies = [
  {
    icon: '🏍️',
    title: 'Motorcycle Riding',
    text: 'Enjoying rides as a way to refresh ideas, explore places, and keep a balanced lifestyle.'
  },
  {
    icon: '🧭',
    title: 'Traveling',
    text: 'Finding new environments, observing people, and collecting fresh perspectives from different places.'
  },
  {
    icon: '📚',
    title: 'Reading Books',
    text: 'Reading books to expand knowledge, improve communication, and build sharper problem-solving habits.'
  }
]

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16.04 3.2A12.72 12.72 0 0 0 5.16 22.5L3.6 28.8l6.43-1.5A12.72 12.72 0 1 0 16.04 3.2Zm0 22.94c-2.03 0-3.92-.6-5.5-1.65l-.4-.25-3.82.9.92-3.72-.27-.42a10.22 10.22 0 1 1 9.07 5.14Zm5.78-7.66c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.52-.16-.74.16-.22.32-.85 1.05-1.04 1.27-.2.22-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.6-1.92-1.8-2.24-.18-.32-.02-.5.14-.65.14-.14.32-.38.48-.57.16-.2.22-.32.32-.54.1-.22.05-.4-.03-.57-.08-.16-.74-1.78-1.02-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.12-1.14 2.72s1.17 3.15 1.33 3.37c.16.22 2.3 3.5 5.57 4.92.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  const year = useMemo(() => new Date().getFullYear(), [])
  const whatsappLink = useMemo(() => {
    const phoneNumber = profile.phone.replace(/\D/g, '')
    const message = encodeURIComponent(
      `Halo ${profile.businessName}, saya melihat website portfolio Williem dan ingin bertanya tentang layanan yang tersedia.`
    )

    return `https://wa.me/${phoneNumber}?text=${message}`
  }, [])

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.16 }
    )

    revealElements.forEach(element => revealObserver.observe(element))

    const sections = document.querySelectorAll('section[id]')
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sections.forEach(section => sectionObserver.observe(section))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  function handleHeroMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setMousePosition({ x, y })
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <main className="siteShell">
      <div className="backgroundAurora" aria-hidden="true" />

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Go to home">
          <span className="brandMark">WJ</span>
          <span>{profile.name}</span>
        </a>

        <button
          className="menuButton"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(current => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'navLinks open' : 'navLinks'} aria-label="Primary navigation">
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={activeSection === item.href.replace('#', '') ? 'active' : ''}
            >
              <span className="navIcon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </header>

      <section
        id="home"
        className="hero"
        onMouseMove={handleHeroMouseMove}
        style={{
          '--mouse-x': `${mousePosition.x}%`,
          '--mouse-y': `${mousePosition.y}%`
        }}
      >
        <div className="heroContent" data-reveal>
          <p className="eyebrow">Personal Portfolio • Digital Solution Specialist</p>
          <div className="heroMotto" aria-label="Personal motto">
            <span>Motto</span>
            <strong>{profile.motto}</strong>
          </div>
          <h1>
            Hi, I’m Williem Pieterson Junior.
          </h1>
          <p className="heroDescription">
            Informatics Engineering graduate with hands-on experience in IT support,
            software development, ERP systems, database management, web development,
            Android application development, and technology education.
          </p>

          <div className="heroActions">
            <a className="button primary" href="#projects">Explore Portfolio</a>
            <a className="button ghost" href={`mailto:${profile.email}`}>Start Collaboration</a>
            <a className="button subtle" href={profile.businessWebsite} target="_blank" rel="noreferrer">
              Pieter Joki Website
            </a>
          </div>

          <div className="metricStrip" aria-label="Professional highlights">
            <div>
              <strong>3+</strong>
              <span>Years Experience</span>
            </div>
            <div>
              <strong>15+</strong>
              <span>Digital Projects</span>
            </div>
            <div>
              <strong>ERP</strong>
              <span>Odoo Support</span>
            </div>
          </div>

          <div className="heroExploreRibbon" aria-label="Explore portfolio shortcuts">
            <a href="#projects">
              <span>01</span>
              <strong>Projects</strong>
              <small>Real digital works</small>
            </a>
            <a href={profile.businessWebsite} target="_blank" rel="noreferrer">
              <span>02</span>
              <strong>Pieter Joki</strong>
              <small>My business service</small>
            </a>
            <a href="#personal">
              <span>03</span>
              <strong>Personal Side</strong>
              <small>Riding, travel, books</small>
            </a>
          </div>

          <a className="scrollCue" href="#expertise" aria-label="Scroll to expertise section">
            <span>Scroll to explore</span>
            <i aria-hidden="true">↓</i>
          </a>
        </div>

        <aside className="heroShowcase" data-reveal>
          <div className="showcaseGlow" aria-hidden="true" />

          <div className="profilePanel">
            <img className="profilePhoto" src={profilePhoto} alt="Williem Pieterson Junior" />
            <p>Professional Portfolio</p>
            <h2>{profile.name}</h2>
            <span>{profile.headline}</span>
          </div>

          <a className="academicReferenceCard" href={profile.businessWebsite} target="_blank" rel="noreferrer">
            <img src={businessPreview} alt="Pieter Joki business website preview" />
            <div>
              <span>My Business</span>
              <strong>{profile.businessName}</strong>
              <small>{profile.businessDescription}</small>
            </div>
          </a>

        </aside>
      </section>

      <section className="exploreSection" aria-label="Explore website highlights">
        <div className="exploreGrid">
          {exploreCards.map(card => (
            <a
              className="exploreCard magneticCard"
              href={card.href}
              key={card.title}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noreferrer' : undefined}
              data-reveal
            >
              <span className="exploreIcon" aria-hidden="true">{card.icon}</span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="expertise" className="section">
        <div className="sectionHeader" data-reveal>
          <p className="eyebrow">Expertise</p>
          <h2>Practical technical capability with a clean professional delivery.</h2>
          <p>
            Focused on transforming operational needs into reliable digital tools,
            learning experiences, and maintainable systems.
          </p>
        </div>

        <div className="expertiseGrid">
          {expertise.map(item => (
            <article className="expertiseCard magneticCard" key={item.number} data-reveal>
              <span>{item.number}</span>
              <div className="cardIcon" aria-hidden="true">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <div className="sectionHeader" data-reveal>
          <p className="eyebrow">Experience</p>
          <h2>Professional journey across IT support, operations, software, and education.</h2>
        </div>

        <div className="timeline">
          {experiences.map((experience, index) => (
            <article className="timelineItem" key={experience.role} data-reveal>
              <div className="timelineMarker">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="timelineCard">
                <div className="timelineTop">
                  <div>
                    <h3>{experience.role}</h3>
                    <p>{experience.company}</p>
                  </div>
                  <span className="period">{experience.period}</span>
                </div>

                <div className="tagList">
                  {experience.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>

                <ul>
                  {experience.points.map(point => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="sectionHeader" data-reveal>
          <p className="eyebrow">Portfolio</p>
          <h2>Selected projects designed for real operational needs.</h2>
        </div>

        <div className="projectGrid">
          {projects.map((project, index) => (
            <article className="projectCard magneticCard" key={project.title} data-reveal>
              <div className="projectIndex">{String(index + 1).padStart(2, '0')}</div>
              <p className="projectCategory">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="stackList">
                {project.stack.map(stack => <span key={stack}>{stack}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section splitSection">
        <div className="sectionHeader stickyHeader" data-reveal>
          <p className="eyebrow">Skills</p>
          <h2>Technical stack that supports full digital delivery.</h2>
          <p>
            From front-end and mobile development to database management, ERP tools,
            teaching platforms, and digital productivity systems.
          </p>
        </div>

        <div className="skillGroups">
          {skillGroups.map(group => (
            <article className="skillCard" key={group.title} data-reveal>
              <h3><span aria-hidden="true">{group.icon}</span>{group.title}</h3>
              <div>
                {group.items.map(skill => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="personal" className="section personalSection">
        <div className="sectionHeader" data-reveal>
          <p className="eyebrow">Personal Side</p>
          <h2>A friendly side behind the technical work.</h2>
          <p>
            I believe good digital work is not only about code and systems, but also curiosity,
            discipline, communication, and a balanced personal perspective.
          </p>
        </div>

        <div className="hobbyGrid">
          {hobbies.map(hobby => (
            <article className="hobbyCard magneticCard" key={hobby.title} data-reveal>
              <span className="hobbyIcon" aria-hidden="true">{hobby.icon}</span>
              <h3>{hobby.title}</h3>
              <p>{hobby.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section credentialSection">
        <article className="credentialCard" data-reveal>
          <p className="eyebrow">Education</p>
          <h2>Bachelor of Informatics Engineering</h2>
          <p>STIKOM Uyelindo Kupang • Apr 2018 — Mar 2023</p>
        </article>

        <article className="credentialCard businessCard" data-reveal>
          <p className="eyebrow">My Business</p>
          <h2>{profile.businessName}</h2>
          <p>
            My professional business website for academic support, digital assistance,
            consultation, and structured project delivery.
          </p>
          <div className="businessActions">
            <a href={profile.businessWebsite} target="_blank" rel="noreferrer">
              Visit Website
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              Chat WhatsApp
            </a>
          </div>
        </article>
      </section>

      <section id="contact" className="contactSection" data-reveal>
        <div className="contactPanel">
          <p className="eyebrow">Contact</p>
          <h2>Let’s build something refined, useful, and dependable.</h2>
          <p>
            Available for IT support, website development, ERP support, application development,
            academic technology projects, and professional collaboration.
          </p>

          <div className="contactGrid">
            <a href={`mailto:${profile.email}`}>
              <span>Email</span>
              <strong>{profile.email}</strong>
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              <span>WhatsApp</span>
              <strong>{profile.phone}</strong>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/liempy</strong>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>github.com/liemqt77</strong>
            </a>
            <a href={profile.businessWebsite} target="_blank" rel="noreferrer">
              <span>My Business</span>
              <strong>{profile.businessName}</strong>
            </a>
          </div>
        </div>
      </section>

      <a
        className="whatsappFloat"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Pieter Joki on WhatsApp"
      >
        <span className="whatsappPulse" aria-hidden="true" />
        <span className="whatsappCopy">
          <small>Need help?</small>
          <strong>Chat WhatsApp</strong>
        </span>
        <span className="whatsappIconWrap"><WhatsAppIcon /></span>
      </a>

      <footer className="footer">
        <span>© {year} {profile.name}</span>
        <a href="#home">Back to top</a>
      </footer>
    </main>
  )
}

export default App
