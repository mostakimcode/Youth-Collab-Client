"use client";

import { useState } from "react";
import { getInitials } from "@/app/lib/api";

export default function ProfileAvatar({
  src,
  name,
  className = "",
  imageClassName = "h-full w-full object-cover",
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = Boolean(src) && failedSrc === src;

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name ? `${name}'s profile` : "Profile"}
        className={imageClassName}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(src)}
      />
    );
  }

  return (
    <span className={className || "text-sm font-bold"}>
      {getInitials(name)}
    </span>
  );
}
