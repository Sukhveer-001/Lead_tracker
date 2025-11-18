import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const StatusDropdown = ({ value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef(null);

  if (!options) options = ["New", "Contacted", "Interested", "Closed"];

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  }, [isOpen]);

  return (
    <div className="relative w-full">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-2 w-full rounded-lg border border-blue-300 bg-white
                   focus:ring-2 focus:ring-blue-500 focus:outline-none flex justify-between items-center text-sm"
      >
        <span>{value || "Select status"}</span>
        <ChevronDown className={`w-4 h-4 text-blue-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Menu - Fixed Position */}
          <div 
            className="fixed z-50 rounded-lg bg-white border border-blue-300 shadow-xl max-h-60 overflow-auto"
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.width}px`
            }}
          >
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full text-left cursor-pointer px-3 py-2 hover:bg-blue-50 transition
                  ${value === opt ? "font-semibold text-blue-700 bg-blue-50" : "text-blue-700/80"}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default StatusDropdown;