"use client";

import { useState } from "react";

/**
 * A form for concept demo sites. It behaves like a real form (validation,
 * submit button) but never sends data anywhere — on submit it explains that
 * this is a demo.
 */
export function DemoForm({
  children,
  className = "",
  noticeClassName = "",
  submitLabel,
  buttonClassName,
}: {
  children: React.ReactNode;
  className?: string;
  noticeClassName?: string;
  submitLabel: string;
  buttonClassName: string;
}) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {children}
      <button type="submit" className={buttonClassName}>
        {submitLabel}
      </button>
      <p role="status" aria-live="polite" className={noticeClassName}>
        {sent
          ? "Demo only — this concept site doesn't send anything. On a real website, this is where your customer's request would reach you."
          : ""}
      </p>
    </form>
  );
}
