
import { useEffect, useState, useRef } from 'react'
import profilePic from './assets/anmol.jpg'
import './App.css'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [showNavbar, setShowNavbar] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)

  const lastScrollY = useRef(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    window.history.replaceState(null, '', '/')

    const timer = setTimeout(() => {
      setShowIntro(false)
      setTimeout(() => window.scrollTo(0, 0), 50)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight

      const progress =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0

      setScrollProgress(progress)

      if (window.scrollY > lastScrollY.current && window.scrollY > 100) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }

      lastScrollY.current = window.scrollY
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {showIntro && (
        <div className="intro-screen">
          <div className="cloud-intro">
            <div className="big-cloud">☁️</div>
            <h1>Hello 👋</h1>
            <p>Welcome to</p>
            <h2>Anmol's Cloud Engineer Portfolio</h2>
            <span>Loading Portfolio...</span>
          </div>
        </div>
      )}

      <main className="portfolio">

        {/* Scroll Progress */}
        <div
          className="scroll-progress"
          style={{ width: `${scrollProgress}%` }}
        ></div>

        {/* Intro Card */}
        <section className="intro-card">
          <div className="avatar">☁️</div>
          <p className="hello">
            Welcome to my Cloud Engineering Journey 🚀
          </p>
        </section>

        {/* Navbar */}
        <nav
          className={`navbar ${
            showNavbar ? 'navbar-show' : 'navbar-hide'
          }`}
        >
          <div className="nav-links">
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#certifications">Certificates</a>
            <a href="#resume">Resume</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-text">

            <p className="tag">
              AWS • Docker • Linux • GitHub Actions • CI/CD
            </p>

            <h1>Anmol Kumar</h1>

            <h2 className="gradient-title">
              Cloud Engineer | DevOps Enthusiast | AWS Learner
            </h2>

            <p className="about">
              I am an aspiring Cloud Engineer with hands-on exposure to AWS,
              Linux, Docker, GitHub Actions and CI/CD. I have completed a
              Cloud Internship at Davine Technologies and built practical
              experience through cloud labs and projects. I also dockerized
              my portfolio using Docker and Nginx, automated image builds
              with GitHub Actions, and deployed it on Vercel. Currently, I
              am strengthening my AWS, networking, Python and DevOps skills
              through hands-on projects.
            </p>

            <div className="buttons">

              <a
                href="mailto:01singhsahab19@gmail.com"
                className="primary"
              >
                Email
              </a>

              <a
                href="https://github.com/Anmolkumarr"
                target="_blank"
                rel="noreferrer"
                className="secondary"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/anmol-kumar19/"
                target="_blank"
                rel="noreferrer"
                className="secondary"
              >
                LinkedIn
              </a>

            </div>
          </div>

          {/* Profile Image */}
          <div className="photo-card">

            <span className="orbit-icon orbit-aws">
              AWS
            </span>

            <span className="orbit-icon orbit-docker">
              DOCKER
            </span>

            <span className="orbit-icon orbit-linux">
              LINUX
            </span>

            <span className="orbit-icon orbit-gear">
              ⚙️
            </span>

            <div className="gradient-ring"></div>

            <img
              src={profilePic}
              alt="Anmol Kumar"
              className="profile-photo"
            />

          </div>
        </section>

        {/* Professional Summary */}
        <section className="section">
          <h2>Professional Summary</h2>

          <div className="card">

            <p>
              I am a Computer Science student and aspiring Cloud Engineer
              with hands-on experience in AWS, Linux, Docker, Terraform
              and DevOps fundamentals. I have completed a Cloud
              Internship at Davine Technologies, gaining practical
              exposure to AWS infrastructure, cloud networking,
              security and automation tools. I enjoy building
              cloud-based projects, exploring infrastructure
              automation and improving my technical skills through
              practical implementation.
            </p>

            <br />

            <p>
              My goal is to become a Cloud & DevOps Engineer capable
              of designing, deploying and managing scalable,
              reliable and cost-efficient cloud infrastructure,
              while progressing towards AI Infrastructure,
              GPU Cloud and LLM Deployment.
            </p>

          </div>
        </section>

        {/* Quick Stats */}
        <section className="section">
          <h2>Quick Stats</h2>

          <div className="project-grid">

            <div className="project-card stat-card">
              <h3>4+</h3>
              <p>Projects & Hands-on Labs</p>
            </div>

            <div className="project-card stat-card">
              <h3>50+</h3>
              <p>Linux Commands Practiced</p>
            </div>

            <div className="project-card stat-card">
              <h3>20+</h3>
              <p>AWS Services Explored</p>
            </div>

            <div className="project-card stat-card">
              <h3>1</h3>
              <p>CI/CD Pipeline Implemented</p>
            </div>

          </div>
        </section>

        {/* Education */}
        <section className="section" id="education">
          <h2>Education</h2>

          <div className="card">
            <h3>B.Tech in Computer Science & Engineering</h3>

            <p>
              Maharishi University of Information Technology (MUIT),
              Noida
            </p>

            <p>
              2024 – 2028 (Expected)
            </p>

            <p>
              Currently pursuing undergraduate studies with a focus
              on Computer Science, Cloud Computing and emerging
              technologies.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <h2>Experience</h2>

          <div className="card">
            <h3>☁️ Cloud Intern at Davine Technologies</h3>
            <p>August 2026 – November 2026</p>

            <p>
              Completed a hands-on cloud internship focused on AWS
              infrastructure, cloud networking, security, and DevOps
              fundamentals. Gained practical experience through guided
              labs and infrastructure-based projects.
            </p>

            <span>AWS • Cloud Computing • Cloud Infrastructure</span>
          </div>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <h2>Skills</h2>

          <div className="project-grid">

            <div className="project-card">
              <h3>☁️ Cloud Computing</h3>
              <p>
                AWS Fundamentals, IAM, EC2, EBS, S3, RDS, VPC,
                Route 53, CloudWatch, Load Balancer, Auto Scaling,
                Security Groups, NACLs, NAT Gateway and Internet
                Gateway.
              </p>
            </div>

            <div className="project-card">
              <h3>⚙️ DevOps & Tools</h3>
              <p>
                Docker, Docker Compose, Git, GitHub, GitHub Actions,
                Docker Hub, AWS CLI, CI/CD Fundamentals and Nginx.
              </p>
            </div>

            <div className="project-card">
              <h3>🐧 Linux & Networking</h3>
              <p>
                Linux Administration, File Permissions, User
                Management, Shell Commands, Linux Navigation,
                IP Addressing, DNS and Networking Fundamentals.
              </p>
            </div>

            <div className="project-card">
              <h3>🏗️ Infrastructure as Code</h3>
              <p>
                Terraform, AWS CloudFormation, Infrastructure
                Provisioning, Resource Management and
                Infrastructure Automation Fundamentals.
              </p>
            </div>

            <div className="project-card">
              <h3>💻 Programming & Databases</h3>
              <p>
                Python, Java, C, JavaScript, MySQL and MongoDB.
              </p>
            </div>

          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <h2>Projects</h2>

          <div className="project-grid">

            {/* CloudWise */}
            <div className="project-card">
              <h3>☁️ CloudWise — Cloud Management Dashboard</h3>

              <p>
                Developed a cloud management dashboard with a modern
                frontend and backend architecture. The platform focuses
                on cloud resource visibility and cost awareness, with
                AWS as the current cloud provider and multi-cloud support
                as a future direction.
              </p>

              <span>
                React • Node.js • Express • MongoDB • JWT • AWS
              </span>

              <a
                href="https://cloudwise-frontend-939y.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Live Demo →
              </a>

              <a
                href="https://github.com/Anmolkumarr/CloudWise"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Source →
              </a>
            </div>

            {/* Dockerized Portfolio */}
            <div className="project-card">
              <h3>🚀 Dockerized Portfolio with CI/CD</h3>

              <p>
                Containerized my personal portfolio using Docker and
                Nginx. Configured GitHub Actions to automatically build
                Docker images and push them to Docker Hub whenever
                code changes are pushed to GitHub.
              </p>

              <span>
                React • Vite • Docker • Nginx • GitHub Actions • Docker Hub
              </span>

              <a
                href="https://github.com/Anmolkumarr/anmol-portfolio"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Source →
              </a>

              <a
                href="https://anmol-portfolio-phi.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Live Portfolio →
              </a>
            </div>

            {/* AWS Lab */}
            <div className="project-card">
              <h3>☁️ AWS Hands-On Lab Environment</h3>

              <p>
                Practiced AWS infrastructure and networking through
                hands-on labs involving IAM, EC2, EBS, S3, RDS,
                CloudWatch, VPC, Route 53, Load Balancers and
                Auto Scaling.
              </p>

              <span>
                AWS • IAM • EC2 • VPC • Networking • Cloud Infrastructure
              </span>
            </div>

            {/* Linux Lab */}
            <div className="project-card">
              <h3>🐧 Linux Administration Lab</h3>

              <p>
                Practiced Linux system administration, file management,
                permissions, user management, shell commands and
                networking operations used in cloud environments.
              </p>

              <span>
                Linux • Bash • Shell • System Administration
              </span>
            </div>

          </div>
        </section>

        {/* Current Focus */}
        <section className="section" id="focus">
          <h2>Current Focus</h2>

          <div className="project-grid">

            {/* Completed / Practiced */}
            <div className="project-card">
              <h3>✅ Completed / Practiced</h3>

              <p>
                Linux Fundamentals<br />
                AWS Cloud Fundamentals<br />
                IAM & Security<br />
                EC2, S3, EBS & RDS<br />
                VPC & Cloud Networking<br />
                CloudWatch & Auto Scaling<br />
                Docker & Docker Compose<br />
                Git & GitHub<br />
                GitHub Actions CI/CD<br />
                AWS CLI
              </p>
            </div>

            {/* Currently Learning */}
            <div className="project-card">
              <h3>🔄 Currently Learning</h3>

              <p>
                Python Programming<br />
                Terraform<br />
                Infrastructure as Code<br />
                AWS Cloud Architecture<br />
                DevOps Automation<br />
                Data Structures & Algorithms
              </p>
            </div>

            {/* Next Goals */}
            <div className="project-card">
              <h3>🎯 Next Goals</h3>

              <p>
                AWS Solutions Architect Certification<br />
                Kubernetes & Container Orchestration<br />
                Advanced AWS Projects<br />
                CI/CD Pipeline Implementation<br />
                Cloud Infrastructure Automation<br />
                AI Infrastructure & GPU Cloud
              </p>
            </div>

          </div>
        </section>

        {/* Roadmap */}
        <section className="section">
          <h2>Cloud Engineering Roadmap</h2>

          <div className="roadmap">

            <p>✅ Computer Fundamentals</p>
            <p>✅ Cloud Fundamentals</p>
            <p>✅ Linux Foundation</p>
            <p>✅ Cloud Networking</p>
            <p>✅ AWS Foundation</p>
            <p>✅ AWS Hands-on Practice</p>
            <p>✅ Docker Theory & Practical</p>
            <p>✅ Git & GitHub</p>
            <p>✅ GitHub Actions & CI/CD</p>
            <p>✅ Python & DSA</p>
            <p>✅ Terraform & Infrastructure as Code</p>
            <p>✅ Kubernetes</p>

          </div>
        </section>

        {/* Future Career Goals */}
        <section className="section" id="upcoming-goals">
          <h2>Future Career Goals</h2>

          <div className="project-grid">

            <div className="project-card">
              <h3>☁️ Advanced Cloud Engineering</h3>
              <p>
                Multi-Cloud Architecture<br />
                Cloud Security & Governance<br />
                Serverless Architecture
              </p>
            </div>

            <div className="project-card">
              <h3>🤖 AI Infrastructure</h3>
              <p>
                GPU Cloud Engineering<br />
                LLM Infrastructure & Deployment<br />
                AI Workload Optimization
              </p>
            </div>

            <div className="project-card">
              <h3>🚀 Cloud Innovation</h3>
              <p>
                Cloud Cost Optimization<br />
                Edge Computing<br />
                Confidential Computing
              </p>
            </div>

          </div>
        </section>

        {/* Certifications */}
        <section className="section" id="certifications">
          <h2>Technical Certifications</h2>

          <div className="project-grid">

            <div className="project-card">
              <h3>Java Training</h3>

              <p>
                Successfully completed Java Training under the
                Spoken Tutorial Project, IIT Bombay.
              </p>

              <span>Java</span>

              <a
                href="/java-certificate.png"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Certificate →
              </a>
            </div>

            <div className="project-card">
              <h3>Python Training</h3>

              <p>
                Successfully completed Python Training under
                EduPyramids and IIT Bombay.
              </p>

              <span>Python</span>

              <a
                href="/python-certificate.png"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Certificate →
              </a>
            </div>

            <div className="project-card">
              <h3>HTML Training</h3>

              <p>
                Successfully completed HTML Training under
                EduPyramids and IIT Bombay.
              </p>

              <span>HTML</span>

              <a
                href="/HTML-certificate.png"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Certificate →
              </a>
            </div>

            <div className="project-card">
              <h3>Bootstrap Training</h3>

              <p>
                Successfully completed Bootstrap Training under
                EduPyramids and IIT Bombay.
              </p>

              <span>Bootstrap</span>

              <a
                href="/bootstrap-certificate.png"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Certificate →
              </a>
            </div>

          </div>
        </section>

        {/* Resume */}
        <section
          className="section resume-section"
          id="resume"
        >
          <h2>Want to know more about me?</h2>

          <p>
            Download my resume to explore my education, projects,
            certifications and technical skills in detail.
          </p>

          <a
            href="/Anmol_Resume.pdf"
            download
            className="resume-btn"
          >
            ⬇ Download Resume
          </a>
        </section>

        {/* Footer */}
        <footer className="footer">

          <h3>Anmol Kumar</h3>

          <p>
            Cloud Engineer | DevOps Enthusiast | AWS Learner
          </p>

          <div className="footer-links">

            <a href="mailto:01singhsahab19@gmail.com">
              Email
            </a>

            <a
              href="https://github.com/Anmolkumarr"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/anmol-kumar19/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

          <p className="copyright">
            © 2026 Anmol Kumar. Built with React, Docker,
            GitHub Actions & Cloud Passion ☁️
          </p>

        </footer>

      </main>
    </>
  )
}

export default App
