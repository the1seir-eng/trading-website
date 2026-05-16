export default function TraderBrandWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide">YOUR NAME</h1>
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-wider text-gray-300">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#performance" className="hover:text-white">Performance</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen overflow-hidden px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-black to-blue-500/10" />

        <div className="relative z-10 max-w-4xl text-center">
          <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-6">
            Professional Trader & Market Analyst
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Build Wealth
            <span className="block text-green-400">Through Smart Trading</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            I help traders understand the markets through disciplined strategy,
            technical analysis, and risk management.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-2xl bg-green-500 hover:bg-green-400 transition text-black font-semibold">
              Work With Me
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition">
              View Results
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-white/10 bg-white/5">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-6">
          {[
            ['5+', 'Years Experience'],
            ['1000+', 'Students Mentored'],
            ['90%', 'Strategy Accuracy'],
            ['$1M+', 'Trading Volume'],
          ].map(([number, label]) => (
            <div
              key={label}
              className="p-8 rounded-3xl bg-black/40 border border-white/10 text-center"
            >
              <h2 className="text-4xl font-black text-green-400 mb-2">{number}</h2>
              <p className="text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Trading With Discipline,
              <span className="block text-green-400">Not Emotion</span>
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              I specialize in forex, crypto, and technical market analysis. My
              goal is to simplify trading concepts and help traders build
              confidence through proven systems.
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              Replace this section with your personal story, your achievements,
              trading philosophy, certifications, and experience.
            </p>

            <div className="flex gap-4">
              <button className="px-6 py-3 rounded-2xl bg-green-500 text-black font-semibold hover:bg-green-400 transition">
                Book Consultation
              </button>

              <button className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition">
                Download Portfolio
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full" />
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4">
              <img
                src="https://images.unsplash.com/photo-1642790106117-e829e14a795f?q=80&w=1200&auto=format&fit=crop"
                alt="Trading setup"
                className="rounded-[1.5rem] w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Performance */}
      <section id="performance" className="py-28 bg-white/5 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-4">
              Performance
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Proven Strategy Results
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto">
              Showcase your verified results, analytics, trading screenshots,
              or educational case studies here.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Forex Trading',
                description:
                  'Advanced technical analysis and swing trading strategies.',
              },
              {
                title: 'Crypto Markets',
                description:
                  'High-probability setups in volatile digital asset markets.',
              },
              {
                title: 'Risk Management',
                description:
                  'Protecting capital through disciplined execution.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl border border-white/10 bg-black/40 hover:border-green-400/40 transition"
              >
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-4">
              Services
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-6">
              What I Offer
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              '1-on-1 Mentorship',
              'Trading Signals',
              'Portfolio Consultation',
            ].map((service) => (
              <div
                key={service}
                className="rounded-3xl border border-white/10 p-10 bg-white/5 hover:bg-white/10 transition"
              >
                <h3 className="text-2xl font-bold mb-4">{service}</h3>

                <p className="text-gray-400 leading-relaxed mb-8">
                  Add details about your service, pricing structure, and what
                  clients receive.
                </p>

                <button className="px-5 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 bg-white/5 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-4">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-16">
            Trusted By Traders Worldwide
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Working with this strategy completely changed my mindset and consistency.',
              'Professional guidance and easy-to-understand market analysis.',
            ].map((review, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl border border-white/10 bg-black/40 text-left"
              >
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  “{review}”
                </p>

                <div>
                  <h4 className="font-semibold">Client Name</h4>
                  <p className="text-gray-500 text-sm">Trader / Investor</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Let’s Build Your Trading Edge
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
            Add your Telegram, WhatsApp, Instagram, YouTube, or email contact
            details here.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Your Email"
              className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none w-full md:w-auto flex-1"
            />

            <button className="px-8 py-4 rounded-2xl bg-green-500 text-black font-semibold hover:bg-green-400 transition">
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-gray-500">
        <p>© 2026 YOUR NAME — All Rights Reserved</p>
      </footer>
    </div>
  )
}

/*
HOW TO PUBLISH THIS WEBSITE

OPTION 1 — VERCEL (EASIEST)
1. Create account on https://vercel.com
2. Upload this React project
3. Click Deploy
4. Your website goes live instantly

OPTION 2 — NETLIFY
1. Create account on https://netlify.com
2. Drag and drop project folder
3. Website publishes automatically

OPTION 3 — CUSTOM DOMAIN
Buy a domain like:
- yourname.com
- yourtradingbrand.com

Recommended domain providers:
- Namecheap
- GoDaddy
- Hostinger

THINGS YOU SHOULD ADD
- Your real trading screenshots
- Verified analytics
- Your social media links
- Your logo
- Your own colors/branding
- Calendly booking integration
- Telegram/WhatsApp button
- YouTube videos
- FAQ section
- Legal disclaimer

BEST STACK FOR YOU
Frontend: React + Tailwind
Hosting: Vercel
Domain: Namecheap
Analytics: Google Analytics
Email Form: Formspree

NEXT STEP
Ask ChatGPT:
- "Customize this website with my name and branding"
- "Add dark gold luxury design"
- "Add live crypto prices"
- "Add tradingview charts"
- "Make it mobile responsive"
- "Create admin dashboard"
- "Connect contact form"
- "Add animations"
*/
