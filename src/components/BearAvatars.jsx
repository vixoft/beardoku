// Bear Skins and Custom SVG Avatar Renderer for BearDoku

import React from 'react';

export const BEAR_SKINS = [
  { id: 'brown', name: '棕熊', icon: '🐻', color: '#8B5A2B' },
  { id: 'panda', name: '熊猫', icon: '🐼', color: '#2D3436' },
  { id: 'polar', name: '北极熊', icon: '🐻‍❄️', color: '#0984E3' },
  { id: 'koala', name: '考拉', icon: '🐨', color: '#636E72' },
  { id: 'red_panda', name: '小熊猫', icon: '🦊', color: '#E17055' },
];

export function BearIcon({ skinId = 'brown', className = 'w-8 h-8' }) {
  switch (skinId) {
    case 'panda':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="26" cy="26" r="14" fill="#2D3436" />
          <circle cx="74" cy="26" r="14" fill="#2D3436" />
          <circle cx="50" cy="54" r="38" fill="#FFFFFF" stroke="#DCDDE1" strokeWidth="3" />
          <ellipse cx="36" cy="50" rx="11" ry="14" fill="#2D3436" transform="rotate(-15 36 50)" />
          <ellipse cx="64" cy="50" rx="11" ry="14" fill="#2D3436" transform="rotate(15 64 50)" />
          <circle cx="37" cy="48" r="4" fill="#FFFFFF" />
          <circle cx="63" cy="48" r="4" fill="#FFFFFF" />
          <ellipse cx="50" cy="62" rx="6" ry="4" fill="#2D3436" />
          <path d="M46 68 Q50 72 54 68" stroke="#2D3436" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="62" r="5" fill="#FAB1A0" opacity="0.6" />
          <circle cx="72" cy="62" r="5" fill="#FAB1A0" opacity="0.6" />
        </svg>
      );

    case 'polar':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="25" cy="25" r="12" fill="#EBF5FB" stroke="#AED6F1" strokeWidth="3" />
          <circle cx="75" cy="25" r="12" fill="#EBF5FB" stroke="#AED6F1" strokeWidth="3" />
          <circle cx="50" cy="52" r="38" fill="#F7F9F9" stroke="#AED6F1" strokeWidth="3" />
          <circle cx="36" cy="46" r="4" fill="#2C3E50" />
          <circle cx="64" cy="46" r="4" fill="#2C3E50" />
          <ellipse cx="50" cy="58" rx="12" ry="9" fill="#EBF5FB" stroke="#AED6F1" strokeWidth="2" />
          <ellipse cx="50" cy="55" rx="6" ry="4" fill="#2C3E50" />
          <path d="M46 61 Q50 65 54 61" stroke="#2C3E50" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="28" cy="56" r="6" fill="#85C1E9" opacity="0.4" />
          <circle cx="72" cy="56" r="6" fill="#85C1E9" opacity="0.4" />
        </svg>
      );

    case 'koala':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="28" r="18" fill="#B2BEC3" stroke="#636E72" strokeWidth="3" />
          <circle cx="20" cy="28" r="10" fill="#DFE6E9" />
          <circle cx="80" cy="28" r="18" fill="#B2BEC3" stroke="#636E72" strokeWidth="3" />
          <circle cx="80" cy="28" r="10" fill="#DFE6E9" />
          <circle cx="50" cy="54" r="36" fill="#B2BEC3" stroke="#636E72" strokeWidth="3" />
          <ellipse cx="50" cy="56" rx="9" ry="14" fill="#2D3436" />
          <circle cx="34" cy="48" r="4" fill="#2D3436" />
          <circle cx="66" cy="48" r="4" fill="#2D3436" />
          <circle cx="28" cy="60" r="5" fill="#FF7675" opacity="0.5" />
          <circle cx="72" cy="60" r="5" fill="#FF7675" opacity="0.5" />
        </svg>
      );

    case 'red_panda':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="12,38 32,12 40,40" fill="#E17055" stroke="#D63031" strokeWidth="2" />
          <polygon points="18,36 32,18 36,38" fill="#FFFFFF" />
          <polygon points="88,38 68,12 60,40" fill="#E17055" stroke="#D63031" strokeWidth="2" />
          <polygon points="82,36 68,18 64,38" fill="#FFFFFF" />
          <circle cx="50" cy="54" r="36" fill="#E17055" stroke="#D63031" strokeWidth="3" />
          <ellipse cx="30" cy="60" rx="12" ry="9" fill="#FFFFFF" />
          <ellipse cx="70" cy="60" rx="12" ry="9" fill="#FFFFFF" />
          <circle cx="36" cy="48" r="4" fill="#2D3436" />
          <circle cx="64" cy="48" r="4" fill="#2D3436" />
          <ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#2D3436" />
        </svg>
      );

    case 'brown':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="14" fill="#8B5A2B" stroke="#5C3A17" strokeWidth="3" />
          <circle cx="24" cy="24" r="7" fill="#D2B48C" />
          <circle cx="76" cy="24" r="14" fill="#8B5A2B" stroke="#5C3A17" strokeWidth="3" />
          <circle cx="76" cy="24" r="7" fill="#D2B48C" />
          <circle cx="50" cy="52" r="38" fill="#8B5A2B" stroke="#5C3A17" strokeWidth="3" />
          <ellipse cx="50" cy="62" rx="15" ry="11" fill="#D2B48C" stroke="#5C3A17" strokeWidth="2" />
          <ellipse cx="50" cy="58" rx="7" ry="5" fill="#3D2314" />
          <path d="M45 66 Q50 70 55 66" stroke="#3D2314" strokeWidth="3" strokeLinecap="round" />
          <circle cx="36" cy="46" r="4" fill="#3D2314" />
          <circle cx="37" cy="45" r="1.5" fill="#FFFFFF" />
          <circle cx="64" cy="46" r="4" fill="#3D2314" />
          <circle cx="65" cy="45" r="1.5" fill="#FFFFFF" />
          <circle cx="26" cy="56" r="5" fill="#E77F67" opacity="0.6" />
          <circle cx="74" cy="56" r="5" fill="#E77F67" opacity="0.6" />
        </svg>
      );
  }
}

export function PawMarkIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="#8C7AE6" opacity="0.85" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="65" rx="22" ry="18" />
      <circle cx="24" cy="38" r="9" />
      <circle cx="41" cy="26" r="9.5" />
      <circle cx="59" cy="26" r="9.5" />
      <circle cx="76" cy="38" r="9" />
    </svg>
  );
}

export function QuestionMarkIcon({ className = 'w-6 h-6' }) {
  return (
    <div className={`flex items-center justify-center font-black text-amber-600 dark:text-amber-300 drop-shadow-sm select-none ${className}`}>
      ❓
    </div>
  );
}
