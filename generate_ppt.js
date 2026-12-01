import pptxgen from 'pptxgenjs';
import path from 'path';

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_16x9';

// Define theme color palette
const COLOR_PRIMARY = 'B84A24'; // Terracotta
const COLOR_DARK = '211311';    // Dark Espresso
const COLOR_GOLD = 'E59F54';    // Warm Gold
const COLOR_BG_LIGHT = 'FAF6F0';// Warm Cream
const COLOR_CARD_BG = 'FFFFFF'; // Pure White
const COLOR_TEXT_MUTED = '6B5B56';
const COLOR_SUCCESS = '2E7D32';

// Slide 1: Title Slide (Dark Theme)
{
  const slide = pptx.addSlide();
  slide.background = { color: COLOR_DARK };

  // Decorative Accent bar
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.15,
    fill: { color: COLOR_PRIMARY }
  });

  // Badge
  slide.addText("FULL-STACK MERN / REACT WEB APPLICATION", {
    x: 0.8, y: 1.5, w: 7.0, h: 0.4,
    fontSize: 11, bold: true, color: COLOR_GOLD,
    charSpacing: 2
  });

  // Main Title
  slide.addText("Sweet Crust Artisanal Bakery", {
    x: 0.8, y: 2.0, w: 11.5, h: 1.2,
    fontSize: 38, bold: true, color: 'FFFFFF',
    fontFace: 'Georgia'
  });

  // Subtitle
  slide.addText("Next-Gen Patisserie E-Commerce, 3D Custom Cake Studio & Kitchen Production Platform", {
    x: 0.8, y: 3.3, w: 11.0, h: 0.8,
    fontSize: 16, color: 'D6C8BF'
  });

  // Divider
  slide.addShape(pptx.shapes.LINE, {
    x: 0.8, y: 4.4, w: 11.5, h: 0,
    line: { color: COLOR_PRIMARY, width: 2 }
  });

  // Project Highlights Chips
  const chips = [
    { text: "✨ React 19 & Vite 8", x: 0.8 },
    { text: "🎂 Custom Cake Studio", x: 3.2 },
    { text: "💳 Integrated Payment Gateway", x: 5.7 },
    { text: "👨‍🍳 Kitchen Queue & Admin", x: 9.0 }
  ];
  chips.forEach(c => {
    slide.addText(c.text, {
      x: c.x, y: 4.7, w: 2.8, h: 0.45,
      fontSize: 11, color: 'FAF6F0', bold: true
    });
  });

  // Footer Metadata
  slide.addText("Comprehensive Project Viva & Technical Overview Deck • 10 Slides", {
    x: 0.8, y: 6.4, w: 11.5, h: 0.4,
    fontSize: 11, color: '9E8E89'
  });
}

// Function helper for content slides (Light Theme)
function createBaseSlide(title, subtitle, category) {
  const slide = pptx.addSlide();
  slide.background = { color: COLOR_BG_LIGHT };

  // Header Bar
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: '100%', h: 0.9,
    fill: { color: COLOR_DARK }
  });

  slide.addText(category ? category.toUpperCase() : "SWEET CRUST BAKERY PROJECT", {
    x: 0.8, y: 0.12, w: 10, h: 0.25,
    fontSize: 9, bold: true, color: COLOR_GOLD, charSpacing: 1.5
  });

  slide.addText(title, {
    x: 0.8, y: 0.35, w: 11.5, h: 0.45,
    fontSize: 18, bold: true, color: 'FFFFFF', fontFace: 'Georgia'
  });

  // Subtitle below header
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.8, y: 1.05, w: 11.5, h: 0.35,
      fontSize: 12, color: COLOR_TEXT_MUTED, italic: true
    });
  }

  // Footer
  slide.addShape(pptx.shapes.LINE, {
    x: 0.8, y: 6.7, w: 11.7, h: 0,
    line: { color: 'E0D5C7', width: 1 }
  });

  slide.addText("Sweet Crust Bakery System Architecture & Technical Presentation", {
    x: 0.8, y: 6.8, w: 8, h: 0.3,
    fontSize: 9, color: '8A7A75'
  });

  return slide;
}

