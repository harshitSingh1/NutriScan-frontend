import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { Scan, User, Menu, X, LogOut, Settings, Home, BarChart3, Info, Mail } from 'lucide-react'

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Scanner', href: '/scanner', icon: Scan },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  ]

  const additionalItems = [
    { name: 'About', href: '/about', icon: Info },
    { name: 'Contact', href: '/contact', icon: Mail },
  ]

  const handleLogout = async () => {
    try {
      // Call logout endpoint if needed (optional since we're using JWT)
      // await fetch(`${API_BASE_URL}/auth/logout`, {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${token}`
      //   }
      // });
      
      logout()
      navigate('/')
      setIsMenuOpen(false)
      // toast.success('Logged out successfully') - already handled in AuthContext
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const NavButton = ({ item, isActive, mobile = false }) => {
    const Icon = item.icon
    const buttonContent = (
      <>
        <Icon className="w-4 h-4" />
        {item.name}
      </>
    )

    if (mobile) {
      return (
        <Button
          asChild
          variant={isActive ? "default" : "ghost"}
          className="justify-start w-full"
          onClick={() => setIsMenuOpen(false)}
        >
          <Link to={item.href} className="flex items-center gap-2">
            {buttonContent}
          </Link>
        </Button>
      )
    }

    return (
      <Button
        asChild
        variant={isActive ? "default" : "ghost"}
        size="sm"
      >
        <Link to={item.href} className="flex items-center gap-2">
          {buttonContent}
        </Link>
      </Button>
    )
  }

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-sm supports-backdrop-blur:bg-card/60">
      <div className="container px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground">
              <Scan className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold font-heading">NutriScan</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden gap-2 md:flex">
            {/* Main Navigation */}
            {navItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <NavButton key={item.name} item={item} isActive={isActive} />
              )
            })}
            
            {/* Additional Pages */}
            {additionalItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <NavButton key={item.name} item={item} isActive={isActive} />
              )
            })}
            
            {/* User Section */}
            {user ? (
              <div className="flex items-center gap-2 ml-4">
                <Button asChild variant="ghost" size="sm">
                  <Link to="/profile" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">Profile</span>
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/settings">
                    <Settings className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-4">
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Sign in</Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/register">Sign up</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="pt-4 pb-2 mt-3 space-y-2 border-t md:hidden">
            {/* Main Navigation */}
            {navItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <NavButton key={item.name} item={item} isActive={isActive} mobile />
              )
            })}

            {/* Additional Pages */}
            {additionalItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <NavButton key={item.name} item={item} isActive={isActive} mobile />
              )
            })}
            
            {/* User Section */}
            {user ? (
              <>
                <div className="pt-2 space-y-2 border-t">
                  <Button asChild variant="ghost" className="justify-start w-full">
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" className="justify-start w-full">
                    <Link to="/settings" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start w-full"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>

                {/* User Info in Mobile Menu */}
                <div className="pt-2 border-t">
                  <div className="px-3 py-2 text-sm">
                    <p className="font-medium">Signed in as</p>
                    <p className="truncate text-muted-foreground">{user.email}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex gap-2 pt-2 border-t">
                <Button asChild variant="outline" className="flex-1">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    Sign in
                  </Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                    Sign up
                  </Link>
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}