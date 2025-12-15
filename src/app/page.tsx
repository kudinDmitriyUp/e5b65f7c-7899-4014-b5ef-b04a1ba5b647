"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import TagAboutCard from "@/components/sections/about/TagAboutCard";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import SocialProofThree from "@/components/sections/socialProof/SocialProofThree";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Sparkles, Leaf, Heart, Coffee, Star, Award } from "lucide-react";

export default function CoffeeHousePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="large"
      sizing="mediumSizeExtraSmallSpacing"
      background="none"
      cardStyle="noise"
      primaryButtonStyle="outline"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Menu", id: "menu" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Order Now",
            href: "contact"
          }}
          brandName="Coffee House"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815282002-mkisggue.jpg"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Discover Coffee Excellence"
          description="Experience handcrafted coffee in an inviting space. Every cup tells a story of origin, passion, and expertise."
          tag="Premium Coffee Since 2015"
          tagIcon={Sparkles}
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Visit Us", href: "contact" }
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815283126-30x6i4xn.jpg",
              imageAlt: "Latte art espresso cup"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815284024-yzf8h7es.jpg",
              imageAlt: "Coffee beans and espresso machine"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815284671-a05jpax6.jpg",
              imageAlt: "Barista pouring coffee"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815285371-8wn2shhv.jpg",
              imageAlt: "Cozy cafe interior"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TagAboutCard
          tag="Our Philosophy"
          tagIcon={Leaf}
          title="Committed to Quality and Sustainability"
          paragraphs={[
            "We believe every coffee bean has a story. From source to cup, we prioritize ethical sourcing and sustainable practices. Our partnerships with farmers around the world ensure fair trade and premium quality.",
            "Our roasting process is an art form. Small batches allow us to highlight unique flavor profiles and origin characteristics. Whether you prefer a bold espresso or smooth pour-over, we craft each cup with intention and care."
          ]}
          icon={Heart}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="What Makes Us Special"
          description="Explore the elements that set our coffee shop apart"
          tag="Our Offerings"
          tagIcon={Coffee}
          features={[
            {
              title: "Single-Origin Selection",
              description: "Each month we feature coffee from a different region. Discover the distinct flavors that terroir brings to each roast.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815287162-xe7nz158.jpg",
              imageAlt: "Single origin espresso shot"
            },
            {
              title: "Freshly Baked Pastries",
              description: "Our in-house bakery creates artisan pastries daily. Perfectly paired with your favorite brew.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815287875-owdt1f0x.jpg",
              imageAlt: "Fresh croissant and pastry selection"
            },
            {
              title: "Welcoming Atmosphere",
              description: "A thoughtfully designed space where coffee lovers gather. Free WiFi, comfortable seating, and great company.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815288738-u5xhwwk9.jpg",
              imageAlt: "Modern cafe interior with natural light"
            }
          ]}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Coffee Lovers Say"
          description="Hear from our customers about their coffee shop experience"
          tag="Customer Stories"
          tagIcon={Star}
          textboxLayout="default"
          variant="card"
          testimonials={[
            {
              id: "1",
              title: "Best coffee I've ever had",
              quote: "The attention to detail in every cup is remarkable. This is where I spend my mornings now. The baristas really know their craft.",
              name: "Sarah Mitchell",
              role: "Regular Customer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815289542-qfs8tzl0.jpg",
              imageAlt: "Sarah Mitchell portrait"
            },
            {
              id: "2",
              title: "A sanctuary for coffee enthusiasts",
              quote: "Finally found a place that takes coffee as seriously as I do. The single-origin selection is incredible and always rotating.",
              name: "James Chen",
              role: "Coffee Enthusiast",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815290335-yb0cnw8o.jpg",
              imageAlt: "James Chen portrait"
            },
            {
              id: "3",
              title: "More than just coffee",
              quote: "The vibe here is unmatched. Great coffee, amazing pastries, and the staff actually cares. It's my favorite place to work remotely.",
              name: "Emma Rodriguez",
              role: "Freelancer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815291055-e6w7xp4x.jpg",
              imageAlt: "Emma Rodriguez portrait"
            },
            {
              id: "4",
              title: "Sustainable and delicious",
              quote: "I love knowing that every purchase supports ethical farming practices. Quality and conscience in every sip.",
              name: "Michael Thompson",
              role: "Environmental Advocate",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815291663-puw3s6hm.jpg",
              imageAlt: "Michael Thompson portrait"
            },
            {
              id: "5",
              title: "Hidden gem in the city",
              quote: "Discovered this place by accident and it's become my daily ritual. The ambiance is perfect for both solo work and meeting friends.",
              name: "Lisa Park",
              role: "Business Owner",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815292210-g1e7grqs.jpg",
              imageAlt: "Lisa Park portrait"
            },
            {
              id: "6",
              title: "Worth the visit",
              quote: "Traveled specifically to visit based on recommendations. Did not disappoint. The pour-over technique is art.",
              name: "David Foster",
              role: "Coffee Traveler",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815292719-8ovg3pnm.jpg",
              imageAlt: "David Foster portrait"
            }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofThree
          title="Trusted by Coffee Communities"
          description="Partnering with premium suppliers and roasters worldwide"
          tag="Our Partners"
          tagIcon={Award}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground="noInvert"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815294293-uthwsxa3.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815295029-uy0eqca6.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815295986-ncoedy5l.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815296801-ws55yqsd.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815297647-cjat6931.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815298298-sybsokgm.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815299013-ofbaszh3.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815299700-s1det2yi.jpg"
          ]}
          speed={40}
          topMarqueeDirection="left"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get In Touch"
          description="Have questions about our coffee or want to book a private event? Send us a message and we'll get back to you within 24 hours."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your Email",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your interest or question...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765815293563-5o7k7mhw.jpg"
          imageAlt="Coffee beans close up"
          mediaPosition="right"
          buttonText="Send Message"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Coffee House"
          logoAlt="Coffee House Logo"
        />
      </div>
    </ThemeProvider>
  );
}