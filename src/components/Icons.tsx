import React from 'react';

/**
 * KempiZzz Iconography System
 * Styled following the Flaticon UIcons (Regular Rounded) visual language.
 *
 * Characteristics:
 * - 24x24 optical grid alignment
 * - Smooth rounded joints and caps (strokeLinecap="round", strokeLinejoin="round")
 * - Rounded vertices for tactile physical affordance (play triangles, slider knobs, trash lids)
 * - Zero AI-slop / No decorative sparkles or generic AI clichés
 */

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export const IconUpload: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded upload tray */}
    <path d="M4 16v1.5A3.5 3.5 0 0 0 7.5 21h9a3.5 3.5 0 0 0 3.5-3.5V16" />
    {/* Smooth upward arrow */}
    <path d="m7.5 8.5 4.5-5 4.5 5" />
    <path d="M12 3.5V15" />
  </svg>
);

export const IconSliders: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon settings-sliders with circular tactile adjustment knobs */}
    <line x1="4.5" y1="2.5" x2="4.5" y2="6.5" />
    <line x1="4.5" y1="11.5" x2="4.5" y2="21.5" />
    <circle cx="4.5" cy="9" r="2.5" />

    <line x1="12" y1="2.5" x2="12" y2="12.5" />
    <line x1="12" y1="17.5" x2="12" y2="21.5" />
    <circle cx="12" cy="15" r="2.5" />

    <line x1="19.5" y1="2.5" x2="19.5" y2="4.5" />
    <line x1="19.5" y1="9.5" x2="19.5" y2="21.5" />
    <circle cx="19.5" cy="7" r="2.5" />
  </svg>
);

export const IconDownload: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded download tray */}
    <path d="M4 16v1.5A3.5 3.5 0 0 0 7.5 21h9a3.5 3.5 0 0 0 3.5-3.5V16" />
    {/* Smooth downward arrow */}
    <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
    <path d="M12 15V3" />
  </svg>
);

export const IconPlay: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded play triangle with smooth curved vertices */}
    <path d="M7 4.8a1.5 1.5 0 0 1 2.25-1.3l10 5.8a1.5 1.5 0 0 1 0 2.6l-10 5.8A1.5 1.5 0 0 1 7 16.4V4.8z" />
  </svg>
);

export const IconSun: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded sun with 8 radial rays */}
    <circle cx="12" cy="12" r="4.25" />
    <line x1="12" y1="2" x2="12" y2="4.5" />
    <line x1="12" y1="19.5" x2="12" y2="22" />
    <line x1="2" y1="12" x2="4.5" y2="12" />
    <line x1="19.5" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="4.93" x2="6.7" y2="6.7" />
    <line x1="17.3" y1="17.3" x2="19.07" y2="19.07" />
    <line x1="4.93" y1="19.07" x2="6.7" y2="17.3" />
    <line x1="17.3" y1="6.7" x2="19.07" y2="4.93" />
  </svg>
);

export const IconMoon: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded crescent moon */}
    <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 2,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded checkmark */}
    <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
  </svg>
);

export const IconX: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 2,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded cross */}
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const IconTrash: React.FC<IconProps> = ({
  size = 18,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded trash can with top handle, rim, and rib lines */}
    <path d="M9 4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6H9z" />
    <line x1="3.5" y1="6" x2="20.5" y2="6" />
    <path d="M5.5 6l1.2 13.2A2.5 2.5 0 0 0 9.2 21h5.6a2.5 2.5 0 0 0 2.5-1.8L18.5 6" />
    <line x1="10" y1="10.5" x2="10" y2="16.5" />
    <line x1="14" y1="10.5" x2="14" y2="16.5" />
  </svg>
);

export const IconEye: React.FC<IconProps> = ({
  size = 18,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded eye with organic curves & pupil */}
    <path d="M2.5 12c2.5-5.5 5.8-7.5 9.5-7.5s7 2 9.5 7.5c-2.5 5.5-5.8 7.5-9.5 7.5s-7-2-9.5-7.5z" />
    <circle cx="12" cy="12" r="3.25" />
  </svg>
);

export const IconRotateCcw: React.FC<IconProps> = ({
  size = 18,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded refresh / rotate-left with dynamic arc */}
    <path d="M3.2 11.5A8.5 8.5 0 1 1 4 16.5" />
    <path d="M3 4.5v7h7" />
  </svg>
);

export const IconShield: React.FC<IconProps> = ({
  size = 16,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded shield badge */}
    <path d="M12 2.5 4.5 5.5v5.5c0 5.2 3.2 9.8 7.5 11 4.3-1.2 7.5-5.8 7.5-11V5.5z" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({
  size = 16,
  className = '',
  strokeWidth = 2,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded arrow right */}
    <line x1="4.5" y1="12" x2="19.5" y2="12" />
    <polyline points="13.5 6 19.5 12 13.5 18" />
  </svg>
);

export const IconFileImage: React.FC<IconProps> = ({
  size = 20,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded file-picture */}
    <path d="M14 2.5H6.5a2.5 2.5 0 0 0-2.5 2.5v14a2.5 2.5 0 0 0 2.5 2.5h11a2.5 2.5 0 0 0 2.5-2.5V8z" />
    <polyline points="14 2.5 14 8 19.5 8" />
    <circle cx="9" cy="13" r="1.5" />
    <path d="m19 17.5-3.5-3.5-3 3-1.5-1.5-4 4" />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({
  size = 16,
  className = '',
  strokeWidth = 1.75,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Flaticon regular-rounded search magnifying glass */}
    <circle cx="10.5" cy="10.5" r="7" />
    <line x1="15.5" y1="15.5" x2="21" y2="21" />
  </svg>
);
