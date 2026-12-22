import React from 'react';

interface ToolIconProps {
  name: string;
  size?: number;
}

/**
 * Authentic colorful brand vector icons for the 15 Tools & Stack tiles
 * and project-detail tool chips.
 */
export const ToolBrandIcon: React.FC<ToolIconProps> = ({ name, size = 40 }) => {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (key) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M23.8 6C15.5 6 16.1 9.6 16.1 9.6V13.4H24.1V14.6H12.8C12.8 14.6 7.5 14 7.5 22.3C7.5 30.6 12.1 30.3 12.1 30.3H14.9V26.4C14.9 26.4 14.7 21.8 19.4 21.8H27.3C27.3 21.8 31.7 21.9 31.7 17.6V10.4C31.7 10.4 32.4 6 23.8 6ZM19.5 8.5C20.3 8.5 21 9.2 21 10C21 10.8 20.3 11.5 19.5 11.5C18.7 11.5 18 10.8 18 10C18 9.2 18.7 8.5 19.5 8.5Z"
            fill="#3776AB"
          />
          <path
            d="M24.2 42C32.5 42 31.9 38.4 31.9 38.4V34.6H23.9V33.4H35.2C35.2 33.4 40.5 34 40.5 25.7C40.5 17.4 35.9 17.7 35.9 17.7H33.1V21.6C33.1 21.6 33.3 26.2 28.6 26.2H20.7C20.7 26.2 16.3 26.1 16.3 30.4V37.6C16.3 37.6 15.6 42 24.2 42ZM28.5 39.5C27.7 39.5 27 38.8 27 38C27 37.2 27.7 36.5 28.5 36.5C29.3 36.5 30 37.2 30 38C30 38.8 29.3 39.5 28.5 39.5Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'pytorch':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M34.2 14.5L31.1 17.6C34.9 21.4 34.9 27.6 31.1 31.4C27.3 35.2 21.1 35.2 17.3 31.4C13.5 27.6 13.5 21.4 17.3 17.6L24.2 10.7L24.2 5.2L14.2 15.2C8.7 20.7 8.7 29.6 14.2 35.1C19.7 40.6 28.6 40.6 34.1 35.1C39.6 29.6 39.6 20 34.2 14.5Z"
            fill="#EE4C2C"
          />
          <circle cx="29.4" cy="11.2" r="2.6" fill="#EE4C2C" />
        </svg>
      );

    case 'langchain':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="7" y="16" width="17" height="10" rx="5" stroke="#10B981" strokeWidth="3.4" />
          <rect x="24" y="22" width="17" height="10" rx="5" stroke="#34D399" strokeWidth="3.4" />
          <path d="M18 14C20 9 27 8 31 12" stroke="#6EE7B7" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32.5" cy="13.5" r="2.5" fill="#10B981" />
        </svg>
      );

    case 'chromadb':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 24C8 15.2 15.2 8 24 8V24H8Z" fill="#FACC15" />
          <path d="M24 8C32.8 8 40 15.2 40 24H24V8Z" fill="#3B82F6" />
          <path d="M24 24H40C40 32.8 32.8 40 24 40V24Z" fill="#EF4444" />
          <path d="M8 24H24V40C15.2 40 8 32.8 8 24Z" fill="#22D3EE" />
          <circle cx="24" cy="24" r="6" fill="#0B1325" />
        </svg>
      );

    case 'xgboost':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M11 11L37 37" stroke="#1890FF" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M37 11L11 37" stroke="#22D3EE" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="24" cy="24" r="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M33 9H39V15" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M32.5 11C28.8 8.5 23.6 8.8 20.5 11.4C16.8 9.2 11.4 10.6 9.8 15.2C8.2 19.7 9.6 26.8 13.8 29.8C15.5 31 17.5 30.8 18.8 30.2V34.6C18.8 37.6 21.4 39.5 24.4 39.5C27.2 39.5 29.2 37.8 29.6 35.4L30.2 31.4C34.8 30.5 38.4 26.5 38.5 20.8C38.6 16.4 36.2 13.5 32.5 11Z"
            fill="#336791"
            stroke="#93C5FD"
            strokeWidth="1.8"
          />
          <circle cx="21" cy="18.5" r="2" fill="#FFFFFF" />
          <path d="M24 25C25.6 29.2 28.4 31.8 31.5 31.6" stroke="#E0F2FE" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'supabase':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M26.8 41.2C25.6 42.6 23.3 41.8 23.3 39.9V26.5H38.5C40.5 26.5 41.6 28.8 40.3 30.4L26.8 41.2Z" fill="#3ECF8E" />
          <path d="M21.2 6.8C22.4 5.4 24.7 6.2 24.7 8.1V21.5H9.5C7.5 21.5 6.4 19.2 7.7 17.6L21.2 6.8Z" fill="#24B47E" />
        </svg>
      );

    case 'sql':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="13" rx="14" ry="5.5" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2.4" />
          <path d="M10 13V35C10 38 16.3 40.5 24 40.5C31.7 40.5 38 38 38 35V13" stroke="#38BDF8" strokeWidth="2.4" />
          <path d="M10 21C10 24 16.3 26.5 24 26.5C31.7 26.5 38 24 38 21" stroke="#60A5FA" strokeWidth="2" />
          <path d="M10 28.5C10 31.5 16.3 34 24 34C31.7 34 38 31.5 38 28.5" stroke="#2563EB" strokeWidth="2" />
        </svg>
      );

    case 'powerbi':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="9" y="25" width="7.5" height="15" rx="2" fill="#EAB308" />
          <rect x="20.2" y="17" width="7.5" height="23" rx="2" fill="#F59E0B" />
          <rect x="31.5" y="9" width="7.5" height="31" rx="2" fill="#FDE047" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#009688" />
          <path d="M26 11L15 26H23.5L22 37L33 22H24.5L26 11Z" fill="#FFFFFF" />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
          <ellipse cx="24" cy="24" rx="17" ry="6.8" stroke="#61DAFB" strokeWidth="2.2" />
          <ellipse cx="24" cy="24" rx="17" ry="6.8" transform="rotate(60 24 24)" stroke="#61DAFB" strokeWidth="2.2" />
          <ellipse cx="24" cy="24" rx="17" ry="6.8" transform="rotate(120 24 24)" stroke="#61DAFB" strokeWidth="2.2" />
        </svg>
      );

    case 'nextjs':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M17.5 32.5V16L34.5 36.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30.5 16V26.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="6" fill="#3178C6" />
          <text
            x="24"
            y="32"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="18"
          >
            TS
          </text>
        </svg>
      );

    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="13" y="18" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="19.5" y="18" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="26" y="18" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="19.5" y="12.5" width="5" height="4.5" rx="0.8" fill="#38BDF8" />
          <rect x="26" y="12.5" width="5" height="4.5" rx="0.8" fill="#38BDF8" />
          <path
            d="M8 24.5H36.5C38.5 23.8 40.5 22.2 41 20C42 21.8 42 24.5 40.5 26.2C38.2 33 31.5 36.5 22.8 36.5C13.5 36.5 8 31.6 8 24.5Z"
            fill="#0DB7ED"
          />
          <circle cx="15" cy="28.5" r="1.4" fill="#0B1325" />
        </svg>
      );

    case 'azure':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M21.5 9L9 35H18.5L26 16.8L21.5 9Z" fill="#0078D4" />
          <path d="M26.5 14L39 36.5H17.5L29.5 31.5L23.5 22.5L26.5 14Z" fill="#38BDF8" />
        </svg>
      );

    case 'cloudflareworkers':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M16 14L28 24L16 34L11 29L18 24L11 19L16 14Z" fill="#F97316" />
          <path d="M28 14L38 24L28 34L23 29L29 24L23 19L28 14Z" fill="#FB923C" />
        </svg>
      );

    case 'microsoftexcel':
    case 'excel':
    case 'pivottables':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="6" fill="#166534" stroke="#22C55E" strokeWidth="2" />
          <path d="M17 17L31 31M31 17L17 31" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'dax':
    case 'powerquery':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <path d="M17 17H31M17 24H27M17 31H23" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="31" cy="30" r="3" fill="#22D3EE" />
        </svg>
      );

    case 'starschema':
    case 'datamodeling':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M24 12V36M12 24H36M15 15L33 33M33 15L15 33" stroke="#22D3EE" strokeWidth="2" strokeOpacity="0.65" />
          <rect x="19" y="19" width="10" height="10" rx="2.5" fill="#22D3EE" />
          <circle cx="24" cy="11" r="3" fill="#38BDF8" />
          <circle cx="24" cy="37" r="3" fill="#38BDF8" />
          <circle cx="11" cy="24" r="3" fill="#38BDF8" />
          <circle cx="37" cy="24" r="3" fill="#38BDF8" />
        </svg>
      );

    case 'pandas':
    case 'numpy':
    case 'seaborn':
    case 'jupyter':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="12" y="10" width="5.5" height="28" rx="2.5" fill="#38BDF8" />
          <rect x="21.5" y="16" width="5.5" height="22" rx="2.5" fill="#22D3EE" />
          <rect x="31" y="10" width="5.5" height="28" rx="2.5" fill="#818CF8" />
          <rect x="21.5" y="10" width="5.5" height="4" rx="2" fill="#FACC15" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="9" fill="#1E293B" stroke="#22D3EE" strokeWidth="2" />
          <circle cx="24" cy="24" r="6" fill="#22D3EE" />
        </svg>
      );
  }
};
