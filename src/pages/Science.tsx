import SitePage from "@/components/SitePage";
import { Link } from "react-router-dom";
import { bar } from "@/lib/bar";

const Science = () => (
  <SitePage title="The evidence | Social Factory" description="What Irish and European research says about loneliness, wellbeing and young people, with a source for every figure." path="/science">
      <section className="open teal"><div className="in">
        <h1 tabIndex={-1}>How do we know?</h1>
        <p className="dot ink">The research is public, and here it is</p>
        <p className="say">Every figure on this page links to where it came from. Where the data has gaps, we say so.</p>
      </div></section>
      <section className="white"><div className="in">
        <h2>How are adults doing?</h2>
        <div className="stats">
          <div className="stat"><p className="n">20%</p><p className="t">feel lonely most or all of the time. It’s the highest rate in the EU.</p>
            <p className="bar" style={bar(20)}><span>Ireland, 20%</span></p><p className="bar thin" style={bar(13)}><span>EU average, 13%</span></p>
            <p className="cite"><a href="https://joint-research-centre.ec.europa.eu/projects-and-activities/survey-methods-and-analysis-centre/loneliness/loneliness-prevalence-eu_en">EU Loneliness Survey (JRC), 2022</a></p></div>
          <div className="stat"><p className="n">41%</p><p className="t">meet the National Physical Activity Guidelines. That’s down from 46% in 2019.</p>
            <p className="bar" style={bar(41)}><span>2024, 41%</span></p><p className="bar thin" style={bar(46)}><span>2019, 46%</span></p>
            <p className="cite"><a href="https://www.gov.ie/en/publication/d1ab3-healthy-ireland-survey-2024">Healthy Ireland Survey, 2024</a></p></div>
          <div className="stat"><p className="n">10.4%</p><p className="t">had depression in the past 12 months. That’s one adult in ten.</p>
            <p className="bar" style={bar(10.4)}></p>
            <p className="cite"><a href="https://www.cso.ie/en/releasesandpublications/ep/p-ihsmr/irishhealthsurvey-mainresults2025/">CSO Irish Health Survey, 2025</a></p></div>
        </div>
        <p className="big aside">Loneliness carries a mortality risk comparable to smoking up to 15 cigarettes a day.</p><p className="cite"><a href="https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf">US Surgeon General, 2023</a></p>
      </div></section>
      <section className="peach"><div className="in">
        <h2>And young people?</h2>
        <div className="stats four">
          <div className="stat"><p className="n">36%</p><p className="t">of children show low mood or are at risk of depression.</p><p className="bar" style={bar(36)}></p><p className="cite"><a href="https://www.ugal.ie/media/healthpromotionresearchcentre/hbscdocs/nationalreports/HBSC-2022-National-Report.pdf">HBSC Ireland, 2022</a></p></div>
          <div className="stat"><p className="n">20%</p><p className="t">of children feel lonely most of the time or always.</p><p className="bar" style={bar(20)}></p><p className="cite"><a href="https://www.ugal.ie/media/healthpromotionresearchcentre/hbscdocs/nationalreports/HBSC-2022-National-Report.pdf">HBSC Ireland, 2022</a></p></div>
          <div className="stat"><p className="n">39%</p><p className="t">of young people spend four or more hours a day on social media.</p><p className="bar" style={bar(39)}></p><p className="cite"><a href="https://b2find.eudat.eu/dataset/bec98493-23aa-5f5b-ae39-72fe4c551e96">Planet Youth West, 2024</a></p></div>
          <div className="stat"><p className="n">31%</p><p className="t">of 15 and 16 year olds were drunk in the last month.</p><p className="bar" style={bar(31)}></p><p className="cite"><a href="https://b2find.eudat.eu/dataset/bec98493-23aa-5f5b-ae39-72fe4c551e96">Planet Youth West, 2024</a></p></div>
        </div>
        <p className="note">Planet Youth West covers about 6,500 young people in Galway, Mayo and Roscommon. It’s the closest regional picture we have, not a national one.</p>
      </div></section>
      <section className="green"><div className="in split">
        <h2>So what works?</h2>
        <div className="txt">
          <p className="lead">Getting there early, with friends and something good to do.</p>
          <p>Planet Youth is the prevention model Iceland has used since 1998. It points to two places where change counts most: who young people spend time with, and what they have to do in their free time.</p>
          <p>That’s why we’re designing a place and not a campaign.</p>
          <p className="cite"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6918020">Read about the Icelandic model</a></p>
        </div>
      </div></section>
      <section className="cream"><div className="in">
        <h2>Does it fit national policy?</h2>
        <blockquote className="policy"><p>Strengthen community belonging and connectedness</p><footer>A goal of <a href="https://www.gov.ie/en/department-of-health/publications/pathways-to-wellbeing-national-mental-health-promotion-plan">Pathways to Wellbeing</a>, Ireland’s National Mental Health Promotion Plan 2024–2030</footer></blockquote>
        <div className="cols">
          <p><b>Social prescribing.</b> The plan wants it to reach more people. We’re designing somewhere it can send them.</p>
          <p><b>New European Bauhaus.</b> The EU’s movement for places that are sustainable, inclusive and beautiful. We presented our model at its 2026 festival.</p>
          <p><b>The Lundy Model.</b> A way to give young people a real say: space to speak, a voice, someone listening, and influence on what happens next.</p>
        </div>
      </div></section>
      <section className="yellow"><div className="in split">
        <h2>How will we know it’s working?</h2>
        <div className="txt">
          <p className="lead">We’ll measure it with scales other people already trust.</p>
          <ul className="plain">
            <li><b>Wellbeing:</b> a short, widely used questionnaire called SWEMWBS, where we’ll count a change of 3 points, and a standard question on life satisfaction.</li>
            <li><b>Connection:</b> a recognised scale for how connected people feel. We’re still choosing which one.</li>
            <li><b>Health services:</b> GP and emergency department use, where members agree to share it.</li>
          </ul>
          <p>We’ll only publish a social return figure if someone independent has checked it, and we’ll show it as a range.</p>
        </div>
      </div></section>
      <section className="ink end"><div className="in"><h2>Working on this too?</h2><p className="acts"><Link className="btn sun" to="/contact">Talk to us</Link><Link to="/#briefing">Ask for the briefing</Link></p></div></section>
  </SitePage>
);

export default Science;