// Slide 2: Problem Statement & Industry Need
{
  const slide = createBaseSlide(
    "Problem Statement & Industry Motivation",
    "Overcoming operational bottlenecks in traditional standalone and cloud bakeries.",
    "01 • Background & Challenge"
  );

  const problems = [
    {
      title: "Design Miscommunications",
      desc: "Phone/chat orders for customized birthday cakes suffer from incorrect frosting, misspelled names, or sizing errors, leading to 20%+ return rates.",
      icon: "🎂"
    },
    {
      title: "Kitchen Capacity Overload",
      desc: "Baking ovens have physical daily slot limits. Without automated capacity checking, peak festive days get overbooked, delaying deliveries.",
      icon: "⏳"
    },
    {
      title: "Opaque Tracking & Anxiety",
      desc: "Celebration cakes are critical for events. Customers have no real-time visibility into whether their cake is being baked, decorated, or dispatched.",
      icon: "🚚"
    },
    {
      title: "Stockouts & Recipe Disconnect",
      desc: "Sales are disconnected from inventory stock. High-demand items exhaust cocoa or butter mid-shift without automated supplier purchase alerts.",
      icon: "📦"
    }
  ];

  problems.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 5.9;
    const y = 1.5 + row * 2.5;

    // Card background
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 5.6, h: 2.2,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.15
    });

    slide.addText(`${p.icon}  ${p.title}`, {
      x: x + 0.3, y: y + 0.25, w: 5.0, h: 0.4,
      fontSize: 14, bold: true, color: COLOR_PRIMARY
    });

    slide.addText(p.desc, {
      x: x + 0.3, y: y + 0.75, w: 5.0, h: 1.2,
      fontSize: 11, color: COLOR_DARK, lineSpacing: 16
    });
  });
}

// Slide 3: Project Overview & Core Objectives
{
  const slide = createBaseSlide(
    "Project Solution & Core Objectives",
    "A unified 3-in-1 ecosystem connecting Customers, Kitchen Staff, and Store Administrators.",
    "02 • Solution Overview"
  );

  const modules = [
    {
      title: "Customer Storefront",
      role: "Consumer Experience",
      points: [
        "Rich visual catalog with eggless/vegan filters",
        "Interactive 3D Custom Cake Studio with live pricing",
        "Express 45-min delivery and scheduled date-time slots",
        "Loyalty rewards program & birthday discounts"
      ],
      color: COLOR_PRIMARY
    },
    {
      title: "Kitchen Staff Station",
      role: "Operations & Production",
      points: [
        "Live 9-stage order production pipeline",
        "Custom cake queue with design notes & messages",
        "Oven baking schedule and batch management",
        "Real-time status dispatch to tracking portal"
      ],
      color: '3E2723'
    },
    {
      title: "Admin Control Center",
      role: "Management & Supply Chain",
      points: [
        "Live sales, revenue, and store capacity analytics",
        "Dynamic product pricing and custom option controls",
        "Bill of Materials (BOM) & inventory auto-depletion",
        "Automated low-stock alerts & Supplier PO creation"
      ],
      color: '1B5E20'
    }
  ];

  modules.forEach((m, idx) => {
    const x = 0.8 + idx * 3.95;
    const y = 1.6;

    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 3.75, h: 4.8,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.15
    });

    // Top color strip
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: x, y: y, w: 3.75, h: 0.6,
      fill: { color: m.color }
    });

    slide.addText(m.title, {
      x: x + 0.2, y: y + 0.12, w: 3.35, h: 0.35,
      fontSize: 12, bold: true, color: 'FFFFFF'
    });

    slide.addText(m.role.toUpperCase(), {
      x: x + 0.3, y: y + 0.8, w: 3.15, h: 0.3,
      fontSize: 9, bold: true, color: COLOR_GOLD, charSpacing: 1
    });

    let bulletY = y + 1.25;
    m.points.forEach(pt => {
      slide.addText(`•  ${pt}`, {
        x: x + 0.3, y: bulletY, w: 3.15, h: 0.75,
        fontSize: 10.5, color: COLOR_DARK, lineSpacing: 15
      });
      bulletY += 0.8;
    });
  });
}

