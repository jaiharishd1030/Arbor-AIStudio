
import React from 'react';
import { type LucideProps } from 'lucide-react';

interface TabButtonProps {
  icon: React.ComponentType<LucideProps>;
  label: string;
  active: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon: Icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 ${active ? 'text-green-600' : 'text-gray-400'}`}
    >
      <Icon size={24} />
      <span className="text-xs">{label}</span>
    </button>
  );
};

export default TabButton;
