import { useEffect, useRef } from "react";

export const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? <p className="err" id={`${id}-error`}>{message}</p> : null;

export const SendError = ({ show }: { show: boolean }) => (
  <div role="alert" className={show ? "failed" : "vh"}>
    {show && (
      <p className="err">
        That didn’t send. Try again, or ring Jason on <a href="tel:+353858208979">+353 85 820 8979</a>.
      </p>
    )}
  </div>
);

interface SentProps { title: string; text: string; again: string; onAgain: () => void; sun?: boolean }

/** Takes the form's place once it has been sent. */
export const Sent = ({ title, text, again, onAgain, sun }: SentProps) => {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    if (box.current && box.current.getBoundingClientRect().top < 68) box.current.scrollIntoView();
  }, []);
  return (
    <div className="done" tabIndex={-1} ref={box}>
      <p className="lead">{title}</p>
      <p>{text}</p>
      <button className={sun ? "btn sun" : "btn"} type="button" onClick={onAgain}>{again}</button>
    </div>
  );
};
