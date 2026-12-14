import React from "react";

/**
 * Standard page heading used by every admin screen.
 * Keeps eyebrow / title / description / action alignment identical.
 */
const PageHeader = ({ eyebrow = "Admin", title, description, children }) => (
  <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0">
      {eyebrow && (
        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-terra">
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-[26px] leading-none text-ink sm:text-[30px]">
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-2xl text-[13px] leading-6 text-muted">
          {description}
        </p>
      )}
    </div>
    {children && (
      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        {children}
      </div>
    )}
  </header>
);

export default PageHeader;
