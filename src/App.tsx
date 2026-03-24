import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const menuData = {
  appetizers: [
    { name: "Truffle Hummus", price: "95 AED", desc: "Silky chickpea purée, black winter truffle, extra virgin olive oil, warm pita." },
    { name: "Wagyu Shawarma Bites", price: "145 AED", desc: "A5 Wagyu beef, tahini emulsion, sumac onions, micro cilantro." },
    { name: "Scallop Ceviche", price: "120 AED", desc: "Hokkaido scallops, blood orange ponzu, jalapeño, compressed watermelon radish." },
    { name: "Foie Gras Kibbeh", price: "160 AED", desc: "Traditional bulgur shell, rich foie gras center, pomegranate molasses." },
    { name: "Grilled Halloumi", price: "85 AED", desc: "Cyprus halloumi, local fig jam, toasted pine nuts, za'atar." },
    { name: "Spiced Lamb Sambousek", price: "90 AED", desc: "Crispy pastry, spiced minced lamb, pine nuts, mint yogurt dip." },
    { name: "Muhammara", price: "80 AED", desc: "Roasted red pepper and walnut dip, Aleppo chili, pomegranate." },
    { name: "Smoked Eggplant Carpaccio", price: "110 AED", desc: "Charred eggplant, tahini dressing, heirloom cherry tomatoes, basil." },
    { name: "Za'atar Crusted Tuna", price: "135 AED", desc: "Yellowfin tuna, za'atar crust, citrus labneh, cucumber ribbons." },
    { name: "Lobster Mutabbaq", price: "175 AED", desc: "Stuffed savory pastry, Omani lobster, spiced leeks, saffron aioli." },
    { name: "Moutabal", price: "80 AED", desc: "Smoked eggplant, sesame paste, garlic, lemon juice, olive oil." },
    { name: "Caviar & Blinis", price: "450 AED", desc: "Beluga caviar, traditional garnishes, buckwheat blinis." }
  ],
  mains: [
    { name: "24K Gold Tomahawk", price: "1200 AED", desc: "1.2kg Wagyu tomahawk, edible 24K gold leaf, truffle jus, roasted garlic." },
    { name: "Saffron Sea Bass", price: "280 AED", desc: "Pan-seared Chilean sea bass, saffron risotto, charred asparagus." },
    { name: "Camel Tenderloin", price: "320 AED", desc: "Locally sourced camel, date and cardamom jus, parsnip purée." },
    { name: "Slow-Roasted Lamb Ouzi", price: "290 AED", desc: "Braised lamb shoulder, spiced oriental rice, toasted nuts, cucumber yogurt." },
    { name: "Harissa Glazed Black Cod", price: "310 AED", desc: "Miso and harissa marinated cod, bok choy, ginger dashi." },
    { name: "Wagyu Ribeye", price: "450 AED", desc: "Grade 9+ Australian Wagyu, smoked bone marrow, wild mushrooms." },
    { name: "Pomegranate Duck", price: "260 AED", desc: "Dry-aged duck breast, pomegranate reduction, braised endive." },
    { name: "Truffle Mushroom Majboos", price: "220 AED", desc: "Traditional spiced rice, wild forest mushrooms, black truffle shavings." },
    { name: "Sumac Spiced Chicken", price: "190 AED", desc: "Corn-fed chicken breast, sumac crust, freekeh pilaf, garlic toum." },
    { name: "Lobster Thermidor", price: "480 AED", desc: "Omani rock lobster, creamy mustard sauce, gruyère crust, za'atar dust." },
    { name: "Pan-Seared Scallops", price: "240 AED", desc: "Jumbo scallops, cauliflower purée, veal bacon crisp, caper beurre blanc." },
    { name: "Spiced Venison Loin", price: "340 AED", desc: "New Zealand venison, sweet potato fondant, blackberry and juniper jus." }
  ],
  desserts: [
    { name: "Rose Water Panna Cotta", price: "85 AED", desc: "Silken cream, candied rose petals, pistachio crumble." },
    { name: "Pistachio Baklava Cheesecake", price: "95 AED", desc: "Crispy phyllo, rich cream cheese, crushed pistachios, honey syrup." },
    { name: "Saffron Milk Cake", price: "90 AED", desc: "Tres leches sponge, saffron infused milk, whipped cream, 24k gold flakes." },
    { name: "Date Pudding", price: "85 AED", desc: "Warm sticky date pudding, toffee sauce, camel milk ice cream." },
    { name: "Cardamom Fondant", price: "95 AED", desc: "Melting chocolate center, cardamom infusion, vanilla bean gelato." },
    { name: "Kunafa", price: "90 AED", desc: "Traditional sweet cheese, crispy kataifi, orange blossom syrup." },
    { name: "Luqaimat", price: "75 AED", desc: "Crispy Emirati sweet dumplings, date molasses, sesame seeds." },
    { name: "Arabic Coffee Tiramisu", price: "85 AED", desc: "Mascarpone mousse, gahwa soaked ladyfingers, cocoa dusting." },
    { name: "Fig and Honey Tart", price: "80 AED", desc: "Fresh local figs, wild honey glaze, almond frangipane." },
    { name: "Pomegranate Sorbet", price: "70 AED", desc: "Refreshing dairy-free sorbet, fresh mint, mixed berries." },
    { name: "Gold Leaf Macarons", price: "110 AED", desc: "Assortment of six signature flavors, hand-painted with edible gold." },
    { name: "Mahalabia", price: "75 AED", desc: "Middle Eastern milk pudding, apricot compote, crushed almonds." }
  ],
  drinks: [
    { name: "Desert Rose", price: "65 AED", desc: "Rose water, lychee juice, fresh lemon, sparkling water, edible flower." },
    { name: "Arabian Nights", price: "70 AED", desc: "Blackberry purée, activated charcoal, ginger beer, lime." },
    { name: "Saffron Spritz", price: "85 AED", desc: "Saffron infused gin, prosecco, soda water, orange twist." },
    { name: "The Burj Illusion", price: "95 AED", desc: "Vodka, blue curaçao, pineapple, dry ice smoke presentation." },
    { name: "Date Old Fashioned", price: "90 AED", desc: "Bourbon, date syrup, angostura bitters, smoked cinnamon." },
    { name: "Pomegranate Mojito", price: "65 AED", desc: "Fresh mint, lime, pomegranate seeds, white rum, soda." },
    { name: "Cardamom Espresso Martini", price: "85 AED", desc: "Vodka, espresso, coffee liqueur, crushed cardamom." },
    { name: "Frankincense Smoke", price: "110 AED", desc: "Aged rum, sweet vermouth, campari, frankincense smoke dome." },
    { name: "Hibiscus Oasis", price: "60 AED", desc: "Cold-brewed hibiscus tea, agave, fresh lime, mint." },
    { name: "Citrus & Mint Lemonade", price: "55 AED", desc: "Freshly squeezed lemons, muddled mint, touch of honey." },
    { name: "Gold Dusted Champagne", price: "250 AED", desc: "Premium vintage champagne, 24k edible gold flakes." },
    { name: "Sommelier's Reserve", price: "450 AED", desc: "A curated selection of five distinct pours to complement the tasting menu." }
  ]
};

