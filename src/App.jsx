import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Twitter, Mail, ChevronRight } from 'lucide-react';

const MagnaticWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const influencers = [
    { id: 1, name: 'Luna', category: 'Fashion & Lifestyle', img: '/images/image1.jpg' },
    { id: 2, name: 'Nova', category: 'Tech & Innovation', img: '/images/image2.jpg' },
    { id: 3, name: 'Atlas', category: 'Fitness & Wellness', img: '/images/image3.jpg' },
    { id: 4, name: 'Aria', category: 'Beauty & Style', img: '/images/image4.jpg' },
    { id: 5, name: 'Orion', category: 'Travel & Adventure', img: '/images/image5.jpg' },
    { id: 6, name: 'Echo', category: 'Music & Arts', img: '/images/image6.jpg' },
  ];

  return (
    <div className="bg-white text-black min-h-screen">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm py-4 shadow-md' : 'bg-white/80 backdrop-blur-sm py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-wider text-black">
            MAGNATIC
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="text-black hover:text-purple-600 transition-colors">Home</a>
            <a href="#influencers" className="text-black hover:text-purple-600 transition-colors">Influencers</a>
            <a href="#about" className="text-black hover:text-purple-600 transition-colors">About</a>
            <a href="#services" className="text-black hover:text-purple-600 transition-colors">Services</a>
            <a href="#contact" className="text-black hover:text-purple-600 transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-black">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200">
            <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
              <a href="#home" className="text-black hover:text-purple-600 transition-colors">Home</a>
              <a href="#influencers" className="text-black hover:text-purple-600 transition-colors">Influencers</a>
              <a href="#about" className="text-black hover:text-purple-600 transition-colors">About</a>
              <a href="#services" className="text-black hover:text-purple-600 transition-colors">Services</a>
              <a href="#contact" className="text-black hover:text-purple-600 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-28 bg-white">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* HOME IMAGE */}
            <img
              src="/magnatic-website/image_home.jpeg"
              alt="Magnatic Home"
              className="w-full max-w-3xl md:max-w-5xl mb-16 rounded-3xl shadow-2xl"
            />

            {/* TEXT CONTENT */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#4b0000] via-[#800000] to-[#1a0000] bg-clip-text text-transparent">
              MAGNATIC
            </h1>

            <p className="text-xl md:text-3xl mb-10 text-gray-700 tracking-wide italic">
              Creating <span className="font-semibold text-black">AI Influencers</span> brands simply can't{" "}
              <span className="font-semibold text-black">Resist</span>
            </p>

            <p className="text-lg md:text-xl mb-12 text-gray-600 max-w-2xl mx-auto">
              Where artificial intelligence meets authentic influence. We craft digital personalities that captivate audiences and drive real results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#influencers"
                className="bg-gradient-to-r from-[#4b0000] via-[#800000] to-[#1a0000] text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform flex items-center justify-center"
              >
                Explore Our Influencers <ChevronRight className="ml-2" size={20} />
              </a>

              <a
                href="#contact"
                className="border-2 border-black text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-colors"
              >
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* Influencers Grid */}
      <section id="influencers" className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-black">Our AI Influencers</h2>
            <p className="text-xl text-gray-600">Meet the digital personalities reshaping brand engagement</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {influencers.map((influencer) => (
              <div key={influencer.id} className="group relative overflow-hidden rounded-2xl cursor-pointer shadow-lg">
                <div className="aspect-[3/4] bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  <img 
                    src={influencer.img} 
                    alt={influencer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold mb-2 text-black">{influencer.name}</h3>
                  <p className="text-purple-600 font-medium">{influencer.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* IMAGE */}
            <div className="mb-12 relative rounded-3xl shadow-xl overflow-hidden">
              <img
                src="/magnatic-website/image7.jpeg"
                alt="About Magnatic"
                className="w-full h-[60vh] md:h-[70vh] lg:h-[80vh] object-contain rounded-3xl"
              />
            </div>

            {/* TEXT CONTENT */}
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              The Future of{" "}
              <span className="bg-gradient-to-r from-[#4b0000] via-[#800000] to-[#1a0000] bg-clip-text text-transparent">
                Influence
              </span>
            </h2>

            <p className="text-lg text-gray-700 mb-6">
              Magnatic pioneers the intersection of artificial intelligence and digital influence. Our AI-powered influencers deliver consistent, scalable, and brand-safe content that resonates with modern audiences.
            </p>

            <p className="text-lg text-gray-700 mb-6">
              We don't just create digital avatars – we build personalities with authentic voices, compelling narratives, and the power to drive real engagement.
            </p>

            <ul className="space-y-4 text-left md:text-center">
              <li className="flex items-start justify-center md:justify-start">
                <ChevronRight className="text-[#800000] mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">100% brand-safe content generation</span>
              </li>
              <li className="flex items-start justify-center md:justify-start">
                <ChevronRight className="text-[#800000] mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">24/7 audience engagement capability</span>
              </li>
              <li className="flex items-start justify-center md:justify-start">
                <ChevronRight className="text-[#800000] mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">Customizable personalities and aesthetics</span>
              </li>
            </ul>
          </div>
        </div>
      </section>




      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-black">What We Offer</h2>
            <p className="text-xl text-gray-600">Comprehensive AI influencer solutions for modern brands</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl border-2 border-[#b85c4a] hover:border-[#9a3d2f] hover:scale-105 transition-transform transition-colors shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-[#b85c4a] via-[#d0705e] to-[#80332a] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Custom AI Influencers</h3>
              <p className="text-gray-600">
                Tailored digital personalities designed to align perfectly with your brand identity and target audience.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl border-2 border-[#b85c4a] hover:border-[#9a3d2f] hover:scale-105 transition-transform transition-colors shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-[#b85c4a] via-[#d0705e] to-[#80332a] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Content Creation</h3>
              <p className="text-gray-600">
                High-quality, consistent content generation across all social media platforms with brand-safe guarantees.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl border-2 border-[#b85c4a] hover:border-[#9a3d2f] hover:scale-105 transition-transform transition-colors shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-[#b85c4a] via-[#d0705e] to-[#80332a] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Analytics & Insights</h3>
              <p className="text-gray-600">
                Real-time performance tracking and audience insights to optimize your influencer marketing strategy.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            
            {/* Heading */}
            <div className="mb-16 text-center">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-black">
                Let's Create Something Magnetic
              </h2>
              <p className="text-xl text-gray-600">
                Ready to revolutionize your brand's digital presence? Get in touch with us today.
              </p>
            </div>

            {/* Left-aligned contact */}
            <div className="flex justify-start">
              <div className="max-w-xl">
                <p className="text-lg md:text-xl text-gray-600 mb-3 italic">
                  Contact us at
                </p>

                <a
                  href="mailto:careers@magnatic.com"
                  className="text-2xl md:text-4xl font-medium tracking-wide bg-gradient-to-r from-[#4b0000] via-[#800000] to-[#1a0000] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                >
                  careers@magnatic.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-gray-900 text-white border-t border-gray-700 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">MAGNATIC</h3>
              <p className="text-gray-300">Creating AI influencers that brands can't resist.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#home" className="hover:text-purple-400 transition-colors">Home</a></li>
                <li><a href="#influencers" className="hover:text-purple-400 transition-colors">Influencers</a></li>
                <li><a href="#about" className="hover:text-purple-400 transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-purple-400 transition-colors">Services</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Custom AI Influencers</li>
                <li>Content Creation</li>
                <li>Brand Partnerships</li>
                <li>Analytics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-purple-400 transition-colors"><Instagram size={24} /></a>
                <a href="#" className="hover:text-purple-400 transition-colors"><Twitter size={24} /></a>
                <a href="#" className="hover:text-purple-400 transition-colors"><Mail size={24} /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
            <p>&copy; 2026 Magnatic. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MagnaticWebsite;