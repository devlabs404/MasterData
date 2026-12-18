import React from 'react';
import lightLogo from '../../../shared/assets/logo-sropron-light.png';
import darkLogo from '../../../shared/assets/logo-sropron-dark.png';

// Both files are in the page and CSS shows one, so the logo follows the theme button and the system setting.
export function ThemeLogo({ className }) {
  return <>
    <img className={`${className} logo-for-light`} src={lightLogo} alt="SPTC" width="800" height="218" />
    <img className={`${className} logo-for-dark`} src={darkLogo} alt="SPTC" width="800" height="218" />
  </>;
}
