import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";

const linkClass = "text-ink underline underline-offset-4 font-medium min-h-[44px] inline-flex items-center";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12">
    <h2 className="text-2xl md:text-3xl text-foreground mb-4">{title}</h2>
    {children}
  </section>
);

const BackTheBuilding = () => (
  <div className="min-h-screen bg-cream">
    <Seo
      title="Back the Building — Social Factory"
      description="Help bring a heritage industrial building in Blackpool, Cork back into everyday use as Ireland's first Living Social Infrastructure model."
      path="/back-the-building"
    />
    <Navbar />
    <main id="main" className="pt-32 pb-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl text-ink-soft text-lg leading-relaxed">
        <h1 className="text-4xl md:text-6xl text-foreground mb-6">Back the building</h1>
        <p>
          Social Factory is Ireland's first Living Social Infrastructure model: a permanent, everyday place where people
          connect through action sports, creative arts, wellbeing and enterprise. Cork aims to be our flagship city, and
          we're working to secure a heritage industrial building in Blackpool, Cork.
        </p>

        <Section title="Why it's needed">
          <p>
            1 in 5 people in Ireland feel lonely most or all of the time, the highest rate in the EU (EU Loneliness Survey,
            JRC, 2022). Loneliness carries a mortality risk comparable to smoking up to 15 cigarettes a day (US Surgeon
            General, 2023). Programmes address symptoms; infrastructure reshapes systems. Connection needs a place to happen.
          </p>
        </Section>

        <Section title="The model">
          <p>
            One building, four domains: Social, Work, Health and Market. Young people, older adults, founders and anyone
            looking after their wellbeing share the same space every day. Social Factory runs on an earned-income model
            designed for grant-independent operation, with commercial income cross-subsidising access and programming.
          </p>
          <Link to="/programming" className={`${linkClass} mt-2`}>See the four domains</Link>
        </Section>

        <Section title="The ask">
          <p>
            We are seeking €1–2 million in seed funding over two years to move from a designed model to an operating
            organisation with a building. It covers architectural research and design, a core team, and start-up costs,
            and is designed to unlock full capital funding later.
          </p>
        </Section>

        <Section title="Backing so far">
          <ul className="list-disc pl-6 space-y-2">
            <li>The Blackpool Regeneration Group is backing the proposal.</li>
            <li>Partner, alongside Cork City Council and University College Cork, in REGEN-AGE FARMS, a submitted Horizon Europe (New European Bauhaus) proposal.</li>
            <li>Partner in an Interreg NPA application.</li>
            <li>Awarded a LEO Feasibility Grant.</li>
            <li>Presented the model at the New European Bauhaus Festival, June 2026.</li>
            <li>Founder completed the ESIC Social Innovation Accelerator Pilot (Erasmus+), 2026.</li>
            <li>Taking part in Social Entrepreneurs Ireland's Ideas Academy.</li>
          </ul>
        </Section>

        <Section title="Governance">
          <p>
            Social Factory CLG is an Irish not-for-profit company limited by guarantee (CRO no. 796481). It is not yet a
            registered charity; charitable status is a future step.
          </p>
          <Link to="/governance" className={`${linkClass} mt-2`}>How we're governed</Link>
        </Section>

        <Section title="Who's building it">
          <p>
            Jason O'Donovan, Founder & CEO, trained in architecture (BSc Architecture, UCC). His research looked at whether
            unused buildings and cultural and educational programmes could respond to growing social problems among
            adolescents. He then spent 13+ years running hospitality venues across Ireland, Canada, the US and New Zealand.
          </p>
        </Section>

        <Section title="How we'll measure impact">
          <p>
            SWEMWBS wellbeing scores (a 3-point change is our threshold), ONS life satisfaction, a connectedness scale, and
            GP and emergency department use. Social return on investment will only be reported if independently assured,
            and always as a range.
          </p>
        </Section>

        <section className="mt-16 bg-ink text-cream rounded-[20px] p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl text-cream mb-3">Let's talk</h2>
          <p className="text-cream/90 mb-6">If you fund, invest in or shape places like this, we'd like to hear from you.</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Button asChild size="lg" className="bg-[#c2410c] hover:bg-[#9a3412] text-white min-h-[48px]">
              <Link to="/contact?subject=Partnership">Talk to us about partnering</Link>
            </Button>
            <a href="mailto:jason@socialfactory.ie" className="text-cream underline underline-offset-4 min-h-[44px] inline-flex items-center">
              jason@socialfactory.ie
            </a>
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </div>
);

export default BackTheBuilding;
