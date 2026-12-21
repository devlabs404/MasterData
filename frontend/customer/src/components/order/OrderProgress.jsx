import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import placedImage from '../../assets/order-step-placed.svg';
import workingImage from '../../assets/order-step-working.svg';
import processingImage from '../../assets/order-step-processing.svg';
import shippingImage from '../../assets/order-step-shipping.svg';
import deliveredImage from '../../assets/order-step-delivered.svg';
import failedImage from '../../assets/order-step-failed.svg';
import { orderGroup } from '../../utils/order-format.js';

// The first step is the order itself. Delivery steps follow the latest tracking record.
export function OrderProgress({ order }) {
  const { t } = useTranslation();
  const group = orderGroup(order);
  if (group === 'cancelled') return <p className="order-progress-cancelled" role="status">{t('orderProgress.cancelled')}</p>;
  const tracking = order.fulfillment?.tracking;
  const status = tracking?.status ?? '1';
  const activeIndex = ({ '1': 1, '5': 2, '2': 3, '3': 4, '4': 4 })[status] ?? 1;
  const unknown = !['1', '5', '2', '3', '4'].includes(status);
  const steps = [
    { label: t('orderProgress.placed'), image: placedImage },
    { label: unknown ? tracking?.name || t('orderProgress.unavailable') : t('orderProgress.waiting'), image: workingImage },
    { label: t('orderProgress.working'), image: processingImage },
    { label: t('orderProgress.shipping'), image: shippingImage },
    { label: status === '4' ? t('orderProgress.failed') : t('orderProgress.delivered'), image: status === '4' ? failedImage : deliveredImage },
  ].map((step, index) => ({ ...step, state: index < activeIndex || (index === 4 && status === '3')
    ? 'done' : index === activeIndex ? (status === '4' ? 'failed' : 'current') : 'todo' }));
  return <ol className="order-progress" aria-label={t('orderProgress.label')}>
    {steps.map((step, index) => <li key={index} className="order-progress-step" data-state={step.state} aria-current={step.state === 'current' || step.state === 'failed' ? 'step' : undefined}>
      <span className="order-progress-dot" aria-hidden="true"><img src={step.image} alt="" width="64" height="64" />{step.state === 'done' && <Check />}</span>
      <span className="order-progress-text"><strong>{step.label}</strong></span>
    </li>)}
  </ol>;
}
