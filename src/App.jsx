import { useEffect, useMemo, useState } from 'react'
import './App.css'
import academicLogo from './assets/academic-partner-reference.png'
import profilePhoto from './assets/fotowill.png'

const profile = {
  name: 'Williem Pieterson Junior',
  headline: 'IT Operations • Software Development • Technology Education',
  location: 'DKI Jakarta, Indonesia',
  email: 'pietersonwill9@gmail.com',
  phone: '+62 877-6592-8173',
  linkedin: 'https://www.linkedin.com/in/liempy',
  github: 'https://www.github.com/liemqt77',
  academicPartner: 'https://websitepieter.vercel.app/'
}

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
]

const expertise = [
  {
    number: '01',
    title: 'IT Operations & ERP',
    text: 'Managing digital operations, Odoo ERP, vendor coordination, infrastructure, software maintenance, and hardware support.'
  },
  {
    number: '02',
    title: 'Web & App Development',
    text: 'Developing websites, dashboards, transaction systems, Android applications, and business tools using modern technologies.'
  },
  {
    number: '03',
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
    items: ['React.js', 'Node.js', 'JavaScript', 'Python', 'PHP', 'Kotlin', 'Java', 'Dart', 'Flutter', 'Lua', 'C/C++']
  },
  {
    title: 'Database & Systems',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Server', 'Microsoft Access', 'Supabase', 'Odoo ERP']
  },
  {
    title: 'Tools',
    items: ['WordPress', 'Canva', 'Xendit', 'Kommo AI', 'Google Workspace', 'Microsoft Office', 'SPSS', 'ArcGIS']
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  const year = useMemo(() => new Date().getFullYear(), [])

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
              {item.label}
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
            <a className="button subtle" href={profile.academicPartner} target="_blank" rel="noreferrer">
              Academic Partner Link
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
        </div>

        <aside className="heroShowcase" data-reveal>
          <div className="showcaseGlow" aria-hidden="true" />

          <div className="profilePanel">
            <img className="profilePhoto" src={profilePhoto} alt="Williem Pieterson Junior" />
            <p>Professional Portfolio</p>
            <h2>{profile.name}</h2>
            <span>{profile.headline}</span>
          </div>

          <a className="academicReferenceCard" href={profile.academicPartner} target="_blank" rel="noreferrer">
            <img src={academicLogo} alt="Academic partner reference" />
            <div>
              <span>Additional Link</span>
              <strong>Academic Partner Website</strong>
              <small>websitepieter.vercel.app</small>
            </div>
          </a>

          <div className="floatingCard top">
            <span>Core Role</span>
            <strong>IT Operations & Development</strong>
          </div>

          <div className="floatingCard bottom">
            <span>Location</span>
            <strong>{profile.location}</strong>
          </div>
        </aside>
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
              <h3>{group.title}</h3>
              <div>
                {group.items.map(skill => <span key={skill}>{skill}</span>)}
              </div>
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

        <article className="credentialCard" data-reveal>
          <p className="eyebrow">Additional Website</p>
          <h2>Academic Partner Reference</h2>
          <p>
            Additional professional link:
            {' '}
            <a href={profile.academicPartner} target="_blank" rel="noreferrer">
              websitepieter.vercel.app
            </a>
          </p>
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
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/liempy</strong>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>github.com/liemqt77</strong>
            </a>
            <a href={profile.academicPartner} target="_blank" rel="noreferrer">
              <span>Additional Link</span>
              <strong>websitepieter.vercel.app</strong>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>© {year} {profile.name}</span>
        <a href="#home">Back to top</a>
      </footer>
    </main>
  )
}

export default App
