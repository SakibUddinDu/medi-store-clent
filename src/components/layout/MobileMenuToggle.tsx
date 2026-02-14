"use client"
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export const MobileMenuToggle = () => {
      const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
   <button
              className="lg:hidden p-2.5 rounded-full hover:bg-secondary transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                {isMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
  )
}
