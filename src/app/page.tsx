"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { ShieldCheck, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="medium"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Collections",
          id: "#products",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
      ]}
      brandName="Elegance 2026"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Timeless Elegance, Trending Today"
      description="Discover our curated collection of 2026 fashion jewelry, luxury timepieces, and artisan-crafted accessories. High quality, direct to you."
      buttons={[
        {
          text: "Shop New Arrivals",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-buys-dishes-store_1157-36694.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-female-jeweler-handing-purchase-shopping-bag-he_7502-7616.jpg",
          alt: "Cheerful female jeweler",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-girl-grey-dress-shoe-bag-shop_627829-10335.jpg",
          alt: "Portrait of a girl",
        },
        {
          src: "http://img.b2bpic.net/free-photo/brunette-girl-red-buy-flowers-flower-store_627829-9122.jpg",
          alt: "Brunette girl in red",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-woman-look-display-jewelry-costume-jewelry-store-evening-stroll-through-streets-decorated-christmas-choosing-gifts_166373-8871.jpg",
          alt: "Couple in jewelry store",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-japanese-couple-jewelry-store-woman-is-delighted-shows-off-magnificent-ring-her-husband-gave-her_166373-8883.jpg",
          alt: "Happy Japanese couple",
        },
      ]}
      avatarText="Join 5M+ happy customers"
      marqueeItems={[
        {
          type: "text",
          text: "Worldwide Shipping",
        },
        {
          type: "text-icon",
          text: "Premium Quality",
          icon: Sparkles,
        },
        {
          type: "text",
          text: "2026 Trending Designs",
        },
        {
          type: "text-icon",
          text: "Secure Payments",
          icon: ShieldCheck,
        },
        {
          type: "text",
          text: "Certified Stones",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Quality You Can Trust"
      description="With over 20 million items supplied through our factory-direct network, we prioritize tax efficiency, financial support, and fast, reliable logistics. We bring the luxury of 2026 trends straight to your doorstep."
      imageSrc="http://img.b2bpic.net/free-photo/young-woman-is-holding-semi-precious-stone-hands-close-up-photoshoot_613910-3132.jpg"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Korean Tassel Earrings",
          price: "ETB49.27",
          variant: "925 Silver Needle",
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-fashion-beauty-sensual-caucasian-woman-wearing-colorful-shawl-head-accessories-posing-with-hand-shoulder-isolated-gray-background_613910-19097.jpg",
        },
        {
          id: "p2",
          name: "Custom Logo Stamp",
          price: "ETB1,166.81",
          variant: "Brass/Copper",
          imageSrc: "http://img.b2bpic.net/free-photo/micro-pipette-dropping-blood-sample-microscope-tray-genetic-analysis-science-laboratory-specialist-using-dropper-microscopic-tool-with-lens-magnifying-glass-close-up_482257-30159.jpg",
        },
        {
          id: "p3",
          name: "Pillow Shoulder Bag",
          price: "ETB57.83",
          variant: "Casual Style",
          imageSrc: "http://img.b2bpic.net/free-photo/hanging-camera-case_23-2148019243.jpg",
        },
        {
          id: "p4",
          name: "Luxury Gold Watch",
          price: "ETB3,869.45",
          variant: "Stainless Steel",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-modern-man-accessories_1328-2271.jpg",
        },
        {
          id: "p5",
          name: "Certified Moissanite",
          price: "ETB174.21",
          variant: "0.1-50CT D Color",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-shine-diamonds-digital-art_23-2151695054.jpg",
        },
        {
          id: "p6",
          name: "Dewdrop Tassel Necklace",
          price: "ETB143.05",
          variant: "Minimalist",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-bride-wearing-pendant-necklace-with-black-cord_181624-24975.jpg",
        },
      ]}
      title="Our Collection"
      description="Explore our latest selection of hand-picked jewelry, accessories, and tools."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Market Leading Impact"
      tag="Our Growth"
      metrics={[
        {
          id: "m1",
          value: "5M+",
          description: "Global Customers Served",
        },
        {
          id: "m2",
          value: "20M+",
          description: "Factory-Direct Items",
        },
        {
          id: "m3",
          value: "96%",
          description: "Average Savings",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Great quality!",
          quote: "I love the earrings I purchased! The quality is amazing.",
          name: "Sarah J.",
          role: "Fashionista",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-friendly-seller-talking-customer-jewelry-store-woman-consulting-shop-assistant-showcase-shopping-service-concept_74855-11796.jpg",
        },
        {
          id: "t2",
          title: "Stunning design",
          quote: "My new watch is absolutely stunning. Fast shipping too.",
          name: "Michael C.",
          role: "Enthusiast",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-smiling-model-with-afro-curls-hairstyle-dressed-summer-hipster-white-dress_158538-835.jpg",
        },
        {
          id: "t3",
          title: "Highly recommend",
          quote: "The customer support was excellent, and the product is gorgeous.",
          name: "Emily R.",
          role: "Boutique Owner",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-business-woman_158595-945.jpg",
        },
        {
          id: "t4",
          title: "Perfect fit",
          quote: "The bag is perfect and arrived in great condition.",
          name: "David K.",
          role: "Regular Shopper",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-darkskinned-curly-woman-stylish-white-blouse-burgundy-trendy-pants-crosses-arms-poses-dressing-room_197531-29873.jpg",
        },
        {
          id: "t5",
          title: "Beautiful items",
          quote: "Exceeded my expectations. Truly elegant and high-quality.",
          name: "Lisa M.",
          role: "Stylist",
          imageSrc: "http://img.b2bpic.net/free-photo/shopping-girl-using-her-mobile-phone_23-2148023301.jpg",
        },
      ]}
      title="Loved by Shoppers"
      description="See why 5 million+ customers trust our store for their luxury and fashion needs."
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="split-description"
      useInvertedBackground={true}
      names={[
        "Fashion Gold",
        "Stamp Craft",
        "Accessory Lux",
        "Timepiece Corp",
        "Diamond Lab",
        "Minimalist Jewellery",
        "Catholics Craft",
      ]}
      title="Global Partner Ecosystem"
      description="We collaborate with industry-leading manufacturers and suppliers to ensure the highest quality for our customers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split-description"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long is shipping?",
          content: "Shipping usually takes 7-14 business days depending on your location.",
        },
        {
          id: "f2",
          title: "Are products certified?",
          content: "Yes, our luxury items like diamonds come with verified certifications.",
        },
        {
          id: "f3",
          title: "Can I return items?",
          content: "We offer a 30-day return policy for all unworn or defective merchandise.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about shopping with us."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get in Touch"
      description="Have questions about our products or partnership opportunities? Reach out anytime."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/woman-choosing-ring-jewelry-shop_1303-30664.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Elegance 2026"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "New Arrivals",
              href: "#products",
            },
            {
              label: "Jewelry",
              href: "#products",
            },
            {
              label: "Accessories",
              href: "#products",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Tax Exemptions",
              href: "#",
            },
            {
              label: "Finance Support",
              href: "#",
            },
            {
              label: "Help Center",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
