import waseemImage from "../assets/images/waseem.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed bg-[#0F021B] p-4 sm:p-8 md:p-12 lg:p-20">
      {/* Main Border Container */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#1D1129] backdrop-blur-sm px-3 sm:px-6">
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center px-12 py-8"
        >
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <p className="text-gray-400 text-lg mb-4">Hello there...</p>
                <h1 className="text-5xl font-bold text-white mb-4">
                  Waseem Shahzad
                </h1>
                <p className="text-orange-400 text-2xl font-semibold mb-6">
                  I Am Passionate Developer
                </p>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  A dedicated Full Stack Developer with expertise in modern web
                  technologies. I create innovative digital solutions that make
                  a difference in people's lives.
                </p>
                <div className="flex space-x-4">
                  <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                    MY WORK
                  </button>
                  <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                    HIRE ME
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className="flex justify-center">
                <div className="w-80 h-96 rounded-lg overflow-hidden border-4 border-gray-600 shadow-2xl shadow-gray-500/25">
                  <img
                    src={waseemImage.src}
                    alt="Waseem Shahzad"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section
          id="about"
          className="py-16"
          style={{ backgroundColor: "#1f2937" }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-2">ABOUT ME</h2>
              <p className="text-gray-400 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Profile Image */}
              <div className="w-full h-[500px] flex items-center justify-center">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-gray-600 shadow-2xl shadow-gray-500/25 bg-gray-800">
                  <img
                    src={waseemImage.src}
                    alt="Waseem Shahzad"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Side - Content */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  I'M Waseem Shahzad
                </h3>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  A passionate Full Stack Developer with expertise in React,
                  Next.js, Node.js, and modern web technologies. I specialize in
                  creating scalable applications and delivering exceptional user
                  experiences.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Birthday:</span>
                      <span className="font-semibold text-white">
                        15th March
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Age:</span>
                      <span className="font-semibold text-white">25 Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Residence:</span>
                      <span className="font-semibold text-white">Pakistan</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Address:</span>
                      <span className="font-semibold text-white">Pakistan</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Email:</span>
                      <span className="font-semibold text-white">
                        waseemshahzadwasi@gmail.com
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Phone:</span>
                      <span className="font-semibold text-white">
                        +923007864273
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Skype:</span>
                      <span className="font-semibold text-white">
                        waseem.shahzad
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Freelance:</span>
                      <span className="font-semibold text-white">
                        Available
                      </span>
                    </div>
                  </div>
                </div>

                <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                  DOWNLOAD CV
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* My Skills Section */}
        <section
          id="services"
          className="py-16"
          style={{ backgroundColor: "#374151" }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">MY SKILLS</h2>
              <p className="text-gray-400 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Side - Skill Bars */}
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-white">React.js</span>
                    <span className="text-orange-400">95%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-orange-500 h-3 rounded-full"
                      style={{ width: "95%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-white">Next.js</span>
                    <span className="text-orange-400">90%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-orange-500 h-3 rounded-full"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-white">Node.js</span>
                    <span className="text-orange-400">85%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-orange-500 h-3 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-white">TypeScript</span>
                    <span className="text-orange-400">80%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-orange-500 h-3 rounded-full"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-white">
                      React Native
                    </span>
                    <span className="text-orange-400">75%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-orange-500 h-3 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Right Side - Statistics Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-6 rounded-lg text-center border border-gray-600">
                  <div className="text-orange-400 text-3xl mb-2">⚙️</div>
                  <div className="text-2xl font-bold text-white mb-1">60</div>
                  <div className="text-gray-300">Projects Completed</div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg text-center border border-gray-600">
                  <div className="text-orange-400 text-3xl mb-2">🏆</div>
                  <div className="text-2xl font-bold text-white mb-1">16</div>
                  <div className="text-gray-300">Awards Won</div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg text-center border border-gray-600">
                  <div className="text-orange-400 text-3xl mb-2">☕</div>
                  <div className="text-2xl font-bold text-white mb-1">1000</div>
                  <div className="text-gray-300">Cups of Coffee</div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg text-center border border-gray-600">
                  <div className="text-orange-400 text-3xl mb-2">🚩</div>
                  <div className="text-2xl font-bold text-white mb-1">10</div>
                  <div className="text-gray-300">Countries Visited</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* My Services Section */}
        <section className="py-16" style={{ backgroundColor: "#4b5563" }}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">
                MY SERVICES
              </h2>
              <p className="text-gray-400 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: "💻",
                  title: "Web Development",
                  desc: "Modern web applications with React and Next.js",
                },
                {
                  icon: "📱",
                  title: "Mobile Development",
                  desc: "Cross-platform apps with React Native",
                },
                {
                  icon: "🎨",
                  title: "UI/UX Design",
                  desc: "Beautiful and intuitive user interfaces",
                },
                {
                  icon: "⚡",
                  title: "Performance",
                  desc: "Fast and optimized applications",
                },
                {
                  icon: "🔒",
                  title: "Security",
                  desc: "Secure and reliable solutions",
                },
                {
                  icon: "🚀",
                  title: "Deployment",
                  desc: "Cloud deployment and maintenance",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-orange-500/25 transition-all duration-300 border border-gray-600 hover:border-gray-500"
                >
                  <div className="text-orange-400 text-4xl mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-300">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Works Section */}
        <section
          id="portfolio"
          className="py-16"
          style={{ backgroundColor: "#6b7280" }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">
                LATEST WORKS
              </h2>
              <p className="text-gray-400 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {[
                {
                  image:
                    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
                  title: "Web Application",
                  category: "React & Next.js",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
                  title: "Mobile App",
                  category: "React Native",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
                  title: "Dashboard System",
                  category: "Full Stack",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
                  title: "E-commerce Platform",
                  category: "Node.js & MongoDB",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
                  title: "Portfolio Website",
                  category: "Modern Design",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
                  title: "Tech Blog",
                  category: "Content Management",
                },
              ].map((work, index) => (
                <div
                  key={index}
                  className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-orange-500/25 transition-all duration-300 border border-gray-600 hover:border-gray-500 group"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-2">
                      {work.title}
                    </h3>
                    <p className="text-orange-400 text-sm font-medium">
                      {work.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16" style={{ backgroundColor: "#9ca3af" }}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">
                TESTIMONIALS
              </h2>
              <p className="text-gray-400 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-600">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    C
                  </div>
                  <div>
                    <div className="font-semibold text-white">Client One</div>
                    <div className="text-gray-400 text-sm">
                      CEO, Tech Company
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic">
                  "Waseem delivered an exceptional project that exceeded our
                  expectations. Highly recommended!"
                </p>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-600">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    C
                  </div>
                  <div>
                    <div className="font-semibold text-white">Client Two</div>
                    <div className="text-gray-400 text-sm">
                      Founder, Startup
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic">
                  "Professional, skilled, and reliable developer. Will
                  definitely work with again!"
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Blogs Section */}
        <section
          id="blog"
          className="py-16"
          style={{ backgroundColor: "#d1d5db" }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                LATEST BLOGS
              </h2>
              <p className="text-gray-600 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  image:
                    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
                  title: "Modern Web Development",
                  desc: "Exploring the latest trends in web development",
                  date: "Dec 15, 2024",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
                  title: "React Best Practices",
                  desc: "Tips and tricks for better React applications",
                  date: "Dec 12, 2024",
                },
                {
                  image:
                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
                  title: "Mobile App Development",
                  desc: "Building cross-platform mobile applications",
                  date: "Dec 10, 2024",
                },
              ].map((blog, index) => (
                <div
                  key={index}
                  className="bg-gray-800 border border-gray-600 rounded-lg overflow-hidden shadow-lg hover:shadow-orange-500/25 transition-all duration-300 group"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-gray-400 text-sm mb-2">
                      {blog.date}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4">{blog.desc}</p>
                    <button className="text-orange-400 font-semibold hover:text-orange-300 transition-colors">
                      READ MORE
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Get In Touch Section */}
        <section
          id="contact"
          className="py-16"
          style={{ backgroundColor: "#e5e7eb" }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                GET IN TOUCH
              </h2>
              <p className="text-gray-600 text-lg">
                A LEAD FULL STACK DEVELOPER BASED IN PAKISTAN
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-3 border border-gray-600 rounded-lg focus:outline-none focus:border-orange-500 bg-gray-800 text-white placeholder-gray-400"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border border-gray-600 rounded-lg focus:outline-none focus:border-orange-500 bg-gray-800 text-white placeholder-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full p-3 border border-gray-600 rounded-lg focus:outline-none focus:border-orange-500 bg-gray-800 text-white placeholder-gray-400"
                  />
                  <textarea
                    placeholder="Your message"
                    rows={4}
                    className="w-full p-3 border border-gray-600 rounded-lg focus:outline-none focus:border-orange-500 bg-gray-800 text-white placeholder-gray-400"
                  ></textarea>
                  <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                    SEND MESSAGE
                  </button>
                </form>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-600">
                  <div className="flex items-center">
                    <div className="text-orange-400 text-2xl mr-4">📍</div>
                    <div>
                      <div className="font-semibold text-white">
                        Our Address
                      </div>
                      <div className="text-gray-300">Pakistan</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-600">
                  <div className="flex items-center">
                    <div className="text-orange-400 text-2xl mr-4">📞</div>
                    <div>
                      <div className="font-semibold text-white">Our Phone</div>
                      <div className="text-gray-300">+923007864273</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-600">
                  <div className="flex items-center">
                    <div className="text-orange-400 text-2xl mr-4">✉️</div>
                    <div>
                      <div className="font-semibold text-white">Our Email</div>
                      <div className="text-gray-300">
                        waseemshahzadwasi@gmail.com
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="text-white py-8"
          style={{ backgroundColor: "#111827" }}
        >
          <div className="text-center">
            <div className="flex justify-center space-x-6 mb-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                📘
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                🐦
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                💼
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                📷
              </div>
            </div>
            <p className="text-gray-400">
              © 2024 Waseem Shahzad. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
