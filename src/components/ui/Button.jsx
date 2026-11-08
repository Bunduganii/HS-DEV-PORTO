import { Link } from 'react-router-dom';
import './Button.css';

/**
 * One button for everything:
 *   <Button to="/projects/x">  → internal route (React Router)
 *   <Button href="https://..."> → external link (opens new tab)
 *   <Button onClick={...}>      → regular <button>
 * variant: 'primary' | 'ghost' | 'text'
 */
export default function Button({ to, href, variant = 'primary', icon: Icon, children, className = '', ...rest }) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={16} strokeWidth={2} aria-hidden="true" className="btn__icon" />}
    </>
  );

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