// Slide 4: Technology Stack & Technical Architecture
{
  const slide = createBaseSlide(
    "Technology Stack & System Architecture",
    "Modern, high-performance web engineering using industry-standard tools.",
    "03 • Technical Stack"
  );

  const techs = [
    { title: "React 19 (Frontend)", desc: "Component-driven SPA architecture using functional components, modern hooks (useState, useEffect, useMemo), and strict state isolation.", icon: "⚛️" },
    { title: "React Router DOM v7", desc: "Declarative client-side routing, protected staff/admin zones, dynamic URL parameters (/track/:id, /order-confirmation/:id), and deep linking.", icon: "🧭" },
    { title: "Vite 8 & Rolldown", desc: "Sub-second Hot Module Replacement (HMR), optimized tree-shaking, production asset bundling, and zero-config modern tooling.", icon: "⚡" },
    { title: "React Context API", desc: "Centralized BakeryContext store handling Cart, multi-store state, inventory recipes, loyalty points, and role permission transitions.", icon: "🗄️" },
    { title: "Lucide React Icons", desc: "Crisp, scalable vector iconography ensuring consistent visual affordance across customer, staff, and admin panels.", icon: "🎨" },
    { title: "Interactive Payment Gateway", desc: "Simulated Razorpay & UPI Gateway engine with dynamic QR generation, card Luhn checks, 3D Secure verification, and webhook-style state flow.", icon: "💳" }
  ];

  techs.forEach((t, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 0.8 + col * 3.95;
    const y = 1.6 + row * 2.45;

    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 3.75, h: 2.2,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.12
    });

    slide.addText(`${t.icon}  ${t.title}`, {
      x: x + 0.25, y: y + 0.2, w: 3.25, h: 0.4,
      fontSize: 12, bold: true, color: COLOR_PRIMARY
    });

    slide.addText(t.desc, {
      x: x + 0.25, y: y + 0.7, w: 3.25, h: 1.3,
      fontSize: 9.5, color: COLOR_DARK, lineSpacing: 15
    });
  });
}

// Slide 5: Customer Experience & Custom Cake Studio
{
  const slide = createBaseSlide(
    "Customer Experience & Custom Cake Studio",
    "Empowering customers to design, customize, and order dream cakes in seconds.",
    "04 • Customer Features"
  );

  // Left card: Custom Cake Studio
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.8, y: 1.6, w: 6.0, h: 4.8,
    fill: { color: COLOR_CARD_BG },
    line: { color: 'EAE1D7', width: 1.5 },
    rectRadius: 0.15
  });

  slide.addText("🎂 Interactive Custom Cake Configurator", {
    x: 1.1, y: 1.85, w: 5.4, h: 0.4,
    fontSize: 14, bold: true, color: COLOR_PRIMARY
  });

  const cakeSpecs = [
    "Weight / Size Selection: 500g, 1 KG, 1.5 KG, 2 KG with dynamic weight pricing multipliers.",
    "Flavors: Belgian Dark Chocolate, Red Velvet, Alphonso Mango, Vanilla Bean, Butterscotch, etc.",
    "Dietary Choices: 100% Eggless (Pure Veg), With Egg, Vegan (Dairy-Free).",
    "Shapes: Classic Round, Square, Romantic Heart, 3D Custom Sculpted.",
    "Frostings: Dark Chocolate Ganache, Cream Cheese, Whipped Cream, Swiss Meringue.",
    "Personalization: Custom piping message, celebration topper, edible photo print upload."
  ];

  let specY = 2.4;
  cakeSpecs.forEach(s => {
    slide.addText(`✔  ${s}`, {
      x: 1.1, y: specY, w: 5.4, h: 0.55,
      fontSize: 9.5, color: COLOR_DARK, lineSpacing: 14
    });
    specY += 0.58;
  });

  // Right card: Storefront Capabilities
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 7.1, y: 1.6, w: 5.4, h: 4.8,
    fill: { color: COLOR_CARD_BG },
    line: { color: 'EAE1D7', width: 1.5 },
    rectRadius: 0.15
  });

  slide.addText("🛍️ Storefront & Convenience Features", {
    x: 7.4, y: 1.85, w: 4.8, h: 0.4,
    fontSize: 14, bold: true, color: COLOR_PRIMARY
  });

  const storeFeatures = [
    "Filterable Menu: Category filters (Breads, Croissants, Brownies, Pastries, Cheesecakes).",
    "Multi-Store Selector: Live distance, delivery radius & capacity for Baner, Aundh, Kothrud, Viman Nagar.",
    "Slide-In Cart Drawer: Quick quantity controls, weight selections, and coupon validation.",
    "Express & Scheduled Delivery: Slot selection with real-time capacity checks.",
    "Sweet Crust Loyalty Club: Earn points on every order; redeem directly on checkout."
  ];

  let featY = 2.4;
  storeFeatures.forEach(f => {
    slide.addText(`⭐  ${f}`, {
      x: 7.4, y: featY, w: 4.8, h: 0.62,
      fontSize: 9.5, color: COLOR_DARK, lineSpacing: 14
    });
    featY += 0.65;
  });
}

