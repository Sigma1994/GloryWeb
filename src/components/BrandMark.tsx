interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-7 w-7' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#1F473E" />
      <path
        d="M7 22.5C9.6 19.6 12.6 18.2 16 18.2C19.4 18.2 22.4 19.6 25 22.5"
        stroke="#D6EAF8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 18.2V10.5"
        stroke="#F8F7F4"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 16.5C12.2 16.5 10.2 13.7 10.4 10.2C13.8 10.2 16 12.4 16 16.5Z"
        fill="#F7EEDB"
      />
      <path
        d="M16 14.8C19.8 14.8 21.8 12 21.6 8.5C18.2 8.5 16 10.7 16 14.8Z"
        fill="#D9886C"
      />
      <circle cx="16" cy="7.2" r="1.5" fill="#F7EEDB" />
    </svg>
  );
}
