import React from 'react';
import * as Lucide from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

/**
 * A robust Lucide icon wrapper that maps string identifiers from the configuration file
 * to actual Lucide component instances.
 */
export const Icon: React.FC<IconProps> = ({ name, className = '', size }) => {
  // Safe lookup with typing fallback
  const IconComponent = (Lucide as any)[name];

  if (!IconComponent) {
    // Elegant fallback icon (Activity/Wrench) in case of typo
    return <Lucide.Wrench className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
};

export default Icon;
