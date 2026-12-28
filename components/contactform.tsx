//contact footer

import { useEffect, useRef, useState } from "react";

const EMAIL = "elianasobel610@gmail.com";

function ContactForm() {
    const [copied, setCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
        } catch {
            // Clipboard blocked or unavailable: open an email instead
            window.location.href = `mailto:${EMAIL}`;
            return;
        }
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div id="contact-form">
            <h3>Get in touch</h3>
            <div id="contact-links">
                <button
                    type="button"
                    id="copy-email"
                    className={copied ? "copied" : ""}
                    onClick={copyEmail}
                    aria-label={`Copy email address, ${EMAIL}`}
                >
                    {/* Hidden, not removed, while "Copied!" shows, so the button keeps its width */}
                    <span className="copy-label">
                        <span className="email-full">{EMAIL}</span>
                        <span className="email-short">Copy email</span>
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                            <rect x="5.5" y="5.5" width="9" height="9" rx="1.5" />
                            <path d="M10.5 5.5v-3a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h3" />
                        </svg>
                    </span>
                    <span className="copy-done" aria-hidden="true">Copied!</span>
                </button>
                <a href="https://www.linkedin.com/in/eliana-sobel-4b1801289/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/ellesobel" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <span className="copy-status" role="status">{copied ? "Email address copied" : ""}</span>
        </div>
    );
}

export default ContactForm;
