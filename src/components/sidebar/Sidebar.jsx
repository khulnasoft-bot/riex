import React, { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SidebarData, SidebarDataAttack, SidebarDataBottom, SidebarDataDocumentation } from './SidebarData'
import ExpandLess from '@mui/icons-material/ExpandLess'
import ExpandMore from '@mui/icons-material/ExpandMore'
import './sidebar.css'

function NavigationLinks({ items, onNavigate }) {
    const location = useLocation()

    return items.map((item) => (
        <NavLink
            key={`${item.path}${item.hash || ''}`}
            to={item.hash ? { pathname: item.path, hash: item.hash } : item.path}
            end={item.path === '/'}
            className={({ isActive }) => {
                const isSelected = item.hash
                    ? location.pathname === item.path && location.hash === item.hash
                    : isActive
                return `sidebarLink${isSelected ? ' active' : ''}`
            }}
            onClick={() => {
                onNavigate()
                if (item.hash) {
                    window.setTimeout(() => {
                        document.getElementById(item.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }, 80)
                }
            }}
        >
            <span className="sidebarLinkIcon" aria-hidden="true">{item.icon}</span>
            <span>{item.title}</span>
        </NavLink>
    ))
}

export default function Sidebar({ open, onClose = () => {} }) {
    const [documentationOpen, setDocumentationOpen] = useState(true)

    return (
        <>
            {open && (
                <button
                    className="sidebarBackdrop"
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    tabIndex={-1}
                />
            )}
            <aside
                className={`sidebar${open ? ' active' : ''}`}
                id="sidebar-wrapper"
                aria-label="Main navigation"
                aria-hidden={!open}
            >
                <div className="sidebarWrapper">
                    <Link className="sidebarHomeLink" to="/" onClick={onClose}>Workspace</Link>
                    <div className="sidebarSectionLabel">Explore</div>
                    <nav className="sidebarMenu">
                        <NavigationLinks items={SidebarData} onNavigate={onClose} />
                        <NavigationLinks items={SidebarDataAttack} onNavigate={onClose} />
                        <NavigationLinks items={SidebarDataBottom} onNavigate={onClose} />
                        <button
                            className="sidebarSectionToggle"
                            type="button"
                            onClick={() => setDocumentationOpen((value) => !value)}
                            aria-expanded={documentationOpen}
                        >
                            <span className="sidebarLinkIcon" aria-hidden="true">{SidebarDataDocumentation[0]?.icon}</span>
                            <span>Documentation</span>
                            {documentationOpen ? <ExpandLess aria-hidden="true" /> : <ExpandMore aria-hidden="true" />}
                        </button>
                        {documentationOpen && (
                            <div className="sidebarSubnav">
                                <NavigationLinks items={SidebarDataDocumentation} onNavigate={onClose} />
                            </div>
                        )}
                    </nav>
                    <div className="sidebarNote">
                        <span className="sidebarNoteLabel">A field guide to risk</span>
                        <p>Explore attack paths, safeguards, and the evidence behind them.</p>
                    </div>
                </div>
            </aside>
        </>
    )
}
