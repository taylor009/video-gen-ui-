import React from 'react';
import { useRouter } from 'next/router';

const NavItem = ({
  href,
  label,
  onClick,
}: {
  href?: string;
  label: string;
  onClick?: () => void;
}) => {
  const router = useRouter();
  const isActive = router.pathname === href;

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    if (onClick) {
      onClick();
    } else if (href) {
      router.push(href);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`text-sm font-medium transition ${
        isActive
          ? 'text-teal-500'
          : 'text-[var(--foreground-color)] hover:text-teal-500'
      }`}
    >
      {label}
    </a>
  );
};

export default NavItem;
