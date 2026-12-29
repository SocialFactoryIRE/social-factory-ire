import { useState } from "react";
import { Link } from "react-router-dom";
import SitePage from "@/components/SitePage";
import HomeQuestion from "@/components/HomeQuestion";
import BriefingForm from "@/components/BriefingForm";

const Index = () => {
  const [answer, setAnswer] = useState("");

  return (
    <SitePage home title="Social Factory" description="Social Factory is Ireland’s first Living Social Infrastructure model. We’re developing our flagship in Ireland." path="/">
      <HomeQuestion onAnswer={setAnswer} />
      <section className="why" id="why">
        <div className="in">
          <h2>What happens when there’s nowhere to go?</h2>
          <div className="five" role="img" aria-label="Five dots. Four sit close together and one is on its own."><i></i><i></i><i></i><i></i><i></i></div>
          <p className="big">1 in 5 people in Ireland feel lonely most or all of the time.</p>
          <div className="facts">
            <p>That’s the highest rate in the EU, where the average is 13%. <cite>EU Loneliness Survey (JRC), 2022</cite></p>
            <p>36% of children show low mood or are at risk of depression. <cite>HBSC Ireland, 2022</cite></p>
            <p>Only 41% of adults meet the physical activity guidelines, down from 46% in 2019. <cite>Healthy Ireland Survey, 2024</cite></p>
          </div>
          <p className="turn">Loneliness isn’t just a health issue anymore. It’s becoming an infrastructure issue.</p>
        </div>
      </section>

      <section className="what" id="what">
        <div className="in">
          <div>
            <h2>So what are you building?</h2>
            <p className="lead">A place. Not another programme.</p>
            <p>Social Factory is Ireland’s first Living Social Infrastructure model: one place, for every age, where meeting people is part of an ordinary day and not an event you have to sign up for.</p>
            <p>Four parts of life share it. How they work together is in the briefing.</p>
          </div>
          <ul className="venn">
            <li className="art" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><clipPath id="cs"><circle cx="28.5" cy="28.5" r="28.5"/></clipPath><clipPath id="cm"><circle cx="71.5" cy="71.5" r="28.5"/></clipPath></defs><circle className="c1" cx="28.5" cy="28.5" r="28.5"/><circle className="c2" cx="71.5" cy="28.5" r="28.5"/><circle className="c3" cx="28.5" cy="71.5" r="28.5"/><circle className="c4" cx="71.5" cy="71.5" r="28.5"/><g className="meet"><circle cx="71.5" cy="28.5" r="28.5" clipPath="url(#cs)"/><circle cx="28.5" cy="71.5" r="28.5" clipPath="url(#cs)"/><circle cx="71.5" cy="28.5" r="28.5" clipPath="url(#cm)"/><circle cx="28.5" cy="71.5" r="28.5" clipPath="url(#cm)"/></g></svg></li>
            <li className="s"><b>Social</b><span>Play, culture and time together.</span></li>
            <li className="w"><b>Work</b><span>Room to start something.</span></li>
            <li className="h"><b>Health</b><span>Staying well, day to day.</span></li>
            <li className="m"><b>Market</b><span>A first place to trade.</span></li>
            <li className="you"><b>You</b></li>
          </ul>
        </div>
      </section>

      <section className="progress" id="progress">
        <div className="in">
          <h2>How far have you got?</h2>
          <ol>
            <li><i></i><div><b>September 2025</b><p>Social Factory CLG was registered.</p></div></li>
            <li><i></i><div><b>May 2026</b><p>We were awarded a LEO Feasibility Grant.</p></div></li>
            <li><i></i><div><b>June 2026</b><p>We presented the model at the New European Bauhaus Festival.</p></div></li>
            <li><i></i><div><b>September 2026</b><p>Jason completed the ESIC Social Innovation Accelerator (Erasmus+).</p></div></li>
            <li><i></i><div><b>November 2026</b><p>We started Social Entrepreneurs Ireland’s Ideas Academy.</p></div></li>
            <li><i></i><div><b>December 2026</b><p>REGEN-AGE FARMS, a Horizon Europe proposal with 25 partners, was submitted. We’re one of them, and we’re waiting to hear.</p></div></li>
            <li className="next"><i></i><div><b>Next: the building</b><p>We’re working to secure it now. The opening date comes after that.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="person" id="who">
        <div className="in">
          <img src="/site/jason-ball.webp" alt="Jason O’Donovan holding a colourful expanding ball" width={800} height={716} loading="lazy" />
          <div>
            <h2>Who’s asking?</h2>
            <p className="lead">I’m Jason O’Donovan, founder of Social Factory.</p>
            <p>I studied architecture at UCC. My research asked if unused buildings, and cultural and educational programmes, could respond to the social problems growing among teenagers.</p>
            <p>Then I spent 13+ years running hospitality venues in Ireland, Canada, the US and New Zealand.</p>
            <p>Social Factory is where the two meet.</p>
          </div>
        </div>
      </section>

      <section className="honest" id="honest">
        <div className="in">
          <h2>What keeps us honest?</h2>
          <div className="cols">
            <p><b>We’re a not-for-profit.</b> Social Factory CLG is a company limited by guarantee, CRO no. 796481. Charitable status is a future step. <Link to="/governance">How we’re run</Link></p>
            <p><b>We start from evidence.</b> The thinking is grounded in Planet Youth, the prevention model Iceland has used since 1998. <Link to="/science">See the evidence</Link></p>
            <p><b>We won’t overclaim.</b> We’ll track wellbeing with recognised scales. We’ll only publish a social return figure if someone independent has checked it.</p>
          </div>
        </div>
      </section>

      <BriefingForm answer={answer} />
    </SitePage>
  );
};

export default Index;
