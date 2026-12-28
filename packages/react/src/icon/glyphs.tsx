const fileText = (
  <>
    <path d="M5 2h9l6 6v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />
    <path d="M14 2v6h6M8 13h8M8 17h8" />
  </>
);

export const glyphs = {
  close: <path d="M6 6l12 12M18 6L6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M21 15A9.2 9.2 0 0 1 9 3a9.2 9.2 0 1 0 12 12z" />,
  monitor: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4M8 21h8" />
    </>
  ),
  expand: <path d="M6 9l6 6 6-6" />,
  check: <path d="M4 12l5 5L20 6" />,
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7.5v5M12 16h.01" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 4L2.3 18a2 2 0 0 0 1.7 3h16a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z" />
      <path d="M12 9.5v4M12 17h.01" />
    </>
  ),
  prev: <path d="M20 12H4M11 5l-7 7 7 7" />,
  next: <path d="M4 12h16M13 5l7 7-7 7" />,
  up: <path d="M12 20V4M5 11l7-7 7 7" />,
  down: <path d="M12 4v16M5 13l7 7 7-7" />,
  sort: <path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4" />,
  save: (
    <path d="M4 3h12l5 5v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM7 3v6h9V3M7 21v-7h10v7" />
  ),
  write: (
    <path d="M3 21l1.2-4.5L16.8 3.9a2.3 2.3 0 0 1 3.3 3.3L7.5 19.8 3 21zM14 21h7" />
  ),
  edit: (
    <path d="M10 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9l6 6v2M14 2v6h6M13 22l.5-2.5 5.5-5.5a1.4 1.4 0 0 1 2 2l-5.5 5.5L13 22z" />
  ),
  delete: <path d="M3 6h18M8 6V2h8v4M5 6l1 16h12l1-16M10 11v6M14 11v6" />,
  preview: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </>
  ),
  copy: (
    <>
      <path d="M8 4H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </>
  ),
  copySuccess: (
    <>
      <path d="M8 4H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M8.5 13.5l2.5 2.5 4.5-4.5" />
    </>
  ),
  bold: <path d="M6 4h7a4 4 0 0 1 0 8H6zM6 12h8a4 4 0 0 1 0 8H6z" />,
  italic: <path d="M19 4h-9M14 20H5M15 4L9 20" />,
  lineThrough: (
    <path d="M4 12h16M16.5 6C15.4 4.7 13.9 4 12 4c-2.7 0-4.5 1.4-4.5 3.5 0 1.4.7 2.4 2.1 3M15 13.8c1.1.7 1.8 1.6 1.8 2.7 0 2.1-1.9 3.5-4.8 3.5-2.1 0-3.7-.8-4.8-2.2" />
  ),
  code: <path d="M16 6l6 6-6 6M8 6l-6 6 6 6" />,
  link: (
    <path d="M9.6 14.4a4.8 4.8 0 0 0 6.8 0l3.6-3.6A4.8 4.8 0 0 0 13.2 4L12 5.2M14.4 9.6a4.8 4.8 0 0 0-6.8 0L4 13.2a4.8 4.8 0 0 0 6.8 6.8l1.2-1.2" />
  ),
  ul: <path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01" />,
  ol: (
    <path d="M11 6h10M11 12h10M11 18h10M3 4h1v4M3 8h2M3 10.5h2L3 13.5h2M3 16h2v4H3M3 18h2" />
  ),
  table: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M12 3v18" />
    </>
  ),
  settings: (
    <>
      <path d="M9.8 2h4.4l.5 2.8 2 1.1 2.7-1 2.2 3.9-2.1 1.9v2.6l2.1 1.9-2.2 3.9-2.7-1-2 1.1-.5 2.8H9.8l-.5-2.8-2-1.1-2.7 1-2.2-3.9 2.1-1.9v-2.6L2.4 8.8l2.2-3.9 2.7 1 2-1.1z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  signOut: (
    <path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M16 7l5 5-5 5M21 12H9" />
  ),
  withdrawal: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0 1 14 0M17 8l5 5M22 8l-5 5" />
    </>
  ),
  latest: (
    <>
      <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
      <circle cx="5" cy="19" r="1" />
    </>
  ),
  series: <path d="M4 4v16M9 4v16M15 5l5 15" />,
  story: fileText,
  empty: fileText,
};
