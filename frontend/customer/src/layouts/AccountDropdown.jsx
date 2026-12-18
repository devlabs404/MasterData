import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import person from '../assets/bootstrap-icons/person-circle.svg';
import { LogOut, MapPin, Package, UserRound } from 'lucide-react';
import { accountRoute, addressRoute, ordersRoute } from '../routes/route.js';
import { useDismiss } from '../services/use-dismiss.js';
import { useHoverOpen } from '../services/use-hover-open.js';
import { RouteLink } from '../components/common/RouteLink.jsx';

const toPage = { type: 'top', focus: 'heading' };
const shortcuts = [
  { to: accountRoute, label: 'accountMenu.mine', Icon: UserRound },
  { to: addressRoute, label: 'accountMenu.address', Icon: MapPin },
  { to: ordersRoute, label: 'accountMenu.orders', Icon: Package },
];

// The account button of a signed-in customer and the menu that drops from it.
export function AccountDropdown({ customer, navigate, onSignOut }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useDismiss(open, setOpen, rootRef, buttonRef);
  const { press } = useHoverOpen(open, setOpen);

  return <div ref={rootRef} className={open ? 'account-dropdown is-open' : 'account-dropdown'}>
    <button ref={buttonRef} type="button" className="store-action" aria-label={t('header.account')} aria-expanded={open} aria-controls="account-dropdown-panel"
      onClick={press}>
      <img src={person} alt="" width="27" height="27" />
      <span className="header-caption"><span>{t('header.account')}</span><span>{customer?.name || customer?.id || t('accountMenu.mine')}</span></span>
    </button>
    <div id="account-dropdown-panel" className="account-dropdown-panel" hidden={!open}
      // Choosing anything in the menu closes it.
      onClick={(event) => { if (event.target.closest('a, button')) setOpen(false); }}>
      <AccountMenuContent customer={customer} navigate={navigate} onSignOut={onSignOut} />
    </div>
  </div>;
}

export function AccountMenuContent({ customer, navigate, onSignOut, showIcons = true }) {
  const { t } = useTranslation();
  return <>
    <p className="sr-only">
      {customer.name
        ? <><strong>{customer.name}</strong><span>{t('accountMenu.customerId', { id: customer.id })}</span></>
        : <strong>{customer.id}</strong>}
    </p>
    <nav aria-label={t('accountMenu.label')}>
      <ul>
        {shortcuts.map(({ to, label, Icon }) => <li key={label}>
          <RouteLink to={to} navigate={navigate} after={toPage}>
            {showIcons && <Icon aria-hidden="true" />}
            <span>{t(label)}</span>
          </RouteLink>
        </li>)}
      </ul>
    </nav>
    <button type="button" className="account-dropdown-signout" onClick={onSignOut}>
      {showIcons && <LogOut aria-hidden="true" />}{t('accountMenu.signOut')}
    </button>
  </>;
}
