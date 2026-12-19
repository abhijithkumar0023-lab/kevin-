import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, ChevronRight, Printer, Star } from 'lucide-react';
import brandLogo from './assets/brand_logo.png';
import heroVideo1 from './assets/hero-video-1.mp4';
import heroVideo2 from './assets/hero-video-2.mp4';
import heroBgCream from './assets/hero_bg_cream.jpg';
import printScreen from './assets/print_screen.jpg';
import printDtf from './assets/print_dtf.jpg';
import printEmbroidery from './assets/print_embroidery.jpg';
import printVinyl from './assets/print_vinyl.jpg';
import heroFabric from './assets/hero_fabric.jpg';
import bestsellerTote from './assets/bestseller_tote.jpg';
import toteBurgundy from './assets/tote_burgundy.jpg';
import toteSage from './assets/tote_sage.jpg';
import toteTerracotta from './assets/tote_terracotta.jpg';
import marketShopper from './assets/market_shopper.jpg';
import shopperOlive from './assets/shopper_olive.jpg';
import shopperBurgundy from './assets/shopper_burgundy.jpg';
import customPrintBag from './assets/custom_print_bag.jpg';
import printbagBurgundy from './assets/printbag_burgundy.jpg';
import institutionalShirt from './assets/institutional_shirt.jpg';
import shirtBurgundy from './assets/shirt_burgundy.jpg';
import capabilitiesPair from './assets/capabilities_pair.jpg';
import poplinBurgundy from './assets/poplin_burgundy.jpg';
import poplinSage from './assets/poplin_sage.jpg';
import artisanModern from './assets/artisan_modern.jpg';
import contactPhone from './assets/contact_phone.jpg';
import yarnSpoolsBg from './assets/yarn_spools_bg.jpg';
import schoolEvents from './assets/school_events.jpg';
import collegeFests from './assets/college_fests.jpg';
import corporateGoodies from './assets/corporate_goodies.jpg';

const WHATSAPP_NUMBER = '910000000000';
const DISPLAY_PHONE = '+91 00000 00000';
const DISPLAY_EMAIL = 'export@threadsntrendz.in';

const IMAGES = {
  logo: brandLogo,
  heroFabric,
  bestsellerTote,
  toteBurgundy,
  toteSage,
  toteTerracotta,
  marketShopper,
  shopperOlive,
  shopperBurgundy,
  customPrintBag,
  printbagBurgundy,
  institutionalShirt,
  shirtBurgundy,
  capabilitiesPair,
  poplinBurgundy,
  poplinSage,
  artisanModern,
  contactPhone,
  yarnSpoolsBg,
  schoolEvents,
  collegeFests,
  corporateGoodies,
};

// Hero arched video gallery (ordered left -> right).
// Reuses the 2 imported videos for now — swap any `src` below to change an arch later.
const HERO_VIDEOS = [
  { id: 'arch-1', label: 'Left Outer', src: heroVideo1, poster: IMAGES.schoolEvents },
  { id: 'arch-2', label: 'Left Mid', src: heroVideo2, poster: IMAGES.toteBurgundy },
  { id: 'arch-3', label: 'Center', src: heroVideo1, poster: IMAGES.collegeFests },
  { id: 'arch-4', label: 'Right Mid', src: heroVideo2, poster: IMAGES.corporateGoodies },
  { id: 'arch-5', label: 'Right Outer', src: heroVideo1, poster: IMAGES.institutionalShirt },
];

const PRODUCTS = [
  {
    id: 'prod-heritage-tote',
    name: 'Heritage Heavy Canvas Tote',
    category: 'Tote Bags',
    tag: 'Best Seller',
    gsm: '320 GSM',
    moq: 50,
    leadTime: '7–14 Days',
    ordersReleased: '4,200+',
    description:
      'Durable box-bottom cotton tote built for school farewells, college fest kits, and festive employee goodies with custom logo printing.',
    variants: [
      { id: 'c1', hex: '#E8DFCF', image: IMAGES.bestsellerTote },
      { id: 'c2', hex: '#5A1B20', image: IMAGES.toteBurgundy },
      { id: 'c3', hex: '#5D6E5E', image: IMAGES.toteSage },
      { id: 'c4', hex: '#B46244', image: IMAGES.toteTerracotta },
    ],
  },
  {
    id: 'prod-market-shopper',
    name: 'Nilgiris Market Shopper',
    category: 'Market Shoppers',
    tag: 'Event Favorite',
    gsm: '360 GSM',
    moq: 50,
    leadTime: '10–16 Days',
    ordersReleased: '2,850+',
    description:
      'Structured wide-gusset tote pairing cotton canvas panels with golden jute — ideal for conferences, expos, and festive employee goodies.',
    variants: [
      { id: 'c1', hex: '#C6A982', image: IMAGES.marketShopper },
      { id: 'c2', hex: '#495B44', image: IMAGES.shopperOlive },
      { id: 'c3', hex: '#5A1F24', image: IMAGES.shopperBurgundy },
    ],
  },
  {
    id: 'prod-botanical-carry',
    name: 'Custom Print Carry Bags',
    category: 'Custom Print',
    tag: 'Custom Artwork',
    gsm: '280 GSM',
    moq: 50,
    leadTime: '7–14 Days',
    ordersReleased: '3,100+',
    description:
      'Crisp screen and DTF printing for school crests, college club emblems, and brand logos on soft, reusable cotton carry bags.',
    variants: [
      { id: 'c1', hex: '#E6DAC6', image: IMAGES.customPrintBag },
      { id: 'c2', hex: '#5A1B20', image: IMAGES.printbagBurgundy },
    ],
  },
  {
    id: 'prod-custom-tshirt',
    name: 'Custom Printed T-Shirts',
    category: 'Custom T-Shirts',
    tag: 'Made for Teams',
    gsm: '180 GSM',
    moq: 30,
    leadTime: '7–14 Days',
    ordersReleased: '2,400+',
    description:
      'Soft 100% cotton T-shirts customized with your school crest, college fest logo, club artwork, or company brand using DTF, screen printing, or vinyl.',
    variants: [
      { id: 'c1', hex: '#F3EEE3', image: IMAGES.capabilitiesPair },
      { id: 'c2', hex: '#541820', image: IMAGES.shirtBurgundy },
      { id: 'c3', hex: '#1F3B5C', image: IMAGES.institutionalShirt },
    ],
  },
  {
    id: 'prod-institutional-indigo',
    name: 'Institutional Oxford Shirts',
    category: 'Shirts',
    tag: 'Team Uniform',
    gsm: '155 GSM',
    moq: 30,
    leadTime: '12–20 Days',
    ordersReleased: '1,950+',
    description:
      'Breathable cotton button-downs tailored for school staff, college committees, and corporate teams with chest embroidery or prints.',
    variants: [
      { id: 'c1', hex: '#1F3B5C', image: IMAGES.institutionalShirt },
      { id: 'c2', hex: '#541820', image: IMAGES.shirtBurgundy },
    ],
  },
  {
    id: 'prod-atelier-poplin',
    name: 'Executive Poplin Dress Shirt',
    category: 'Shirts',
    tag: 'Corporate Wear',
    gsm: '130 GSM',
    moq: 30,
    leadTime: '12–20 Days',
    ordersReleased: '1,400+',
    description:
      'Crisp, comfortable shirting finished with neat custom monograms or brand logos for festive employee goodies, onboarding, and events.',
    variants: [
      { id: 'c1', hex: '#F3EEE3', image: IMAGES.capabilitiesPair },
      { id: 'c2', hex: '#541820', image: IMAGES.poplinBurgundy },
      { id: 'c3', hex: '#5D6E5E', image: IMAGES.poplinSage },
    ],
  },
];

const FAQS = [
  {
    q: 'What is the minimum order quantity (MOQ) for custom printing?',
    a: 'We accept bulk orders starting from 30 shirts or 50 tote bags per design, with flexible tiers for large school, college, and corporate events.',
  },
  {
    q: 'Can we mix different shirt sizes in a single order?',
    a: 'Yes. You can combine XS, S, M, L, XL, XXL (and kids’ sizes for school events) in one order using the Shirt Size Breakdown fields in our enquiry form.',
  },
  {
    q: 'Do we get to see a mock-up before printing starts?',
    a: 'Yes — every order includes a free digital mock-up showing your logo placement, colors, and sizing on the shirt or tote bag for your approval before bulk printing.',
  },
  {
    q: 'What artwork file formats do you accept?',
    a: 'You can upload PNG, JPG, SVG, PDF, or AI files directly in the enquiry form, or share a rough logo/draft over WhatsApp and our design team will prep it.',
  },
  {
    q: 'How fast can you deliver for an upcoming fest or company event?',
    a: 'Standard custom orders ship within 7–20 days depending on quantity and print method. For urgent event dates, tap WhatsApp for quick stock dispatch.',
  },
  {
    q: 'How should printed shirts and tote bags be washed?',
    a: 'Wash inside-out in cold water with mild detergent and line-dry in the shade. Avoid direct ironing over printed logos to keep colors sharp.',
  },
];

