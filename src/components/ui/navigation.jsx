// src/components/Navigation.jsx
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from './ui/button'
import { Scan, User, Menu, X } from 'lucide-react'

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { name: 'Scanner', href: '/scanner', icon: Scan },
    { name: 'Dashboard', href: '/dashboard', icon: User },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0 gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground">
              <Scan className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold font-heading">NutriScan</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden gap-4 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Button
                  key={item.name}
                  asChild
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                >
                  <Link to={item.href} className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                </Button>
              )
            })}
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
          <div className="pt-4 pb-4 space-y-2 border-t md:hidden">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Button
                  key={item.name}
                  asChild
                  variant={isActive ? "default" : "ghost"}
                  className="justify-start w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Link to={item.href} className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                </Button>
              )
            })}
          </div>
        )}
      </div>
    </nav>
  )
}