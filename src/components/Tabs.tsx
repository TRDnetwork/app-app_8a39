import React, { useState } from 'react';

interface TabItem {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultIndex?: number;
}

export const Tabs: React.FC<TabsProps> = ({ items, defaultIndex = 0 }) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  return (
    <div>
      <div className="border-b border-[#6b5e53]/10">
        <nav className="-mb-px flex space-x-6">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeIndex === index
                  ? 'border-[#e66000] text-[#1a2e1a]'
                  : 'border-transparent text-[#6b5e53] hover:text-[#1a2e1a] hover:border-[#e66000]/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">{items[activeIndex].content}</div>
    </div>
  );
};