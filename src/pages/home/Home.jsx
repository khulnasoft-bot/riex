import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import AccountTreeIcon from '@mui/icons-material/AccountTree'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ArticleIcon from '@mui/icons-material/Article'
import CodeIcon from '@mui/icons-material/Code'
import GitHubIcon from '@mui/icons-material/GitHub'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import attacktreeExample from '../../images/AttackTreeExample-modified.png'
import sapLogo from '../../images/KhulnaSoft_R_grad_scrn.png'
import spartaLogo from '../../images/sparta-logo.png'
import assuremossLogo from '../../images/assuremoss_logo.png'
import Sidebar from '../../components/sidebar/Sidebar'
import Topbar from '../../components/topbar/Topbar'
import './home.css'

const sections = [
    {
        eyebrow: 'Visual taxonomy',
        title: 'Attack tree',
        description: 'Navigate the hierarchy of techniques used to inject malicious code into open-source projects.',
        href: '/attacktree',
        action: 'Explore the tree',
        icon: <AccountTreeIcon />,
    },
    {
        eyebrow: 'Practical guidance',
        title: 'Attack vectors & safeguards',
        description: 'Connect concrete attack paths with safeguards that can prevent or reduce their impact.',
        href: '/attackvectors',
        action: 'Browse attack vectors',
        icon: <ShieldOutlinedIcon />,
    },
    {
        eyebrow: 'Evidence & context',
        title: 'References & documentation',
        description: 'Trace the taxonomy to incidents, research, and the software supply-chain model behind it.',
        href: '/references',
        action: 'Explore resources',
        icon: <ArticleIcon />,
    },
]

class Home extends Component {
    constructor(props) {
        super(props)
        this.state = { sidebarOpen: false }
        this.handleClick = this.handleClick.bind(this)
    }

    handleClick() {
        this.setState((state) => ({ sidebarOpen: !state.sidebarOpen }))
    }

    render() {
        return (
            <div className="home">
                <Topbar handleClickTopbar={this.handleClick} sidebarState={this.state.sidebarOpen} />
                <div className="container homeShell">
                    <Sidebar open={this.state.sidebarOpen} onClose={this.handleClick} />
                    <main className="homeContent">
                        <section className="homeHero" aria-labelledby="home-title">
                            <div className="heroCopy">
                                <p className="eyebrow"><span className="statusDot" /> Open-source security research</p>
                                <h1 id="home-title">Understand the risks inside the software supply chain.</h1>
                                <p className="heroDescription">
                                    A research-backed taxonomy of attacks on open-source projects, connected to real-world incidents and practical safeguards.
                                </p>
                                <div className="heroActions">
                                    <Link className="primaryAction" to="/attacktree">
                                        Explore the attack tree <ArrowForwardIcon aria-hidden="true" />
                                    </Link>
                                    <a className="secondaryAction" href="https://www.computer.org/csdl/proceedings-article/sp/2023/933600a167/1He7XSTyRKE" target="_blank" rel="noreferrer">
                                        Read the research paper <ArticleIcon aria-hidden="true" />
                                    </a>
                                </div>
                                <div className="heroMeta" aria-label="Project qualities">
                                    <span>Research-backed</span>
                                    <span>Incident-linked</span>
                                    <span>Safeguard-oriented</span>
                                </div>
                            </div>
                            <div className="heroVisual" aria-label="Illustration of a branching attack tree">
                                <div className="visualLabel">Attack taxonomy <span>Branching techniques</span></div>
                                <img className="attackTreeIllustration" src={attacktreeExample} alt="Example attack tree: break into a house branches into entering through the door or window, each with concrete techniques" />
                                <div className="visualCaption">From an attacker&apos;s goal to concrete techniques</div>
                            </div>
                        </section>

                        <section className="exploreSection" aria-labelledby="explore-title">
                            <div className="sectionHeading">
                                <div>
                                    <p className="eyebrow">Navigate the research</p>
                                    <h2 id="explore-title">Explore the taxonomy</h2>
                                </div>
                                <Link className="allResourcesLink" to="/documentation">How to use this resource <ArrowForwardIcon aria-hidden="true" /></Link>
                            </div>
                            <div className="exploreGrid">
                                {sections.map((section) => (
                                    <article className="exploreCard" key={section.title}>
                                        <div className="cardIcon" aria-hidden="true">{section.icon}</div>
                                        <p className="cardEyebrow">{section.eyebrow}</p>
                                        <h3>{section.title}</h3>
                                        <p className="cardDescription">{section.description}</p>
                                        <Link to={section.href} className="cardLink">{section.action}<ArrowForwardIcon aria-hidden="true" /></Link>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="aboutStrip" aria-labelledby="about-title">
                            <div className="aboutIcon" aria-hidden="true"><CodeIcon /></div>
                            <div>
                                <p className="eyebrow">Built for shared understanding</p>
                                <h2 id="about-title">A common language for supply-chain risk.</h2>
                                <p>This taxonomy links abstract attacker goals to concrete techniques, examples, and safeguards—supporting threat modeling, awareness, and security research.</p>
                            </div>
                            <a className="contributeLink" href="https://github.com/KhulnaSoft/riex" target="_blank" rel="noreferrer">
                                <GitHubIcon aria-hidden="true" /> Contribute <ArrowForwardIcon aria-hidden="true" />
                            </a>
                        </section>

                        <footer className="homeFooter">
                            <p>Risk Explorer for Software Supply Chains</p>
                            <div className="partnerLogos" aria-label="Project partners">
                                <a href="https://www.khulnasoft.com/" target="_blank" rel="noreferrer"><img src={sapLogo} alt="KhulnaSoft" /></a>
                                <a href="https://www.sparta.eu/" target="_blank" rel="noreferrer"><img src={spartaLogo} alt="SPARTA" /></a>
                                <a href="https://assuremoss.eu/" target="_blank" rel="noreferrer"><img src={assuremossLogo} alt="AssureMOSS" /></a>
                            </div>
                            <span>Copyright © 2022 KhulnaSoft SE and Risk Explorer contributors. Supported in part by SPARTA and AssureMOSS.</span>
                        </footer>
                    </main>
                </div>
            </div>
        )
    }
}

export default Home
