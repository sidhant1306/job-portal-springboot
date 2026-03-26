import React, { useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

const roleLabel = (role) => {
  if (role === 'CANDIDATE') return 'Candidate'
  if (role === 'COMPANY') return 'Company'
  if (role === 'ADMIN') return 'Admin'
  return null
}

export function AppShell({ children }) {
  const { token, role, logout } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()

  const activePath = location.pathname

  const navItems = []
  navItems.push({ to: '/', label: 'Home' })

  if (role === 'CANDIDATE') {
    navItems.push({ to: '/userDashboard', label: 'Dashboard' })
    navItems.push({ to: '/viewApplications', label: 'My Applications' })
  } else if (role === 'COMPANY') {
    navItems.push({ to: '/companyDashboard', label: 'Dashboard' })
    navItems.push({ to: '/viewAllApplications', label: 'Applications' })
  } else if (role === 'ADMIN') {
    navItems.push({ to: '/adminDashboard', label: 'Dashboard' })
    navItems.push({ to: '/manageUsers', label: 'Manage Users' })
    navItems.push({ to: '/manageCompanies', label: 'Manage Companies' })
    navItems.push({ to: '/manageJobs', label: 'Manage Jobs' })
  }

  return (
    <div className="appShell">
      <header className="appHeader">
        <div className="container appHeader__inner">
          <Link className="brand" to="/">
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__text">Job Portal</span>
          </Link>

          <nav className="nav">
            {navItems.map((item) => (
              <Link
                key={item.to}
                className={`nav__link ${activePath === item.to ? 'nav__link--active' : ''}`}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="headerActions">
            {token ? (
              <>
                {role ? <span className="roleChip">{roleLabel(role)}</span> : null}
                <button
                  className="btn btn--ghost btn--small"
                  type="button"
                  onClick={() => {
                    logout()
                    navigate('/login')
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link className="btn btn--primary btn--small" to="/login">
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="appMain">{children}</main>

      <footer className="appFooter">
        <div className="container appFooter__inner">
          <span className="muted">Professional job matching, simplified.</span>
          <span className="muted">Made for candidates, companies, and admins.</span>
        </div>
      </footer>
    </div>
  )
}

