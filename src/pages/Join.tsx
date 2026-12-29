import { Link } from "react-router-dom";
import SitePage from "@/components/SitePage";
import { FieldError, SendError, Sent } from "@/components/SiteForm";
import { sendJoin, useSiteForm } from "@/lib/site-forms";

const Join = () => {
  const { form, errors, status, submit, change, field, reset } = useSiteForm(
    {
      name: "Add your name so we know what to call you.",
      email: "Add your email so we can keep you posted.",
    },
    ({ name, email, interest }) => sendJoin({ name, email, interest }),
  );

  return (
    <SitePage title="Join | Social Factory" description="Social Factory is taking shape now. Leave your name to hear the news and help shape it." path="/join">
      <section className="open green form"><div className="in">
        <div>
          <h1 tabIndex={-1}>Want in?</h1>
          <p className="say">Social Factory is taking shape now, and the people who sign up early will help shape it.</p>
          <ul className="ways list">
            <li>You’ll hear when there’s news.</li>
            <li>We’ll ask what you think before things are decided.</li>
            <li>You’ll be first to know when the door opens.</li>
          </ul>
          <p className="already">Already a member? <Link to="/login">Log in</Link></p>
        </div>
        {status === "sent" ? (
          <Sent sun title="You’re on the list." text="We’ll be in touch when there’s news." again="Add someone else" onAgain={reset} />
        ) : (
          <form className="sf" ref={form} onSubmit={submit} onInput={change} aria-label="Join" noValidate>
            <div className="f"><label htmlFor="jName">Name</label><input {...field("name", "jName")} autoComplete="name" maxLength={100} /><FieldError id="jName" message={errors.name} /></div>
            <div className="f"><label htmlFor="jEmail">Email</label><input {...field("email", "jEmail")} type="email" autoComplete="email" autoCapitalize="none" maxLength={255} /><FieldError id="jEmail" message={errors.email} /></div>
            <div className="f"><label htmlFor="jInterest">What would get you through the door? <small>(optional)</small></label><textarea {...field("interest", "jInterest")} rows={3} maxLength={2000} /></div>
            <SendError show={status === "failed"} />
            <div className="go">
              <button className="btn sun" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Join"}</button>
              <p className="use">This puts you on our list, it doesn’t set up an account. It’s free, and you can leave any time. Under 16? Ask a parent or guardian to sign up for you. <Link to="/privacy">Privacy</Link></p>
            </div>
          </form>
        )}
      </div></section>
    </SitePage>
  );
};

export default Join;
