// Cozy Resorts - Premium Marketplace Deployment
import React from 'react';
import { Search, MapPin, Calendar, Users, Star, ArrowRight, ShieldCheck, Heart, Menu, User, ShoppingCart } from 'lucide-react';

export default function CozyResorts() {
  return (
    <div className="min-h-screen bg-[#F9F7F2] font-sans text-stone-900">
      
      {/* 1. PREMIUM NAVIGATION */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-stone-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-serif font-bold tracking-tight text-[#1B4332]">
            COZY <span className="text-[#D4AF37]">RESORTS</span>
          </div>
          
          <div className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-widest text-stone-600">
            <a href="#" className="hover:text-[#D4AF37] transition">Destinations</a>
            <a href="#" className="hover:text-[#D4AF37] transition">Experience</a>
            <a href="#" className="text-[#1B4332] border-b-2 border-[#D4AF37]">List Property</a>
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-stone-600 hover:text-[#D4AF37]"><User size={20} /></button>
            <button className="relative text-stone-600 hover:text-[#D4AF37]">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
            <Menu className="md:hidden text-stone-600" />
          </div>
        </div>
      </nav>

      {/* 2. CINEMATIC HERO SECTION */}
      <header className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1582719478250-c89cae4df85b?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Luxury Indian Resort"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#F9F7F2]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-6 drop-shadow-2xl">
            Sojourns for the <br />
            <span className="italic text-[#D4AF37]">Discerning Soul</span>
          </h1>
          
          {/* SEARCH COMPONENT */}
          <div className="mt-12 bg-white p-3 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center max-w-4xl mx-auto">
            <div className="flex-1 flex items-center px-6 py-3 w-full border-r border-stone-100">
              <MapPin className="text-[#D4AF37] mr-3" size={18} />
              <input type="text" placeholder="Where in India?" className="w-full bg-transparent border-none focus:ring-0 text-sm" />
            </div>
            <div className="flex-1 flex items-center px-6 py-3 w-full border-r border-stone-100">
              <Calendar className="text-[#D4AF37] mr-3" size={18} />
              <input type="text" placeholder="Check-in Dates" className="w-full bg-transparent border-none focus:ring-0 text-sm" />
            </div>
            <button className="w-full md:w-auto bg-[#1B4332] text-white px-10 py-4 rounded-full font-bold hover:bg-[#D4AF37] transition-all duration-300 ml-0 md:ml-2 mt-2 md:mt-0 uppercase tracking-widest text-xs">
              Find My Resort
            </button>
          </div>
        </div>
      </header>

      {/* 3. FEATURED LISTINGS GRID */}
      <main className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="text-[#1B4332] font-serif text-4xl md:text-5xl mb-4">Handpicked Hideaways</h2>
            <p className="text-stone-500">Every property in our collection is vetted for heritage, luxury, and the 'Cozy' standard of excellence.</p>
          </div>
          <button className="mt-6 md:mt-0 text-[#D4AF37] font-bold uppercase tracking-widest text-sm flex items-center group">
            Explore All <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: "The Neemrana Fort-Palace", loc: "Rajasthan", price: "14,500", img: "https://images.unsplash.com/photo-1590059132718-568ea951f9db?q=80&w=800" },
            { name: "Wildflower Hall Lodge", loc: "Shimla", price: "28,000", img: "https://images.unsplash.com/photo-1543967354-334159067b60?q=80&w=800" },
            { name: "Ahilya by the Sea", loc: "Goa", price: "22,400", img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800" }
          ].map((resort, i) => (
            <div key={i} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all">
              <div className="h-80 overflow-hidden relative">
                <img src={resort.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <button className="absolute top-6 right-6 p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition">
                  <Heart size={18} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Verified Luxury</span>
                  <div className="flex items-center text-amber-500 text-xs">
                    <Star size={12} fill="currentColor" className="mr-1" /> 4.9
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-[#1B4332] mb-1">{resort.name}</h3>
                <p className="text-stone-400 text-sm mb-6">{resort.loc}</p>
                <div className="flex justify-between items-center pt-6 border-t border-stone-50">
                  <div className="font-serif">
                    <span className="text-xl font-bold">₹{resort.price}</span>
                    <span className="text-stone-400 text-sm"> / night</span>
                  </div>
                  <button className="bg-stone-50 hover:bg-[#1B4332] hover:text-white px-4 py-2 rounded-lg text-xs font-bold transition">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 4. FOOTER & TRUST BAR */}
      <footer className="bg-[#1B4332] text-stone-300 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-3xl font-serif font-bold text-white mb-6">COZY RESORTS</div>
            <p className="max-w-sm mb-8 font-light leading-relaxed">
              India’s premier marketplace for curated luxury stays. Discover the soul of Indian hospitality in every handpicked destination.
            </p>
            <div className="flex space-x-4">
              <div className="p-3 border border-white/10 rounded-full hover:border-[#D4AF37] transition cursor-pointer">
                <ShieldCheck size={20} className="text-[#D4AF37]" />
              </div>
            </div>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Company</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Become a Seller</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Policies</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition">WhatsApp Concierge</a></li>
              <li><a href="#" className="hover:text-white transition">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
