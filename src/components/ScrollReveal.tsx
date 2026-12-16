/**
 * Formerly animated content in on scroll. Content now renders immediately so
 * it is visible on first paint, to crawlers, and without JavaScript.
 * Kept as plain wrappers so existing imports keep working.
 */
interface WrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function ScrollReveal({ children, className }: WrapperProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerContainer({ children, className }: WrapperProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className }: WrapperProps) {
  return <div className={className}>{children}</div>;
}
