"use client";

import { useRef } from "react";
import Image from "next/image";

export default function Home() {
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: "left" | "right") => {
    if (galleryRef.current) {
      const scrollAmount = 300;
      galleryRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="min-h-screen text-neutral-900 bg-white">
      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full px-8 py-8 flex justify-between items-center z-50 text-white">
        <div className="flex gap-12 text-sm font-medium tracking-widest hidden md:flex">
          <a href="#" className="uppercase opacity-80 hover:opacity-100 transition-opacity">About</a>
          <a href="#" className="uppercase opacity-80 hover:opacity-100 transition-opacity">Experience</a>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="font-serif text-2xl tracking-[4px] font-semibold">DREAMVILLE</span>
          <span className="text-[10px] tracking-[6px] uppercase">Beach Club</span>
        </div>
        <div className="flex gap-12 text-sm font-medium tracking-widest hidden md:flex">
          <a href="#" className="uppercase opacity-80 hover:opacity-100 transition-opacity">Menu</a>
          <a href="#" className="uppercase opacity-80 hover:opacity-100 transition-opacity">Reservations</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center text-center text-white bg-black">
        {/* We use an img tag with object-cover here or a div with background image to ensure easy responsive fill without Next Image issues if the URL doesn't load */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2000&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        <div className="relative z-10 px-4 pt-[10vh]">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-3">Jakarta's First & Only Beach Club</h1>
          <p className="font-serif italic text-3xl md:text-4xl mb-12">Dreams Come True</p>

          <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-6 flex-wrap">
            <a href="#" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase border border-white hover:bg-white hover:text-black transition-colors gap-2">
              RESERVE YOUR TABLE <ArrowRightIcon />
            </a>
            <a href="#" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase border border-white hover:bg-white hover:text-black transition-colors gap-2">
              VIEW FOOD, BEVERAGE & SHISHA <ArrowRightIcon />
            </a>
            <a href="#" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase border border-white hover:bg-white hover:text-black transition-colors gap-2">
              VIEW & DOWNLOAD VIP CLUB MENU <ArrowRightIcon />
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <div className="w-[1px] h-10 bg-white/30 relative overflow-hidden animate-scrollDown"></div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-4 md:px-16 text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-medium leading-tight mb-4 text-[#121212]">
            <span className="font-serif italic font-normal">Not just</span> a beach club<br />
            <span className="font-serif italic font-normal">Not just</span> a party
          </h2>
          <p className="text-sm tracking-widest uppercase text-gray-500 mb-12">Dreamville is an escape. A destination for the senses.</p>

          <div className="text-sm tracking-[6px] font-semibold mb-16 flex justify-center items-center gap-1">
            <span>D</span> <span>T</span> <span>C</span> <span className="ml-[2px]">•</span>
          </div>

          <div className="flex items-center justify-center gap-4 md:gap-8 max-w-5xl mx-auto">
            <button onClick={() => scrollGallery("left")} className="p-2 text-gray-600 hover:text-black focus:outline-none hidden md:block">
              <ChevronLeftIcon />
            </button>
            <div
              ref={galleryRef}
              className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar flex-1 snap-x scroll-p-0"
            >
              {[
                "An open-air landscape that transforms your soul.",
                "Curated sounds and rhythm that beats through the night.",
                "Sip, savor, and let time slip through the sun rays.",
                "Find yourself connecting with like-minded souls."
              ].map((caption, i) => (
                <div key={i} className="min-w-[250px] md:min-w-[220px] flex-1 snap-center">
                  <div className="aspect-square bg-neutral-900 mb-4 w-full"></div>
                  <p className="text-xs text-gray-500 mx-auto leading-relaxed max-w-[80%]">{caption}</p>
                </div>
              ))}
            </div>
            <button onClick={() => scrollGallery("right")} className="p-2 text-gray-600 hover:text-black focus:outline-none hidden md:block">
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </section>

      {/* The Dreamville Experience */}
      <section className="py-24 bg-[#f2f2eb]">
        <div className="max-w-[1400px] mx-auto px-4 md:px-16 text-center">
          <h2 className="text-4xl font-serif mb-2"><span className="italic">The Dreamville</span> Experience</h2>
          <p className="text-sm uppercase tracking-widest text-gray-600 mb-16">Five dimensions. One unforgettable journey. Discover our elements.</p>

          <div className="flex flex-col md:flex-row h-auto md:h-[500px]">
            <div className="acc-col bg-neutral-900 text-white p-8 flex flex-col justify-end text-center min-h-[300px] md:min-h-0">
              <h3 className="text-2xl font-serif mb-4 leading-tight">Open Air<br /><span className="italic">Energy</span></h3>
              <p className="text-xs opacity-80 leading-relaxed">Feel the coastal breeze. Let the open horizons fuel your spirit from day until late at night.</p>
            </div>
            <div className="acc-col bg-white text-neutral-900 p-8 flex flex-col justify-end text-center min-h-[300px] md:min-h-0">
              <h3 className="text-2xl font-serif mb-4 leading-tight">Music That Builds<br />the Night</h3>
              <p className="text-xs opacity-80 leading-relaxed">Our curated soundscapes evolve as the sun sets. Let the beat guide your journey.</p>
            </div>
            <div className="acc-col bg-neutral-900 text-white p-8 flex flex-col justify-end text-center min-h-[300px] md:min-h-0">
              <h3 className="text-2xl font-serif mb-4 leading-tight">Indulgence,<br />Your Way</h3>
              <p className="text-xs opacity-80 leading-relaxed">From premium cocktails to gourmet bites, savor top-tier culinary creations.</p>
            </div>
            <div className="acc-col bg-white text-neutral-900 p-8 flex flex-col justify-end text-center min-h-[300px] md:min-h-0">
              <h3 className="text-2xl font-serif mb-4 leading-tight">The Stage<br />That Moves</h3>
              <p className="text-xs opacity-80 leading-relaxed">Dynamic performances, vibrant energy, and a visual spectacle that surrounds you.</p>
            </div>
            <div className="acc-col bg-neutral-900 text-white p-8 flex flex-col justify-end text-center min-h-[300px] md:min-h-0">
              <h3 className="text-2xl font-serif mb-4 leading-tight">The Foam<br />Ritual</h3>
              <p className="text-xs opacity-80 leading-relaxed">Immerse yourself in our signature foam parties. Pure unadulterated fun.</p>
            </div>
          </div>
        </div>
      </section>

      {/* People Section */}
      <section className="py-24 px-4 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="pr-0 md:pr-12">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              <span className="italic">A place is nothing</span><br />
              without its people.
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed">Dreamville draws a crowd that knows how to arrive, and even better, how to let go.</p>
            <div className="border-l-2 border-gray-200 pl-6 mb-12 max-w-[80%]">
              <p className="text-base text-gray-500">From spontaneous dances to curated conversations. The energy is always collective.</p>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors gap-2">
              SEE MORE <ArrowRightIcon stroke="currentColor" />
            </a>
          </div>

          <div className="grid grid-cols-3 grid-rows-3 gap-1 md:gap-[5px] h-[400px] md:h-[600px]">
            <img src="https://images.unsplash.com/photo-1543007631-283050bb3e8c?q=80&w=400&auto=format&fit=crop" alt="Drinks" className="w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop" alt="Vibe" className="w-full h-full object-cover" />
            <div className="bg-[#e0e5eb] flex items-center justify-center text-center p-4">
              <h3 className="font-sans text-xs tracking-[2px] text-gray-600">THE<br />VIBES</h3>
            </div>
            <div className="bg-[#d1dedd] flex items-center justify-center text-center p-4">
              <h3 className="font-sans text-xs tracking-[2px] text-gray-600">DREAM<br />VILLE</h3>
            </div>
            <img src="https://images.unsplash.com/photo-1516223725307-6f76b9ec8742?q=80&w=400&auto=format&fit=crop" alt="People" className="w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1572362483187-573e34b95ee3?q=80&w=400&auto=format&fit=crop" alt="Party" className="w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1555547432-8fc4d1e2dbe6?q=80&w=400&auto=format&fit=crop" alt="Cocktail" className="w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=400&auto=format&fit=crop" alt="Pool" className="w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1595166291666-acda2642d20e?q=80&w=400&auto=format&fit=crop" alt="Lounge" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* A Different Side */}
      <section className="bg-[#f8f8f2] text-center px-4 md:px-16">
        <div className="max-w-[1400px] mx-auto border-t border-b border-black/10 py-16">
          <h2 className="text-3xl font-serif mb-3">
            <span className="italic">A Different Side of Dreamville</span> Not every visit is about the night.
          </h2>
          <p className="text-base text-gray-600">Sometimes, it's about slowing down — <span className="font-semibold text-neutral-900">good food, open air, and time well spent.</span></p>
        </div>
      </section>

      {/* F&B Section */}
      <section className="bg-[#f8f8f2] py-24 px-4 md:px-16">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center pb-24 border-b border-black/10 gap-12">
          <div className="pr-0 md:pr-12 md:max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] mb-6">
              <span className="italic">All You Can Eat.</span><br />
              Done Differently.
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">Chef-curated Asian dining with no limits. <br /><strong className="text-black font-semibold">Without compromise.</strong></p>
            <a href="#" className="inline-flex items-center justify-center px-6 py-[10px] rounded-full text-xs font-medium tracking-wider uppercase border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors">
              SEE MENU & PRICING
            </a>
          </div>
          <div className="text-left md:text-right flex flex-col justify-center">
            <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">Starting From</p>
            <h3 className="text-6xl md:text-[5rem] font-serif italic leading-none whitespace-nowrap text-neutral-900">
              Rp 89k<span className="font-sans font-normal text-3xl align-super ml-1">++</span>
            </h3>
          </div>
        </div>
      </section>

      {/* Notes & Conditions */}
      <section className="bg-[#f8f8f2] py-16 px-4 md:px-16 pb-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">When to Experience It</h4>
            <div className="mb-4">
              <h5 className="text-sm font-semibold mb-1">Monday-Friday</h5>
              <p className="text-sm text-gray-600">Dining & Vibe: 11:00 AM – LATE</p>
            </div>
            <div>
              <h5 className="text-sm font-semibold mb-1">Saturday-Sunday</h5>
              <p className="text-sm text-gray-600">Dining & Vibe: 10:00 AM – LATE</p>
            </div>
          </div>
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Notes & Conditions</h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>1. All prices are in IDR (Rupiah).</li>
              <li>2. Prices exclude service charge and tax.</li>
              <li>3. Age restrictions apply after 6 PM.</li>
              <li>4. Proper attire is required.</li>
              <li>5. We reserve the right to refuse entry.</li>
              <li>6. No outside food & beverage allowed.</li>
            </ul>
          </div>
          <div className="md:flex md:justify-end md:h-full md:items-center mt-8 md:mt-0">
            <a href="#" className="inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase bg-[#1a1a1a] text-white border border-[#1a1a1a] hover:bg-transparent hover:text-[#1a1a1a] transition-colors w-full md:w-auto">
              RESERVE NOW
            </a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="py-24 px-4 md:px-16 lg:pr-16 lg:pl-16 xl:pl-[12%] flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-12">
              <span className="italic">Find us where<br />the city meets<br />the sea</span><br />
              dreams come true.
            </h2>
            <div className="text-[15px] leading-relaxed text-gray-700 space-y-6">
              <p><strong className="font-semibold text-black">Monday-Sunday</strong><br />Day Club: 11.00 – Sunset (Approx 18.30)<br />Night Club: 19.30 – Late</p>
              <p>Box Office 10:30 - 22:30<br />Bar 11.00 - Late<br />Bite 11.30 - 22.30</p>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex-1 min-h-[400px] relative bg-gray-200">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://maps.google.com/maps?q=Pantai%20Indah%20Kapuk%202,%20Jakarta&t=&z=13&ie=UTF8&iwloc=&output=embed"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}>
              </iframe>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10 md:p-14 bg-white border-t border-black/10">
              <div>
                <h4 className="font-serif text-[17px] mb-3 text-black">Address</h4>
                <p className="text-[13px] text-gray-600 leading-relaxed max-w-[280px]">PIK2 Pantai Indah Kapuk, Salembaran Jati, Kosambi, Kabupaten Tangerang, Banten 15214, Indonesia</p>
              </div>
              <div>
                <h4 className="font-serif text-[17px] mb-3 text-black">Email</h4>
                <p className="text-[13px] text-gray-600 leading-relaxed">info@dreamville.id<br />hello@dreamville.id</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121212] text-white pt-24 pb-8">
        <div className="max-w-[1400px] mx-auto px-4 md:px-16">
          <div className="flex flex-col md:flex-row justify-between border-b border-white/20 pb-16 mb-8 gap-12 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-4 mb-10">
                <div className="w-10 h-10 border border-white/50 rounded flex items-center justify-center">
                  <span className="text-xl font-serif">D</span>
                </div>
                <div className="flex flex-col items-start gap-[2px]">
                  <span className="font-serif text-lg tracking-[4px] font-semibold">DREAMVILLE</span>
                  <span className="text-[9px] tracking-[5px] uppercase">Beach Club</span>
                </div>
              </div>
              <div className="text-[13px] text-white/70 leading-[1.8]">
                <p className="mb-4"><strong className="font-medium text-white">Address</strong><br />PIK2, Jl. Sudirman Level 1, Jalan Jenderal Sudirman,<br />RT.01, Rawa Rengas, Jakarta Pusat 15214.</p>
                <p><strong className="font-medium text-white">Email</strong><br />hello@dreamville.com</p>
              </div>
            </div>
            <ul className="flex flex-col gap-3 text-[13px] tracking-widest uppercase items-center md:items-end justify-end">
              <li><a href="/" className="opacity-70 hover:opacity-100 transition-opacity">Home</a></li>
              <li><a href="/tasting-room" className="opacity-70 hover:opacity-100 transition-opacity">Tasting Room</a></li>
              <li><a href="/cabanas" className="opacity-70 hover:opacity-100 transition-opacity">Cabanas</a></li>
              <li><a href="/tabloid" className="opacity-70 hover:opacity-100 transition-opacity">Tabloid</a></li>
              <li><a href="/sunset-deck" className="opacity-70 hover:opacity-100 transition-opacity">Sunset Deck</a></li>
            </ul>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs opacity-50 text-center md:text-left">Copyright © 2024. PT Dreamville Destination Management. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity"><InstagramIcon /></a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity"><YoutubeIcon /></a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity"><FacebookIcon /></a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

// Minimal inline SVG Icons to avoid external dependencies
function ArrowRightIcon(props: any) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}

function ChevronLeftIcon(props: any) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  );
}

function ChevronRightIcon(props: any) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );
}

function InstagramIcon(props: any) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

function FacebookIcon(props: any) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  );
}

function YoutubeIcon(props: any) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
    </svg>
  );
}
