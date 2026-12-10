import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function SearchIcon(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="m229.66 218.34l-50.07-50.06a88.11 88.11 0 1 0-11.31 11.31l50.06 50.07a8 8 0 0 0 11.32-11.32M40 112a72 72 0 1 1 72 72a72.08 72.08 0 0 1-72-72" />
    </svg>
  );
}

export function LoginIcon(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M19 12h-7m0 0l3 3m-3-3l3-3m4-3V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
    </svg>
  );
}

export function UserProfileIcon(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      className="relative"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a5 5 0 015 5v1A5 5 0 017 8V7a5 5 0 015-5zm9.996 18.908C21.572 16.318 18.096 14 12 14c-6.095 0-9.572 2.318-9.996 6.908A1 1 0 003 22h18a1 1 0 00.996-1.092zM4.188 20c.728-2.677 3.231-4 7.812-4 4.58 0 7.084 1.323 7.812 4H4.188zM9 7a3 3 0 116 0v1a3 3 0 01-6 0V7z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CartIcon(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={25}
      height={25}
      viewBox="0 0 16 17"
      fill="none"
      className="relative"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M11.6617 13.8998C10.9937 13.8998 10.4505 14.4596 10.4505 15.1469C10.4505 15.8342 10.9937 16.3932 11.6617 16.3932C12.3297 16.3932 12.8736 15.8342 12.8736 15.1469C12.8736 14.4596 12.3297 13.8998 11.6617 13.8998ZM2.6603 13.8998C1.99231 13.8998 1.44833 14.4596 1.44833 15.1469C1.44833 15.8342 1.99231 16.3932 2.6603 16.3932C3.32828 16.3932 3.87147 15.8342 3.87147 15.1469C3.87147 14.4596 3.32828 13.8998 2.6603 13.8998ZM15.3796 0.26039L15.2977 0.26832L13.6329 0.56548C13.3641 0.613223 13.1601 0.842884 13.1377 1.12276L12.3673 10.566C12.3305 11.0188 11.9697 11.3604 11.5274 11.3604H2.79877C2.38278 11.3604 2.02439 11.041 1.96439 10.6179L1.20521 5.21879C1.17801 5.02782 1.26281 4.89365 1.31561 4.83026C1.36841 4.7677 1.48521 4.66234 1.6732 4.66234H10.269C10.6002 4.66234 10.869 4.38576 10.869 4.04497C10.869 3.70418 10.6002 3.4276 10.269 3.4276H1.6732C1.18761 3.4276 0.726027 3.64491 0.408435 4.02274C0.0908432 4.40057 -0.0523548 4.90023 0.0172434 5.39577L0.777225 10.7949C0.921221 11.8213 1.79 12.5951 2.79877 12.5951H11.5274C12.5985 12.5951 13.4737 11.767 13.5633 10.6689L14.2945 1.70062L15.5025 1.48577C15.8288 1.42733 16.0472 1.10794 15.9912 0.772093C15.9352 0.435421 15.6281 0.213991 15.2977 0.26832L15.3796 0.26039ZM4.08098 6.47049C3.74979 6.47049 3.481 6.74707 3.481 7.08786C3.481 7.42864 3.74979 7.70523 4.08098 7.70523H6.29933C6.63132 7.70523 6.89931 7.42864 6.89931 7.08786C6.89931 6.74707 6.63132 6.47049 6.29933 6.47049H4.08098Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SectionArrow(props: P) {
  return (
    <svg
      width={6}
      height={10}
      viewBox="0 0 6 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5.05322 8.78516L1.49121 5.22314L5.05322 1.66113"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeftAlt(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="m10 18l-6-6l6-6l1.4 1.45L7.85 11H20v2H7.85l3.55 3.55z" />
    </svg>
  );
}

export function ArrowRightAlt(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="m14 18l-1.4-1.45L16.15 13H4v-2h12.15L12.6 7.45L14 6l6 6z" />
    </svg>
  );
}

export function HamburgerIcon(props: P) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 15 15"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M13.6 11.01a.5.5 0 0 1 0 .98l-.1.01h-12a.5.5 0 0 1 0-1h12zm0-4a.5.5 0 0 1 0 .98l-.1.01h-12a.5.5 0 0 1 0-1h12zm0-4a.5.5 0 0 1 0 .98l-.1.01h-12a.5.5 0 0 1 0-1h12z" />
    </svg>
  );
}
