"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Platform",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Insights",
          id: "#blog",
        },
      ]}
      button={{
        text: "Get employer pricing",
        href: "#pricing",
      }}
      brandName="MedPriceCheck"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Healthcare costs without the guesswork"
      description="Real procedure prices from real hospitals, for employers who want to control claims costs and employees who deserve transparency."
      buttons={[
        {
          text: "Get employer pricing",
          href: "#pricing",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medic-recommending-supplements-painkillers-medical-insurance_482257-124742.jpg?_wi=1",
          imageAlt: "MedPriceCheck dashboard showing healthcare analytics",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/digital-banking-transparent-screen_53876-105382.jpg?_wi=1",
          imageAlt: "Interactive healthcare price comparison interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-elder-woman-sanitizing-her-smartphone_23-2148492366.jpg?_wi=1",
          imageAlt: "Mobile app displaying MRI cost estimate",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-reading-messages_23-2150104784.jpg?_wi=1",
          imageAlt: "HR team collaborating on MedPriceCheck platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/analyzing-income-chart_1098-16893.jpg?_wi=1",
          imageAlt: "Close-up of hands using MedPriceCheck on laptop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/general-practitioner-presenting-test-findings-via-scan-interpretation-tablet_482257-124410.jpg",
          imageAlt: "Abstract visualization of transparent healthcare data flow",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Empowering Employers & Employees with Real Healthcare Prices"
      description={[
        "MedPriceCheck is a dual-channel platform designed to bring unprecedented transparency to healthcare costs. We start by validating employer and broker willingness to pay, leveraging this B2B revenue to fuel our mission of consumer growth through SEO-driven content and high-intent search capture.",
        "For mid-market HR directors and benefits brokers, we provide essential tools to combat surprise medical claims and reduce claims volatility. Our solution offers transparent pricing and empowers your employees to make informed decisions, significantly lowering out-of-pocket costs and improving satisfaction.",
        "Consumers, particularly those uninsured or with high-deductible plans, gain access to transparent pricing before procedures, eliminating the fear of surprise bills. Our robust data infrastructure ensures accuracy, fostering trust and enabling better healthcare choices for everyone.",
      ]}
      buttons={[
        {
          text: "Learn more for employers",
          href: "#features",
        },
        {
          text: "See how we help employees",
          href: "#faq",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Real-time Employer Cost Management",
          description: "Access validated procedure prices across hospitals to predict and control claims volatility, directly impacting your bottom line.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/senior-with-necklace-holding-tablet_23-2148346175.jpg",
            imageAlt: "Employer dashboard on mobile phone",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-with-smartphone-laptop_23-2147689153.jpg",
            imageAlt: "Broker tool on mobile phone",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/medic-recommending-supplements-painkillers-medical-insurance_482257-124742.jpg?_wi=2",
          imageAlt: "employer dashboard mobile app healthcare",
        },
        {
          title: "Broker Value-Add & Client Retention",
          description: "Provide your clients with cutting-edge tools to reduce their healthcare spend, strengthening your relationship and driving new business.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/physician-recommending-sunscreen-lotion-with-spf-50-extra-protection_482257-119096.jpg",
            imageAlt: "Broker tool on mobile phone",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-vector/charity-app-concept_23-2148629239.jpg",
            imageAlt: "Employer dashboard on mobile phone",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/digital-banking-transparent-screen_53876-105382.jpg?_wi=2",
          imageAlt: "employer dashboard mobile app healthcare",
        },
        {
          title: "Empowered Employee Price Transparency",
          description: "Give your employees the power to see transparent pricing before procedures, eliminating surprise bills and fostering trust.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/female-general-practitioner-giving-bad-worrying-news-elderly-man_482257-126971.jpg",
            imageAlt: "Consumer price transparency on mobile",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165972.jpg",
            imageAlt: "Data quality score on mobile",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-elder-woman-sanitizing-her-smartphone_23-2148492366.jpg?_wi=2",
          imageAlt: "employer dashboard mobile app healthcare",
        },
        {
          title: "Robust Data Quality & Validation",
          description: "Our platform ensures data accuracy, providing reliable pricing information derived from real hospital data infrastructure.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169864.jpg",
            imageAlt: "Data quality score on mobile",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-vector/goals-habits-tracking-app_23-2148623421.jpg",
            imageAlt: "Consumer price transparency on mobile",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-reading-messages_23-2150104784.jpg?_wi=2",
          imageAlt: "employer dashboard mobile app healthcare",
        },
        {
          title: "SEO-Driven Consumer Growth",
          description: "We leverage high-intent search capture and rich content to organically attract consumers, funded by our B2B success.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/patient-filling-online-form-out_1098-16972.jpg",
            imageAlt: "SEO content snippet on mobile",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-working-as-nurse-holding-smartphone-with-touch-screen-studio-medical-assistant-wearing-stethoscope-blue-uniform-gloves-while-using-cellphone-isolated-background_482257-28983.jpg",
            imageAlt: "API integration on mobile",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/analyzing-income-chart_1098-16893.jpg?_wi=2",
          imageAlt: "employer dashboard mobile app healthcare",
        },
      ]}
      showStepNumbers={true}
      title="Unmatched Transparency & Control"
      description="Discover how MedPriceCheck empowers both employers and employees to take control of healthcare costs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Measurable Impact on Healthcare Costs"
      tag="Our Results"
      metrics={[
        {
          id: "1",
          value: "$500M+",
          description: "Total Employer Claims Savings",
        },
        {
          id: "2",
          value: "25%",
          description: "Average Reduction in Surprise Bills",
        },
        {
          id: "3",
          value: "90%",
          description: "Data Accuracy & Validation Score",
        },
        {
          id: "4",
          value: "100k+",
          description: "Monthly Consumer Price Searches",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "starter",
          title: "Starter Plan",
          price: "$1,500",
          period: "per month",
          features: [
            "Access for up to 500 employees",
            "Basic claims cost analysis",
            "Standard procedure price data",
            "Email support",
          ],
          button: {
            text: "Get Started",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/stethoscope-checklist-closeup_23-2147612193.jpg",
          imageAlt: "Bar chart showing cost savings",
        },
        {
          id: "pro",
          title: "Pro Plan",
          price: "$2,500",
          period: "per month",
          features: [
            "Access for up to 2,000 employees",
            "Advanced claims volatility reports",
            "Customizable pricing dashboards",
            "Dedicated account manager",
            "API access for integration",
          ],
          button: {
            text: "Contact Sales",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/freelancer-with-protection-mask-talking-mobile-phone-with-partners-sitting-desk-office-room-pandemic-freelancer-working-new-normal-office-chatting-writing-speaking-smartphone_482257-12833.jpg",
          imageAlt: "Infographic comparing benefit plans",
        },
        {
          id: "enterprise",
          title: "Enterprise Plan",
          price: "Custom",
          period: "per month",
          features: [
            "Unlimited employees",
            "Predictive analytics & forecasting",
            "Full data infrastructure integration",
            "24/7 priority support",
            "On-site training & consultation",
          ],
          button: {
            text: "Request a Demo",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-talking-phone-with-his-feet-table-moon-light_482257-32830.jpg",
          imageAlt: "Predictive analytics graph",
        },
      ]}
      title="Tailored Solutions for Employers"
      description="Choose the right MedPriceCheck plan to control claims costs, reduce volatility, and empower your employees."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Chen",
          date: "July 2024",
          title: "Unparalleled Cost Control for Our Business",
          quote: "MedPriceCheck has revolutionized how we manage healthcare costs. The transparency and predictive insights have significantly reduced our claims volatility and saved our company millions.",
          tag: "HR Director, Tech Solutions Inc.",
          avatarSrc: "http://img.b2bpic.net/free-photo/cheerful-middle-aged-businesswoman_1262-21005.jpg",
          avatarAlt: "Sarah Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-view-happy-colleagues-celebrating-business-success-having-fun-office_637285-185.jpg",
          imageAlt: "Modern office environment",
        },
        {
          id: "2",
          name: "Michael Rodriguez",
          date: "June 2024",
          title: "A Game-Changer for Client Value",
          quote: "As a broker, offering MedPriceCheck has been a major differentiator. My clients are thrilled with the cost savings, and it's allowed me to build stronger, more trusting relationships.",
          tag: "Benefits Broker, Global Benefits Co.",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-bag_23-2148815601.jpg",
          avatarAlt: "Michael Rodriguez",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-company-manager-welcoming-client-office_1163-5290.jpg",
          imageAlt: "Business handshake over documents",
        },
        {
          id: "3",
          name: "Emily Davis",
          date: "May 2024",
          title: "No More Surprise Medical Bills!",
          quote: "I used to dread medical bills, but MedPriceCheck changed everything. Knowing the cost upfront means no more financial surprises. It's truly empowering.",
          tag: "Employee, Manufacturing Innovations",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-female-doctor-delighted-yellow-background-hospital-medic-health-emotion_179666-16538.jpg",
          avatarAlt: "Emily Davis",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-holding-mockup-tablet_23-2148346198.jpg",
          imageAlt: "Person calmly reviewing a medical bill",
        },
        {
          id: "4",
          name: "David Kim",
          date: "April 2024",
          title: "Strategic Insight for Executive Decisions",
          quote: "The data from MedPriceCheck provides critical insights for our executive team. It allows us to make more informed strategic decisions regarding employee benefits and overall financial health.",
          tag: "CEO, Phoenix Holdings",
          avatarSrc: "http://img.b2bpic.net/free-photo/elegant-businessman-office-table-looking-thoughtfully-window_1098-19179.jpg",
          avatarAlt: "David Kim",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-urban-office-used-as-insurance-agency-headquarters-help-people_482257-100071.jpg",
          imageAlt: "Boardroom table with financial documents",
        },
        {
          id: "5",
          name: "Jessica Lee",
          date: "March 2024",
          title: "Boosting Employee Satisfaction and Retention",
          quote: "Implementing MedPriceCheck has significantly improved our employee satisfaction scores. Transparent pricing builds trust and reduces stress, making our benefits package even more appealing.",
          tag: "HR Manager, Creative Solutions LLC",
          avatarSrc: "http://img.b2bpic.net/free-photo/middle-eastern-businessman-does-daily-tasks-corporate-job_482257-116713.jpg",
          avatarAlt: "Jessica Lee",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-colleagues-talking-with-each-other_171337-17725.jpg",
          imageAlt: "Diverse group of happy employees in breakroom",
        },
      ]}
      title="What Our Partners Say"
      description="Hear from HR directors, brokers, and employees who have experienced the MedPriceCheck difference."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Global Health Systems",
        "Innovate Insurance Group",
        "Summit Benefits Partners",
        "Precision Manufacturing Co.",
        "Catalyst Financial Solutions",
        "Unity University",
        "Health Advocates Network",
      ]}
      title="Trusted by Leading Companies & Organizations"
      description="Our commitment to transparency and cost control has earned the trust of diverse industries."
      showCard={true}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How does MedPriceCheck gather its pricing data?",
          content: "Our data is sourced directly from hospitals and validated through a rigorous process, ensuring accuracy and reliability. We continuously update our information to provide real-time cost transparency.",
        },
        {
          id: "2",
          title: "Is MedPriceCheck compliant with healthcare regulations?",
          content: "Yes, MedPriceCheck is built with compliance in mind, adhering to relevant healthcare regulations and data security standards to protect both employer and employee information.",
        },
        {
          id: "3",
          title: "How can employers integrate MedPriceCheck with their existing systems?",
          content: "We offer flexible integration options, including robust API access for Enterprise clients, allowing seamless connection with your existing HR and benefits management platforms.",
        },
        {
          id: "4",
          title: "What kind of savings can employers expect?",
          content: "Employers typically see significant reductions in claims volatility and overall healthcare spend, often in the millions for larger organizations, by enabling informed decisions through transparency.",
        },
        {
          id: "5",
          title: "How do employees access their transparent pricing information?",
          content: "Employees can access pricing through a secure, user-friendly portal or mobile application provided by MedPriceCheck, designed to give clear cost estimates before any procedure.",
        },
      ]}
      title="Common Questions About Healthcare Transparency"
      description="Find answers to frequently asked questions about MedPriceCheck for both employers and employees."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="Insights & Resources for Smarter Healthcare"
      description="Stay informed with our latest articles on healthcare costs, benefits management, and transparent pricing strategies."
      blogs={[
        {
          id: "1",
          category: "Employer Benefits",
          title: "The Hidden Costs of Healthcare: What Employers Need to Know",
          excerpt: "Uncover the less obvious expenses that impact your company's healthcare spend and how transparency can mitigate them.",
          imageSrc: "http://img.b2bpic.net/free-vector/lie-detector-infographic_1284-8455.jpg",
          imageAlt: "Infographic on high-deductible health plans",
          authorName: "MedPriceCheck Team",
          authorAvatar: "http://img.b2bpic.net/free-photo/confident-businesswoman-holding-pen_1098-2049.jpg",
          date: "July 15, 2024",
        },
        {
          id: "2",
          category: "Consumer Guide",
          title: "How to Negotiate Your Medical Bills: A Step-by-Step Guide",
          excerpt: "Empower yourself with strategies to understand and potentially lower your medical bills, even without MedPriceCheck.",
          imageSrc: "http://img.b2bpic.net/free-photo/first-aid-box-healthcare-treatment-graphic_53876-123816.jpg",
          imageAlt: "Medical bill negotiation concept image",
          authorName: "MedPriceCheck Team",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-beautiful-smiling-brunette-model-dressed-summer-hipster-jacket-jeans-clothes-near-wall-funny-positive-woman-winking_158538-1630.jpg",
          date: "July 10, 2024",
        },
        {
          id: "3",
          category: "Industry Trends",
          title: "The Future of Healthcare: Embracing Transparency and Technology",
          excerpt: "Explore how technological advancements and a push for transparency are reshaping the healthcare landscape for everyone.",
          imageSrc: "http://img.b2bpic.net/free-photo/healthcare-professionals-discussing-patient-health-records-meeting_482257-117204.jpg",
          imageAlt: "Employees interacting with healthcare tech",
          authorName: "MedPriceCheck Team",
          authorAvatar: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",
          date: "July 5, 2024",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "For Employers",
              href: "#about",
            },
            {
              label: "For Employees",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "How It Works",
              href: "#faq",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Contact Sales",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#blog",
            },
            {
              label: "Support",
              href: "#faq",
            },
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
      logoText="MedPriceCheck"
      copyrightText="© 2024 MedPriceCheck. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
