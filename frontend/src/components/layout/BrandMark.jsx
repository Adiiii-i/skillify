import React from 'react';

export default function BrandMark({ inverted = false, compact = false }) {
  const primaryFill = inverted ? '#EBE9E5' : '#151514';
  const strokeColor = inverted ? 'rgba(235, 233, 229, 0.25)' : 'rgba(21, 21, 20, 0.16)';
  const accentColor = inverted ? '#C8B9A6' : '#7F6D54';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M11 23.5C11 20.5 13.5 18.8 18 18C22.5 17.2 25 15.5 25 12.5C25 9.8 22.1 8 18 8C14.1 8 11.4 9.6 11 12.2"
          stroke={primaryFill}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M25 23.8C24.6 26.4 21.9 28 18 28C13.9 28 11 26.2 11 23.5"
          stroke={primaryFill}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M21.5 11.5L26.5 6.5"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[15px] font-semibold tracking-[-0.02em] ${
            inverted ? 'text-[#EBE9E5]' : 'text-[#151514]'
          }`}
        >
          Skillify<sup className="text-[9px] font-normal ml-0.5">®</sup>
        </span>
        {!compact && (
          <span
            className={`font-mono text-[9px] tracking-[0.16em] uppercase mt-1 ${
              inverted ? 'text-[#EBE9E5]/55' : 'text-ink-muted'
            }`}
          >
            Career Studio
          </span>
        )}
      </span>
    </span>
  );
}
