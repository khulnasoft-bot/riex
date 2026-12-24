import React from 'react'
import { Link } from 'react-router-dom'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import GitHubIcon from '@mui/icons-material/GitHub'
import './topbar.css'

export default function Topbar({ handleClickTopbar, sidebarState = false }) {
    return (
        <header className="topbar">
            <div className="topbarWrapper">
                <div className="topLeft">
                    <button
                        className="menuToggle"
                        type="button"
                        onClick={handleClickTopbar}
                        aria-label={sidebarState ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={sidebarState}
                        aria-controls="sidebar-wrapper"
                    >
                        {sidebarState ? <CloseIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
                    </button>
                    <Link className="topbarBrand" to="/" aria-label="Risk Explorer home">
                        <span className="brandMark" aria-hidden="true">R</span>
                        <span className="brandText">
                            <strong>Risk Explorer</strong>
                            <span>Software supply chains</span>
                        </span>
                    </Link>
                </div>
                <div className="topRight">
                    <span className="topbarContext">Threat taxonomy</span>
                    <a
                        className="githubLink"
                        href="https://github.com/KhulnaSoft/riex"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="View Risk Explorer on GitHub"
                    >
                        <GitHubIcon aria-hidden="true" />
                        <span>GitHub</span>
                    </a>
                </div>
            </div>
        </header>
    )
}
