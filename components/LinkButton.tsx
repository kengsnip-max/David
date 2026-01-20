
import React from 'react';

interface LinkButtonProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  colorClass: string;
}

export const LinkButton: React.FC<LinkButtonProps> = ({ href, icon, label, colorClass }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-4 w-full p-4 rounded-2xl shadow-sm transition-all transform active:scale-95 border border-white/20 hover:shadow-md ${colorClass} text-white font-semibold`}
    >
      <div className="bg-white/20 p-2 rounded-xl">
        {icon}
      </div>
      <span className="text-lg">{label}</span>
    </a>
  );
};
