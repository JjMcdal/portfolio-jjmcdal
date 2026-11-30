"use client";

import { useState } from "react";

export default function SdoBadge() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="entry-icon org-badge" aria-label="Schools Division Office of Caloocan City logo">
      {imageFailed ? (
        <span aria-hidden="true">SDO</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/sdo-logo.jpg"
          alt="SDO Caloocan Logo"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}