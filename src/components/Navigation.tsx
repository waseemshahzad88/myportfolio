"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolios", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  const portfolioItems = [
    {
      name: "Portfolio One",
      href: "/portfolio-one",
      description: "Premium Masterpieces",
    },
    {
      name: "Portfolio Two",
      href: "/portfolio-two",
      description: "Contemporary Art",
    },
    {
      name: "Portfolio Three",
      href: "/portfolio-three",
      description: "Digital & NFT",
    },
    {
      name: "Portfolio Four",
      href: "/portfolio-four",
      description: "Asian Heritage",
    },
    {
      name: "Portfolio Five",
      href: "/portfolio-five",
      description: "Luxury Collection",
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/portfolio") {
      return pathname.startsWith("/portfolio");
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-[#1D1129]/80 backdrop-blur-md border-b border-gold/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-gold to-gold-light rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">F</span>
              </div>
              <span className="text-white font-bold text-xl">FunApp</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  {item.name === "Portfolios" ? (
                    <div className="relative">
                      <button
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                          isActive(item.href)
                            ? "text-gold bg-gold/10 border border-gold/20"
                            : "text-white/70 hover:text-gold hover:bg-gold/5"
                        }`}
                      >
                        <span>{item.name}</span>
                        <svg
                          className="w-4 h-4 transition-transform group-hover:rotate-180"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      {/* Dropdown Menu */}
                      <div className="absolute left-0 mt-2 w-80 bg-[#1D1129] border border-gold/30 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top scale-95 group-hover:scale-100">
                        <div className="p-4">
                          <div className="mb-3">
                            <h3 className="text-gold font-semibold text-sm uppercase tracking-wide">
                              Investment Portfolios
                            </h3>
                            <p className="text-white/60 text-xs mt-1">
                              Choose your preferred art investment strategy
                            </p>
                          </div>
                          <div className="space-y-2">
                            {portfolioItems.map((portfolio, index) => (
                              <Link
                                key={index}
                                href={portfolio.href}
                                className="block p-3 rounded-lg hover:bg-gold/10 hover:border hover:border-gold/20 transition-all duration-200 group/item"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <div className="text-white font-medium text-sm group-hover/item:text-gold transition-colors">
                                      {portfolio.name}
                                    </div>
                                    <div className="text-white/60 text-xs mt-1">
                                      {portfolio.description}
                                    </div>
                                  </div>
                                  <div className="text-gold/40 group-hover/item:text-gold transition-colors">
                                    <svg
                                      className="w-4 h-4"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-4 pt-3 border-t border-gold/20">
                            <Link
                              href="/portfolio"
                              className="block text-center text-gold text-sm font-medium hover:text-gold-light transition-colors"
                            >
                              View All Portfolios →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        isActive(item.href)
                          ? "text-gold bg-gold/10 border border-gold/20"
                          : "text-white/70 hover:text-gold hover:bg-gold/5"
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white/70 hover:text-gold p-2 rounded-md"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1D1129]/95 backdrop-blur-md border-t border-gold/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.name}>
                {item.name === "Portfolios" ? (
                  <div className="space-y-1">
                    <div className="px-3 py-2 text-base font-medium text-gold border border-gold/20 rounded-md">
                      {item.name}
                    </div>
                    <div className="ml-4 space-y-1">
                      {portfolioItems.map((portfolio, index) => (
                        <Link
                          key={index}
                          href={portfolio.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block px-3 py-2 rounded-md text-sm text-white/70 hover:text-gold hover:bg-gold/5 transition-colors"
                        >
                          {portfolio.name}
                        </Link>
                      ))}
                      <Link
                        href="/portfolio"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-sm text-gold hover:bg-gold/5 transition-colors"
                      >
                        View All Portfolios →
                      </Link>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      isActive(item.href)
                        ? "text-gold bg-gold/10 border border-gold/20"
                        : "text-white/70 hover:text-gold hover:bg-gold/5"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
