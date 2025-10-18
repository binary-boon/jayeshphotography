import React from 'react';
import Link from 'next/link';
import styles from './LuxuryButton.module.scss';

const LuxuryButton = ({ 
  href, 
  children, 
  variant = 'primary',
  external = false,
  className = '' 
}) => {
  const buttonClasses = `${styles.luxuryButton} ${styles[variant]} ${className}`;

  const buttonContent = (
    <span className={styles.buttonText}>
      {children}
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClasses}>
      {buttonContent}
    </Link>
  );
};

export default LuxuryButton;