import waseemImage from "../../assets/images/waseem.jpg";

export default function PortfolioTwo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Header Section */}
      <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-8">
            {/* Left Side - Text Content */}
            <div className="text-center lg:text-left flex-1 order-2 lg:order-1">
              <div className="mb-6">
                <span className="inline-block bg-gradient-to-r from-blue-500/20 to-indigo-600/20 text-blue-400 text-sm font-semibold px-4 py-2 rounded-full border border-blue-500/30 mb-4">
                  👋 Welcome to my portfolio
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 md:mb-6 leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Waseem Shahzad
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light mb-6 md:mb-8 max-w-2xl lg:max-w-none mx-auto lg:mx-0 leading-relaxed">
                <span className="text-blue-400 font-medium">
                  Full Stack Developer
                </span>{" "}
                crafting exceptional digital experiences with modern
                technologies
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Available for new opportunities</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Based in Pakistan</span>
                </div>
              </div>

              <div className="w-24 md:w-32 lg:w-40 h-1 md:h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 mx-auto lg:mx-0 rounded-full shadow-lg"></div>
            </div>

            {/* Right Side - Profile Image */}
            <div className="flex-1 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-2 md:border-4 border-blue-500/30 shadow-xl md:shadow-2xl group-hover:border-blue-400 transition-all duration-500">
                  <img
                    src={waseemImage.src}
                    alt="Waseem - Full Stack Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              About Me
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 lg:col-span-2">
              <div className="mb-6">
                <span className="inline-block bg-gradient-to-r from-blue-500/20 to-indigo-600/20 text-blue-400 text-sm font-semibold px-4 py-2 rounded-full border border-blue-500/30 mb-4">
                  🚀 About Me
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Professional Summary
              </h3>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                Passionate{" "}
                <span className="text-blue-400 font-medium">
                  Full Stack Developer
                </span>{" "}
                with expertise in modern web technologies. Specialized in
                building scalable applications using React ecosystem and
                Node.js. Committed to writing clean, maintainable code and
                delivering exceptional user experiences.
              </p>
              <div className="bg-gradient-to-r from-slate-800 to-gray-800 p-8 rounded-3xl border-l-4 border-blue-500 shadow-lg">
                <p className="text-blue-300 text-xl italic font-medium">
                  "Building the future, one line of code at a time"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-800 via-gray-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Technical Skills
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[
              "React Native",
              "React.js",
              "Next.js",
              "JavaScript",
              "TypeScript",
              "Redux",
              "Node.js",
            ].map((skill, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-700 to-gray-800 backdrop-blur-sm p-8 rounded-3xl text-center shadow-xl border border-slate-600/50 hover:shadow-2xl hover:scale-105 transition-all duration-500 hover:border-blue-500/50"
              >
                <div className="text-blue-400 text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {skill === "React Native" && "📱"}
                  {skill === "React.js" && "⚛️"}
                  {skill === "Next.js" && "🚀"}
                  {skill === "JavaScript" && "💻"}
                  {skill === "TypeScript" && "🔷"}
                  {skill === "Redux" && "🔄"}
                  {skill === "Node.js" && "🟢"}
                </div>
                <div className="text-white text-xl font-bold group-hover:text-blue-400 transition-colors duration-300">
                  {skill}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Experience & Projects
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="space-y-12">
            <div className="group bg-gradient-to-br from-slate-800 to-gray-800 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-slate-600/50 hover:shadow-3xl transition-all duration-500 hover:border-blue-500/50">
              <h3 className="text-3xl font-bold text-white mb-6">
                Full Stack Developer
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed mb-8 font-light">
                Developed and maintained web applications using React.js,
                Next.js, and Node.js. Implemented state management with Redux
                and built responsive mobile apps with React Native.
              </p>
              <div className="flex flex-wrap gap-4">
                {["React.js", "Next.js", "Node.js", "Redux", "TypeScript"].map(
                  (tech, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-slate-700 to-gray-700 text-blue-300 px-6 py-3 rounded-full text-sm font-bold border border-slate-600 shadow-lg"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="group bg-gradient-to-br from-slate-800 to-gray-800 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-slate-600/50 hover:shadow-3xl transition-all duration-500 hover:border-blue-500/50">
              <h3 className="text-3xl font-bold text-white mb-6">
                Mobile App Developer
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed mb-8 font-light">
                Created cross-platform mobile applications using React Native.
                Focused on performance optimization and native platform
                integration.
              </p>
              <div className="flex flex-wrap gap-4">
                {["React Native", "JavaScript", "Redux", "Mobile UI/UX"].map(
                  (tech, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-slate-700 to-gray-700 text-blue-300 px-6 py-3 rounded-full text-sm font-bold border border-slate-600 shadow-lg"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-800 via-gray-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Get In Touch
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="space-y-8">
            {/* Main Contact Information */}
            <div className="bg-gradient-to-br from-slate-800/95 via-gray-800/95 to-slate-700/95 backdrop-blur-xl p-8 lg:p-12 rounded-3xl shadow-2xl border border-slate-500/30 relative overflow-hidden">
              {/* Subtle background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    backgroundSize: "60px 60px",
                  }}
                ></div>
              </div>

              <div className="relative z-10">
                <div className="text-center mb-8 lg:mb-10">
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 lg:mb-3">
                    Contact Information
                  </h3>
                  <p className="text-gray-300 text-sm lg:text-lg max-w-2xl mx-auto">
                    Ready to start a conversation? Here's how you can reach me
                  </p>
                  <div className="w-20 lg:w-24 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 mx-auto rounded-full mt-3 lg:mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    <div className="relative flex items-center space-x-4 lg:space-x-6 p-6 lg:p-8 bg-gradient-to-br from-slate-700/60 to-slate-800/60 rounded-2xl border border-slate-600/40 hover:border-blue-500/60 hover:bg-slate-700/80 transition-all duration-500 hover:scale-105 backdrop-blur-sm">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500/30 to-indigo-600/30 rounded-2xl flex items-center justify-center border border-blue-500/40 group-hover:border-blue-400/60 transition-all duration-300 group-hover:scale-110 flex-shrink-0">
                        <span className="text-blue-300 text-xl lg:text-2xl group-hover:text-blue-200 transition-colors duration-300">
                          👤
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 block">
                          Full Name
                        </span>
                        <div className="text-white font-bold text-base lg:text-lg group-hover:text-blue-100 transition-colors duration-300">
                          Waseem Shahzad
                        </div>
                        <div className="text-blue-400 text-xs lg:text-sm font-medium mt-1">
                          Full Stack Developer
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    <div className="relative flex items-center space-x-4 lg:space-x-6 p-6 lg:p-8 bg-gradient-to-br from-slate-700/60 to-slate-800/60 rounded-2xl border border-slate-600/40 hover:border-blue-500/60 hover:bg-slate-700/80 transition-all duration-500 hover:scale-105 backdrop-blur-sm">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500/30 to-indigo-600/30 rounded-2xl flex items-center justify-center border border-blue-500/40 group-hover:border-blue-400/60 transition-all duration-300 group-hover:scale-110 flex-shrink-0">
                        <span className="text-blue-300 text-xl lg:text-2xl group-hover:text-blue-200 transition-colors duration-300">
                          📧
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 block">
                          Email Address
                        </span>
                        <div className="text-white font-bold text-sm lg:text-base group-hover:text-blue-100 transition-colors duration-300 break-all">
                          waseemshahzadwasi@gmail.com
                        </div>
                        <div className="text-blue-400 text-xs lg:text-sm font-medium mt-1">
                          Available 24/7
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    <div className="relative flex items-center space-x-4 lg:space-x-6 p-6 lg:p-8 bg-gradient-to-br from-slate-700/60 to-slate-800/60 rounded-2xl border border-slate-600/40 hover:border-blue-500/60 hover:bg-slate-700/80 transition-all duration-500 hover:scale-105 backdrop-blur-sm">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500/30 to-indigo-600/30 rounded-2xl flex items-center justify-center border border-blue-500/40 group-hover:border-blue-400/60 transition-all duration-300 group-hover:scale-110 flex-shrink-0">
                        <span className="text-blue-300 text-xl lg:text-2xl group-hover:text-blue-200 transition-colors duration-300">
                          📱
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 block">
                          Phone Number
                        </span>
                        <div className="text-white font-bold text-base group-hover:text-blue-100 transition-colors duration-300">
                          +923007864273
                        </div>
                        <div className="text-blue-400 text-xs lg:text-sm font-medium mt-1">
                          WhatsApp Available
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group bg-gradient-to-br from-slate-800/90 to-gray-800/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-slate-600/50 hover:shadow-2xl transition-all duration-500 hover:border-blue-500/50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-blue-400 text-3xl">🎓</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    Educational Background
                  </h3>
                  <p className="text-gray-300 text-base font-medium mb-4">
                    Bachelor of Science in Computer Science
                  </p>
                  <p className="text-gray-400 text-sm">
                    Virtual University of Pakistan
                  </p>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full mt-4"></div>
                </div>
              </div>

              <div className="group bg-gradient-to-br from-slate-800/90 to-gray-800/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-slate-600/50 hover:shadow-2xl transition-all duration-500 hover:border-blue-500/50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-blue-400 text-3xl">🌍</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    Professional Location
                  </h3>
                  <p className="text-gray-300 text-base font-medium mb-4">
                    Available for Remote & Local Projects
                  </p>
                  <p className="text-gray-400 text-sm">Based in Pakistan</p>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full mt-4"></div>
                </div>
              </div>
            </div>

            {/* Professional Call to Action */}
            <div className="bg-gradient-to-br from-slate-800/90 via-gray-800/90 to-slate-700/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-slate-600/50 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-blue-400 text-3xl">💼</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Let's Discuss Your Project
              </h3>
              <p className="text-gray-300 text-sm mb-6 max-w-xl mx-auto leading-relaxed">
                I'm available for new opportunities and would love to discuss
                how we can work together to bring your ideas to life.
              </p>
              <div className="flex justify-center">
                <a
                  href="mailto:waseemshahzadwasi@gmail.com"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <span className="mr-2">📧</span>
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-gray-300 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
            Let's discuss your next project and bring your ideas to life with
            cutting-edge technology and innovative solutions.
          </p>
          <button className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-5 rounded-3xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 shadow-xl border border-blue-500 hover:from-blue-700 hover:to-indigo-700">
            <span className="flex items-center space-x-3">
              <span>Download Resume</span>
              <span className="group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-black via-gray-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl font-bold">W</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Waseem Shahzad
                  </h3>
                  <p className="text-gray-400">Full Stack Developer</p>
                </div>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                Passionate developer crafting exceptional digital experiences
                with modern technologies and innovative solutions.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#about"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    About Me
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    Skills
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    Experience
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6">
                Get In Touch
              </h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors duration-300">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-blue-400">📧</span>
                  </div>
                  <span className="text-sm">waseemshahzadwasi@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors duration-300">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-blue-400">📱</span>
                  </div>
                  <span className="text-sm">+923007864273</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors duration-300">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-blue-400">📍</span>
                  </div>
                  <span className="text-sm">Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links & Divider */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              {/* Social Media Links */}
              <div className="flex space-x-6">
                <a
                  href="https://www.linkedin.com/in/waseem-shahzad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-xl flex items-center justify-center border border-blue-500/30 hover:border-blue-400 hover:from-blue-500/30 hover:to-indigo-600/30 transition-all duration-300 hover:scale-110"
                >
                  <svg
                    className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/waseem-shahzad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-xl flex items-center justify-center border border-blue-500/30 hover:border-blue-400 hover:from-blue-500/30 hover:to-indigo-600/30 transition-all duration-300 hover:scale-110"
                >
                  <svg
                    className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/waseem.shahzad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-xl flex items-center justify-center border border-blue-500/30 hover:border-blue-400 hover:from-blue-500/30 hover:to-indigo-600/30 transition-all duration-300 hover:scale-110"
                >
                  <svg
                    className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>

              {/* Copyright */}
              <div className="text-center md:text-right">
                <p className="text-gray-400 text-sm">
                  © 2024 Waseem Shahzad. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Built with ❤️ using Next.js & Tailwind CSS
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
