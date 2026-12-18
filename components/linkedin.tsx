import { ArrowUpRight } from "lucide-react";
import { linkedInUrl } from "@/content/profile";

export function LinkedInLink() {
  return (
    <a
      className="btn btn-secondary linkedin"
      href={linkedInUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        aria-hidden="true"
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="#0a66c2"
      >
        <rect width="24" height="24" rx="3" />
        <circle cx="5.6" cy="5.6" r="2.1" fill="white" />
        <path
          fill="white"
          d="M3.8 9h3.6v11.4H3.8zM9.7 9h3.4v1.6c.7-1.2 2-1.9 3.6-1.9 3.6 0 4.2 2.3 4.2 5.4v6.3h-3.6v-5.6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.7z"
        />
      </svg>
      LinkedIn <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}