// Slide 6: Integrated Payment Gateway Architecture
{
  const slide = createBaseSlide(
    "Integrated Multi-Channel Payment Gateway",
    "Secure, seamless checkout supporting UPI QR, Cards, Net Banking & Wallets.",
    "05 • Payment Engineering"
  );

  const channels = [
    { title: "UPI QR & Apps", desc: "Dynamic SVG QR Code generated per order amount with countdown timer (04:59) and 1-click GPay / PhonePe / Paytm deep-link simulation.", icon: "📱" },
    { title: "Credit & Debit Cards", desc: "Interactive visual card flip preview with automatic card brand detection (Visa, Mastercard, RuPay), Luhn validation, and masked CVV input.", icon: "💳" },
    { title: "Net Banking", desc: "Instant bank selector for Top Indian Banks (HDFC, SBI, ICICI, Axis, Kotak) plus 40+ secondary banks with secure authentication redirect flow.", icon: "🏦" },
    { title: "Digital Wallets & COD", desc: "Support for Paytm Wallet, PhonePe, and Amazon Pay balances, alongside Cash on Delivery with doorstep POS terminal simulation.", icon: "👛" }
  ];

  channels.forEach((ch, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 5.9;
    const y = 1.55 + row * 1.8;

    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 5.6, h: 1.6,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.12
    });

    slide.addText(`${ch.icon}  ${ch.title}`, {
      x: x + 0.25, y: y + 0.18, w: 5.1, h: 0.35,
      fontSize: 12, bold: true, color: COLOR_PRIMARY
    });

    slide.addText(ch.desc, {
      x: x + 0.25, y: y + 0.58, w: 5.1, h: 0.85,
      fontSize: 9.5, color: COLOR_DARK, lineSpacing: 14
    });
  });

  // Bottom Banner: 3-Stage Authorization
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.8, y: 5.35, w: 11.5, h: 1.15,
    fill: { color: 'E8F5E9' },
    line: { color: 'A5D6A7', width: 1.5 },
    rectRadius: 0.12
  });

  slide.addText("🔒 3-Stage Simulated Payment Gateway Handshake:", {
    x: 1.1, y: 5.48, w: 10.9, h: 0.3,
    fontSize: 10.5, bold: true, color: COLOR_SUCCESS
  });

  slide.addText("Step 1: Gateway Initialization & Merchant Verification → Step 2: 3D Secure / OTP Challenge → Step 3: Bank Approval & Unique Transaction Reference Generation (e.g. pay_SCB_849201)", {
    x: 1.1, y: 5.82, w: 10.9, h: 0.5,
    fontSize: 9.5, color: COLOR_DARK
  });
}

// Slide 7: Staff Kitchen Production & Baking Queue
{
  const slide = createBaseSlide(
    "Kitchen Production & Live Baking Queue",
    "Streamlining back-of-house bakery operations from oven to doorstep delivery.",
    "06 • Staff Portal"
  );

  const steps = [
    { num: "01", name: "Order Confirmed", desc: "Automated ticket print & kitchen dispatch." },
    { num: "02", name: "Ingredients Prep", desc: "Flour, butter & cocoa measured per recipe BOM." },
    { num: "03", name: "Oven Baking", desc: "Batch assigned to specific deck oven slot." },
    { num: "04", name: "Cooling & Assembly", desc: "Sponge chilled and layered with fruit/ganache." },
    { num: "05", name: "Artisan Decoration", desc: "Piping message, custom figurines & floral accents." },
    { num: "06", name: "Quality Check", desc: "Weight, aesthetic, and allergen verification." },
    { num: "07", name: "Safe Packaging", desc: "Insulated bakery box with ice-gel packs." },
    { num: "08", name: "Out for Delivery", desc: "Driver assigned with customer delivery time slot." }
  ];

  steps.forEach((s, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 0.8 + col * 2.95;
    const y = 1.6 + row * 2.4;

    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 2.75, h: 2.15,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.12
    });

    slide.addShape(pptx.shapes.RECTANGLE, {
      x: x, y: y, w: 2.75, h: 0.4,
      fill: { color: idx >= 4 ? COLOR_PRIMARY : COLOR_DARK }
    });

    slide.addText(`STAGE ${s.num}`, {
      x: x + 0.15, y: y + 0.08, w: 2.45, h: 0.25,
      fontSize: 9, bold: true, color: 'FFFFFF'
    });

    slide.addText(s.name, {
      x: x + 0.15, y: y + 0.55, w: 2.45, h: 0.35,
      fontSize: 11, bold: true, color: COLOR_PRIMARY
    });

    slide.addText(s.desc, {
      x: x + 0.15, y: y + 0.95, w: 2.45, h: 1.0,
      fontSize: 9, color: COLOR_DARK, lineSpacing: 14
    });
  });
}

