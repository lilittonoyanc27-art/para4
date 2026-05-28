import React from 'react';

interface IllustrationProps {
  seed: string;
  className?: string;
}

export function Illustration({ seed, className = "w-24 h-24" }: IllustrationProps) {
  // Beautiful interactive child-story styled flat SVG illustrations
  switch (seed) {
    case 'apple':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="55" r="35" fill="#EF4444" />
          <path d="M48 20C48 20 55 10 65 15C65 15 62 25 52 25" stroke="#10B981" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="#10B981" />
          <path d="M50 25C50 25 48 35 45 42" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="45" r="4" fill="#FCA5A5" />
          <circle cx="62" cy="45" r="4" fill="#FCA5A5" />
          <path d="M42 62C45 66 55 66 58 62" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 45Q33 38 31 32" stroke="#FFE4E6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="30" width="50" height="45" rx="15" fill="#D97706" />
          <circle cx="38" cy="45" r="5" fill="#111827" />
          <circle cx="62" cy="45" r="5" fill="#111827" />
          <ellipse cx="50" cy="55" rx="6" ry="4" fill="#1F2937" />
          <path d="M47 55C47 58 53 58 53 55" stroke="#111827" strokeWidth="2" />
          <path d="M50 58C50 58 52 66 56 64C60 62 58 58 50 58Z" fill="#F43F5E" />
          <rect x="18" y="32" width="12" height="28" rx="6" fill="#B45309" />
          <rect x="70" y="32" width="12" height="28" rx="6" fill="#B45309" />
          <circle cx="35" cy="42" r="1" fill="#FFFFFF" />
          <circle cx="59" cy="42" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="75" rx="40" ry="12" fill="#E2E8F0" />
          <path d="M15 50C15 50 15 75 50 78C85 75 85 50 85 50" stroke="#F472B6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="18" y="50" width="64" height="20" fill="#EC4899" rx="4" />
          <ellipse cx="50" cy="50" rx="32" ry="10" fill="#F472B6" />
          <path d="M30 45C35 48 40 45 45 48C50 50 55 45 60 48C65 50 70 45 74 48" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
          <rect x="47" y="25" width="6" height="15" fill="#FBBF24" rx="2" />
          <path d="M47 25C47 25 50 15 53 25" fill="#EF4444" />
        </svg>
      );
    case 'dragon':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="35" fill="#10B981" />
          <path d="M15 50Q25 15 50 20" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <path d="M35 30L40 25L45 32L50 24L55 33L60 25" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="40" cy="45" r="5" fill="#FFFFFF" />
          <circle cx="60" cy="45" r="5" fill="#FFFFFF" />
          <circle cx="42" cy="45" r="2.5" fill="#111827" />
          <circle cx="58" cy="45" r="2.5" fill="#111827" />
          <path d="M42 60Q50 68 58 60" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
          <path d="M47 58L50 52L53 58" fill="#FFFFFF" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="35" fill="#312E81" />
          <circle cx="53" cy="47" r="30" fill="#FCD34D" />
          <circle cx="38" cy="35" r="30" fill="#312E81" />
          <circle cx="65" cy="40" r="3" fill="#F59E0B" opacity="0.8" />
          <circle cx="55" cy="65" r="2" fill="#F59E0B" opacity="0.6" />
          <polygon points="25,40 27,45 32,45 28,48 30,53 25,50 20,53 22,48 18,45 23,45" fill="#FBBF24" />
          <polygon points="75,20 76,23 79,23 77,25 78,28 75,26 72,28 73,25 71,23 74,23" fill="#FBBF24" />
        </svg>
      );
    case 'plane':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="35" ry="12" fill="#3B82F6" />
          <ellipse cx="48" cy="46" rx="30" ry="8" fill="#60A5FA" />
          <path d="M40 38L25 15L35 15L55 42" fill="#2563EB" />
          <path d="M40 62L25 85L35 85L55 58" fill="#2563EB" />
          <path d="M15 48L10 38H15L23 48" fill="#1D4ED8" />
          <circle cx="72" cy="50" r="4" fill="#FBBF24" />
          <circle cx="45" cy="48" r="2" fill="#FFFFFF" />
          <circle cx="55" cy="48" r="2" fill="#FFFFFF" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="60" height="60" rx="8" fill="#8B5CF6" />
          <rect x="25" y="23" width="50" height="54" rx="4" fill="#DDD6FE" />
          <path d="M30 35H70" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 45H60" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 55H65" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 65H50" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
          <circle cx="75" cy="70" r="8" fill="#ECC94B" />
          <path d="M75 66V74M71 70H79" stroke="#744210" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="52" r="32" fill="#9CA3AF" />
          <polygon points="25,32 15,10 38,24" fill="#4B5563" />
          <polygon points="75,32 85,10 62,24" fill="#4B5563" />
          <ellipse cx="38" cy="48" rx="6" ry="4" fill="#FFFFFF" />
          <ellipse cx="62" cy="48" rx="6" ry="4" fill="#FFFFFF" />
          <circle cx="38" cy="48" r="3" fill="#111827" />
          <circle cx="62" cy="48" r="3" fill="#111827" />
          <ellipse cx="50" cy="58" rx="5" ry="3" fill="#F43F5E" />
          <path d="M45 64Q50 67 55 64" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M25 58H10M75 58H90M27 66L14 69M73 66L86 69" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="15" width="50" height="70" rx="12" fill="#EC4899" />
          <rect x="30" y="22" width="40" height="48" rx="6" fill="#FCE7F3" />
          <circle cx="50" cy="77" r="4.5" fill="#FFFFFF" />
          <path d="M40 35C45 30 55 30 60 35M43 42C47 38 53 38 57 42" stroke="#DB2777" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="44" y="48" width="12" height="12" rx="3" fill="#10B981" />
          <path d="M42 18H58" stroke="#C026D3" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,12 10,45 90,45" fill="#EF4444" />
          <rect x="18" y="45" width="64" height="42" fill="#F59E0B" />
          <rect x="28" y="55" width="15" height="15" fill="#60A5FA" rx="2" />
          <rect x="56" y="55" width="15" height="15" fill="#60A5FA" rx="2" />
          <rect x="42" y="65" width="16" height="22" fill="#B45309" />
          <circle cx="54" cy="76" r="2" fill="#FCD34D" />
          <path d="M10 45H90" stroke="#F87171" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#F59E0B" />
          <path d="M35 40L42 47L65 30" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
  }
}
