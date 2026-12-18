import React, { useId, useRef, useState } from 'react';
import globe from '../../assets/bootstrap-icons/globe-americas.svg';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { languages, setLanguage } from '../../i18n/index.js';
import { useDismiss } from '../../services/use-dismiss.js';
import { useHoverOpen } from '../../services/use-hover-open.js';

const names = { th: 'Thai', en: 'English' };

function Flag({ code }) {
  return <svg width="16" height="12" viewBox="0 0 24 18" aria-hidden="true">
    <rect width="24" height="18" fill="#fff" />
    {code === 'th' ? <>
      <path fill="#a51931" d="M0 0h24v3H0zM0 15h24v3H0z" />
      <path fill="#2d2a4a" d="M0 6h24v6H0z" />
    </> : <>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} width="24" height={18 / 13} y={i * 36 / 13} fill="#b22234" />)}
      <rect width="11" height="9.7" fill="#3c3b6e" />
      <path stroke="#fff" strokeDasharray="1 1" d="M1 2h9M2 4h8M1 6h9M2 8h8" />
    </>}
  </svg>;
}

export function DrawerLanguageSwitch() {
  const { t, i18n } = useTranslation();
  const current = languages.includes(i18n.language) ? i18n.language : 'th';
  const detailsRef = useRef(null);
  const summaryRef = useRef(null);

  return <details className="drawer-language" ref={detailsRef}>
    <summary ref={summaryRef} aria-label={`${t('common.language')}: ${names[current]}`}>
      <Flag code={current} />
      <span>{names[current]}</span>
      <span className="drawer-language-indicator" aria-hidden="true"><span>+</span><span>−</span></span>
    </summary>
    {languages.filter((code) => code !== current).map((code) =>
      <button key={code} type="button" lang={code} onClick={() => {
        setLanguage(code);
        detailsRef.current.open = false;
        summaryRef.current?.focus();
      }}>
        <Flag code={code} />
        <span>{names[code]}</span>
      </button>
    )}
  </details>;
}

// Only the footer also opens on hover.
export function LanguageSwitch({ className = '', inFooter = false }) {
  const { t, i18n } = useTranslation();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  useDismiss(open, setOpen, rootRef, buttonRef);
  const { pointAt, pointAway, press } = useHoverOpen(open, setOpen);
  const current = languages.includes(i18n.language) ? i18n.language : 'th';
  const classes = ['language-switch', open && 'is-open', inFooter && 'language-switch-footer', className];

  return <div ref={rootRef} className={classes.filter(Boolean).join(' ')}
    onPointerEnter={inFooter ? pointAt : undefined} onPointerLeave={inFooter ? pointAway : undefined}>
    <button ref={buttonRef} type="button" className="language-switch-button" aria-haspopup="true" aria-expanded={open}
      aria-controls={listId} aria-label={`${t('common.language')}: ${names[current]}`} onClick={press}>
      {!inFooter ? <>
        <img src={globe} alt="" width="24" height="24" />
        <span className="header-caption"><span>{t('common.language')}</span><span>{names[current].toUpperCase()}</span></span>
      </> : <>
        <img src={globe} alt="" width="16" height="16" />
        <span>{names[current].toUpperCase()}</span>
        <ChevronDown className="language-switch-arrow" aria-hidden="true" />
      </>}
    </button>
    {!inFooter ? (open && <div id={listId} className="language-panel">
      <details>
        <summary>
          <Flag code={current} />
          <span>{names[current].toUpperCase()}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </summary>
        {languages.filter(code => code !== current).map(code =>
          <button key={code} type="button" lang={code} onClick={() => {
            setLanguage(code);
            setOpen(false);
            buttonRef.current?.focus();
          }}>
            <Flag code={code} />{names[code].toUpperCase()}
          </button>
        )}
      </details>
    </div>) : <ul id={listId} className="language-switch-list" hidden={!open}>
      {languages.filter((code) => code !== current).map((code) => <li key={code}>
        <button type="button" lang={code}
          onClick={() => {
            setLanguage(code);
            setOpen(false);
            buttonRef.current?.focus();
          }}>
          <Flag code={code} />{names[code]}
        </button>
      </li>)}
    </ul>}
  </div>;
}
