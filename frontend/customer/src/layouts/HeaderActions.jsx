import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingBag } from 'lucide-react';
import person from '../assets/bootstrap-icons/person-circle.svg';
import { price } from '../../../shared/utils/format.js';
import { cartTotal } from '../store/cart-store.js';
import { LanguageSwitch } from '../components/common/LanguageSwitch.jsx';
import { AccountDropdown } from './AccountDropdown.jsx';
import { CartDropdown } from './CartDropdown.jsx';

// The account and the cart of the signed-in customer.
export function HeaderActions({ account, cart, count, navigate, drawerId, drawerOpen, onOpenAccount }) {
  const { t } = useTranslation();
  const cartLabel = t('header.cartLabel', { count });
  return <div className="store-actions">
    <LanguageSwitch />
    <AccountDropdown customer={account.customer} navigate={navigate} onSignOut={account.signOut} />
    <button type="button" className="store-action mobile-account-action" aria-label={t('header.account')}
      aria-haspopup="dialog" aria-controls={drawerId} aria-expanded={drawerOpen} onClick={onOpenAccount}>
      <img src={person} alt="" width="27" height="27" />
    </button>
    <CartDropdown cart={cart} store={account.store} label={cartLabel} navigate={navigate} onOpen={() => account.store.reload()}>
      <ShoppingBag className="header-cart-icon" size={26} strokeWidth={1.8} aria-hidden="true" />
      {count > 0 && <span className="mobile-cart-count" aria-hidden="true">{count > 99 ? '99+' : count}</span>}
      <span className="header-caption">
        <span>{t('header.yourCart')}</span>
        <span>{price(cartTotal(cart?.items ?? []))}</span>
      </span>
    </CartDropdown>
  </div>;
}
