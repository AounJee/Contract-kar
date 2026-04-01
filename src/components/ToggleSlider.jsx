import React from 'react';

const ToggleSlider = ({ options, activeOption, onChange, className = "" }) => {
  return (
    <div className={`inline-flex p-1 bg-surface-container-high rounded-full shadow-inner relative ${className}`}>
      {/* Animated Background Pill */}
      <div 
        className="absolute top-1 bottom-1 bg-primary rounded-full transition-all duration-300 shadow-lg"
        style={{
          left: activeOption === options[0].value ? '4px' : '50%',
          width: 'calc(50% - 4px)',
        }}
      />
      
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm transition-colors duration-300 flex-1 whitespace-nowrap ${
            activeOption === option.value ? 'text-on-primary' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default ToggleSlider;
