import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FieldError, SendError, Sent } from "@/components/SiteForm";
import { sendContact, sendJoin, useSiteForm } from "@/lib/site-forms";

const roles = [
  { value: "funder", label: "A funder" },
  { value: "council", label: "A council or public body" },
  { value: "partner", label: "A possible partner" },
  { value: "member", label: "Someone who’d use it" },
];

/** `answer` is what the visitor typed at the top of the page. */
const BriefingForm = ({ answer }: { answer: string }) => {
  const [role, setRole] = useState("");
  const [wish, setWish] = useState("");
  const [edited, setEdited] = useState(false);
  const member = role === "member";

  useEffect(() => {
    if (!edited) setWish(answer);
  }, [answer, edited]);

  const { form, errors, status, submit, change, field, reset } = useSiteForm(
    {
      role: "Pick the one that fits best.",
      name: "Add your name so Jason knows who to reply to.",
      email: "Add your email so Jason can reply.",
    },
    async (v) => {
      if (v.role === "member") return sendJoin({ name: v.name, email: v.email, interest: v.wish });
      const label = roles.find((r) => r.value === v.role)?.label ?? "";
      return sendContact({
        name: v.name,
        email: v.email,
        subject: `Briefing request: ${label.toLowerCase()}`,
        message: [
          "Asked for the full briefing on the homepage.",
          `Here as: ${label}`,
          v.org && `Organisation: ${v.org}`,
          v.wish && `The space they wish existed: ${v.wish}`,
        ].filter(Boolean).join("\n"),
      });
    },
  );

  return (
    <section className="brief" id="briefing">
      <div className="in">
        <div>
          <h2>And how would it work?</h2>
          <p className="lead">{member ? "You’ll see when it opens." : "That’s what the briefing is for."}</p>
          <p>
            {member
              ? "Leave your name and we’ll tell you when there’s news, and when there’s a door to walk through."
              : "It covers how the four parts work together, what we’re asking for and who’s behind it. It’s for people who fund, plan or shape places in Ireland, and every request goes straight to Jason."}
          </p>
          <p className="direct">Prefer to talk? Ring Jason on <a href="tel:+353858208979">+353 85 820 8979</a></p>
        </div>
        {status === "sent" ? (
          <Sent
            title={member ? "You’re on the list." : "Your request is with Jason now."}
            text={member ? "We’ll be in touch when there’s news." : "Jason will reply to you by email."}
            again="Back to the form"
            onAgain={reset}
          />
        ) : (
          <form id="briefForm" ref={form} onSubmit={submit} onInput={change} aria-label="Ask for the briefing" noValidate>
            <fieldset aria-describedby={errors.role ? "role-error" : undefined}>
              <legend>I’m here as</legend>
              <div className="roles">
                {roles.map((r) => (
                  <label key={r.value}>
                    <input type="radio" name="role" value={r.value} checked={role === r.value} onChange={() => setRole(r.value)} />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>
              <FieldError id="role" message={role ? undefined : errors.role} />
            </fieldset>
            <div className="f"><label htmlFor="name">Name</label><input {...field("name", "name")} autoComplete="name" maxLength={100} /><FieldError id="name" message={errors.name} /></div>
            <div className="f"><label htmlFor="email">Email</label><input {...field("email", "email")} type="email" autoComplete="email" autoCapitalize="none" maxLength={255} /><FieldError id="email" message={errors.email} /></div>
            {!member && (
              <div className="f"><label htmlFor="org">Organisation <small>(optional)</small></label><input id="org" name="org" autoComplete="organization" maxLength={200} /></div>
            )}
            <div className="f">
              <label htmlFor="wish">The space you wish existed <small>(optional)</small></label>
              <input id="wish" name="wish" maxLength={70} value={wish} onChange={(e) => { setWish(e.target.value); setEdited(!!e.target.value); }} />
            </div>
            <SendError show={status === "failed"} />
            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : member ? "Keep me posted" : "Ask for the full briefing"}
            </button>
            <p className="use">We’ll only use your details to reply to you. <Link to="/privacy">Privacy</Link></p>
          </form>
        )}
      </div>
    </section>
  );
};

export default BriefingForm;
