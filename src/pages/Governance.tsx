import SitePage from "@/components/SitePage";
import { Link } from "react-router-dom";

const Governance = () => (
  <SitePage title="Governance | Social Factory" description="Social Factory is a mission-locked, not-for-profit social enterprise. Our mission, our legal status and who gets a say." path="/governance">
      <section className="open leaf"><div className="in">
        <h1 tabIndex={-1}>Who do we answer to?</h1>
        <p className="dot sun">Our mission, and the people it’s for</p>
        <p className="say">Social Factory is a mission-locked social enterprise. It exists for public benefit, not private profit.</p>
      </div></section>
      <section className="cream"><div className="in split">
        <h2>What’s the mission?</h2>
        <div className="txt mission"><p>Social Factory empowers people to connect through action sports, creative arts, and entrepreneurship, offering an accessible and educational environment free from everyday financial barriers.</p><p>We are committed to sustainable development by promoting youth entrepreneurship, equipping young people with employability skills, and providing a safe space to test business ideas.</p><p>At the heart of our mission is a commitment to wellbeing, ensuring it is supported and prioritised in every aspect of what we do.</p></div>
      </div></section>
      <section className="peach"><div className="in split">
        <h2>What are we, legally?</h2>
        <dl className="facts2">
          <div><dt>Registered name</dt><dd>Social Factory Company Limited by Guarantee</dd></div>
          <div><dt>Type</dt><dd>Irish not-for-profit company</dd></div>
          <div><dt>CRO number</dt><dd>796481</dd></div>
          <div><dt>Registered</dt><dd>2 September 2025</dd></div>
          <div><dt>Founder and CEO</dt><dd>Jason O’Donovan</dd></div>
          <div><dt>Charitable status</dt><dd>Not a registered charity. It’s a future step.</dd></div>
        </dl>
      </div></section>
      <section className="green"><div className="in"><h2>Where does any surplus go?</h2><p className="big aside">Back in. Every surplus is reinvested in programmes, spaces and partnerships.</p></div></section>
      <section className="cream"><div className="in">
        <h2>Who’ll get a say?</h2>
        <p className="lead">We’re at the start, so these are commitments and not a record.</p>
        <div className="cols two">
          <p><b>An advisory council.</b> Community members, young people and experts will guide strategy and check how we measure impact.</p>
          <p><b>Members.</b> Surveys, town halls and feedback sessions will shape programmes, policies and the space itself.</p>
          <p><b>Young people.</b> Youth-led committees will guide what we put on for young people.</p>
          <p><b>Anyone who wants to look.</b> We’ll publish an impact report and open financial information every year.</p>
        </div>
      </div></section>
      <section className="ink end"><div className="in"><h2>Need to see more?</h2><p className="acts"><Link className="btn sun" to="/#briefing">Ask for the briefing</Link><Link to="/contact">Ask us a question</Link></p></div></section>
  </SitePage>
);

export default Governance;
