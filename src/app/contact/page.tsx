export default function Contact() {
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
              Get in <span className="text-gold">Touch</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-[22px] text-white/90 leading-relaxed font-normal max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto font-['Inter']">
              Have questions about art investment? We&apos;re here to help you get started on your investment journey
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Contact Form */}
              <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 font-['Inter']">
                  Send us a Message
                </h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-[#0F021B] border border-gold/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-[#0F021B] border border-gold/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-[#0F021B] border border-gold/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20"
                      placeholder="Enter your email address"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-[#0F021B] border border-gold/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Investment Interest
                    </label>
                    <select className="w-full px-4 py-3 bg-[#0F021B] border border-gold/30 rounded-lg text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20">
                      <option value="">Select your interest</option>
                      <option value="fractional-ownership">Fractional Ownership</option>
                      <option value="portfolio-management">Portfolio Management</option>
                      <option value="art-authentication">Art Authentication</option>
                      <option value="storage-services">Storage Services</option>
                      <option value="general-inquiry">General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-[#0F021B] border border-gold/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 resize-none"
                      placeholder="Tell us about your investment goals or questions..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-gold to-gold-light text-black py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                  <h3 className="text-white text-lg font-bold mb-4 font-['Inter']">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                        <span className="text-gold text-lg">📍</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Address</p>
                        <p className="text-white/70 text-sm">123 Art Street, Gallery District<br />New York, NY 10001</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                        <span className="text-gold text-lg">📧</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Email</p>
                        <p className="text-white/70 text-sm">hello@funapp.com</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                        <span className="text-gold text-lg">📞</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Phone</p>
                        <p className="text-white/70 text-sm">+1 (555) 123-4567</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                  <h3 className="text-white text-lg font-bold mb-4 font-['Inter']">
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/70">Monday - Friday</span>
                      <span className="text-white">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Saturday</span>
                      <span className="text-white">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Sunday</span>
                      <span className="text-white">Closed</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                  <h3 className="text-white text-lg font-bold mb-4 font-['Inter']">
                    Quick Support
                  </h3>
                  <p className="text-white/70 text-sm mb-4">
                    Need immediate assistance? Our support team is available 24/7 for urgent matters.
                  </p>
                  <button className="w-full bg-gold/20 text-gold py-2 rounded-lg font-medium hover:bg-gold/30 transition-colors">
                    Live Chat Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-8 sm:py-12 px-3 sm:px-6">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 text-center font-['Inter']">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  question: "How does fractional art ownership work?",
                  answer: "Fractional ownership allows multiple investors to own shares of a single artwork. Each share represents a percentage of ownership, making high-value art accessible to more people."
                },
                {
                  question: "What is the minimum investment amount?",
                  answer: "Our minimum investment starts at $100, making art investment accessible to investors of all sizes."
                },
                {
                  question: "How do you ensure the authenticity of artworks?",
                  answer: "We use AI-powered authentication combined with expert art historians and certified appraisers to verify every artwork on our platform."
                },
                {
                  question: "Can I sell my shares anytime?",
                  answer: "Yes, our platform provides a secondary market where you can buy and sell shares of artworks at any time during market hours."
                },
                {
                  question: "What happens to the physical artwork?",
                  answer: "All artworks are stored in professional, climate-controlled facilities with full insurance coverage and 24/7 monitoring."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-[#181029] p-6 rounded-2xl border border-gold/30">
                  <h3 className="text-white text-lg font-semibold mb-3 font-['Inter']">
                    {faq.question}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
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
                Ready to Start Your Art Investment Journey?
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Join thousands of investors who are already building wealth through art investment. 
                Our team is here to guide you every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-gold to-gold-light text-black px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform">
                  Schedule a Call
                </button>
                <button className="border-2 border-gold text-gold px-8 py-4 rounded-xl font-bold text-lg hover:bg-gold hover:text-black transition-colors">
                  Download Guide
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
