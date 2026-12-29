import { useLayoutEffect, useRef, useState, type FormEvent } from "react";

const EASE_OUT = "cubic-bezier(.23,1,.32,1)";
const EASE_IN_OUT = "cubic-bezier(.77,0,.175,1)";

/** The opening question. The dot of the question mark flies over to become the answer's full stop. */
const HomeQuestion = ({ onAnswer }: { onAnswer: (answer: string) => void }) => {
  const [answer, setAnswer] = useState("");
  const [empty, setEmpty] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const reply = useRef<HTMLParagraphElement>(null);
  const words = useRef<HTMLSpanElement>(null);
  const stop = useRef<HTMLElement>(null);
  const from = useRef<DOMRect | null>(null);
  const reopened = useRef(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = (input.current?.value ?? "").trim().replace(/[.!?…]+$/, "");
    if (!text) {
      setEmpty(true);
      input.current?.focus();
      return;
    }
    const said = text[0].toUpperCase() + text.slice(1);
    from.current = dot.current?.getBoundingClientRect() ?? null;
    setEmpty(false);
    setAnswer(said);
    onAnswer(said);
  };

  const change = () => {
    reopened.current = true;
    setAnswer("");
  };

  useLayoutEffect(() => {
    const line = reply.current;
    if (!answer || !line) {
      if (reopened.current) {
        reopened.current = false;
        input.current?.focus();
        input.current?.select();
      }
      return;
    }

    // the biggest size at which the answer sits in the space it has
    const fit = () => {
      let size = Math.min(innerWidth * 0.15, innerHeight * 0.24, 190);
      const most = innerHeight * 0.5;
      const tooBig = () => line.scrollWidth > line.clientWidth + 1 || line.offsetHeight > most;
      line.style.setProperty("--fit", `${size}px`);
      while (size > 28 && tooBig()) {
        size -= 3;
        line.style.setProperty("--fit", `${size}px`);
      }
    };
    fit();
    scrollTo(0, 0);
    line.focus({ preventScroll: true });

    let width = innerWidth;
    const resize = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      fit();
    };
    addEventListener("resize", resize);

    let fly: HTMLElement | undefined;
    const end = stop.current;
    const start = from.current;
    if (end && start?.width && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const to = end.getBoundingClientRect();
      fly = document.createElement("i");
      fly.className = "flydot";
      fly.style.width = fly.style.height = `${start.width}px`;
      line.parentElement?.append(fly);
      end.style.opacity = "0";
      words.current?.animate(
        [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
        { duration: 500, easing: EASE_OUT },
      );
      const landed = () => {
        end.style.opacity = "";
        fly?.remove();
      };
      fly
        .animate(
          [
            { transform: `translate(${start.left}px,${start.top}px)` },
            { transform: `translate(${to.left}px,${to.top}px) scale(${to.width / start.width})` },
          ],
          { duration: 750, easing: EASE_IN_OUT, fill: "forwards" },
        )
        .finished.then(landed, landed);
    }
    return () => {
      removeEventListener("resize", resize);
      fly?.remove();
      if (end) end.style.opacity = "";
    };
  }, [answer]);

  // the last word and the dot stay together
  const cut = answer.lastIndexOf(" ") + 1;
  const last = answer.slice(cut);

  return (
    <section className={answer ? "hero answered" : "hero"} id="question">
      <div className="ask">
        <h1>What kind of public space do you wish existed<span className="vh">?</span></h1>
        <p className="reply" ref={reply} hidden={!answer} tabIndex={-1}>
          <span ref={words}>
            {answer.slice(0, cut)}
            <span style={last.length < 16 ? { whiteSpace: "nowrap" } : undefined}>{last}<i ref={stop} aria-hidden="true" /></span>
          </span>
        </p>
      </div>
      <svg className="mark" viewBox="0 0 300 470" aria-hidden="true">
        <path d="M52 142C52 84 96 46 152 46s98 38 98 92c0 84-98 82-98 176" fill="none" strokeWidth="84" />
        <circle ref={dot} cx="152" cy="414" r="50" />
      </svg>
      <div className="tell">
        <p className="who">We’re Social Factory, and<br />we’re developing our flagship in Ireland.</p>
        <form onSubmit={submit} aria-label="Your answer" hidden={!!answer}>
          <label htmlFor="answer">Your answer</label>
          <div className="line">
            <input id="answer" ref={input} maxLength={70} autoComplete="off" enterKeyHint="done" placeholder="Somewhere to…" />
            <button className="btn" type="submit">Answer</button>
          </div>
          <p className="hint" role="status">
            {empty ? "Type a few words first. Anything goes." : "It stays on this page unless you send it to us below."}
          </p>
        </form>
        {answer && (
          <div className="after">
            <a className="btn" href="#why">See why we ask</a>
            <button className="text" type="button" onClick={change}>Change my answer</button>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeQuestion;
