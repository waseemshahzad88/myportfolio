import Link from "next/link";

export default function PortfolioOverview() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed bg-[#0F021B] p-4 sm:p-8 md:p-12 lg:p-20">
      {/* Main Border Container */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#1D1129] backdrop-blur-sm px-3 sm:px-6">
        {/* Hero Section */}
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 px-3 sm:px-6">
          <div className="container mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[47px] font-black text-white mb-4 sm:mb-6 leading-tight font-['Playfair_Display']">
              Investment <span className="text-gold">Portfolios</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-[22px] text-white/90 leading-relaxed font-normal max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto font-['Inter']">
              Choose from our curated art investment portfolios, each designed
              for different investment goals and preferences
            </p>
          </div>
        </section>

        {/* Portfolio Options */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  number: "One",
                  title: "Premium Masterpieces",
                  description:
                    "Curated collection of world-renowned classical artworks",
                  value: "$2.4M",
                  roi: "18.7%",
                  artworks: "24",
                  investors: "156",
                  minInvestment: "$500",
                  features: [
                    "Classical Masterpieces",
                    "High Liquidity",
                    "Proven Track Record",
                  ],
                  href: "/portfolio-one",
                  color: "from-gold to-gold-light",
                },
                {
                  number: "Two",
                  title: "Contemporary Art",
                  description:
                    "Emerging artists and modern artistic expressions",
                  value: "$1.8M",
                  roi: "22.4%",
                  artworks: "18",
                  investors: "89",
                  minInvestment: "$300",
                  features: [
                    "Emerging Artists",
                    "High Growth Potential",
                    "Innovation Focus",
                  ],
                  href: "/portfolio-two",
                  color: "from-blue-400 to-cyan-400",
                },
                {
                  number: "Three",
                  title: "Digital & NFT",
                  description:
                    "Cutting-edge digital art and blockchain technology",
                  value: "$3.2M",
                  roi: "35.2%",
                  artworks: "42",
                  investors: "234",
                  minInvestment: "$200",
                  features: [
                    "Digital Innovation",
                    "High Volatility",
                    "Future Technology",
                  ],
                  href: "/portfolio-three",
                  color: "from-purple-400 to-pink-400",
                },
                {
                  number: "Four",
                  title: "Asian Heritage",
                  description:
                    "Cultural treasures and traditional Asian masterpieces",
                  value: "$4.1M",
                  roi: "24.6%",
                  artworks: "31",
                  investors: "187",
                  minInvestment: "$400",
                  features: [
                    "Cultural Heritage",
                    "Diversification",
                    "Stable Growth",
                  ],
                  href: "/portfolio-four",
                  color: "from-green-400 to-emerald-400",
                },
                {
                  number: "Five",
                  title: "Luxury Collection",
                  description:
                    "Ultra-high-end artworks for sophisticated investors",
                  value: "$8.7M",
                  roi: "28.9%",
                  artworks: "15",
                  investors: "67",
                  minInvestment: "$1,000",
                  features: [
                    "Luxury Assets",
                    "Exclusive Access",
                    "Premium Returns",
                  ],
                  href: "/portfolio-five",
                  color: "from-red-400 to-orange-400",
                },
              ].map((portfolio, index) => (
                <div
                  key={index}
                  className="bg-[#181029] p-6 rounded-2xl border border-gold/30 hover:border-gold/50 transition-all duration-300 hover:scale-105"
                >
                  {/* Portfolio Header */}
                  <div className="text-center mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${portfolio.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                    >
                      <span className="text-black font-bold text-xl">
                        {portfolio.number}
                      </span>
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">
                      {portfolio.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {portfolio.description}
                    </p>
                  </div>

                  {/* Portfolio Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-gold text-lg font-bold">
                        {portfolio.value}
                      </div>
                      <div className="text-white/70 text-xs">Total Value</div>
                    </div>
                    <div className="text-center">
                      <div className="text-green-400 text-lg font-bold">
                        {portfolio.roi}
                      </div>
                      <div className="text-white/70 text-xs">12m ROI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white text-lg font-bold">
                        {portfolio.artworks}
                      </div>
                      <div className="text-white/70 text-xs">Artworks</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white text-lg font-bold">
                        {portfolio.investors}
                      </div>
                      <div className="text-white/70 text-xs">Investors</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="text-white/70 text-sm mb-3">
                      Key Features:
                    </div>
                    <div className="space-y-2">
                      {portfolio.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center text-white/80 text-sm"
                        >
                          <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Investment Info */}
                  <div className="bg-[#0F021B] p-4 rounded-lg mb-6">
                    <div className="text-center">
                      <div className="text-white/70 text-sm mb-1">
                        Minimum Investment
                      </div>
                      <div className="text-gold text-xl font-bold">
                        {portfolio.minInvestment}
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link href={portfolio.href}>
                    <button className="w-full bg-gradient-to-r from-gold to-gold-light text-black py-3 rounded-lg font-semibold hover:scale-105 transition-transform">
                      View Portfolio
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 text-center font-['Inter']">
              Portfolio Comparison
            </h2>
            <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gold/30">
                    <th className="text-left text-white/70 py-3 px-4">
                      Portfolio
                    </th>
                    <th className="text-center text-white/70 py-3 px-4">
                      Total Value
                    </th>
                    <th className="text-center text-white/70 py-3 px-4">
                      ROI (12m)
                    </th>
                    <th className="text-center text-white/70 py-3 px-4">
                      Min Investment
                    </th>
                    <th className="text-center text-white/70 py-3 px-4">
                      Risk Level
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "Portfolio One",
                      value: "$2.4M",
                      roi: "18.7%",
                      min: "$500",
                      risk: "Low",
                    },
                    {
                      name: "Portfolio Two",
                      value: "$1.8M",
                      roi: "22.4%",
                      min: "$300",
                      risk: "Medium",
                    },
                    {
                      name: "Portfolio Three",
                      value: "$3.2M",
                      roi: "35.2%",
                      min: "$200",
                      risk: "High",
                    },
                    {
                      name: "Portfolio Four",
                      value: "$4.1M",
                      roi: "24.6%",
                      min: "$400",
                      risk: "Low-Medium",
                    },
                    {
                      name: "Portfolio Five",
                      value: "$8.7M",
                      roi: "28.9%",
                      min: "$1,000",
                      risk: "Medium",
                    },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className="border-b border-gold/20 hover:bg-gold/5"
                    >
                      <td className="text-white font-medium py-3 px-4">
                        {row.name}
                      </td>
                      <td className="text-center text-gold font-semibold py-3 px-4">
                        {row.value}
                      </td>
                      <td className="text-center text-green-400 font-semibold py-3 px-4">
                        {row.roi}
                      </td>
                      <td className="text-center text-white py-3 px-4">
                        {row.min}
                      </td>
                      <td className="text-center text-white/80 py-3 px-4">
                        {row.risk}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                Choose the portfolio that best matches your investment goals and
                risk tolerance. Start building wealth through art investment
                today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-gold to-gold-light text-black px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform">
                  Get Started
                </button>
                <button className="border-2 border-gold text-gold px-8 py-4 rounded-xl font-bold text-lg hover:bg-gold hover:text-black transition-colors">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