const MenuCategory = ({ title, items }: { title: string, items: any[] }) => (
  <div className="reveal">
    <h3 className="text-3xl font-serif text-offwhite mb-8 flex items-center gap-4">
      <span className="italic">{title}</span>
      <span className="flex-grow h-[1px] bg-gray-800"></span>
    </h3>
    <div className="space-y-8">
      {items.map((item, idx) => (
        <div key={idx} className="menu-item cursor-pointer relative pb-4 group">
          <div className="flex justify-between items-baseline mb-2">
            <h4 className="text-xl font-serif text-offwhite group-hover:text-gold transition-colors duration-300">{item.name}</h4>
            <span className="text-gold font-sans text-sm tracking-widest whitespace-nowrap ml-4">{item.price}</span>
          </div>
          <p className="text-muted font-sans text-sm font-light pr-8">{item.desc}</p>
          <div className="line absolute bottom-0 left-0"></div>
        </div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reservationsRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Navbar Scroll Effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Hero Animations
    const heroElems = gsap.utils.toArray('.hero-elem');
    gsap.fromTo(heroElems, 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2
      }
    );

    // Parallax Hero Image
    gsap.to('.hero-bg', {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Parallax About Image
    gsap.to('.parallax-img', {
      yPercent: -15,
      ease: "none",
      scrollTrigger: {
        trigger: ".parallax-container",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Scroll Reveal Animations
    const revealElements = gsap.utils.toArray('.reveal');
    revealElements.forEach((elem: any) => {
      gsap.fromTo(elem,
        { y: 40, opacity: 0 },
        {
          scrollTrigger: {
            trigger: elem,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out"
        }
      );
    });

    // Magnetic Buttons
    const magneticTargets = document.querySelectorAll('.magnetic-target');
    magneticTargets.forEach(target => {
      const wrap = target.parentElement;
      if (!wrap) return;
      
      const handleMouseMove = (e: MouseEvent) => {
        const rect = wrap.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(target, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" });
      };
      
      const handleMouseLeave = () => {
        gsap.to(target, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      };

      wrap.addEventListener('mousemove', handleMouseMove as EventListener);
      wrap.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        wrap.removeEventListener('mousemove', handleMouseMove as EventListener);
        wrap.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        (e.target as HTMLFormElement).reset();
      }, 3000);
    }, 2000);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="bg-charcoal text-offwhite min-h-screen font-sans">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'py-5 bg-transparent'}`} id="navbar">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="text-2xl font-serif text-gold tracking-widest uppercase">Lumina</a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10 items-center">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-xs tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">About</a>
            <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')} className="text-xs tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">Menu</a>
            <a href="#reservations" onClick={(e) => scrollToSection(e, 'reservations')} className="text-xs tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">Reservations</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-xs tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">Contact</a>
          </div>
          
          <div className="hidden md:block magnetic-wrap">
            <a href="#reservations" onClick={(e) => scrollToSection(e, 'reservations')} className="magnetic-target rounded-full border border-gold text-gold px-6 py-2.5 text-xs tracking-widest uppercase font-sans hover:bg-gold hover:text-charcoal transition-colors duration-300 inline-block">Book Table</a>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-gold focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-charcoal border-b border-gold/20 py-4 px-6 flex flex-col space-y-4 shadow-xl">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-sm tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">About</a>
            <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')} className="text-sm tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">Menu</a>
            <a href="#reservations" onClick={(e) => scrollToSection(e, 'reservations')} className="text-sm tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">Reservations</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-sm tracking-widest uppercase font-sans text-offwhite hover:text-gold transition-colors">Contact</a>
            <a href="#reservations" onClick={(e) => scrollToSection(e, 'reservations')} className="rounded-full border border-gold text-gold px-6 py-2.5 text-xs tracking-widest uppercase font-sans hover:bg-gold hover:text-charcoal transition-colors duration-300 inline-block text-center mt-4">Book Table</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" id="home" ref={heroRef}>
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" alt="Lumina Dining Interior" className="w-full h-full object-cover hero-bg scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mt-16">
          <span className="block text-gold font-sans tracking-[0.3em] uppercase text-sm mb-6 hero-elem">A Symphony of Senses</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-offwhite mb-8 leading-tight hero-elem">Culinary Brilliance <br/><span className="italic text-gold">Redefined</span></h1>
          <p className="text-lg font-sans text-muted mb-12 max-w-2xl mx-auto font-light hero-elem">Experience an immersive gastronomic journey in the heart of Downtown Dubai, where every detail is meticulously crafted to elevate your evening.</p>
          <div className="hero-elem magnetic-wrap">
            <a href="#reservations" onClick={(e) => scrollToSection(e, 'reservations')} className="magnetic-target rounded-full inline-block bg-gold text-charcoal font-sans font-medium px-10 py-4 text-sm tracking-widest uppercase hover:bg-gold-light transition-colors duration-300">Reserve Your Experience</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 bg-charcoal relative" id="about" ref={aboutRef}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative h-[600px] overflow-hidden rounded-3xl reveal parallax-container">
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop" alt="Chef plating" className="absolute inset-0 w-full h-[120%] object-cover parallax-img opacity-90" />
            <div className="absolute inset-0 border border-gold/20 m-6 pointer-events-none rounded-2xl"></div>
          </div>
          <div className="order-1 lg:order-2 reveal">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-gold"></div>
              <h4 className="text-gold font-sans tracking-[0.2em] uppercase text-xs">Our Philosophy</h4>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-offwhite mb-8 leading-tight">The Art of <br/><span className="italic">Fine Dining</span></h2>
            <div className="space-y-6 text-muted font-sans text-lg leading-relaxed font-light">
              <p>At Lumina Dining Dubai, we believe that every dish tells a story. We source the finest seasonal ingredients from local artisans, sustainable farms, and the Arabian Gulf to craft an unforgettable culinary narrative.</p>
              <p>Our approach marries time-honored Middle Eastern techniques with contemporary global innovation. We strip away the unnecessary, focusing purely on flavor, texture, and the emotional resonance of sharing a meal.</p>
              <p>Step into our world, where the ambiance is as carefully curated as the tasting menu, and let us illuminate your palate.</p>
            </div>
            <div className="mt-12">
              <p className="text-offwhite font-serif text-2xl italic">Julian Vance</p>
              <p className="text-gold font-sans text-xs tracking-widest uppercase mt-2">Executive Chef</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-24 md:py-32 bg-charcoal-light relative" id="menu" ref={menuRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-8 bg-gold"></div>
              <h4 className="text-gold font-sans tracking-[0.2em] uppercase text-xs">Culinary Journey</h4>
              <div className="h-[1px] w-8 bg-gold"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-offwhite">The Menu</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-20">
            <MenuCategory title="Appetizers" items={menuData.appetizers} />
            <MenuCategory title="Main Courses" items={menuData.mains} />
            <MenuCategory title="Desserts" items={menuData.desserts} />
            <MenuCategory title="Libations" items={menuData.drinks} />
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-24 md:py-32 bg-charcoal relative" id="reservations" ref={reservationsRef}>
        <div className="max-w-4xl mx-auto px-6 reveal">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-offwhite mb-4">Reserve a Table</h2>
            <p className="text-muted font-sans font-light">Join us for an evening of culinary excellence. Please fill out the form below.</p>
          </div>
          
          <form onSubmit={handleReservationSubmit} className="bg-charcoal-light p-8 md:p-12 border border-gray-800 rounded-3xl shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <label htmlFor="name" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Full Name</label>
                <input type="text" id="name" required className="w-full bg-charcoal/50 border border-gray-700 rounded-full px-5 py-3 text-offwhite font-sans transition-colors placeholder-gray-600 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Email Address</label>
                <input type="email" id="email" required className="w-full bg-charcoal/50 border border-gray-700 rounded-full px-5 py-3 text-offwhite font-sans transition-colors placeholder-gray-600 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="john@example.com" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Phone Number</label>
                <input type="tel" id="phone" required className="w-full bg-charcoal/50 border border-gray-700 rounded-full px-5 py-3 text-offwhite font-sans transition-colors placeholder-gray-600 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="+971 50 000 0000" />
              </div>
              <div>
                <label htmlFor="guests" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Number of Guests</label>
                <select id="guests" required className="w-full bg-charcoal/50 border border-gray-700 rounded-full px-5 py-3 text-offwhite font-sans transition-colors cursor-pointer focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold appearance-none">
                  <option value="1" className="bg-charcoal-light">1 Guest</option>
                  <option value="2" className="bg-charcoal-light" defaultValue="2">2 Guests</option>
                  <option value="3" className="bg-charcoal-light">3 Guests</option>
                  <option value="4" className="bg-charcoal-light">4 Guests</option>
                  <option value="5" className="bg-charcoal-light">5 Guests</option>
                  <option value="6+" className="bg-charcoal-light">6+ Guests</option>
                </select>
              </div>
              <div>
                <label htmlFor="date" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Date</label>
                <input type="date" id="date" required className="w-full bg-charcoal/50 border border-gray-700 rounded-full px-5 py-3 text-offwhite font-sans transition-colors cursor-pointer focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" style={{ colorScheme: 'dark' }} />
              </div>
              <div>
                <label htmlFor="time" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Time</label>
                <select id="time" required className="w-full bg-charcoal/50 border border-gray-700 rounded-full px-5 py-3 text-offwhite font-sans transition-colors cursor-pointer focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold appearance-none">
                  <option value="17:00" className="bg-charcoal-light">5:00 PM</option>
                  <option value="18:00" className="bg-charcoal-light">6:00 PM</option>
                  <option value="19:00" className="bg-charcoal-light" defaultValue="19:00">7:00 PM</option>
                  <option value="20:00" className="bg-charcoal-light">8:00 PM</option>
                  <option value="21:00" className="bg-charcoal-light">9:00 PM</option>
                </select>
              </div>
            </div>
            <div className="mb-10">
              <label htmlFor="requests" className="block text-xs font-sans tracking-widest uppercase text-muted mb-2 ml-2">Special Requests / Allergies</label>
              <textarea id="requests" rows={3} className="w-full bg-charcoal/50 border border-gray-700 rounded-2xl px-5 py-4 text-offwhite font-sans transition-colors placeholder-gray-600 resize-none focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Let us know how we can make your evening special..."></textarea>
            </div>
            <div className="text-center magnetic-wrap w-full">
              <button 
                type="submit" 
                disabled={isSubmitting || isSubmitted}
                className={`magnetic-target w-full rounded-full font-sans font-medium py-4 text-sm tracking-widest uppercase transition-colors duration-300 flex justify-center items-center ${
                  isSubmitted ? 'bg-green-600 text-white' : 'bg-gold text-charcoal hover:bg-gold-light'
                } ${isSubmitting ? 'is-loading' : ''}`}
              >
                <span className="btn-txt">{isSubmitted ? 'Reservation Confirmed' : 'Confirm Reservation'}</span>
                <span className="loader"></span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal-light border-t border-gray-800 pt-20 pb-10" id="contact" ref={footerRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 reveal">
            <div>
              <h4 className="text-2xl font-serif text-gold mb-6 uppercase tracking-widest">Lumina</h4>
              <p className="text-muted font-sans text-sm font-light leading-relaxed mb-6">Elevating the standard of fine dining through passion, precision, and the finest ingredients.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted hover:text-gold transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="text-muted hover:text-gold transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h5 className="text-offwhite font-sans text-xs tracking-widest uppercase mb-6">Contact</h5>
              <ul className="space-y-4 text-muted font-sans text-sm font-light">
                <li>Boulevard Plaza, Tower 1<br/>Downtown Dubai, UAE</li>
                <li><a href="mailto:reservations@luminadubai.com" className="hover:text-gold transition-colors">reservations@luminadubai.com</a></li>
                <li><a href="tel:+97145550198" className="hover:text-gold transition-colors">+971 4 555 0198</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-offwhite font-sans text-xs tracking-widest uppercase mb-6">Hours</h5>
              <ul className="space-y-4 text-muted font-sans text-sm font-light">
                <li className="flex justify-between"><span>Mon - Wed</span><span>5:00 PM - 11:00 PM</span></li>
                <li className="flex justify-between"><span>Thu - Sat</span><span>5:00 PM - 12:00 AM</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>
            
            <div className="h-48 w-full bg-gray-800 rounded-3xl overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178510024318!2d55.27218771500615!3d25.197197000000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e502e1ceb7e2!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1625680000000!5m2!1sen!2sae" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(80%)' }} 
                allowFullScreen={false} 
                loading="lazy"
                title="Lumina Dining Location"
              ></iframe>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 font-sans text-xs tracking-wider uppercase">&copy; 2024 Lumina Dining Dubai. All rights reserved.</p>
            <div className="flex space-x-6">
              <button onClick={() => setActiveModal('privacy')} className="text-gray-600 hover:text-gold font-sans text-xs tracking-wider uppercase transition-colors cursor-pointer">Privacy Policy</button>
              <button onClick={() => setActiveModal('tos')} className="text-gray-600 hover:text-gold font-sans text-xs tracking-wider uppercase transition-colors cursor-pointer">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <div className={`modal fixed inset-0 flex items-center justify-center px-4 ${activeModal === 'privacy' ? 'active' : ''}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm modal-bg cursor-pointer" onClick={() => setActiveModal(null)}></div>
        <div className="modal-content relative bg-charcoal border border-gray-800 w-full max-w-2xl max-h-[80vh] flex flex-col rounded-3xl shadow-2xl">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <h3 className="text-2xl font-serif text-gold">Privacy Policy</h3>
            <button onClick={() => setActiveModal(null)} className="text-muted hover:text-offwhite transition-colors cursor-pointer">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-8 overflow-y-auto custom-scroll text-muted font-sans text-sm font-light leading-relaxed space-y-6">
            <p>At Lumina Dining Dubai, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This policy outlines how we collect, use, and safeguard the data you provide to us when making a reservation or interacting with our website.</p>
            <p>We collect information such as your name, email address, phone number, and any special dietary requirements solely for the purpose of fulfilling your reservation and enhancing your dining experience. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties without your explicit consent.</p>
            <p>Our website employs industry-standard security measures to protect against the loss, misuse, or alteration of information that we have collected from you. By using our site and services, you consent to our privacy policy. If you have any questions regarding this policy, please contact our management team.</p>
          </div>
        </div>
      </div>

      {/* Terms of Service Modal */}
      <div className={`modal fixed inset-0 flex items-center justify-center px-4 ${activeModal === 'tos' ? 'active' : ''}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm modal-bg cursor-pointer" onClick={() => setActiveModal(null)}></div>
        <div className="modal-content relative bg-charcoal border border-gray-800 w-full max-w-2xl max-h-[80vh] flex flex-col rounded-3xl shadow-2xl">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <h3 className="text-2xl font-serif text-gold">Terms of Service</h3>
            <button onClick={() => setActiveModal(null)} className="text-muted hover:text-offwhite transition-colors cursor-pointer">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-8 overflow-y-auto custom-scroll text-muted font-sans text-sm font-light leading-relaxed space-y-6">
            <p>Welcome to Lumina Dining Dubai. By accessing our website and utilizing our reservation services, you agree to comply with and be bound by the following terms and conditions of use. Please review these terms carefully before making a booking.</p>
            <p>Reservations are subject to availability. We kindly request that any cancellations or modifications to your booking be made at least 24 hours in advance. Failure to arrive for a confirmed reservation without prior notice may result in a cancellation fee charged to the card on file, as our ingredients are sourced specifically for our expected guests.</p>
            <p>Lumina Dining enforces a smart-casual dress code to maintain the elegant atmosphere of our dining room. We reserve the right to refuse service to anyone who does not adhere to our policies. All content on this website, including text, graphics, and logos, is the property of Lumina Dining and protected by applicable copyright laws.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
