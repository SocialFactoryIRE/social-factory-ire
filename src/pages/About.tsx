import SitePage from "@/components/SitePage";
import { Link } from "react-router-dom";

const About = () => (
  <SitePage title="About | Social Factory" description="Social Factory was founded with one clear purpose: to tackle loneliness through design. What we believe, and what we’re up against." path="/about">
      <section className="open peach"><div className="in">
        <h1 tabIndex={-1}>Why start with a place?</h1>
        <p className="dot green">Connection needs a place to happen</p>
        <p className="say">Social Factory was founded with one clear purpose: to tackle loneliness through design.</p>
      </div></section>
      <section className="cream"><div className="in split">
        <h2>What’s the story?</h2>
        <div className="txt">
          <p className="lead">Loneliness isn’t a personal failing. It’s a structural problem.</p>
          <p>So it needs a structural answer. We’re developing Ireland’s first Living Social Infrastructure model, where action sports, creative arts, health and enterprise live side by side under one roof.</p>
          <p>It isn’t a service delivered to people. It’s a place built with them. We’re guided by the New European Bauhaus and Ireland’s own mental health plans, and by a simple idea: when the right place exists, meeting people becomes part of an ordinary day.</p>
        </div>
      </div></section>
      <section className="green words"><div className="in">
        <img src="/site/jason-ball.webp" alt="Jason O’Donovan holding a colourful expanding ball" width={800} height={716} loading="lazy" />
        <blockquote><p>I’m on a mission to reconnect society by creating spaces and systems where vulnerable communities can belong, participate, and thrive.</p><footer>Jason O’Donovan, founder</footer></blockquote>
      </div></section>
      <section className="white"><div className="in">
        <h2>What are we up against?</h2>
        <dl className="versus">
          <div><dt>There are few safe, affordable places to be, above all for teenagers.</dt><dd>One shared place where every age can be, any day of the week.</dd></div>
          <div><dt>In-person time is slipping. 39% of young people in the west spend four or more hours a day on social media. <a href="https://b2find.eudat.eu/dataset/bec98493-23aa-5f5b-ae39-72fe4c551e96">Planet Youth West, 2024</a></dt><dd>Things worth leaving the house for, close together, every week.</dd></div>
          <div><dt>Cost decides who gets to take part.</dt><dd>Access that doesn’t depend on what you earn.</dd></div>
          <div><dt>Mental health services are under pressure, and prevention gets less attention.</dt><dd>Prevention built into everyday life, and a place where social prescribing can send people.</dd></div>
          <div><dt>Good projects end when the grant does.</dt><dd>A social enterprise designed to stand without depending on grants.</dd></div>
        </dl>
      </div></section>
      <section className="yellow"><div className="in">
        <h2>What do we believe?</h2>
        <ul className="beliefs">
          <li><b>Community first.</b> The people who’ll use the place help decide what it becomes.</li>
          <li><b>Evidence before instinct.</b> Design choices start from research. <Link to="/science">Here’s what it says</Link></li>
          <li><b>Play is serious.</b> Action sports and mental health support can, and should, share a building.</li>
          <li><b>Everyone means everyone.</b> Any background, any ability, any age.</li>
        </ul>
      </div></section>
      <section className="ink end"><div className="in"><h2>Want to be part of it?</h2><p className="acts"><Link className="btn sun" to="/join">Join</Link><Link to="/contact">Get in touch</Link></p></div></section>
  </SitePage>
);

export default About;
