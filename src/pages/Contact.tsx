import { Link, useSearchParams } from "react-router-dom";
import SitePage from "@/components/SitePage";
import { FieldError, SendError, Sent } from "@/components/SiteForm";
import { sendContact, useSiteForm } from "@/lib/site-forms";

const Contact = () => {
  const [params] = useSearchParams();
  const { form, errors, status, submit, change, field, reset } = useSiteForm(
    {
      name: "Add your name so Jason knows who to reply to.",
      email: "Add your email so Jason can reply.",
      subject: "Add a few words so Jason knows what it’s about.",
      message: "Write your message first.",
    },
    ({ name, email, subject, message }) => sendContact({ name, email, subject, message }),
  );

  return (
    <SitePage title="Contact | Social Factory" description="A question, an idea or an offer to help. Write to Social Factory or ring Jason O’Donovan." path="/contact">
      <section className="open yellow form"><div className="in">
        <div>
          <h1 tabIndex={-1}>What’s on your mind?</h1>
          <p className="say">A question, an idea or an offer to help. It all goes straight to Jason.</p>
          <ul className="ways">
            <li>Ring <a href="tel:+353858208979">+353 85 820 8979</a></li>
            <li>Email <a href="mailto:jason@socialfactory.ie">jason@socialfactory.ie</a></li>
            <li>Follow <a href="https://www.instagram.com/socialfactory_clg/">@socialfactory_clg</a></li>
          </ul>
        </div>
        {status === "sent" ? (
          <Sent title="Your message is with Jason now." text="Jason will reply to you by email." again="Send another" onAgain={reset} />
        ) : (
          <form className="sf" ref={form} onSubmit={submit} onInput={change} aria-label="Send a message" noValidate>
            <div className="pair">
              <div className="f"><label htmlFor="cName">Name</label><input {...field("name", "cName")} autoComplete="name" maxLength={100} /><FieldError id="cName" message={errors.name} /></div>
              <div className="f"><label htmlFor="cEmail">Email</label><input {...field("email", "cEmail")} type="email" autoComplete="email" autoCapitalize="none" maxLength={255} /><FieldError id="cEmail" message={errors.email} /></div>
            </div>
            <div className="f"><label htmlFor="cSubject">What’s it about?</label><input {...field("subject", "cSubject")} defaultValue={(params.get("subject") ?? "").slice(0, 200)} maxLength={200} /><FieldError id="cSubject" message={errors.subject} /></div>
            <div className="f"><label htmlFor="cMessage">Message</label><textarea {...field("message", "cMessage")} rows={5} maxLength={5000} /><FieldError id="cMessage" message={errors.message} /></div>
            <SendError show={status === "failed"} />
            <div className="go">
              <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
              <p className="use">We’ll only use your details to reply. <Link to="/privacy">Privacy</Link></p>
            </div>
          </form>
        )}
      </div></section>
    </SitePage>
  );
};

export default Contact;