// Slide 8: Store Admin & Supply Chain Hub
{
  const slide = createBaseSlide(
    "Admin Control & Inventory Intelligence",
    "Centralized management of recipes, ingredients, daily capacity, and financial metrics.",
    "07 • Admin Portal"
  );

  const adminFeatures = [
    { title: "Real-Time Sales & Revenue Analytics", desc: "Live KPI tracking of daily revenue, completed orders, pending custom cake volume, and average order value (AOV) across all branch locations.", icon: "📊" },
    { title: "Bill of Materials (BOM) & Inventory", desc: "Every menu item links to an exact recipe breakdown. Placing an order automatically deducts flour, sugar, Belgian chocolate, and dairy from stock.", icon: "⚖️" },
    { title: "Automated Low-Stock & PO Generation", desc: "When ingredients cross safety thresholds (e.g. whipping cream < 10L), one-click Purchase Orders (PO) are generated for pre-configured vendors.", icon: "📋" },
    { title: "Oven Capacity Throttling", desc: "Store managers set daily cake production limits (e.g., 50 cakes/day). Dates reaching full capacity automatically lock out on checkout.", icon: "🛑" },
    { title: "Promotions & Dynamic Coupons", desc: "Admin configuration for flat or percentage discounts, minimum order value gates, usage caps, and festive promo codes (e.g. FIRST15, CRUST20).", icon: "🎟️" },
    { title: "Moderation & Reviews Hub", desc: "Customer ratings and feedback management system with customer support ticket ticketing and resolution workflows.", icon: "⭐" }
  ];

  adminFeatures.forEach((af, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 0.8 + col * 3.95;
    const y = 1.6 + row * 2.45;

    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 3.75, h: 2.2,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.12
    });

    slide.addText(`${af.icon}  ${af.title}`, {
      x: x + 0.25, y: y + 0.2, w: 3.25, h: 0.4,
      fontSize: 11.5, bold: true, color: COLOR_PRIMARY
    });

    slide.addText(af.desc, {
      x: x + 0.25, y: y + 0.68, w: 3.25, h: 1.35,
      fontSize: 9.5, color: COLOR_DARK, lineSpacing: 15
    });
  });
}

// Slide 9: Standout Highlights & Project Value
{
  const slide = createBaseSlide(
    "Standout Features & Engineering Highlights",
    "Key differentiators that make this project stand apart from standard CRUD applications.",
    "08 • Technical Value"
  );

  const highlights = [
    {
      title: "Capacity-Aware Slot Booking Engine",
      badge: "ALGORITHMIC",
      text: "Prevents oven overbooking by dynamically validating store scheduledOrdersCount against dailyCakeCapacity before allowing slot selection."
    },
    {
      title: "Realistic Multi-Channel Payment Sandbox",
      badge: "SECURITY & UX",
      text: "Includes live dynamic UPI QR code generator, interactive card brand auto-detect, masked CVV, 3-stage bank auth, and unique reference receipts."
    },
    {
      title: "Multi-Store Micro-Logistics Network",
      badge: "GEO-AWARE",
      text: "Store selector switches inventory, delivery fees, and kitchen availability across 4 distinct Pune localities (Baner, Aundh, Kothrud, Viman Nagar)."
    },
    {
      title: "Clean Separation of Concerns",
      badge: "ARCHITECTURE",
      text: "Admin and Staff management controls are completely hidden from regular customer storefront navigation, keeping the customer experience pristine."
    }
  ];

  highlights.forEach((h, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 5.9;
    const y = 1.6 + row * 2.45;

    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 5.6, h: 2.2,
      fill: { color: COLOR_CARD_BG },
      line: { color: 'EAE1D7', width: 1.5 },
      rectRadius: 0.15
    });

    slide.addText(h.badge, {
      x: x + 0.3, y: y + 0.2, w: 2.5, h: 0.25,
      fontSize: 8.5, bold: true, color: COLOR_PRIMARY, charSpacing: 1
    });

    slide.addText(h.title, {
      x: x + 0.3, y: y + 0.45, w: 5.0, h: 0.4,
      fontSize: 13, bold: true, color: COLOR_DARK
    });

    slide.addText(h.text, {
      x: x + 0.3, y: y + 0.95, w: 5.0, h: 1.0,
      fontSize: 10, color: COLOR_TEXT_MUTED, lineSpacing: 16
    });
  });
}

