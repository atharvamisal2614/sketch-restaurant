import type { Feature } from "@/data/site";

const paths: Record<Feature["icon"], React.ReactNode> = {
  bar: (
    <>
      <path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3Z" />
      <path d="M12 13v7M8.5 20h7M8.4 6h7.2" />
    </>
  ),
  family: (
    <>
      <circle cx="7" cy="6" r="2" />
      <circle cx="17" cy="6" r="2" />
      <circle cx="12" cy="11" r="1.6" />
      <path d="M4 20v-6a3 3 0 0 1 6 0v6M14 20v-6a3 3 0 0 1 6 0v6M10.5 20v-3.5a1.5 1.5 0 0 1 3 0V20" />
    </>
  ),
  kids: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M6 21l3-8h6l3 8M9 13l-3-3M15 13l3-3M12 7v6" />
    </>
  ),
  party: (
    <>
      <path d="M4 20 9 7l8 8-13 5Z" />
      <path d="M14 4v2M19 9h2M17.5 5.5l1.5-1.5M12 9c1-1 1-3 3-3" />
    </>
  ),
  lawn: (
    <>
      <path d="M12 3c3 3 4 6 4 8a4 4 0 0 1-8 0c0-2 1-5 4-8Z" />
      <path d="M12 15v6M3 21h18M6 21c0-2 1-3 2-4M18 21c0-2-1-3-2-4" />
    </>
  ),
  banquet: (
    <>
      <path d="M12 2v3M8 5h8l-1 4H9L8 5Z" />
      <path d="M10 9l-2 4M14 9l2 4M12 9v4" />
      <path d="M4 21h16M6 21v-5h12v5" />
    </>
  ),
};

export default function Icon({ name, className = "h-7 w-7" }: { name: Feature["icon"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}
