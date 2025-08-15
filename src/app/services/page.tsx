export default function Services() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed bg-[#0F021B] p-4 sm:p-8 md:p-12 lg:p-20">
      {/* Main Border Container */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#1D1129] backdrop-blur-sm px-3 sm:px-6">
        {/* Hero Section */}
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 px-3 sm:px-6">
          <div className="container mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[47px] font-black text-white mb-4 sm:mb-6 leading-tight font-['Playfair_Display']">
              Our <span className="text-gold">Services</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-[22px] text-white/90 leading-relaxed font-normal max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto font-['Inter']">
              Comprehensive solutions for art investment, from fractional
              ownership to portfolio management
            </p>
          </div>
        </section>

        {/* Core Services Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 text-center font-['Inter']">
              Core Investment Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: "🎨",
                  title: "Fractional Art Ownership",
                  description:
                    "Own shares of high-value artworks starting from just $100",
                  features: [
                    "Diversified portfolio",
                    "Professional curation",
                    "Blockchain security",
                  ],
                },
                {
                  icon: "📊",
                  title: "Portfolio Management",
                  description:
                    "Expert management of your art investment portfolio",
                  features: [
                    "Regular rebalancing",
                    "Performance tracking",
                    "Tax optimization",
                  ],
                },
                {
                  icon: "🔒",
                  title: "Secure Storage",
                  description:
                    "Professional art storage with insurance coverage",
                  features: [
                    "Climate controlled",
                    "24/7 monitoring",
                    "Full insurance",
                  ],
                },
                {
                  icon: "💎",
                  title: "Art Authentication",
                  description:
                    "AI-powered verification and expert appraisal services",
                  features: [
                    "AI analysis",
                    "Expert review",
                    "Certificate issuance",
                  ],
                },
                {
                  icon: "🌐",
                  title: "Global Access",
                  description:
                    "Access to international art markets and collections",
                  features: [
                    "Worldwide reach",
                    "Local expertise",
                    "Currency options",
                  ],
                },
                {
                  icon: "📈",
                  title: "Market Analytics",
                  description:
                    "Advanced analytics and market insights for informed decisions",
                  features: [
                    "Real-time data",
                    "Trend analysis",
                    "Investment recommendations",
                  ],
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-[#181029] p-6 rounded-2xl border border-gold/30 hover:border-gold/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-white text-lg font-bold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/80 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-white/70 text-sm"
                      >
                        <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Investment Plans Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 text-center font-['Inter']">
              Investment Plans
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Starter",
                  price: "$500",
                  description: "Perfect for beginners",
                  features: [
                    "Access to curated collections",
                    "Basic analytics",
                    "Email support",
                    "Monthly reports",
                  ],
                  popular: false,
                },
                {
                  name: "Professional",
                  price: "$2,500",
                  description: "For serious investors",
                  features: [
                    "Priority access to new listings",
                    "Advanced analytics",
                    "Dedicated advisor",
                    "Quarterly reviews",
                  ],
                  popular: true,
                },
                {
                  name: "Institutional",
                  price: "$10,000+",
                  description: "For large investors",
                  features: [
                    "Custom portfolios",
                    "White-glove service",
                    "24/7 support",
                    "Exclusive events",
                  ],
                  popular: false,
                },
              ].map((plan, index) => (
                <div
                  key={index}
                  className={`bg-[#181029] p-6 rounded-2xl border-2 ${
                    plan.popular
                      ? "border-gold bg-[#181029]/80"
                      : "border-gold/30"
                  } relative`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold text-black px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-white text-xl font-bold mb-2">
                      {plan.name}
                    </h3>
                    <div className="text-gold text-3xl font-bold mb-2">
                      {plan.price}
                    </div>
                    <p className="text-white/70 text-sm">{plan.description}</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-white/80 text-sm"
                      >
                        <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-gradient-to-r from-gold to-gold-light text-black py-3 rounded-xl font-semibold hover:scale-105 transition-transform">
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 text-center font-['Inter']">
              Technology & Security
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: "🔐",
                  title: "Blockchain Security",
                  description: "Immutable ownership records",
                },
                {
                  icon: "🤖",
                  title: "AI Authentication",
                  description: "Advanced fraud detection",
                },
                {
                  icon: "📱",
                  title: "Mobile App",
                  description: "Trade anywhere, anytime",
                },
                {
                  icon: "☁️",
                  title: "Cloud Infrastructure",
                  description: "99.9% uptime guarantee",
                },
              ].map((tech, index) => (
                <div
                  key={index}
                  className="bg-[#181029] p-6 rounded-2xl border border-gold/30 text-center"
                >
                  <div className="text-4xl mb-4">{tech.icon}</div>
                  <h3 className="text-white text-lg font-bold mb-2">
                    {tech.title}
                  </h3>
                  <p className="text-white/70 text-sm">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto text-center">
            <div className="bg-[#181029] p-8 rounded-2xl border border-gold/30">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 font-['Inter']">
                Ready to Start Investing?
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Join thousands of investors who are already building wealth
                through art investment. Start your journey today with our secure
                and transparent platform.
              </p>
              <button className="bg-gradient-to-r from-gold to-gold-light text-black px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform">
                Start Investing Now
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