// Slide 10: Future Roadmap & Project Conclusion
{
  const slide = createBaseSlide(
    "Future Roadmap & Project Conclusion",
    "Strategic expansion opportunities and technical summary.",
    "09 • Conclusion"
  );

  // Left card: Roadmap
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.8, y: 1.6, w: 5.8, h: 4.8,
    fill: { color: COLOR_CARD_BG },
    line: { color: 'EAE1D7', width: 1.5 },
    rectRadius: 0.15
  });

  slide.addText("🚀 Future Roadmap & Enhancements", {
    x: 1.1, y: 1.85, w: 5.2, h: 0.4,
    fontSize: 14, bold: true, color: COLOR_PRIMARY
  });

  const roadmap = [
    "Three.js 3D WebGL Canvas: Full 360° interactive 3D cake viewer allowing customers to rotate, decorate, and drag toppings in real-time.",
    "AI Cake Design Assistant: Gemini/GPT-powered generative assistant generating personalized cake concepts based on celebration themes.",
    "Live GPS Rider Tracking: Real-time driver geolocation updates using Leaflet / Google Maps API with ETA calculation.",
    "WhatsApp Automated Order Alerts: Automated notifications for order confirmation, out-for-delivery alert, and invoice PDF."
  ];

  let rmY = 2.45;
  roadmap.forEach(r => {
    slide.addText(`▸  ${r}`, {
      x: 1.1, y: rmY, w: 5.2, h: 0.75,
      fontSize: 9.5, color: COLOR_DARK, lineSpacing: 15
    });
    rmY += 0.82;
  });

  // Right card: Summary & Viva Readiness
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 6.9, y: 1.6, w: 5.6, h: 4.8,
    fill: { color: COLOR_DARK },
    line: { color: '362220', width: 1.5 },
    rectRadius: 0.15
  });

  slide.addText("🎯 Project Summary & Conclusion", {
    x: 7.2, y: 1.85, w: 5.0, h: 0.4,
    fontSize: 14, bold: true, color: COLOR_GOLD
  });

  slide.addText("Sweet Crust Bakery successfully bridges the gap between artisanal craftsmanship and digital convenience. By unifying customer personalization, kitchen queue management, supply chain inventory, and multi-channel payments, the platform demonstrates full-stack software engineering maturity.", {
    x: 7.2, y: 2.45, w: 5.0, h: 1.8,
    fontSize: 10.5, color: 'FAF6F0', lineSpacing: 18
  });

  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 7.2, y: 4.5, w: 5.0, h: 1.5,
    fill: { color: '331D19' }
  });

  slide.addText("🎓 Viva & Demonstration Checklist:\n• Verified 0-Error Build with Vite 8\n• 100% Working Custom Cake Formula\n• Live Payment Gateway Sandbox (UPI QR + Cards)\n• Staff Production & Admin Inventory Controls", {
    x: 7.4, y: 4.65, w: 4.6, h: 1.2,
    fontSize: 9.5, color: 'D6C8BF', lineSpacing: 15
  });
}

// Generate the presentation file
const outputPath = path.resolve('C:/Users/nandi/OneDrive/Desktop/bakery/Sweet_Crust_Bakery_Project_Presentation.pptx');

pptx.writeFile({ fileName: outputPath })
  .then(() => {
    console.log(`SUCCESS: PowerPoint presentation successfully generated at: ${outputPath}`);
  })
  .catch((err) => {
    console.error('ERROR generating PowerPoint presentation:', err);
    process.exit(1);
  });
