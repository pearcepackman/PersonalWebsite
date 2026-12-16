import { useEffect, useRef, useState } from "react";
import Logo from "./ui/Logo";
import { ArrowIcon, CopyIcon, LinkedInIcon } from "./ui/icons";

const EMAIL = "pearcepackman@gmail.com";

// The clipboard API only exists on https and localhost, and embedded browsers can refuse it.
// The fallback copies a text selection, and leaves the address selected if that fails too.
async function copyText(element) {
  try {
    await navigator.clipboard.writeText(element.textContent);
    return true;
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(element);
    const copied = document.execCommand("copy");
    if (copied) selection.removeAllRanges();
    return copied;
  }
}

export default function Contact() {
  const address = useRef(null);
  const [message, setMessage] = useState("");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    const copied = await copyText(address.current);
    setMessage(copied ? "Copied to Clipboard" : "Your browser blocked the copy. The address is selected above.");
    timer.current = setTimeout(() => setMessage(""), 2200);
  };

  return (
    <section id="contact" className="section" data-pause="" aria-labelledby="contact-title">
      <div className="contact glass frost rv">
        <h2 id="contact-title">Get in Touch</h2>
        <p>Email is the fastest way to reach me.</p>
        <div className="mail">
          <a ref={address} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button className="glass" type="button" aria-label="Copy email address" onClick={copy}><CopyIcon /></button>
        </div>
        <p className="copied" aria-live="polite">{message}</p>
        <div className="cta">
          <a className="pill glass" href="https://www.linkedin.com/in/pearce-packman/" target="_blank" rel="noopener"><LinkedInIcon />LinkedIn</a>
          <a className="pill glass" href="https://github.com/pearcepackman" target="_blank" rel="noopener"><Logo name="github" />GitHub</a>
          <a className="pill solid" href="/websiteResume.pdf" target="_blank" rel="noopener">Resume <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}
