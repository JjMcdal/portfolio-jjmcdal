"use client";

import { useState } from "react";

export default function UccBadge() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="entry-icon org-badge" aria-label="University of Caloocan City seal">
      {imageFailed ? (
        <span aria-hidden="true">UCC</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/ucc-logo.png"
          alt="UCC Logo"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}