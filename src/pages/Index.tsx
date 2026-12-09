import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DomainCard from "@/components/DomainCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Button } from "@/components/ui/button";
import { Palette, Briefcase, Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const domains = [
    {
      icon: Palette,
      title: "Social",
      subtitle: "Gather",
      description:
        "Play, culture and events. This is where energy and friendship meet: youth pathways, art, performance and time across generations.",
      bg: "bg-yellow-light",
      accentColor: "text-[#7a4f00]",
      iconBg: "bg-yellow",
      link: "/programming#social",
    },
    {
      icon: Briefcase,
      title: "Work",
      subtitle: "Collaborate",
      description:
        "Co-working, studios, a fab lab and enterprise support. Develop an idea here, test it in the Market, then trade from the building and beyond.",
      bg: "bg-teal-light",
      accentColor: "text-teal-deep",
      iconBg: "bg-teal",
      link: "/programming#work",
    },
    {
      icon: Heart,
      title: "Health",
      subtitle: "Get active & unwind",
      description:
        "Action sports, gym and movement, with wellness studios and an indoor garden to unwind. The Health domain is designed to make prevention part of everyday life, with coaches and health practitioners working side by side.",
      bg: "bg-green-light",
      accentColor: "text-green-deep",
      iconBg: "bg-green",
      link: "/programming#health",
    },
    {
      icon: ShoppingBag,
      title: "Market",
      subtitle: "Trade",
      description:
        "Markets, food and drink (all alcohol-free), and rotating stalls. A low-barrier place to start trading and to celebrate the culture of the place.",
      bg: "bg-peach-light",
      accentColor: "text-[#9a3d12]",
      iconBg: "bg-peach",
      link: "/programming#market",
    },
  ];

  return (
    <div className="min-h-screen">
      <Seo title="Social Factory — A Community Hub for Connection" description="Social Factory is a community-owned hub tackling loneliness through action sports, creative arts, wellness and local enterprise." path="/" />
      <Navbar />
      <main id="main">

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-warm-white relative overflow-hidden">
        {/* Soft radial gradient blobs */}
        <div
          className="hero-blob"
          style={{
            width: "60vw",
            height: "60vw",
            maxWidth: 700,
            maxHeight: 700,
            top: "-15%",
            left: "-10%",
            background:
              "radial-gradient(circle, rgba(255,205,26,0.35) 0%, rgba(249,187,134,0.18) 60%, transparent 100%)",
          }}
        />
        <div
          className="hero-blob"
          style={{
            width: "55vw",
            height: "55vw",
            maxWidth: 650,
            maxHeight: 650,
            bottom: "-20%",
            right: "-8%",
            background: "radial-gradient(circle, rgba(93,205,249,0.22) 0%, rgba(0,179,137,0.16) 60%, transparent 100%)",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-foreground animate-fade-in text-5xl md:text-6xl">
              Connection needs a place to happen.
            </h1>
            <p className="text-xl md:text-2xl mt-8 mb-4 text-ink-soft animate-fade-in font-medium max-w-[70ch] mx-auto">
              Social Factory is Ireland's first Living Social Infrastructure model: one place to move, make, learn, work, trade and belong.
            </p>
            <p className="text-lg md:text-xl mb-10 text-ink-soft animate-fade-in max-w-[70ch] mx-auto font-light">
              We're working to bring a heritage industrial building in Blackpool, Cork back into everyday use. Cork aims to be our flagship city.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Button size="lg" variant="default" className="text-lg px-8 py-6 bg-[#c2410c] hover:bg-[#9a3412] text-white border-transparent" asChild>
                <Link to="/join">
                  Join <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Link to="/back-the-building" className="text-ink underline underline-offset-4 font-medium min-h-[44px] inline-flex items-center justify-center">
                Back the building
              </Link>
            </div>

          </div>
        </div>

        <div className="curve-divider bottom-0">
          <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-16 md:h-24">
            <path d="M0,0 C300,100 900,100 1200,0 L1200,120 L0,120 Z" className="fill-cream"></path>
          </svg>
        </div>
      </section>

      {/* The Problem We're Solving */}
      <section className="py-20 bg-ink relative overflow-hidden">
        <div
          className="hero-blob"
          style={{
            width: "40vw",
            height: "40vw",
            maxWidth: 500,
            maxHeight: 500,
            top: "-10%",
            right: "-5%",
            background: "radial-gradient(circle, rgba(0,179,137,0.15) 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-cream mb-6">Loneliness isn't a personal failing.</h2>
            <p className="text-lg text-cream/90 leading-relaxed mb-10 max-w-[70ch] mx-auto font-light">
              Europe's own research tells us that loneliness, poor mental health, and disconnection are not personal
              failings. They are structural problems that need structural solutions. Social Factory is that solution: a
              permanent, preventative, community-owned hub where people of all ages can belong, participate, and thrive.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 py-4">
              <div className="block text-center group">
                <div
                  className="text-6xl md:text-7xl font-bold text-cream mb-3 transition-opacity group-hover:opacity-80"
                  style={{ fontFamily: "'Zodiak', serif" }}
                >
                  1 in 5
                </div>
                <p className="text-sm text-cream/90 font-medium">feel lonely most or all of the time — highest in the EU</p>
                <p className="text-xs text-cream/60 mt-1">EU Loneliness Survey (JRC), 2022</p>
              </div>
              <div className="block text-center group">
                <div
                  className="text-6xl md:text-7xl font-bold text-cream mb-3 transition-opacity group-hover:opacity-80"
                  style={{ fontFamily: "'Zodiak', serif" }}
                >
                  41%
                </div>
                <p className="text-sm text-cream/90 font-medium">of adults meet the physical activity guidelines, down from 46% in 2019</p>
                <p className="text-xs text-cream/60 mt-1">Healthy Ireland Survey 2024</p>
              </div>
              <div className="block text-center group">
                <div
                  className="text-6xl md:text-7xl font-bold text-cream mb-3 transition-opacity group-hover:opacity-80"
                  style={{ fontFamily: "'Zodiak', serif" }}
                >
                  36%
                </div>
                <p className="text-sm text-cream/90 font-medium">of children show low mood or risk of depression on a standard wellbeing score (WHO-5)</p>
                <p className="text-xs text-cream/60 mt-1">HBSC Ireland 2022</p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="font-semibold bg-cream text-ink border-2 border-cream hover:bg-cream/90 hover:scale-105 transition-all duration-300 text-lg rounded-full"
            >
              <Link to="/science">
                See the Evidence <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="curve-divider bottom-0">
          <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-16 md:h-24">
            <path d="M0,60 Q300,0 600,60 T1200,60 L1200,120 L0,120 Z" className="fill-cream"></path>
          </svg>
        </div>
      </section>

      {/* Four Domains */}
      <section className="py-20 bg-cream relative overflow-hidden grid-pattern">
        <div
          className="hero-blob"
          style={{
            width: "35vw",
            height: "35vw",
            maxWidth: 400,
            maxHeight: 400,
            top: "5%",
            left: "-5%",
            background: "radial-gradient(circle, rgba(255,205,26,0.18) 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-foreground">Four Domains of Connection</h2>
            <p className="text-xl text-ink-soft max-w-[70ch] mx-auto font-light">
              Our programmes are built around four interconnected pillars, each a pathway to belonging.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {domains.map((domain, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <DomainCard {...domain} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="font-semibold">
              <Link to="/programming">
                Explore Our Programmes <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="curve-divider bottom-0">
          <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-16 md:h-24">
            <path d="M0,0 C400,120 800,120 1200,0 L1200,120 L0,120 Z" className="fill-warm-white"></path>
          </svg>
        </div>
      </section>

      {/* Where we are now */}
      <section className="py-20 bg-warm-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-foreground mb-8">Where we are now</h2>
            <ol className="border-l-2 border-ink/20 space-y-6">
              {[
                ["Sept 2025", "Social Factory CLG registered (CRO no. 796481)"],
                ["2026", "Presented the model at the New European Bauhaus Festival"],
                ["Sept 2026", "Founder completed the ESIC Social Innovation Accelerator (Erasmus+)"],
                ["Nov 2026", "Started Social Entrepreneurs Ireland's Ideas Academy"],
                ["Dec 2026", "Partner, with Cork City Council and University College Cork, in REGEN-AGE FARMS, a submitted Horizon Europe proposal"],
                ["Next", "Securing a heritage industrial building in Blackpool, Cork. Opening date to be confirmed once the building is secured."],
              ].map(([date, text]) => (
                <li key={date + text} className="grid sm:grid-cols-[8rem_1fr] gap-1 sm:gap-6 pl-6">
                  <span className="font-semibold text-ink">{date}</span>
                  <span className="text-ink-soft">{text}</span>
                </li>
              ))}
            </ol>
            <Link to="/back-the-building" className="mt-8 text-ink underline underline-offset-4 font-medium min-h-[44px] inline-flex items-center">
              Back the building →
            </Link>
          </div>
        </div>
      </section>

      {/* Policy Alignment */}
      <section className="py-20 bg-warm-white relative overflow-hidden">
        <div
          className="hero-blob"
          style={{
            width: "45vw",
            height: "45vw",
            maxWidth: 550,
            maxHeight: 550,
            top: "-10%",
            left: "-10%",
            background: "radial-gradient(circle, rgba(0,179,137,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-foreground mb-6">Grounded in Science. Aligned with Policy.</h2>
            <p className="text-lg text-ink-soft mb-10 max-w-[70ch] mx-auto font-light">
              Social Factory is built on Planet Youth, Iceland's prevention model that gives young people structured, positive things to do. It is aligned with Ireland's{" "}
              <strong className="text-foreground font-semibold">Pathways to Wellbeing National Mental Health Promotion Plan 2024–2030</strong>{" "}
              and informed by the <strong className="text-foreground font-semibold">Healthy Ireland Survey 2024</strong>. Every design choice,
              from our social prescribing membership tier (where GPs can refer people to community activity) to how the four domains connect, is evidence-led.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="p-8 rounded-[20px] bg-teal-light border-2 border-teal-deep/30 transform hover:scale-105 transition-all duration-300 layer-3d">
                <div className="text-3xl font-bold text-teal-deep mb-2" style={{ fontFamily: "'Zodiak', serif" }}>
                  Planet Youth
                </div>
                <p className="text-sm text-ink-soft font-medium">
                  Iceland's youth prevention model, in use since 1998
                </p>
              </div>
              <div className="p-8 rounded-[20px] bg-green-light border-2 border-green-deep/30 transform hover:scale-105 transition-all duration-300 layer-3d">
                <div className="text-3xl font-bold text-green-deep mb-2" style={{ fontFamily: "'Zodiak', serif" }}>
                  Pathways to Wellbeing
                </div>
                <p className="text-sm text-ink-soft font-medium">
                  Ireland's National Mental Health Promotion Plan 2024–2030
                </p>
              </div>
              <div className="p-8 rounded-[20px] bg-yellow-light border-2 border-yellow-deep/30 transform hover:scale-105 transition-all duration-300 layer-3d">
                <div className="text-3xl font-bold text-[#7a4f00] mb-2" style={{ fontFamily: "'Zodiak', serif" }}>
                  New European Bauhaus
                </div>
                <p className="text-sm text-ink-soft font-medium">
                  The EU movement for places that are sustainable, inclusive and beautiful
                </p>
              </div>
            </div>
            <Button asChild size="lg" className="mt-10 font-semibold">
              <Link to="/science">
                Explore Our Research <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <NewsletterSignup />

      </main>

      <Footer />
    </div>
  );
};

export default Index;
