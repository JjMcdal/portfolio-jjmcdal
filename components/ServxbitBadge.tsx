"use client";

import { useState } from "react";

export default function ServxbitBadge() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="entry-icon org-badge" aria-label="SERVXBIT logo">
      {imageFailed ? (
        <span aria-hidden="true">S</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/servxbit-logo.jpg"
          alt="SERVXBIT logo"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}
