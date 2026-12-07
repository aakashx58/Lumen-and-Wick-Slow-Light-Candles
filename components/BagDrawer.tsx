'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

interface BagDrawerProps {
  open: boolean;
  bag: Record<string, number>;
  onUpdateBag: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
  onClose: () => void;
  onBrowseProducts: () => void;
  sheetUrl: string;
  plateUrl: string;
}

const FREE_SHIPPING_THRESHOLD = 100;

export default function BagDrawer({
  open,
  bag,
  onUpdateBag,
  onRemoveItem,
  onClearBag,
  onClose,
  onBrowseProducts,
  sheetUrl,
  plateUrl,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    orderNumber: string;
    total: number;
    count: number;
    name: string;
  } | null>(null);

  if (!open) return null;

  const bagItems = PRODUCTS.filter((p) => (bag[p.id] || 0) > 0).map((p) => ({
    ...p,
    qty: bag[p.id],
    lineTotal: p.price * bag[p.id],
  }));

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bagItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = bagCount === 0 || freeShipping ? 0 : 12;
  const total = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedSnapshot(null);
    }
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `LW-${Math.floor(1872 + (subtotal % 800))}`;
    setConfirmedSnapshot({
      orderNumber,
      total,
      count: bagCount,
      name: customerName.trim() || 'Guest',
    });
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="bag-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Ritual Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <aside className="bag-drawer" data-lenis-prevent>
        <div className="bag-header">
          <div className="bag-title-group">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <h2 className="bag-title">Ritual Bag</h2>
            <span className="bag-count tabular-nums">({bagCount})</span>
          </div>
          <button
            type="button"
            className="bag-close-btn"
            aria-label="Close bag"
            onClick={handleClose}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {step === 'confirmed' && confirmedSnapshot ? (
          <div className="bag-confirmed">
            <div className="bag-confirmed-icon" aria-hidden="true">
              <Check size={22} strokeWidth={1.6} />
            </div>
            <p className="bag-confirmed-kicker">Order Confirmed · {confirmedSnapshot.orderNumber}</p>
            <h3 className="bag-confirmed-heading">Preparing your slow-light pour</h3>
            <p className="bag-confirmed-copy">
              Thank you, {confirmedSnapshot.name}. Your order of{' '}
              <span className="tabular-nums">{confirmedSnapshot.count}</span>{' '}
              {confirmedSnapshot.count === 1 ? 'edition' : 'editions'} (total{' '}
              <span className="tabular-nums">${confirmedSnapshot.total}</span>) is queued for
              hand-packing in plastic-free linen wrap.
            </p>
            <button
              type="button"
              className="bag-primary-btn"
              onClick={() => {
                setStep('bag');
                setConfirmedSnapshot(null);
                onClose();
              }}
            >
              <span>Return to Stage</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        ) : bagCount === 0 ? (
          <div className="bag-empty">
            <div className="bag-empty-icon" aria-hidden="true">
              <ShoppingBag size={26} strokeWidth={1.3} />
            </div>
            <h3 className="bag-empty-title">Your ritual bag is empty</h3>
            <p className="bag-empty-copy">
              Explore our small-batch botanical beeswax candles and travertine ritual sets.
            </p>
            <button
              type="button"
              className="bag-primary-btn"
              onClick={() => {
                onClose();
                onBrowseProducts();
              }}
            >
              <span>Browse Products</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form className="bag-checkout-form" onSubmit={handlePlaceOrder}>
            <div className="bag-shipping-bar">
              <p className="bag-shipping-text">
                {freeShipping
                  ? 'Complimentary carbon-neutral shipping unlocked'
                  : `Add $${remainingForFree} more for complimentary shipping`}
              </p>
              <div className="bag-progress-track" aria-hidden="true">
                <div className="bag-progress-fill" style={{ width: `${shippingProgress}%` }} />
              </div>
            </div>

            <div className="bag-form-fields">
              <label className="bag-field">
                <span>Full Name</span>
                <input
                  type="text"
                  required
                  placeholder="Clara Vance"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </label>
              <label className="bag-field">
                <span>Email for Dispatch Receipt</span>
                <input
                  type="email"
                  required
                  placeholder="clara@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </label>
              <label className="bag-field">
                <span>Delivery Address</span>
                <input
                  type="text"
                  required
                  placeholder="24 Meadow Lane, Cotswolds"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                />
              </label>
              <label className="bag-field">
                <span>Optional Linen Card Note</span>
                <textarea
                  rows={2}
                  placeholder="For quiet evenings..."
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                />
              </label>
            </div>

            <div className="bag-footer">
              <div className="bag-summary-rows tabular-nums">
                <div className="bag-row">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="bag-row">
                  <span>Carbon-Neutral Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}</span>
                </div>
                <div className="bag-row bag-row-total">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <div className="bag-checkout-actions">
                <button
                  type="button"
                  className="bag-secondary-btn"
                  onClick={() => setStep('bag')}
                >
                  Back to Bag
                </button>
                <button type="submit" className="bag-primary-btn">
                  <span>Confirm Order</span>
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </form>
        ) : (
          <>
            <div className="bag-shipping-bar">
              <p className="bag-shipping-text">
                {freeShipping
                  ? 'Complimentary carbon-neutral shipping unlocked'
                  : `Add $${remainingForFree} more for complimentary shipping`}
              </p>
              <div className="bag-progress-track" aria-hidden="true">
                <div className="bag-progress-fill" style={{ width: `${shippingProgress}%` }} />
              </div>
            </div>

            <div className="bag-items">
              {bagItems.map((item) => (
                <div key={item.id} className="bag-item">
                  <div className="bag-item-thumb cell-box">
                    {item.visual === 'plate' && (
                      <div
                        className="plate-closeup"
                        style={{ backgroundImage: `url("${plateUrl}")` }}
                        role="img"
                        aria-label={item.name}
                      />
                    )}
                    {item.visual === 'match' && (
                      <div
                        className="ph ph-bl"
                        style={{ backgroundImage: `url("${sheetUrl}")` }}
                        role="img"
                        aria-label={item.name}
                      />
                    )}
                    {item.visual === 'tray' && (
                      <div
                        className="ph ph-br"
                        style={{ backgroundImage: `url("${sheetUrl}")` }}
                        role="img"
                        aria-label={item.name}
                      />
                    )}
                  </div>

                  <div className="bag-item-body">
                    <div className="bag-item-top">
                      <div>
                        <span className="bag-item-code">
                          {item.code} · {item.weight}
                        </span>
                        <h3 className="bag-item-name">{item.name}</h3>
                      </div>
                      <button
                        type="button"
                        className="bag-remove-btn"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="bag-item-bottom">
                      <div className="bag-qty-control">
                        <button
                          type="button"
                          className="bag-qty-btn"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => onUpdateBag(item.id, -1)}
                        >
                          <Minus size={13} strokeWidth={1.6} />
                        </button>
                        <span className="bag-qty-num tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          className="bag-qty-btn"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => onUpdateBag(item.id, 1)}
                        >
                          <Plus size={13} strokeWidth={1.6} />
                        </button>
                      </div>
                      <span className="bag-item-price tabular-nums">${item.lineTotal}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bag-footer">
              <div className="bag-summary-rows tabular-nums">
                <div className="bag-row">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="bag-row">
                  <span>Carbon-Neutral Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}</span>
                </div>
                <div className="bag-row bag-row-total">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <button
                type="button"
                className="bag-primary-btn"
                onClick={() => setStep('checkout')}
              >
                <span>Proceed to Order</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
