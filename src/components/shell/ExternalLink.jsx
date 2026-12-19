import { ArrowUpRight, Download, Play } from "lucide-react";

/** Outbound or file link with an accessible "opens in new tab" hint. */
export default function ExternalLink({ href, children, variant = "line", pdf = false, video = false, className = "" }) {
  const Icon = pdf ? Download : video ? Play : ArrowUpRight;
  const internalFile = href.startsWith("/");
  return (
    <a
      href={href}
      target="_blank"
      rel={internalFile ? "noopener" : "noopener noreferrer"}
      className={`btn ${variant === "solid" ? "btn-solid" : "btn-line"} ${className}`}
    >
      {children}
      <Icon aria-hidden="true" className="h-4 w-4" />
      <span className="sr-only">{pdf ? "(PDF, opens in a new tab)" : "(opens in a new tab)"}</span>
    </a>
  );
}
