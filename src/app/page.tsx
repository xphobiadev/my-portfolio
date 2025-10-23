"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Moon,
  Sun,
  ArrowRight,
  Download,
  ChevronLeft,
  ChevronRight,
  Palette,
  Code,
  TrendingUp,
  Camera,
  Globe,
  Share2,
  Lightbulb,
  Instagram,
  Heart,
  ChartLine,
  MousePointer,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Github,
} from "lucide-react";

// shadcn/ui components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/**
 * Full portfolio page for Next.js App Router (src/app/page.tsx)
 * - Requires shadcn/ui: button, card, input, label, textarea, select
 * - Requires: lucide-react, framer-motion
 * - Tailwind v4 + shadcn tokens in globals.css
 */
export default function Page() {
  // UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrolled, setScrolled] = useState(false);

  // Hero counters
  const [metrics, setMetrics] = useState({ projects: 0, clients: 0, campaigns: 0 });

  // Portfolio filter + modal
  const [portfolioFilter, setPortfolioFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState("");

  // Carousels
  const [campaignSlide, setCampaignSlide] = useState(0);
  const [testimonialSlide, setTestimonialSlide] = useState(0);

  // Contact form
  const [formData, setFormData] = useState({ name: "", email: "", service: "", message: "" });

  // Animate hero counters once on mount
  useEffect(() => {
    const items = [
      { key: "projects", target: 150 },
      { key: "clients", target: 80 },
      { key: "campaigns", target: 200 },
    ] as const;

    const timers: any[] = [];

    items.forEach(({ key, target }) => {
      let current = 0;
      const step = Math.max(1, Math.floor(target / 100));
      const t = setInterval(() => {
        current += step;
        setMetrics((m) => ({ ...m, [key]: current >= target ? target : current }));
        if (current >= target) clearInterval(t);
      }, 20);
      timers.push(t);
    });

    return () => timers.forEach(clearInterval);
  }, []);

  // Navbar shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  // Data: portfolio, campaigns, testimonials, blog
  const portfolioItems = [
    { id: "project1", category: "design", title: "Brand Identity Redesign", description: "Complete visual identity for tech startup", image: "https://placehold.co/600x400", alt: "Modern brand identity design with vibrant palette" },
    { id: "project2", category: "design", title: "Packaging Design", description: "Premium product packaging for organic brand", image: "https://placehold.co/600x400", alt: "Elegant organic product packaging design" },
    { id: "project3", category: "design", title: "Marketing Collateral", description: "Brochures and posters for real estate agency", image: "https://placehold.co/600x400", alt: "Professional marketing collateral layout" },
    { id: "project4", category: "photography", title: "Product Photography Campaign", description: "E-commerce product shots for fashion brand", image: "https://placehold.co/600x400", alt: "High-end fashion product photos" },
    { id: "project5", category: "photography", title: "Corporate Portraits", description: "Professional headshots for executive team", image: "https://placehold.co/600x400", alt: "Executive headshot photography" },
    { id: "project6", category: "photography", title: "Event Coverage", description: "Conference and networking event photography", image: "https://placehold.co/600x400", alt: "Event photography at business conference" },
    { id: "project7", category: "web", title: "Corporate Website", description: "Responsive website for consulting firm", image: "https://placehold.co/600x400", alt: "Corporate website interface mockup" },
    { id: "project8", category: "web", title: "E-commerce Platform", description: "Online store with custom shopping experience", image: "https://placehold.co/600x400", alt: "E-commerce product grid and cart UI" },
    { id: "project9", category: "web", title: "Portfolio Website", description: "Creative portfolio for photographer", image: "https://placehold.co/600x400", alt: "Minimalist photography portfolio website" },
    { id: "project10", category: "marketing", title: "Instagram Growth Campaign", description: "+320% engagement in 3 months", image: "https://placehold.co/600x400", alt: "Instagram analytics dashboard growth" },
    { id: "project11", category: "marketing", title: "Facebook Ad Campaign", description: "Lead generation for B2B service", image: "https://placehold.co/600x400", alt: "Facebook ad campaign mockup" },
    { id: "project12", category: "marketing", title: "Content Strategy", description: "Multi-platform campaign for product launch", image: "https://placehold.co/600x400", alt: "Content calendar and launch plan" },
  ];

  const filteredPortfolio =
    portfolioFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === portfolioFilter);

  const campaigns = [
    {
      title: "Fashion Brand Instagram Transformation",
      description:
        "3-month content strategy focusing on user-generated content, influencer partnerships, and consistent brand storytelling.",
      beforeMetrics: { engagement: "2.3%", reach: "1,200", followers: "850" as string | undefined, conversions: undefined as string | undefined },
      afterMetrics: { engagement: "9.7%", reach: "6,600", followers: "3,350" as string | undefined, conversions: undefined as string | undefined },
    },
    {
      title: "B2B LinkedIn Lead Generation",
      description:
        "Strategic content calendar with thought leadership posts, case studies, and targeted advertising campaigns.",
      beforeMetrics: { engagement: "1.8%", reach: "800", followers: undefined, conversions: "12" },
      afterMetrics: { engagement: "7.2%", reach: "4,200", followers: undefined, conversions: "89" },
    },
  ];

  const testimonials = [
    { name: "Sarah Johnson", role: "Marketing Director, TechFlow Solutions", quote: "Our engagement grew 200% after Mohamed's campaign strategy. His creative approach and data-driven insights transformed our social media presence completely.", image: "https://placehold.co/120x120", alt: "Headshot of Sarah Johnson" },
    { name: "Michael Chen", role: "Founder, Luxe Lifestyle Brand", quote: "Mohamed's photography work is exceptional. He captured our products in a way that truly elevated our brand and increased our conversion rates by 150%.", image: "https://placehold.co/120x120", alt: "Portrait of Michael Chen" },
    { name: "Emily Rodriguez", role: "CEO, Innovate Consulting Group", quote: "The website Mohamed designed for us is not only beautiful but also highly functional. Our bounce rate decreased by 40% and inquiries increased significantly.", image: "https://placehold.co/120x120", alt: "Headshot of Emily Rodriguez" },
    { name: "David Thompson", role: "Owner, Urban Coffee Co.", quote: "Working with Mohamed was a game-changer. His brand identity work gave us a professional edge that helped us stand out in a crowded market.", image: "https://placehold.co/120x120", alt: "Portrait of David Thompson" },
  ];

  const blogPosts = [
    { title: "Visual Identity in Social Marketing", date: "March 15, 2024", category: "Design", excerpt: "Discover how consistent visual branding across social platforms can increase brand recognition by up to 80% and drive meaningful engagement...", image: "https://placehold.co/400x300", alt: "Brand consistency across social platforms" },
    { title: "How Design Impacts Brand Conversions", date: "March 8, 2024", category: "Marketing", excerpt: "Explore the psychology behind design decisions and learn how strategic visual elements can boost conversion rates by 200% or more...", image: "https://placehold.co/400x300", alt: "Conversion-optimized design comparison" },
    { title: "My Workflow for Multi-Platform Campaigns", date: "February 28, 2024", category: "Workflow", excerpt: "A behind-the-scenes look at how I plan, execute, and optimize campaigns across Instagram, Facebook, LinkedIn, and beyond...", image: "https://placehold.co/400x300", alt: "Campaign workflow diagram" },
    { title: "Product Photography That Sells", date: "February 20, 2024", category: "Photography", excerpt: "Master the art of product photography with these essential tips for lighting, composition, and post-processing that drive sales...", image: "https://placehold.co/400x300", alt: "Product photography studio setup" },
    { title: "Building Responsive Websites in 2024", date: "February 12, 2024", category: "Web Design", excerpt: "Essential techniques and best practices for creating modern, responsive websites that work flawlessly across all devices...", image: "https://placehold.co/400x300", alt: "Responsive website mockups" },
    { title: "Content Strategy for Social Growth", date: "February 5, 2024", category: "Strategy", excerpt: "Learn how to develop a winning content strategy that drives engagement and builds a loyal community on social media...", image: "https://placehold.co/400x300", alt: "Social media content calendar" },
  ];

  const openModal = (id: string) => {
    setModalProject(id);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalProject("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", service: "", message: "" });
  };

  return (
    // Applying "dark" to this wrapper scopes dark tokens to the page subtree
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Navigation */}
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"
          }`}
        >
          <div className="container px-4 mx-auto">
            <div className="flex items-center justify-between h-16">
              <a href="#home" className="text-xl font-bold text-primary">
                Mohamed Bouliani
              </a>

              {/* Desktop Menu */}
              <ul className="hidden space-x-8 md:flex">
                {["Home", "About", "Services", "Portfolio", "Social Media", "Blog", "Contact"].map(
                  (label) => {
                    const href = `#${label.toLowerCase().replace(" ", "-")}`;
                    return (
                      <li key={label}>
                        <a href={href} className="transition-colors hover:text-primary">
                          {label}
                        </a>
                      </li>
                    );
                  }
                )}
              </ul>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  title="Toggle theme"
                >
                  {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setMobileMenuOpen((o) => !o)}
                  aria-label="Toggle menu"
                  title="Toggle menu"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </Button>
              </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t md:hidden bg-background"
                >
                  <ul className="py-4 space-y-2">
                    {["Home", "About", "Services", "Portfolio", "Social Media", "Blog", "Contact"].map(
                      (label) => {
                        const href = `#${label.toLowerCase().replace(" ", "-")}`;
                        return (
                          <li key={label}>
                            <a
                              href={href}
                              className="block px-4 py-2 hover:bg-accent"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {label}
                            </a>
                          </li>
                        );
                      }
                    )}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Hero Section */}
        <section
          id="home"
          className="relative flex items-center justify-center min-h-screen pt-16 bg-linear-to-br from-primary/10 via-background to-secondary/10"
        >
          <div className="container px-4 py-20 mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="mb-6 space-y-2 text-5xl font-bold md:text-7xl">
                <div className="text-primary">Design.</div>
                <div className="text-secondary">Capture.</div>
                <div className="text-accent">Market.</div>
                <div className="text-foreground">Deliver.</div>
              </h1>
              <p className="mb-8 text-xl md:text-2xl text-muted-foreground">
                Turning creativity into conversion.
              </p>
              <div className="flex flex-col justify-center gap-4 mb-12 sm:flex-row">
                <Button size="lg" asChild>
                  <a href="#portfolio">View My Work</a>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <a href="#contact">Let's Grow Your Brand</a>
                </Button>
              </div>

                            {/* Metrics */}
              <div className="grid max-w-4xl grid-cols-1 gap-8 mx-auto md:grid-cols-3">
                <div className="p-6 border rounded-lg bg-card">
                  <h3 className="mb-2 text-4xl font-bold text-primary">{metrics.projects}+</h3>
                  <p className="text-muted-foreground">Projects Completed</p>
                </div>
                <div className="p-6 border rounded-lg bg-card">
                  <h3 className="mb-2 text-4xl font-bold text-primary">{metrics.clients}+</h3>
                  <p className="text-muted-foreground">Clients Served</p>
                </div>
                <div className="p-6 border rounded-lg bg-card">
                  <h3 className="mb-2 text-4xl font-bold text-primary">{metrics.campaigns}+</h3>
                  <p className="text-muted-foreground">Campaigns Delivered</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">About Mohamed Bouliani</h2>
              <p className="text-xl text-muted-foreground">
                Where Design, Photography, and Marketing Intersect
              </p>
            </div>

            <div className="grid gap-12 mb-16 md:grid-cols-2">
              <div className="space-y-6">
                <p className="text-lg font-medium">
                  I'm Mohamed Bouliani, a multidisciplinary creative professional specializing in
                  graphic design, photography, web development, and social media strategy.
                </p>
                <p className="text-muted-foreground">
                  With over 5 years of experience, I've helped brands transform their visual
                  identity and digital presence. My approach combines artistic vision with
                  data-driven marketing strategies to deliver measurable results.
                </p>
                <p className="text-muted-foreground">
                  From crafting compelling brand identities to capturing stunning visuals and
                  executing high-converting social media campaigns, I bring a holistic perspective
                  to every project. My work isn't just about aesthetics—it's about creating
                  meaningful connections between brands and their audiences.
                </p>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>
              </div>
              <div className="overflow-hidden rounded-lg">
                <img
                  src="https://placehold.co/600x700"
                  alt="Portrait of Mohamed Bouliani in a creative workspace"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10">
                    <Palette className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Creative</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Brand Identity Design</li>
                    <li>Visual Storytelling</li>
                    <li>Photography & Editing</li>
                    <li>UI/UX Design</li>
                    <li>Creative Direction</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10">
                    <Code className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Technical</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>HTML/CSS/JavaScript</li>
                    <li>WordPress Development</li>
                    <li>Responsive Web Design</li>
                    <li>Adobe Creative Suite</li>
                    <li>Figma & Sketch</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Strategic</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Social Media Strategy</li>
                    <li>Content Marketing</li>
                    <li>Campaign Management</li>
                    <li>Analytics & Reporting</li>
                    <li>Brand Positioning</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">What I Offer</h2>
              <p className="text-xl text-muted-foreground">
                End-to-End Creative & Marketing Solutions
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: <Palette className="w-6 h-6 text-primary" />,
                  title: "Graphic Design",
                  desc: "Visual identity that makes your brand unforgettable.",
                  items: ["Logo & Brand Identity", "Marketing Materials", "Packaging Design", "Print & Digital Assets"],
                },
                {
                  icon: <Camera className="w-6 h-6 text-primary" />,
                  title: "Photography",
                  desc: "Studio-quality visuals that sell products and tell stories.",
                  items: ["Product Photography", "Corporate Portraits", "Event Coverage", "Lifestyle & Editorial"],
                },
                {
                  icon: <Globe className="w-6 h-6 text-primary" />,
                  title: "Web Design & Development",
                  desc: "Responsive websites optimized for conversion.",
                  items: ["Custom Website Design", "WordPress Development", "E-commerce Solutions", "UX/UI Design"],
                },
                {
                  icon: <Share2 className="w-6 h-6 text-primary" />,
                  title: "Social Media Management",
                  desc: "Data-driven campaigns that grow your audience and boost sales.",
                  items: ["Strategy & Planning", "Post Design", "Campaign Ads", "Analytics & Reporting"],
                },
                {
                  icon: <Lightbulb className="w-6 h-6 text-primary" />,
                  title: "Creative Direction",
                  desc: "Strategic storytelling across multiple media.",
                  items: ["Brand Campaigns", "Photo/Video Direction", "Content Strategy", "Multi-channel Campaigns"],
                },
              ].map((svc, i) => (
                <Card key={i} className="transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10">
                      {svc.icon}
                    </div>
                    <CardTitle>{svc.title}</CardTitle>
                    <CardDescription>{svc.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="mb-4 space-y-2 text-muted-foreground">
                      {svc.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <Button variant="link" className="h-auto gap-2 p-0">
                      Book a Strategy Call <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">Service Pricing</h2>
              <p className="text-xl text-muted-foreground">
                Transparent pricing for quality work
              </p>
            </div>

            <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {[
                { title: "Logo Design", desc: "Professional identity creation", price: 150 },
                { title: "Full Brand Kit", desc: "Logo, palette, typography, patterns", price: 350, badge: "Popular" },
                { title: "Web Portfolio", desc: "Responsive 5-page site", price: 500 },
                { title: "Product Photography", desc: "Studio-quality photo session", price: 200 },
                { title: "Social Media Management", desc: "Content + strategy for 1 month", price: 400 },
              ].map((p) => (
                <Card key={p.title} className={p.badge ? "relative border-primary" : ""}>
                  {p.badge && (
                    <div className="absolute px-3 py-1 text-sm font-medium -translate-x-1/2 rounded-full -top-3 left-1/2 bg-primary text-primary-foreground">
                      {p.badge}
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl">{p.title}</CardTitle>
                    <CardDescription>{p.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="flex items-baseline justify-center mb-2">
                        <span className="text-2xl font-bold">$</span>
                        <span className="text-5xl font-bold">{p.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Starting price</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="text-center text-muted-foreground">
              * Custom pricing based on project scope.{" "}
              <a href="#contact" className="text-primary hover:underline">
                Contact me
              </a>{" "}
              for a detailed quote.
            </p>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-20">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">Portfolio</h2>
              <p className="text-xl text-muted-foreground">Explore My Creative Work</p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {["all", "design", "photography", "web", "marketing"].map((f) => (
                <Button
                  key={f}
                  variant={portfolioFilter === f ? "default" : "outline"}
                  onClick={() => setPortfolioFilter(f)}
                >
                  {f[0].toUpperCase() + f.slice(1)}
                </Button>
              ))}
            </div>

            {/* Grid */}
            <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence>
                {filteredPortfolio.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Card className="overflow-hidden transition-all cursor-pointer group hover:shadow-xl">
                      <div className="relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="object-cover w-full h-64 transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center transition-opacity opacity-0 bg-black/60 group-hover:opacity-100">
                          <Button onClick={() => openModal(item.id)} size="sm">
                            View Case Study
                          </Button>
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle>{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Social Media Hub */}
        <section id="social-media" className="py-20 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">Social Media Success</h2>
              <p className="text-xl text-muted-foreground">Real Results, Real Growth</p>
            </div>

            {/* Stats */}
            <div className="grid gap-6 mb-16 md:grid-cols-2 lg:grid-cols-4">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Instagram className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="mb-2 text-3xl font-bold">+2.5K</h3>
                  <p className="text-muted-foreground">Followers Gained</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="mb-2 text-3xl font-bold">+320%</h3>
                  <p className="text-muted-foreground">Engagement Rate</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <ChartLine className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="mb-2 text-3xl font-bold">+450%</h3>
                  <p className="text-muted-foreground">Reach Increase</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <MousePointer className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="mb-2 text-3xl font-bold">+180%</h3>
                  <p className="text-muted-foreground">Click-Through Rate</p>
                </CardContent>
              </Card>
            </div>

                        {/* Campaign Carousel */}
            <div className="max-w-5xl mx-auto">
              <h3 className="mb-8 text-2xl font-bold text-center">Featured Campaigns</h3>
              <Card>
                <CardContent className="p-8">
                  <div className="grid gap-8 mb-6 md:grid-cols-3">
                    <div>
                      <h4 className="mb-4 font-semibold text-center">Before</h4>
                      <img
                        src="https://placehold.co/300x300"
                        alt="Campaign before metrics"
                        className="w-full mb-4 rounded-lg"
                      />
                      <div className="space-y-2 text-sm">
                        <p>
                          <strong>Engagement:</strong>{" "}
                          {campaigns[campaignSlide].beforeMetrics.engagement}
                        </p>
                        <p>
                          <strong>Reach:</strong> {campaigns[campaignSlide].beforeMetrics.reach}
                        </p>
                        <p>
                          <strong>
                            {campaigns[campaignSlide].beforeMetrics.followers
                              ? "Followers"
                              : "Conversions"}
                            :
                          </strong>{" "}
                          {campaigns[campaignSlide].beforeMetrics.followers ??
                            campaigns[campaignSlide].beforeMetrics.conversions}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center">
                      <ArrowRight className="w-12 h-12 text-primary" />
                    </div>

                    <div>
                      <h4 className="mb-4 font-semibold text-center">After</h4>
                      <img
                        src="https://placehold.co/300x300"
                        alt="Campaign after metrics"
                        className="w-full mb-4 rounded-lg"
                      />
                      <div className="space-y-2 text-sm">
                        <p>
                          <strong>Engagement:</strong>{" "}
                          {campaigns[campaignSlide].afterMetrics.engagement}
                        </p>
                        <p>
                          <strong>Reach:</strong> {campaigns[campaignSlide].afterMetrics.reach}
                        </p>
                        <p>
                          <strong>
                            {campaigns[campaignSlide].afterMetrics.followers
                              ? "Followers"
                              : "Conversions"}
                            :
                          </strong>{" "}
                          {campaigns[campaignSlide].afterMetrics.followers ??
                            campaigns[campaignSlide].afterMetrics.conversions}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <h4 className="mb-2 text-xl font-bold">{campaigns[campaignSlide].title}</h4>
                    <p className="text-muted-foreground">{campaigns[campaignSlide].description}</p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center gap-4 mt-6">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setCampaignSlide((prev) => (prev === 0 ? campaigns.length - 1 : prev - 1))
                  }
                  aria-label="Previous campaign"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setCampaignSlide((prev) => (prev === campaigns.length - 1 ? 0 : prev + 1))
                  }
                  aria-label="Next campaign"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-20">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">Blog & Insights</h2>
              <p className="text-xl text-muted-foreground">
                Thoughts on Design, Marketing, and Creativity
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <Card key={post.title} className="transition-shadow hover:shadow-lg">
                  <img src={post.image} alt={post.alt} className="object-cover w-full h-48" />
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </span>
                      <span className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                        {post.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-muted-foreground">{post.excerpt}</p>
                    <Button variant="link" className="h-auto gap-2 p-0">
                      Read More <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">Client Testimonials</h2>
              <p className="text-xl text-muted-foreground">What My Clients Say</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-8 text-center">
                  <img
                    src={testimonials[testimonialSlide].image}
                    alt={testimonials[testimonialSlide].alt}
                    className="object-cover w-24 h-24 mx-auto mb-6 rounded-full"
                  />
                  <blockquote className="mb-6 text-lg italic">
                    "{testimonials[testimonialSlide].quote}"
                  </blockquote>
                  <div>
                    <h4 className="font-bold">{testimonials[testimonialSlide].name}</h4>
                    <p className="text-muted-foreground">{testimonials[testimonialSlide].role}</p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center gap-4 mt-6">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setTestimonialSlide((prev) =>
                      prev === 0 ? testimonials.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setTestimonialSlide((prev) =>
                      prev === testimonials.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container px-4 mx-auto">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">Let's Work Together</h2>
              <p className="text-xl text-muted-foreground">Book a Free 15-Minute Consultation</p>
            </div>

            <div className="grid max-w-6xl gap-12 mx-auto lg:grid-cols-2">
              <div>
                <h3 className="mb-4 text-2xl font-bold">Get in Touch</h3>
                <p className="mb-8 text-muted-foreground">
                  Ready to elevate your brand? Let's discuss how I can help you achieve your
                  creative and marketing goals.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full shrink-0 bg-primary/10">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold">Email</h4>
                      <a href="mailto:contact@mohamedbouliani.com" className="text-primary hover:underline">
                        contact@mohamedbouliani.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full shrink-0 bg-primary/10">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold">Phone</h4>
                      <a href="tel:+1234567890" className="text-primary hover:underline">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full shrink-0 bg-primary/10">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="mb-1 font-semibold">Location</h4>
                      <p className="text-muted-foreground">Available for remote & on-site projects</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <Button variant="outline" size="icon" asChild>
                    <a href="https://linkedin.com/in/mohamedbouliani" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href="https://instagram.com/mohamedbouliani" target="_blank" rel="noopener noreferrer">
                      <Instagram className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href="https://github.com/mohamedbouliani" target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="service">Service Interested In *</Label>
                      <Select
                        value={formData.service}
                        onValueChange={(value) => setFormData({ ...formData, service: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="graphic-design">Graphic Design</SelectItem>
                          <SelectItem value="photography">Photography</SelectItem>
                          <SelectItem value="web-design">Web Design</SelectItem>
                          <SelectItem value="social-media">Social Media Management</SelectItem>
                          <SelectItem value="creative-direction">Creative Direction</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="message">Project Details *</Label>
                      <Textarea
                        id="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

                {/* Footer */}
        <footer className="py-12 border-t bg-muted/50">
          <div className="container px-4 mx-auto">
            <div className="grid gap-8 mb-8 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="mb-4 text-xl font-bold">Mohamed Bouliani</h3>
                <p className="text-sm text-muted-foreground">
                  Multidisciplinary Creative Professional specializing in Design, Photography,
                  Web Development, and Social Media Strategy.
                </p>
              </div>

              <div>
                <h4 className="mb-4 font-semibold">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#home" className="text-muted-foreground hover:text-primary">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="text-muted-foreground hover:text-primary">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="text-muted-foreground hover:text-primary">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#portfolio" className="text-muted-foreground hover:text-primary">
                      Portfolio
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 font-semibold">Services</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#services" className="text-muted-foreground hover:text-primary">
                      Graphic Design
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="text-muted-foreground hover:text-primary">
                      Photography
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="text-muted-foreground hover:text-primary">
                      Web Design
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="text-muted-foreground hover:text-primary">
                      Social Media
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 font-semibold">Connect</h4>
                <div className="flex gap-3">
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href="https://linkedin.com/in/mohamedbouliani"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href="https://instagram.com/mohamedbouliani"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href="https://github.com/mohamedbouliani"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="pt-8 text-center border-t">
              <p className="text-sm text-muted-foreground">
                &copy; 2024 Mohamed Bouliani. All rights reserved.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Designed & Developed with{" "}
                <Heart className="inline w-4 h-4 text-red-500" /> by Mohamed Bouliani
              </p>
            </div>
          </div>
        </footer>

        {/* Modal */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold">Case Study: {modalProject}</h2>
                    <Button variant="ghost" size="icon" onClick={closeModal} aria-label="Close">
                      <X className="w-6 h-6" />
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <img
                      src="https://placehold.co/800x500"
                      alt="Detailed case study visuals and results"
                      className="w-full rounded-lg"
                    />

                    <div className="space-y-4">
                      <div>
                        <h3 className="mb-2 text-lg font-semibold">Challenge</h3>
                        <p className="text-muted-foreground">
                          The client needed a complete brand transformation to stand out in a
                          competitive market and appeal to a younger demographic while maintaining
                          credibility.
                        </p>
                      </div>

                      <div>
                        <h3 className="mb-2 text-lg font-semibold">Solution</h3>
                        <p className="text-muted-foreground">
                          We developed a comprehensive brand strategy including a modern logo,
                          cohesive color palette, custom typography, and brand guidelines. The design
                          system was applied across all touchpoints including website, social media,
                          and marketing materials.
                        </p>
                      </div>

                      <div>
                        <h3 className="mb-2 text-lg font-semibold">Results</h3>
                        <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                          <li>320% increase in social media engagement</li>
                          <li>200% growth in website traffic</li>
                          <li>150% improvement in brand recognition</li>
                          <li>85% positive customer feedback on new branding</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

