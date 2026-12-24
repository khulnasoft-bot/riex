import React, { Component } from 'react'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { Route, Routes } from 'react-router-dom'
import Attacktree from "./pages/attacktree/Attacktree"
import Home from "./pages/home/Home"
import Attackvectors from './pages/attackvectors/Attackvectors'
import Safeguards from './pages/safeguards/Safeguards'
import References from './pages/references/References'
import Documentation from './pages/documentation/Documentation'
import "./app.css"

const theme = createTheme({
  palette: {
    primary: { main: '#0B6F68', contrastText: '#FFFFFF' },
    background: { default: '#F3F7F6', paper: '#FFFFFF' },
    text: { primary: '#172B32', secondary: '#64767C' },
    divider: 'rgba(23, 43, 50, 0.12)',
  },
  typography: {
    fontFamily: 'Source Sans 3, sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.04em' },
    h2: { fontWeight: 700, letterSpacing: '-0.03em' },
    h3: { fontWeight: 650, letterSpacing: '-0.02em' },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, paddingInline: 18, minHeight: 42 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-card)',
          boxShadow: 'var(--shadow-table)',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { backgroundColor: 'var(--color-brand-subtle)' },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': { backgroundColor: 'var(--color-row-hover)' },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          color: 'var(--color-ink)',
          borderBottom: '1px solid var(--color-border-subtle)',
          lineHeight: 1.5,
        },
        head: { color: 'var(--color-muted)', fontWeight: 600 },
      },
    },
    MuiTableSortLabel: {
      styleOverrides: {
        root: {
          color: 'var(--color-muted)',
          '&:hover': { color: 'var(--color-brand)' },
          '&.Mui-active': { color: 'var(--color-brand)' },
        },
        icon: { color: 'inherit' },
      },
    },
  },
})

class App extends Component {
  render() {
    return (
      <ThemeProvider theme={theme}>
        <div className="App">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/attacktree" element={<Attacktree />} />
            <Route exact path="/attackvectors" element={<Attackvectors />} />
            <Route exact path="/safeguards" element={<Safeguards />} />
            <Route exact path="/references" element={<References />} />
            <Route exact path="/documentation" element={<Documentation />} />
          </Routes>
        </div>
      </ThemeProvider>
    )
  }
}

export default App
