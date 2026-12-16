/** Formerly faded pages in on load. Now a plain wrapper so content shows on first paint. */
export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