function WhatsAppIcon({ className = 'w-5 h-5 shrink-0' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.15 1.6 5.96L0 24l6.25-1.64a11.9 11.9 0 0 0 5.81 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.98 2.9a9.81 9.81 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function CurvedGallery({ items }) {
  const [angleOffset, setAngleOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId;
    let last = performance.now();
    const speedDegPerSec = 15;

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!pausedRef.current) {
        setAngleOffset((prev) => (prev + speedDegPerSec * dt) % 360);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const count = items.length;
  const step = 360 / count;
  const radius = 620;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full h-[300px] sm:h-[360px] lg:h-[400px] overflow-hidden flex items-center select-none"
      style={{ perspective: '900px', perspectiveOrigin: '50% 50%' }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {items.map((item, idx) => {
          let deg = (idx * step + angleOffset) % 360;
          if (deg > 180) deg -= 360;
          if (deg < -180) deg += 360;

          const visible = Math.abs(deg) <= 82;
          if (!visible) return null;

          const rad = (deg * Math.PI) / 180;
          const x = radius * Math.sin(rad);
          const z = radius * (1 - Math.cos(rad)) - 190;
          const opacity = 1;

          return (
            <div
              key={`${item.alt}-${idx}`}
              style={{
                transform: `translate3d(${x}px, 0px, ${z}px) rotateY(${-deg}deg)`,
                opacity,
                zIndex: Math.round(Math.abs(deg) * 10),
              }}
              className="absolute w-[180px] sm:w-[210px] lg:w-[235px] h-[235px] sm:h-[270px] lg:h-[295px] rounded-2xl overflow-hidden shadow-[0_20px_44px_rgba(46,12,15,0.2)] border border-[#EAD9C0]/60 bg-[#F5EBDC] will-change-transform"
            >
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-full object-cover block pointer-events-none"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('home');
  const [shopFilter, setShopFilter] = useState('All');
  const [selectedVariants, setSelectedVariants] = useState({
    'prod-heritage-tote': 0,
    'prod-market-shopper': 0,
    'prod-botanical-carry': 0,
    'prod-custom-tshirt': 0,
    'prod-institutional-indigo': 0,
    'prod-atelier-poplin': 0,
  });
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [occasion, setOccasion] = useState('College');
  const [eventDate, setEventDate] = useState('');
  const [logoName, setLogoName] = useState('');
  const [sizes, setSizes] = useState({ S: '', M: '', L: '', XL: '', XXL: '' });
  const [enquiryVolume, setEnquiryVolume] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [toast, setToast] = useState('');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [leavingIdx, setLeavingIdx] = useState(null);
  const [deckCursor, setDeckCursor] = useState({ x: 0, y: 0, visible: false });

  const TESTIMONIALS = [
    {
      num: '01',
      role: 'School Event Coordinator',
      tag: 'Annual Day & Farewell',
      img: IMAGES.schoolEvents,
      quote:
        'Our farewell tote bags arrived three days before the ceremony with sharp crest printing and zero color bleed after washing.',
    },
    {
      num: '02',
      role: 'College Fest Committee',
      tag: 'Cultural Fest Kits',
      img: IMAGES.collegeFests,
      quote:
        'Getting a digital mock-up first made approvals easy across our committee. Mixing S to XXL shirt sizes in one batch was effortless.',
    },
    {
      num: '03',
      role: 'Corporate HR & People Team',
      tag: 'Onboarding Welcome Kits',
      img: IMAGES.corporateGoodies,
      quote:
        'The embroidered Oxford shirts and matching cotton totes feel genuinely premium for new joiner welcome packs.',
    },
    {
      num: '04',
      role: 'Alumni Reunion Lead',
      tag: 'Heavyweight Canvas Totes',
      img: IMAGES.bestsellerTote,
      quote:
        'Our batch loved the 320 GSM box-bottom totes — crisp logo colors, sturdy handles, and packed neatly ahead of reunion weekend.',
    },
    {
      num: '05',
      role: 'Faculty & Staff Admin',
      tag: 'Institutional Oxford Shirts',
      img: IMAGES.institutionalShirt,
      quote:
        'Breathable fabric and clean chest embroidery made our annual day staff shirts comfortable through a full day of events.',
    },
    {
      num: '06',
      role: 'Festive Gifting Coordinator',
      tag: 'Festive Employee Goodies',
      img: IMAGES.customPrintBag,
      quote:
        'From WhatsApp artwork sharing to final delivery, the entire festive batch was smooth, fast, and true to the approved mock-up.',
    },
  ];

  const handleNextTestimonial = () => {
    if (leavingIdx !== null) return;
    const current = testimonialIdx;
    setLeavingIdx(current);
    setTestimonialIdx((current + 1) % TESTIMONIALS.length);
    setTimeout(() => setLeavingIdx(null), 650);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const openWhatsApp = (msg) => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const buildCartSummary = (list = cart) => {
    if (!list.length) return '';
    return (
      'Selected items from cart:\n' +
      list.map((i) => `• ${i.name} (${i.gsm}) — Qty: ${i.qty}`).join('\n')
    );
  };

  const syncCartToEnquiry = (list = cart) => {
    if (list.length) {
      const total = list.reduce((a, i) => a + i.qty, 0);
      setEnquiryVolume(String(total));
      setEnquiryMessage(buildCartSummary(list));
    }
  };

  const navigateTo = (targetPage, filter) => {
    if (filter) setShopFilter(filter);
    if (targetPage === 'contact') syncCartToEnquiry();
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goEnquiry = (occ) => {
    setOccasion(occ);
    syncCartToEnquiry();
    setPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isInCart = (pid) => {
    const p = PRODUCTS.find((x) => x.id === pid);
    const v = p.variants[selectedVariants[pid] || 0];
    return cart.some((i) => i.key === `${pid}::${v.id}`);
  };

  const addToCart = (pid) => {
    const p = PRODUCTS.find((x) => x.id === pid);
    const v = p.variants[selectedVariants[pid] || 0];
    const key = `${pid}::${v.id}`;
    setCart((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, name: p.name, gsm: p.gsm, hex: v.hex, image: v.image, qty: 1 }];
    });
    showToast(`Added "${p.name}" to your cart.`);
  };

  const addComboKit = () => {
    const tote = PRODUCTS[0];
    const tv = tote.variants[selectedVariants[tote.id] || 0];
    const shirt = PRODUCTS[3];
    const sv = shirt.variants[selectedVariants[shirt.id] || 0];
    setCart((prev) => {
      let next = [...prev];
      [
        { key: `${tote.id}::${tv.id}`, name: tote.name, gsm: tote.gsm, hex: tv.hex, image: tv.image },
        { key: `${shirt.id}::${sv.id}`, name: shirt.name, gsm: shirt.gsm, hex: sv.hex, image: sv.image },
      ].forEach((item) => {
        const idx = next.findIndex((i) => i.key === item.key);
        if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        else next.push({ ...item, qty: 1 });
      });
      return next;
    });
    setCartOpen(true);
    showToast('Added Shirt + Tote Bag Event Kit to your cart.');
  };

  const changeQty = (key, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  };

  const enquireFromCart = () => {
    syncCartToEnquiry();
    setCartOpen(false);
    setPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Cart items automatically filled in the enquiry form.');
  };

  const totalSizes = Object.values(sizes).reduce((sum, v) => sum + (parseInt(v, 10) || 0), 0);
  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  const bestSeller = PRODUCTS[0];
  const bestSellers = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[3]];
  const bestSellerAccents = [
    { bg: '#EBD5B3', text: '#4A2E14' },
    { bg: '#DDE5D8', text: '#26412D' },
    { bg: '#EBD6D8', text: '#4A0E14' },
  ];
  const filteredProducts =
    shopFilter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === shopFilter);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      showToast('Please enter your email address.');
      return;
    }
    setNewsletterDone(true);
    setNewsletterEmail('');
    showToast('Thank you for subscribing to Threads and Trendz.');
  };

  return (
    <div className="min-h-screen bg-[#FCF8F2] text-[#2E0C0F]">
      {/* HEADER */}
      <header
        className={`${
          page === 'home'
            ? 'absolute top-0 left-0 right-0'
            : 'sticky top-0 bg-[#FCF8F2]/95 backdrop-blur-md border-b border-[#E8D8C2]'
        } w-full z-40`}
      >
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-10 h-[76px] sm:h-[80px] grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8 lg:gap-12">
          {/* Left of Logo: Home, About */}
          <nav
            aria-label="Primary Left"
            className="hidden md:flex items-center justify-end gap-8 text-[18px]"
          >
            {['home', 'about'].map((id) => (
              <button
                key={id}
                onClick={() => navigateTo(id)}
                className={`capitalize py-1 transition cursor-pointer ${
                  page === id
                    ? 'text-[#4A0E14] font-semibold border-b-2 border-[#4A0E14]'
                    : 'text-[#4E2326] hover:text-[#4A0E14]'
                }`}
              >
                {id}
              </button>
            ))}
          </nav>

          {/* Spacer on mobile so logo stays centered */}
          <div className="md:hidden" aria-hidden="true" />

          {/* Center: Brand Logo */}
          <div className="flex items-center justify-center">
            <button
              onClick={() => navigateTo('home')}
              className="bg-transparent border-0 p-0 focus:outline-none cursor-pointer"
              aria-label="Threads and Trendz Home"
            >
              <img
                src={IMAGES.logo}
                alt="Threads and Trendz"
                className="h-10 sm:h-12 w-auto object-contain block"
              />
            </button>
          </div>

          {/* Right of Logo: Shop & Cart (near logo) + Contact Us (far right) */}
          <div className="flex items-center justify-end md:justify-between gap-4 sm:gap-6 lg:gap-8">
            <div className="flex items-center gap-5 sm:gap-8">
              <button
                onClick={() => navigateTo('shop')}
                className={`hidden md:inline-block capitalize py-1 text-[18px] transition cursor-pointer ${
                  page === 'shop'
                    ? 'text-[#4A0E14] font-semibold border-b-2 border-[#4A0E14]'
                    : 'text-[#4E2326] hover:text-[#4A0E14]'
                }`}
              >
                shop
              </button>
              <button
                onClick={() => setCartOpen(true)}
                aria-label={`Open cart (${cartCount} items)`}
                className="py-1 text-[18px] text-[#4E2326] hover:text-[#4A0E14] transition cursor-pointer whitespace-nowrap"
              >
                {cartCount > 0 ? `Cart (${cartCount})` : 'Cart'}
              </button>
            </div>
            <button
              onClick={() => navigateTo('contact')}
              className={`hidden sm:inline-flex px-5 py-2 rounded-full text-sm uppercase tracking-wider transition shadow-sm cursor-pointer whitespace-nowrap ${
                page === 'contact'
                  ? 'bg-[#31080C] text-[#FCF8F2]'
                  : 'bg-[#4A0E14] text-[#FCF8F2] hover:bg-[#31080C]'
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-center gap-6 pb-2.5 text-[16px] border-t border-[#4A0E14]/10 pt-2">
          {['home', 'about', 'shop', 'contact'].map((id) => (
            <button
              key={id}
              onClick={() => navigateTo(id)}
              className={`capitalize cursor-pointer ${
                page === id ? 'text-[#4A0E14] font-semibold underline' : 'text-[#4E2326]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </header>

      {/* HOME PAGE */}
      {page === 'home' && (
        <>
          <section className="relative flex flex-col justify-between overflow-hidden bg-[#FCF8F2] text-[#2E0C0F] min-h-[100svh] pt-40 md:pt-[124px] pb-0">
            {/* Full-bleed cream silk swirl background */}
            <img
              src={heroBgCream}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
            />
            {/* Soft translucent cream tint (~25%) for crisp text readability */}
            <div
              className="absolute inset-0 pointer-events-none bg-[#FCF8F2]/25"
            />

            {/* Centered editorial copy */}
            <div className="relative z-10 max-w-[1560px] mx-auto w-full px-5 sm:px-8 text-center pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-5">
              <p
                className="hero-text-reveal text-[10px] uppercase tracking-[0.24em] text-[#7A4246] mb-2"
                style={{ animationDelay: '0.82s' }}
              >
                Schools · Colleges · Companies &amp; Festive Goodies
              </p>

              <h1
                className="hero-text-reveal font-heading text-[38px] sm:text-[52px] lg:text-[70px] leading-[1.06] font-normal text-[#4A0E14] lg:whitespace-nowrap"
                style={{ animationDelay: '0.94s' }}
              >
                Custom Printed Shirts &amp; Tote Bags
              </h1>

              <p
                className="hero-text-reveal mt-3 text-[18px] lg:text-[20px] leading-[1.4] text-[#5C3A3C] max-w-3xl mx-auto"
                style={{ animationDelay: '1.06s' }}
              >
                We turn your school crests, college fest logos, and company brands into custom-printed shirts, tote bags, and festive employee goodies — with free digital mock-ups before printing.
              </p>

              <div
                className="hero-text-reveal mt-5 flex flex-wrap items-center justify-center gap-3"
                style={{ animationDelay: '1.16s' }}
              >
                <button
                  onClick={() => navigateTo('shop')}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#4A0E14] text-[#FCF8F2] pl-6 pr-1.5 py-1.5 text-sm uppercase tracking-wider shadow-[0_12px_28px_rgba(74,14,20,0.24)] hover:bg-[#31080C] transition cursor-pointer"
                >
                  <span>Explore Collections</span>
                  <span className="w-8 h-8 rounded-full bg-[#FCF8F2] text-[#4A0E14] flex items-center justify-center transition-colors group-hover:bg-[#EBD5B3]">
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
                  </span>
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center rounded-full border border-[#4A0E14]/35 bg-white/65 px-6 py-2.5 text-sm uppercase tracking-wider text-[#4A0E14] hover:bg-white hover:border-[#4A0E14]/60 transition cursor-pointer"
                >
                  Get a Custom Quote
                </button>
              </div>
            </div>

            {/* 5 arched video frames rising flush from the ground */}
            <div className="relative z-10 w-full max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 mt-auto">
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-4 lg:gap-5 items-end">
                {HERO_VIDEOS.map((item, idx) => {
                  const archSizing = [
                    'hidden md:block h-[240px] lg:h-[310px]',
                    'block h-[220px] sm:h-[310px] lg:h-[400px]',
                    'block h-[285px] sm:h-[390px] lg:h-[490px]',
                    'block h-[220px] sm:h-[310px] lg:h-[400px]',
                    'hidden md:block h-[240px] lg:h-[310px]',
                  ][idx];
                  const archDelay = ['0.30s', '0.18s', '0.05s', '0.18s', '0.30s'][idx];

                  return (
                    <div
                      key={item.id}
                      style={{ animationDelay: archDelay }}
                      className={`hero-arch-rise group relative isolate overflow-hidden rounded-t-full bg-[#EBD5B3]/60 ring-1 ring-inset ring-[#4A0E14]/12 shadow-[0_-10px_32px_rgba(46,12,15,0.12)] ${archSizing}`}
                    >
                      <video
                        src={item.src}
                        poster={item.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        aria-label={`Threads and Trendz showcase video — ${item.label}`}
                        className="w-full h-full object-cover object-center block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(46,12,15,0.06) 0%, rgba(46,12,15,0) 35%, rgba(46,12,15,0.14) 100%)',
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="bg-[#420C12] text-[#F5E6D3] py-3 overflow-hidden">
            <div className="animate-marquee gap-10 text-xs uppercase tracking-[0.2em]">
              {[0, 1, 2, 3].map((k) => (
                <React.Fragment key={k}>
                  <span>SCHOOL EVENTS &amp; FAREWELLS</span>
                  <span>•</span>
                  <span>COLLEGE FEST &amp; CLUB KITS</span>
                  <span>•</span>
                  <span>CORPORATE WELCOME PACKS</span>
                  <span>•</span>
                  <span>FREE DIGITAL MOCK-UP</span>
                  <span>•</span>
                  <span>PAN-INDIA DISPATCH</span>
                  <span>•</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <h2 className="font-heading text-[32px] sm:text-[40px] lg:text-[46px] text-[#2A0B0E] leading-[1.08]">
                  Most Loved Best Sellers
                </h2>
                <button
                  onClick={() => navigateTo('shop')}
                  className="self-start sm:self-auto group inline-flex items-center gap-2.5 rounded-full bg-[#4A0E14] text-[#FCF8F2] px-7 py-3 text-sm uppercase tracking-wider shadow-[0_10px_24px_rgba(74,14,20,0.2)] hover:bg-[#31080C] transition cursor-pointer whitespace-nowrap"
                >
                  <span>View all products</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </button>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
                {bestSellers.map((item, cardIdx) => {
                  const variant = item.variants[selectedVariants[item.id] || 0];
                  const accent = bestSellerAccents[cardIdx];
                  const tags = [
                    { label: item.category, ...bestSellerAccents[0] },
                    { label: item.gsm, ...bestSellerAccents[1] },
                    { label: `MOQ ${item.moq}`, ...bestSellerAccents[2] },
                  ];

                  return (
                    <article key={item.id} className="group flex flex-col">
                      <div className="relative rounded-2xl overflow-hidden bg-[#F5EBDC] aspect-[4/3]">
                        <img
                          src={variant.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        {/* Inverted concave corner cutout matching reference */}
                        <div className="absolute bottom-0 right-0 w-[64px] h-[64px] rounded-tl-[32px] bg-[#FCF8F2] pointer-events-none" />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-[64px] w-[18px] h-[18px] pointer-events-none"
                          style={{
                            background:
                              'radial-gradient(circle at 0 0, transparent 17.5px, #FCF8F2 18px)',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-[64px] w-[18px] h-[18px] pointer-events-none"
                          style={{
                            background:
                              'radial-gradient(circle at 0 0, transparent 17.5px, #FCF8F2 18px)',
                          }}
                        />
                        <button
                          onClick={() => navigateTo('shop', item.category)}
                          title={`Shop ${item.category}`}
                          aria-label={`Shop ${item.name}`}
                          style={{
                            backgroundColor: accent.bg,
                            color: accent.text,
                          }}
                          className="absolute bottom-1.5 right-1.5 w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer"
                        >
                          <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
                        </button>
                      </div>

                      <h3 className="mt-4 font-heading text-2xl font-medium text-[#2E0C0F]">
                        {item.name}
                      </h3>

                      <p className="mt-1.5 text-[16px] lg:text-[17px] leading-[1.45] text-[#5C3A3C] line-clamp-2">
                        {item.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag.label}
                            style={{ backgroundColor: tag.bg, color: tag.text }}
                            className="inline-block rounded-md px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] font-medium"
                          >
                            {tag.label}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3.5 flex items-center gap-2.5">
                        {item.variants.map((v, idx) => (
                          <button
                            key={v.id}
                            onClick={() =>
                              setSelectedVariants((s) => ({ ...s, [item.id]: idx }))
                            }
                            style={{
                              backgroundColor: v.hex,
                              width: '22px',
                              height: '22px',
                              minWidth: '22px',
                              minHeight: '22px',
                            }}
                            className={`rounded-full border transition-transform cursor-pointer ${
                              (selectedVariants[item.id] || 0) === idx
                                ? 'ring-2 ring-[#4A0E14] ring-offset-2 ring-offset-[#FCF8F2] scale-110 border-white'
                                : 'border-[#CBB493]'
                            }`}
                            aria-label={`${item.name} color option ${idx + 1}`}
                          />
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="mt-20">
              <div className="max-w-3xl mb-10 sm:mb-12">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7A4246]">
                  Who We Print For
                </p>
                <h2 className="mt-1.5 font-heading text-[30px] sm:text-[38px] lg:text-[46px] text-[#2A0B0E] leading-[1.08]">
                  Custom Apparel &amp; Goodies for Every Team
                </h2>
              </div>

              {/* Seamless 50/50 architectural checkerboard */}
              <div className="overflow-hidden">
                {[
                  {
                    label: 'Schools',
                    occasion: 'School',
                    title: 'School Events & Uniform Kits',
                    desc: 'Annual days, sports meets, student farewells, and staff appreciation packs printed with your school crest — crafted for comfort, wash durability, and crisp detailing.',
                    img: IMAGES.schoolEvents,
                    imageFirst: true,
                  },
                  {
                    label: 'Colleges',
                    occasion: 'College',
                    title: 'College Fests & Club Merch',
                    desc: 'Cultural and tech fest kits, club shirts, freshers’ orientation bags, and alumni reunion keepsakes designed to stand out on campus and last beyond fest week.',
                    img: IMAGES.collegeFests,
                    imageFirst: false,
                  },
                  {
                    label: 'Companies',
                    occasion: 'Company / Festive Goodies',
                    title: 'Corporate Goodies & Welcome Kits',
                    desc: 'Employee onboarding kits, festive season goodies, conference tote bags, and team offsite merch with clean brand printing and free digital mock-ups before production.',
                    img: IMAGES.corporateGoodies,
                    imageFirst: true,
                  },
                ].map((g) => (
                  <div key={g.label} className="grid md:grid-cols-2 gap-0">
                    {/* Image Half */}
                    <div
                      className={`group overflow-hidden bg-[#F5EBDC] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] ${
                        g.imageFirst ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <img
                        src={g.img}
                        alt={g.title}
                        className="w-full h-full object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Text Half */}
                    <div
                      className={`flex flex-col justify-center py-10 sm:py-14 ${
                        g.imageFirst
                          ? 'text-left items-start md:order-2 md:pl-12 lg:pl-16 md:pr-0'
                          : 'text-left items-start md:text-right md:items-end md:order-1 md:pl-0 md:pr-12 lg:pr-16'
                      }`}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-[#7A4246] mb-2.5">
                        {g.label}
                      </p>
                      <h3 className="font-heading text-[28px] sm:text-[34px] lg:text-[40px] font-medium text-[#4A0E14] leading-[1.12]">
                        {g.title}
                      </h3>
                      <p className="mt-4 text-[17px] sm:text-[18px] lg:text-[19px] text-[#5C3A3C] leading-[1.55] max-w-md">
                        {g.desc}
                      </p>
                      <div className="mt-6">
                        <button
                          onClick={() => goEnquiry(g.occasion)}
                          className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#4A0E14] hover:text-[#2E0C0F] px-1 py-1 transition cursor-pointer"
                        >
                          <span>Enquire for {g.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grad-burgundy-capabilities text-[#F8EFE2] py-20 px-5 sm:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
                {/* Left Column: Heading + Vertical 3-Step Timeline */}
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#EBD5B3]">
                    <Printer className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Custom Printing Studio</span>
                  </span>

                  <h2 className="mt-5 font-heading text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] font-normal text-[#FCF8F2]">
                    From Your Logo to Finished Orders{' '}
                    <span className="italic text-[#EBD5B3]">in 3 Simple Steps</span>
                  </h2>

                  <p className="mt-4 text-[17px] lg:text-[18px] text-[#E8D6C0]/90 leading-relaxed">
                    No guesswork for first-time event organizers — approve your exact digital mock-up before we print a single piece.
                  </p>

                  {/* Vertical Timeline */}
                  <div className="relative mt-9 space-y-7">
                    <div
                      aria-hidden="true"
                      className="absolute left-[21px] top-6 bottom-6 w-[1px] bg-[#EBD5B3]/35"
                    />
                    {[
                      {
                        step: '01',
                        title: 'Send Your Logo',
                        desc: 'Upload PNG, PDF, SVG, or AI files — or share a rough school, club, or brand logo on WhatsApp.',
                        tags: ['PNG · PDF', 'SVG · AI'],
                        whatsapp: true,
                      },
                      {
                        step: '02',
                        title: 'Approve Digital Mock-up',
                        desc: 'We send a free visual preview showing exact placement, print size, and bag/shirt colors for sign-off.',
                        tags: ['Visual Preview', 'Ready for Sign-off'],
                        whatsapp: false,
                      },
                      {
                        step: '03',
                        title: 'Print & Deliver',
                        desc: 'Bulk printing starts once approved, packed size-wise and dispatched across India ahead of your event date.',
                        tags: ['All India Delivery', 'Packed Size-wise'],
                        whatsapp: false,
                      },
                    ].map((s) => (
                      <div key={s.step} className="relative flex items-start gap-5">
                        <div className="num-garamond relative z-10 w-[42px] h-[42px] shrink-0 rounded-xl border border-[#EBD5B3]/60 bg-[#3B1014] text-[#EBD5B3] text-lg font-medium flex items-center justify-center shadow-sm">
                          {s.step}
                        </div>
                        <div className="pt-0.5">
                          <h3 className="font-heading text-xl sm:text-2xl text-[#FCF8F2] leading-snug">
                            {s.title}
                          </h3>
                          <p className="mt-1 text-[16px] text-[#E3CEB6]/90 leading-relaxed">
                            {s.desc}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            {s.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-block text-[11px] tracking-wide px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-[#EBD5B3]"
                              >
                                {tag}
                              </span>
                            ))}
                            {s.whatsapp && (
                              <button
                                onClick={() =>
                                  openWhatsApp('Hello Threads and Trendz! Sharing my logo for a custom quote.')
                                }
                                title="Share logo on WhatsApp"
                                aria-label="Share logo on WhatsApp"
                                className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1B6B46] text-white hover:bg-[#145537] transition cursor-pointer"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: asymmetric 3x3 printing-method grid */}
                <div className="lg:col-span-7 lg:self-end">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                    <div className="group relative min-h-[190px] sm:min-h-[210px] overflow-hidden rounded-sm bg-[#24070A]">
                      <img
                        src={printScreen}
                        alt="Screen Printing"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="group relative min-h-[190px] sm:min-h-[210px] rounded-sm border border-[#E7D7C3] bg-[#F8EFE2] px-5 py-6 flex flex-col items-center justify-center text-center">
                      <p className="font-heading text-xl sm:text-2xl text-[#2E0C0F]">Screen Printing</p>
                      <p className="mt-3 text-sm text-[#71585A] leading-relaxed">
                        Sharp, long-lasting ink prints for bulk event shirts and tote bags.
                      </p>
                    </div>

                    <div className="group col-span-2 sm:col-span-1 relative min-h-[190px] sm:min-h-[210px] rounded-sm bg-[#9F2431] text-[#FFF8F0] px-5 py-6 flex flex-col">
                      <h3 className="font-heading text-xl sm:text-2xl leading-tight">DTF / DTG Printing</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#F8E8DF]">
                        Full-color gradients and detailed artwork on cotton shirts and bags.
                      </p>
                      <button
                        onClick={() => goEnquiry('Custom Printing')}
                        className="mt-auto pt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] font-semibold"
                      >
                        <span>Get Started</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="min-h-[190px] sm:min-h-[210px] rounded-sm border border-[#E7D7C3] bg-[#FFFDF9] px-5 py-6 flex flex-col">
                      <p className="font-heading text-xl sm:text-2xl leading-tight text-[#2E0C0F]">Logo Embroidery</p>
                      <button
                        onClick={() => goEnquiry('Logo Embroidery')}
                        className="mt-auto flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#A12731] font-semibold"
                      >
                        <span>Start Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="group relative min-h-[190px] sm:min-h-[210px] overflow-hidden rounded-sm bg-[#24070A]">
                      <img
                        src={printDtf}
                        alt="DTF and DTG printing"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="min-h-[190px] sm:min-h-[210px] rounded-sm border border-[#E7D7C3] bg-[#FFFDF9] px-5 py-6 flex flex-col">
                      <p className="font-heading text-xl sm:text-2xl leading-tight text-[#2E0C0F]">Vinyl / Heat Transfer</p>
                      <button
                        onClick={() => goEnquiry('Vinyl Printing')}
                        className="mt-auto text-[11px] uppercase tracking-[0.14em] text-[#A12731] font-semibold"
                      >
                        Get Started
                      </button>
                    </div>

                    <div className="group relative min-h-[190px] sm:min-h-[210px] overflow-hidden rounded-sm bg-[#24070A]">
                      <img
                        src={printEmbroidery}
                        alt="Logo embroidery"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="min-h-[190px] sm:min-h-[210px] rounded-sm border border-[#E7D7C3] bg-[#F8EFE2] px-5 py-6 flex flex-col items-center justify-center text-center">
                      <p className="font-heading text-xl sm:text-2xl text-[#2E0C0F]">Custom Mock-ups</p>
                      <p className="mt-3 text-sm text-[#71585A] leading-relaxed">
                        Approve placement and colors before production begins.
                      </p>
                      <button
                        onClick={() => goEnquiry('Custom Mock-up')}
                        className="mt-4 rounded-sm border border-[#E7D7C3] bg-[#3B1014] px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-white shadow-lg"
                      >
                        Explore Options
                      </button>
                    </div>

                    <div className="group relative min-h-[190px] sm:min-h-[210px] overflow-hidden rounded-sm bg-[#24070A]">
                      <img
                        src={printVinyl}
                        alt="Vinyl and heat transfer printing"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Info Bar */}
              <div className="mt-10 bg-[#24070A]/75 border border-white/15 rounded-2xl px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-sm text-[#EBD5B3]">
                <span>
                  <strong className="text-[#FCF8F2]">Placements:</strong> Left Chest · Full Front · Back Print · Sleeve Badge · Tote Front &amp; Both Sides
                </span>
                <span className="num-garamond">
                  <strong className="text-[#FCF8F2]">Accepted Files:</strong> PNG · JPG · SVG · PDF · AI
                </span>
              </div>
            </div>
          </section>

          <section className="grad-burgundy-artisan text-[#F8EFE2] py-20 px-5 sm:px-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <img
                  src={IMAGES.artisanModern}
                  alt="Modern Nilgiris textile and printing studio"
                  className="w-full h-[440px] object-cover rounded-xl shadow-2xl border border-white/15"
                />
              </div>
              <div className="lg:col-span-7">
                <span className="text-xs uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#EBD5B3]">
                  Quality &amp; Sustainability
                </span>
                <h2 className="mt-5 font-heading text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] font-normal">
                  Crafted with Care, Ready for Every Campus &amp; Office
                </h2>
                <p className="mt-5 text-[18px] lg:text-[20px] text-[#E8D6C0]">
                  Sunlit Nilgiris studios pairing breathable natural cotton with wash-tested, skin-safe printing inks.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                  <div className="bg-[#340A0E]/70 border border-white/15 rounded-xl p-5">
                    <h3 className="font-heading text-xl">In-House Tailoring Team</h3>
                    <p className="mt-1 text-sm text-[#E3CEB6]">
                      Every shirt and tote bag is cut, stitched, and finished by our skilled in-house tailoring team for consistent quality.
                    </p>
                  </div>
                  <div className="bg-[#340A0E]/70 border border-white/15 rounded-xl p-5">
                    <h3 className="font-heading text-xl">Eco-Safe Printing</h3>
                    <p className="mt-1 text-sm text-[#E3CEB6]">
                      Water-based inks and solar-supported production keep prints soft, durable, and low-impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grad-burgundy-artisan relative overflow-hidden pt-12 sm:pt-14 pb-20 sm:pb-24 px-5 sm:px-8 text-[#FCF8F2]">
            <div className="max-w-5xl mx-auto text-center">
              <p className="text-xs uppercase tracking-[0.22em] text-[#EBD5B3]/85">
                Trusted by Teams &amp; Campuses
              </p>
              <h2 className="mt-2 font-heading text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.08] text-[#EBD5B3] font-normal">
                What Event Teams Say
              </h2>

              {/* Centered Single Stacked Stamp-Card Deck */}
              <div
                onClick={handleNextTestimonial}
                onMouseEnter={() => setDeckCursor((c) => ({ ...c, visible: true }))}
                onMouseLeave={() => setDeckCursor((c) => ({ ...c, visible: false }))}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setDeckCursor({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                    visible: true,
                  });
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNextTestimonial();
                  }
                }}
                aria-label="View next testimonial"
                className="relative mx-auto mt-8 sm:mt-10 w-full max-w-[700px] h-[330px] sm:h-[310px] select-none cursor-pointer md:cursor-none outline-none focus:outline-none focus-visible:outline-none"
              >
                {/* Floating circular arrow button following cursor */}
                {deckCursor.visible && (
                  <span
                    aria-hidden="true"
                    style={{
                      left: `${deckCursor.x}px`,
                      top: `${deckCursor.y}px`,
                    }}
                    className="hidden md:flex pointer-events-none absolute z-50 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#4A0E14] text-[#EBD5B3] border border-[#EBD5B3]/70 shadow-[0_12px_28px_rgba(0,0,0,0.45)] items-center justify-center transition-transform duration-150 ease-out"
                  >
                    <ArrowDown className="w-5 h-5" strokeWidth={2} />
                  </span>
                )}

                {TESTIMONIALS.map((t, idx) => {
                  const total = TESTIMONIALS.length;
                  const stackPos = (idx - testimonialIdx + total) % total;
                  const isLeaving = idx === leavingIdx;

                  if (!isLeaving && stackPos > 2) return null;

                  const layerStyle = isLeaving
                    ? undefined
                    : [
                        { transform: 'translate3d(0, 0, 0) rotate(-2.5deg) scale(1)', opacity: 1, zIndex: 30 },
                        { transform: 'translate3d(10px, 12px, 0) rotate(1.8deg) scale(0.97)', opacity: 0.25, zIndex: 15 },
                        { transform: 'translate3d(-8px, 22px, 0) rotate(-4deg) scale(0.94)', opacity: 0.12, zIndex: 10 },
                      ][stackPos];

                  return (
                    <div
                      key={t.num}
                      style={layerStyle}
                      className={`absolute inset-0 ${
                        isLeaving ? 'stamp-send-back' : 'stamp-card-transition'
                      }`}
                    >
                      {/* Foreground perforated postage-stamp card */}
                      <div
                        className="relative h-full w-full bg-[#FCF8F2] text-[#2E0C0F] text-left px-8 py-8 sm:px-11 sm:py-9 flex flex-col justify-between border-0 overflow-hidden"
                        style={{
                          WebkitMaskImage:
                            'radial-gradient(circle at 10px 0, transparent 5px, #000 5.5px), radial-gradient(circle at 10px 100%, transparent 5px, #000 5.5px)',
                          maskImage:
                            'radial-gradient(circle at 10px 0, transparent 5px, #000 5.5px), radial-gradient(circle at 10px 100%, transparent 5px, #000 5.5px)',
                          WebkitMaskSize: '20px 100%',
                          maskSize: '20px 100%',
                          WebkitMaskRepeat: 'repeat-x',
                          maskRepeat: 'repeat-x',
                          WebkitMaskComposite: 'source-in',
                          maskComposite: 'intersect',
                          WebkitBackfaceVisibility: 'hidden',
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        {/* Reviewer Header */}
                        <div className="flex items-center gap-3.5 pr-10">
                          <img
                            src={t.img}
                            alt={t.role}
                            className="w-12 h-12 rounded-full object-cover border-2 border-[#EBD5B3] shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-heading text-lg font-semibold text-[#2E0C0F] leading-tight">
                                {t.role}
                              </span>
                              <BadgeCheck className="w-4 h-4 text-[#D9A738] shrink-0" />
                            </div>
                            <p className="text-sm text-[#7A4246]">{t.tag}</p>
                          </div>
                        </div>

                        {/* Review Quote */}
                        <p className="text-[18px] sm:text-[19px] leading-[1.52] text-[#3E1B1E] my-3">
                          “{t.quote}”
                        </p>

                        {/* Bottom Stars + Counter */}
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                            {[0, 1, 2, 3, 4].map((s) => (
                              <Star
                                key={s}
                                className="w-5 h-5 fill-[#E6B84C] text-[#E6B84C]"
                                strokeWidth={1.5}
                              />
                            ))}
                          </div>
                          <span className="num-garamond text-xs uppercase tracking-[0.2em] text-[#7A4246]">
                            {t.num} / 0{total}
                          </span>
                        </div>
                      </div>

                      {/* Gold Paperclip SVG pinned over top-right edge (unmasked) */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 36 88"
                        fill="none"
                        className="absolute -top-5 right-8 sm:right-10 w-7 h-16 sm:w-8 sm:h-[74px] text-[#E6B84C] drop-shadow-[0_2px_4px_rgba(46,12,15,0.28)] pointer-events-none z-20"
                      >
                        <path
                          d="M11 24V68C11 74.6274 16.3726 80 23 80C29.6274 80 35 74.6274 35 68V18C35 9.16344 27.8366 2 19 2C10.1634 2 3 9.16344 3 18V62C3 66.4183 6.58172 70 11 70C15.4183 70 19 66.4183 19 62V26"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="relative py-20 px-5 sm:px-8 overflow-hidden">
            <img src={IMAGES.yarnSpoolsBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/25" />
            <div className="relative z-10 max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[#835356]">
                  Direct Custom Inquiries
                </p>
                <h2 className="font-heading text-4xl text-[#2E0C0F] mt-1">Let’s talk</h2>
                <p className="mt-2 text-[17px] text-[#664446]">
                  Share your product, color, and logo details below — or reach us directly on WhatsApp.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast('Thank you! Your enquiry has been received.');
                  }}
                  className="mt-5 space-y-3"
                >
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      required
                      placeholder="Full Name *"
                      className="px-4 py-2.5 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] text-base"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address *"
                      className="px-4 py-2.5 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] text-base"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="px-4 py-2.5 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] text-base"
                    >
                      {['School', 'College', 'Company / Festive Goodies', 'Other Event'].map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      placeholder="Enter Estimated Volume (e.g. 200)"
                      className="px-4 py-2.5 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] text-base num-garamond"
                    />
                  </div>
                  <label className="cursor-pointer w-full px-4 py-2.5 rounded-lg bg-[#FAF4EC] border border-dashed border-[#CBB493] text-sm text-[#4A0E14] flex items-center justify-between gap-2 overflow-hidden">
                    <span className="truncate">
                      {logoName ? `Logo: ${logoName}` : 'Upload Logo / Artwork (optional)'}
                    </span>
                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg,.svg,.pdf,.ai"
                      onChange={(e) =>
                        e.target.files?.[0] && setLogoName(e.target.files[0].name)
                      }
                      className="hidden"
                    />
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Share item type (shirts, tote bags, or combo kit), colors & print notes..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] text-base"
                  />
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#4A0E14] text-[#F9EFE3] text-sm uppercase tracking-wider"
                    >
                      Enquire Now
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          'Hello Threads and Trendz! I have an enquiry for custom printed shirts and tote bags.'
                        )
                      }
                      className="px-6 py-3 rounded-full bg-[#1B6B46] text-white text-sm uppercase tracking-wider inline-flex items-center gap-2"
                    >
                      <WhatsAppIcon /> Chat With Us
                    </button>
                  </div>
                </form>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <img
                  src={IMAGES.contactPhone}
                  alt="Contact studio"
                  className="w-full h-52 object-cover rounded-xl"
                />
                <div className="bg-[#FAF4EC] border border-[#EAD9C0] rounded-xl p-4 space-y-1 text-sm text-[#4D2E30]">
                  <div className="font-semibold text-[#4A0E14]">Free Digital Mock-up Included</div>
                  <p>
                    Share your school crest, college logo, or brand mark and we’ll send a preview before printing starts.
                  </p>
                </div>
                <p className="text-base text-[#4D2E30] num-garamond">
                  142 Mount Road Textile Estate, Coonoor, The Nilgiris, Tamil Nadu 643101
                </p>
                <p className="text-base text-[#4A0E14] num-garamond font-medium">
                  {DISPLAY_PHONE} · {DISPLAY_EMAIL}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* SHOP PAGE */}
      {page === 'shop' && (
        <main className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-[#E6D5BE]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#7A4246]">
                Custom Printed Catalog
              </p>
              <h1 className="font-heading text-[32px] sm:text-[40px] lg:text-[46px] text-[#4A0E14] mt-2">
                Custom Printed T-Shirts &amp; Tote Bags
              </h1>
              <p className="text-[18px] lg:text-[20px] text-[#5F3C3E] mt-2">
                Click any color circle below a product to switch the bag or shirt shade, then click{' '}
                <strong>Add to Cart</strong>.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Tote Bags', 'Market Shoppers', 'Custom Print', 'Custom T-Shirts', 'Shirts'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setShopFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm border ${
                    shopFilter === cat
                      ? 'bg-[#4A0E14] text-[#F9EFE3] border-[#4A0E14]'
                      : 'bg-white text-[#4E2A2D] border-[#DFC9AA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grad-sand-card border border-[#E6CFAF] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#4A0E14] font-semibold">
                Bundle &amp; Simplify
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl text-[#2E0C0F] mt-1">
                Shirt + Tote Bag Event Kit
              </h2>
              <p className="text-base text-[#5C3A3C] mt-1">
                Pair one Heritage Heavy Canvas Tote with one Institutional Oxford Shirt — ideal for college fests, farewells, and employee welcome packs.
              </p>
            </div>
            <button
              onClick={addComboKit}
              className="shrink-0 px-6 py-3 rounded-full bg-[#4A0E14] text-[#F9EFE3] text-sm uppercase tracking-wider hover:bg-[#31080C]"
            >
              + Add Combo Kit
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
            {filteredProducts.map((p) => {
              const idx = selectedVariants[p.id] || 0;
              const v = p.variants[idx];
              const inCart = isInCart(p.id);
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-[#EAD9C0] overflow-hidden shadow-sm flex flex-col"
                >
                  <img src={v.image} alt={p.name} className="w-full h-64 object-cover" />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#835356] num-garamond">
                        {p.category} · {p.gsm}
                      </p>
                      <h3 className="font-heading text-2xl text-[#2E0C0F] mt-1">{p.name}</h3>
                      <p className="text-base text-[#5E3C3E] mt-2">{p.description}</p>
                      <div className="mt-4 flex items-center gap-3">
                        {p.variants.map((vr, i) => (
                          <button
                            key={vr.id}
                            onClick={() => setSelectedVariants((s) => ({ ...s, [p.id]: i }))}
                            style={{
                              backgroundColor: vr.hex,
                              width: '32px',
                              height: '32px',
                              minWidth: '32px',
                              minHeight: '32px',
                            }}
                            className={`rounded-full border-2 transition-transform ${
                              idx === i
                                ? 'ring-2 ring-[#4A0E14] ring-offset-2 scale-110 border-white'
                                : 'border-[#CBB493]'
                            }`}
                            aria-label={`Color option ${i + 1}`}
                          />
                        ))}
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#F0E4D4] text-sm num-garamond text-[#4A0E14] font-medium">
                        {p.ordersReleased} Orders Released · MOQ: {p.moq} units
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(p.id)}
                      className={`mt-5 w-full py-3 rounded-full text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition ${
                        inCart
                          ? 'bg-[#1B6B46] text-white'
                          : 'bg-[#4A0E14] text-[#F9EFE3] hover:bg-[#31080C]'
                      }`}
                    >
                      {inCart ? '✓ Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* ABOUT PAGE */}
      {page === 'about' && (
        <main className="bg-[#FCF8F2] pb-20 overflow-hidden">
          {/* Centered Header matching curved 3D showcase reference */}
          <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-14 sm:pt-16 pb-2 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-[#7A4246]">
              About Threads and Trendz
            </p>
            <h1 className="mt-3 font-heading text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.08] font-normal text-[#2E0C0F]">
              Custom Printed Apparel &amp; Totes Made to Last
            </h1>
            <p className="mt-4 text-[18px] lg:text-[20px] text-[#5C3A3C] leading-relaxed max-w-2xl mx-auto">
              Every shirt and tote bag starts with breathable natural cotton, a free digital mock-up, and careful in-house printing crafted for schools, colleges, and companies.
            </p>
            <div className="mt-4 flex justify-center">
              <button
                onClick={() => navigateTo('shop')}
                className="group inline-flex items-center gap-3 rounded-full bg-white border border-[#E5D5BF] text-[#2E0C0F] pl-6 pr-1.5 py-1.5 text-sm uppercase tracking-wider shadow-sm hover:border-[#4A0E14]/40 transition cursor-pointer"
              >
                <span>Explore Collections</span>
                <span className="w-8 h-8 rounded-full bg-[#4A0E14] text-[#FCF8F2] flex items-center justify-center transition-colors group-hover:bg-[#31080C]">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
              </button>
            </div>
          </section>

          {/* Seamless 4-card gallery (left → right) */}
          <section className="relative w-full pb-6">
            <CurvedGallery
              items={[
                { img: IMAGES.schoolEvents, alt: 'School events custom tote bags' },
                { img: printScreen, alt: 'Screen printing studio craft' },
                { img: IMAGES.bestsellerTote, alt: 'Heritage heavy canvas tote' },
                { img: IMAGES.artisanModern, alt: 'Nilgiris textile and printing studio' },
                { img: IMAGES.institutionalShirt, alt: 'Institutional Oxford shirts' },
                { img: printEmbroidery, alt: 'Custom crest logo embroidery' },
                { img: IMAGES.collegeFests, alt: 'College fest kits and club merch' },
                { img: printDtf, alt: 'DTF and DTG full-color printing' },
                { img: IMAGES.corporateGoodies, alt: 'Corporate onboarding welcome kits' },
                { img: printVinyl, alt: 'Vinyl heat transfer personalization' },
                { img: IMAGES.toteBurgundy, alt: 'Burgundy canvas tote bag' },
                { img: IMAGES.customPrintBag, alt: 'Custom printed carry bag' },
                { img: IMAGES.marketShopper, alt: 'Nilgiris market shopper tote' },
                { img: IMAGES.poplinSage, alt: 'Sage executive poplin shirt' },
                { img: IMAGES.yarnSpoolsBg, alt: 'Yarn spools and textile threads' },
                { img: IMAGES.toteTerracotta, alt: 'Terracotta canvas tote bag' },
              ]}
            />
          </section>

          {/* #01 - #04 Craft Process Row */}
          <section className="max-w-5xl mx-auto px-5 sm:px-8 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { num: '#01', label: 'Design & Mock-up' },
                { num: '#02', label: 'Fabric Selection' },
                { num: '#03', label: 'Custom Printing' },
                { num: '#04', label: 'Quality & Dispatch' },
              ].map((step) => (
                <div key={step.num}>
                  <p className="num-garamond text-xs font-semibold tracking-[0.18em] text-[#7A4246]">
                    {step.num}
                  </p>
                  <p className="mt-1 font-heading text-lg sm:text-xl text-[#2E0C0F]">
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Story, Stats & 3 Audience Pillars */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 space-y-14">
            <div className="grid lg:grid-cols-12 gap-10 items-center pt-12 border-t border-[#E6D5BE]">
              <div className="lg:col-span-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7A4246]">
                  Our Craft &amp; Promise
                </p>
                <h2 className="mt-2 font-heading text-[30px] sm:text-[36px] lg:text-[42px] text-[#4A0E14] leading-[1.1]">
                  Built in the Nilgiris, Worn Across India.
                </h2>
                <p className="mt-4 text-[18px] lg:text-[20px] text-[#59383A] leading-relaxed">
                  We specialize in custom-printed cotton shirts and reusable tote bags tailored for school events, college fests, and festive company goodies. Every order starts with a free digital mock-up so your logo, colors, and sizes turn out exactly right before printing begins.
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-3 gap-6 bg-[#F7EFE2] rounded-2xl border border-[#EAD9C0] p-7 text-center">
                <div>
                  <div className="num-garamond text-3xl sm:text-4xl text-[#4A0E14]">13,500+</div>
                  <p className="text-sm text-[#6B4A4C] mt-1">Orders Released</p>
                </div>
                <div>
                  <div className="num-garamond text-3xl sm:text-4xl text-[#4A0E14]">34+</div>
                  <p className="text-sm text-[#6B4A4C] mt-1">Campuses &amp; Teams</p>
                </div>
                <div>
                  <div className="num-garamond text-3xl sm:text-4xl text-[#4A0E14]">100%</div>
                  <p className="text-sm text-[#6B4A4C] mt-1">Free Mock-ups</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3 sm:gap-4 lg:gap-4">
              {[
                {
                  title: 'Built for Schools',
                  desc: 'Safe, soft fabrics and mixed kids-to-adult sizing for annual days, farewells, and staff events.',
                },
                {
                  title: 'Ready for College Fests',
                  desc: 'Sharp multi-color screen and DTF prints that handle tight fest schedules and club merch drops.',
                },
                {
                  title: 'Polished for Companies',
                  desc: 'Clean embroidery and heavyweight totes designed to make onboarding kits and festive team goodies stand out.',
                },
              ].map((c) => (
                <div key={c.title} className="bg-white rounded-2xl border border-[#EAD9C0] p-7">
                  <h3 className="font-heading text-2xl text-[#2E0C0F]">{c.title}</h3>
                  <p className="mt-2 text-base text-[#5C3A3C] leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* CONTACT PAGE — SINGLE AUTO-FILLED ENQUIRY FORM */}
      {page === 'contact' && (
        <main className="max-w-4xl mx-auto px-5 sm:px-8 py-16 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7A4246]">
              Contact Us · {DISPLAY_PHONE}
            </p>
            <h1 className="font-heading text-[32px] sm:text-[40px] lg:text-[46px] text-[#4A0E14] mt-2">
              Enquiry Form
            </h1>
            <p className="text-[18px] lg:text-[20px] text-[#5C3A3C] mt-3">
              Share your requirements below — any items you add to your cart are filled in automatically.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast('Thank you! Your enquiry has been submitted.');
            }}
            className="bg-white rounded-2xl border border-[#EAD9C0] shadow-xl p-7 sm:p-10 space-y-5"
          >
            {cart.length > 0 && (
              <div className="bg-[#EEF6F1] border border-[#1B6B46]/30 rounded-xl p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#183827]">
                    ✓ Cart Items Auto-Filled ({cartCount} selected)
                  </span>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="text-xs text-[#1B6B46] underline"
                  >
                    Edit Cart
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cart.map((i) => (
                    <span
                      key={i.key}
                      className="inline-flex items-center gap-1.5 text-xs bg-white border border-[#D4E6DC] px-2.5 py-1 rounded-full text-[#2E0C0F]"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border"
                        style={{ backgroundColor: i.hex }}
                      />
                      {i.name} × {i.qty}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Full Name *"
                className="px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2]"
              />
              <input
                required
                type="email"
                placeholder="Email Address *"
                className="px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2]"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2]"
              >
                {['School', 'College', 'Company / Festive Goodies', 'Other Event'].map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] num-garamond"
                title="Event or Need-By Date"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder={`Phone / WhatsApp (${DISPLAY_PHONE})`}
                className="px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] num-garamond"
              />
              <input
                type="number"
                min="1"
                value={enquiryVolume}
                onChange={(e) => setEnquiryVolume(e.target.value)}
                placeholder="Enter Estimated Volume (Units)"
                className="px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] num-garamond"
              />
            </div>
            <label className="cursor-pointer w-full px-4 py-3 rounded-lg bg-[#FAF4EC] border border-dashed border-[#CBB493] text-sm text-[#4A0E14] flex items-center justify-between gap-2">
              <span className="truncate">
                {logoName
                  ? `Selected artwork: ${logoName}`
                  : 'Upload Logo / Artwork (PNG, PDF, SVG, AI)'}
              </span>
              <span className="text-xs uppercase tracking-wider shrink-0 font-semibold">
                {logoName ? 'Change' : 'Choose File'}
              </span>
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.svg,.pdf,.ai"
                onChange={(e) => e.target.files?.[0] && setLogoName(e.target.files[0].name)}
                className="hidden"
              />
            </label>

            <div className="pt-1">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs uppercase tracking-wider text-[#6E4749]">
                  Shirt Size Breakdown
                </label>
                <span className="text-xs num-garamond text-[#4A0E14] font-medium">
                  {totalSizes > 0 ? `Total: ${totalSizes} shirts` : 'Optional'}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                  <div key={sz} className="flex flex-col">
                    <span className="text-[11px] uppercase text-center text-[#7A4246] mb-1">
                      {sz}
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={sizes[sz]}
                      onChange={(e) => setSizes((s) => ({ ...s, [sz]: e.target.value }))}
                      placeholder="0"
                      className="px-2 py-2 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2] text-sm text-center num-garamond"
                    />
                  </div>
                ))}
              </div>
            </div>

            <textarea
              rows={4}
              value={enquiryMessage}
              onChange={(e) => setEnquiryMessage(e.target.value)}
              placeholder="Tell us item types (shirts, tote bags, or combo kits), print placements, and colors..."
              className="w-full px-4 py-3 rounded-lg bg-[#F5EFE6] border border-[#E5D7C2]"
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-[#4A0E14] text-[#F9EFE3] text-sm uppercase tracking-wider hover:bg-[#31080C]"
              >
                Enquire Now
              </button>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    `Hello Threads and Trendz! ${
                      buildCartSummary() ||
                      'I have an enquiry about custom printed shirts and tote bags.'
                    }`
                  )
                }
                className="px-7 py-3.5 rounded-full bg-[#1B6B46] text-white text-sm uppercase tracking-wider inline-flex items-center gap-2 hover:bg-[#145537]"
              >
                <WhatsAppIcon /> WhatsApp
              </button>
            </div>
          </form>

          <section className="max-w-3xl mx-auto pt-4">
            <h2 className="font-heading text-3xl text-[#2E0C0F] text-center mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <div
                  key={faq.q}
                  className="bg-white rounded-xl border border-[#EAD9C0] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-lg font-medium text-[#2E0C0F]">{faq.q}</span>
                    <span className="text-[#4A0E14] text-xl leading-none">
                      {openFaq === idx ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 text-base text-[#5F3C3E] leading-relaxed num-garamond">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* FIGMA-MATCHED FOOTER */}
      <footer className="grad-burgundy-footer text-[#F9EFE3] pt-10 sm:pt-14 pb-3 sm:pb-4 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl pb-10 sm:pb-12">
            <div
              className="w-8 h-8 rounded-[3px] bg-white text-[#4A0E14] flex items-center justify-center shadow-sm mb-6"
              aria-hidden="true"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </div>
            <h2 className="font-heading text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] font-normal text-[#F9F0E3]">
              Let Your Cloth Speak For Itself.
              <br />
              We’ll Handle The Loom.
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] lg:text-[20px] text-[#E5D1BA] max-w-lg leading-relaxed">
              Receive updates on new blank shirt and tote colors, custom printing options, and open production windows once a month.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="mt-6 flex items-stretch max-w-md">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Email address"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.22)',
                  color: '#FFFFFF',
                  caretColor: '#FFFFFF',
                }}
                className="flex-1 min-w-0 px-4 py-2.5 text-white placeholder:text-white/80 text-sm sm:text-base border border-white/30 focus:outline-none focus:border-white/70"
              />
              <button
                type="submit"
                className="px-5 sm:px-6 py-2.5 bg-white text-[#2E0C0F] text-xs sm:text-sm font-semibold tracking-[0.04em] hover:bg-[#F5E8D6] transition whitespace-nowrap"
              >
                {newsletterDone ? 'Subscribed' : 'Sign Up'}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-t-xl rounded-b-[4px] px-7 sm:px-10 lg:px-12 pt-9 sm:pt-11 pb-6 text-[#2E0C0F] shadow-xl">
            <div className="grid md:grid-cols-12 gap-8 md:gap-0 pb-12 sm:pb-16">
              <div className="md:col-span-4 md:pr-8 space-y-4">
                <img
                  src={IMAGES.logo}
                  alt="Threads and Trendz logo"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
                <p className="text-[19px] sm:text-[20px] leading-[1.25] text-[#260B0D] font-medium max-w-[230px]">
                  Custom Printed Shirts &amp; Tote Bags for Every Occasion.
                </p>
                <button
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-stretch group pt-1"
                >
                  <span className="px-4 sm:px-5 py-2 bg-[#4A0E14] text-[#F9EFE3] text-xs tracking-[0.06em] font-medium group-hover:bg-[#31080C] transition flex items-center">
                    Get in Touch
                  </span>
                  <span className="w-9 border border-[#D9CBC0] border-l-0 bg-white text-[#4A0E14] flex items-center justify-center text-sm group-hover:bg-[#FAF4EC] transition">
                    →
                  </span>
                </button>
              </div>

              <div className="md:col-span-2 md:border-l md:border-[#ECE4DC] md:pl-6 space-y-2.5">
                <h4 className="font-heading text-[15px] text-[#2E0C0F] font-semibold mb-3">
                  Products
                </h4>
                {['Tote Bags', 'Market Shoppers', 'Custom Print', 'Shirts'].map((p) => (
                  <button
                    key={p}
                    onClick={() => navigateTo('shop', p)}
                    className="block text-[16px] text-[#7D6566] hover:text-[#4A0E14]"
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="md:col-span-2 md:border-l md:border-[#ECE4DC] md:pl-6 space-y-2.5">
                <h4 className="font-heading text-[15px] text-[#2E0C0F] font-semibold mb-3">
                  Services
                </h4>
                {['School Orders', 'College Kits', 'Company Goodies', 'Logo Printing'].map((s) => (
                  <button
                    key={s}
                    onClick={() => navigateTo('contact')}
                    className="block text-[16px] text-[#7D6566] hover:text-[#4A0E14]"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="md:col-span-2 md:border-l md:border-[#ECE4DC] md:pl-6 space-y-2.5">
                <h4 className="font-heading text-[15px] text-[#2E0C0F] font-semibold mb-3">
                  Company
                </h4>
                <button
                  onClick={() => navigateTo('about')}
                  className="block text-[16px] text-[#7D6566] hover:text-[#4A0E14]"
                >
                  About Us
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="block text-[16px] text-[#7D6566] hover:text-[#4A0E14]"
                >
                  Contact Us
                </button>
              </div>

              <div className="md:col-span-2 md:border-l md:border-[#ECE4DC] md:pl-6 space-y-2.5">
                <h4 className="font-heading text-[15px] text-[#2E0C0F] font-semibold mb-3">
                  Connect
                </h4>
                <button
                  onClick={() => openWhatsApp('Hello Threads and Trendz!')}
                  className="block text-[16px] text-[#7D6566] hover:text-[#1B6B46]"
                >
                  WhatsApp
                </button>
                <button
                  onClick={() => showToast('Opening Instagram')}
                  className="block text-[16px] text-[#7D6566] hover:text-[#4A0E14]"
                >
                  Instagram
                </button>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px] text-[#8E7A7B] num-garamond">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <span>Coonoor · The Nilgiris</span>
                <span>{DISPLAY_PHONE}</span>
                <span>Privacy</span>
                <span>Terms</span>
              </div>
              <span>© {new Date().getFullYear()} Threads and Trendz. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <button
        onClick={() =>
          openWhatsApp(
            'Hello Threads and Trendz! I have a quick enquiry about custom printed shirts and tote bags.'
          )
        }
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#1B6B46] hover:bg-[#145537] text-white pl-4 pr-5 py-3.5 rounded-full shadow-xl"
      >
        <WhatsAppIcon />
        <span className="text-[15px] font-medium">WhatsApp</span>
      </button>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setCartOpen(false)} className="absolute inset-0 bg-black/50" />
          <div className="relative w-full max-w-md bg-[#FCF8F2] h-full shadow-2xl flex flex-col p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E6D5BE]">
              <h3 className="text-2xl num-garamond">Your Cart ({cartCount})</h3>
              <button onClick={() => setCartOpen(false)} className="text-xl px-2">
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {cart.length === 0 ? (
                <p className="text-center py-12 text-[#6D4749]">Your cart is empty.</p>
              ) : (
                cart.map((i) => (
                  <div
                    key={i.key}
                    className="flex gap-3 p-3 bg-white rounded-xl border border-[#EBDCCB]"
                  >
                    <img src={i.image} alt={i.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <div className="font-semibold">{i.name}</div>
                      <div className="text-xs flex items-center gap-2 mt-1">
                        <span
                          className="inline-block w-3 h-3 rounded-full border"
                          style={{ backgroundColor: i.hex }}
                        />
                        {i.gsm}
                      </div>
                      <div className="mt-2 inline-flex items-center border rounded-full">
                        <button onClick={() => changeQty(i.key, -1)} className="px-2">
                          −
                        </button>
                        <span className="px-2 text-sm num-garamond">{i.qty}</span>
                        <button onClick={() => changeQty(i.key, 1)} className="px-2">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="pt-4 border-t border-[#E6D5BE] space-y-2">
                <div className="flex justify-between text-lg">
                  <span>Total Selected</span>
                  <span className="num-garamond font-semibold">
                    {cartCount} · ₹ Quote on Request
                  </span>
                </div>
                <button
                  onClick={() =>
                    openWhatsApp(
                      `Hello Threads and Trendz! Fast order enquiry:\n${buildCartSummary()}`
                    )
                  }
                  className="w-full py-3 rounded-full bg-[#1B6B46] text-white text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-[#145537]"
                >
                  <WhatsAppIcon /> Fast Order via WhatsApp
                </button>
                <button
                  onClick={enquireFromCart}
                  className="w-full py-3 rounded-full bg-[#4A0E14] text-white text-sm uppercase tracking-wider hover:bg-[#31080C]"
                >
                  Enquire Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-24 right-6 z-50 bg-[#2E0C0F] text-[#F9EFE3] px-5 py-3 rounded-xl shadow-xl text-base">
          {toast}
        </div>
      )}
    </div>
  );
}
