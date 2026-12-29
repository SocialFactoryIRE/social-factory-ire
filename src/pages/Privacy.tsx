import SitePage from "@/components/SitePage";
import { Link } from "react-router-dom";

const Privacy = () => (
  <SitePage title="Privacy | Social Factory" description="What Social Factory does with your details, who else sees them, and what you can ask for." path="/privacy">
      <section className="open cream"><div className="in">
        <h1 tabIndex={-1}>What do we do with your details?</h1>
        <p className="dot peach">As little as we can</p>
        <p className="say">We use them to answer you, to keep you posted if you asked, and to run your account if you have one. We never sell them.</p>
      </div></section>
      <section className="white"><div className="in policytext">
        <div><h2>Who’s responsible?</h2><p>Social Factory CLG (CRO no. 796481). For anything on this page, use the <Link to="/contact">contact form</Link> or ring <a href="tel:+353858208979">+353 85 820 8979</a>.</p></div>
        <div><h2>What do we keep?</h2>
          <dl className="facts2">
            <div><dt>If you write to us or ask for the briefing</dt><dd>Your name, email and message, and your role and organisation if you give them. We use them to reply. The law calls this our legitimate interest.</dd></div>
            <div><dt>If you join or sign up for news</dt><dd>Your name, email and what you told us. We use them to keep you posted, because you agreed to it. You can stop at any time. If you’re under 16, a parent or guardian needs to sign up for you.</dd></div>
            <div><dt>If you have an account</dt><dd>Your name, email, country and city, and anything you add to your profile, such as a photo, your interests or a quiz result. We need the basics to run your account. The rest is your choice.</dd></div>
            <div><dt>When you send a form</dt><dd>Your internet address (IP), so we can stop spam. That’s our legitimate interest too.</dd></div>
          </dl></div>
        <div><h2>Who else sees it?</h2><p>Only the companies that run the website for us: Lovable, which hosts the site and its database, Resend, which sends messages on to us, and the company that provides our email. If your details leave the European Economic Area, the EU’s rules for protecting them still have to be met.</p></div>
        <div><h2>How long do we keep it?</h2><p>Messages and briefing requests: 12 months after we last spoke. News: until you ask us to stop. Accounts: until you ask us to close yours.</p></div>
        <div><h2>Do we use cookies?</h2><p>No advertising or tracking cookies. If you log in, your browser remembers that you’re logged in. Our host counts visits so we know which pages get read.</p></div>
        <div><h2>What can you ask for?</h2><p>You can ask to see your details, correct them, delete them, get a copy, or tell us to stop using them. We’ll answer within a month. If you’re not happy with how we handle it, you can complain to the <a href="https://www.dataprotection.ie">Data Protection Commission</a>.</p></div>
        <p className="cite">Last updated December 2026</p>
      </div></section>
  </SitePage>
);

export default Privacy;
