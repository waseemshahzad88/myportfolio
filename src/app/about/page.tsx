export default function About() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed bg-[#0F021B] p-4 sm:p-8 md:p-12 lg:p-20"
    >
      {/* Main Border Container */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#1D1129] backdrop-blur-sm px-3 sm:px-6">
        {/* Hero Section */}
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 px-3 sm:px-6">
          <div className="container mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[47px] font-black text-white mb-4 sm:mb-6 leading-tight font-['Playfair_Display']">
              About <span className="text-gold">FunApp</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-[22px] text-white/90 leading-relaxed font-normal max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto font-['Inter']">
              Revolutionizing the way people invest in art through blockchain technology and fractional ownership
            </p>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 font-['Inter']">
                  Our Story
                </h2>
                <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-6">
                  Founded in 2023, FunApp emerged from a vision to democratize art investment. 
                  We believe that everyone should have the opportunity to own a piece of 
                  cultural heritage, regardless of their financial capacity.
                </p>
                <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed">
                  Our platform combines cutting-edge blockchain technology with traditional 
                  art expertise to create a secure, transparent, and accessible investment 
                  ecosystem for art enthusiasts worldwide.
                </p>
              </div>
              <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-gold to-gold-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-black text-2xl font-bold">2023</span>
                  </div>
                  <h3 className="text-white text-lg font-semibold mb-2">Founded</h3>
                  <p className="text-white/70 text-sm">The beginning of a revolution</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                <div className="text-gold text-3xl mb-4">🎯</div>
                <h3 className="text-white text-xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  To democratize art investment by making high-value artworks accessible 
                  to investors of all sizes through fractional ownership and blockchain technology.
                </p>
              </div>
              <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                <div className="text-gold text-3xl mb-4">🔮</div>
                <h3 className="text-white text-xl font-bold mb-4">Our Vision</h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  To become the world&apos;s leading platform for fractional art investment, 
                  creating a new asset class that bridges traditional art markets with modern technology.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 text-center font-['Inter']">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Sarah Johnson",
                  role: "CEO & Founder",
                  bio: "Former art curator with 15+ years in the industry"
                },
                {
                  name: "Michael Chen",
                  role: "CTO",
                  bio: "Blockchain expert with experience at major tech companies"
                },
                {
                  name: "Emma Rodriguez",
                  role: "Head of Art",
                  bio: "Art historian and certified appraiser"
                },
                {
                  name: "David Kim",
                  role: "Head of Finance",
                  bio: "Investment banker specializing in alternative assets"
                },
                {
                  name: "Lisa Thompson",
                  role: "Head of Marketing",
                  bio: "Digital marketing expert in the art world"
                },
                {
                  name: "James Wilson",
                  role: "Head of Legal",
                  bio: "Securities lawyer with art market expertise"
                }
              ].map((member, index) => (
                <div key={index} className="bg-[#181029] p-6 rounded-2xl border border-gold/30 hover:border-gold/50 transition-colors">
                  <div className="w-16 h-16 bg-gradient-to-r from-gold to-gold-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-black text-xl font-bold">{member.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-white text-lg font-semibold mb-2 text-center">{member.name}</h3>
                  <p className="text-gold text-sm font-medium mb-3 text-center">{member.role}</p>
                  <p className="text-white/70 text-sm text-center leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { number: "500+", label: "Artworks Listed" },
                { number: "10,000+", label: "Active Investors" },
                { number: "$50M+", label: "Total Value" },
                { number: "98%", label: "Satisfaction Rate" }
              ].map((stat, index) => (
                <div key={index} className="bg-[#181029] p-6 rounded-2xl border border-gold/30 text-center">
                  <div className="text-gold text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-white/70 text-sm sm:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
