'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Droplets,
  Flame,
  Leaf,
  Minus,
  Plus,
  Recycle,
  ShoppingBag,
  X,
} from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

export type NavSection = 'story' | 'products' | 'sustainability';

interface SectionSheetProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onClose: () => void;
  bag: Record<string, number>;
  onUpdateBag: (id: string, delta: number) => void;
  onOpenBag: () => void;
  sheetUrl: string;
  plateUrl: string;
}

const STORY_CHAPTERS = [
  {
    year: '1872',
    title: 'The First Apothecary Pour',
    location: 'Cotswolds Workshop',
    summary:
      'Founded as a small botanical tallow and beeswax chandlery, Lumen & Wick began with cold-pressed resins, dried citrus peel, and hand-braided cotton wicks.',
    detail:
      'Every batch was poured at dusk in copper kettles to keep volatile botanical oils intact—a temperature discipline we still follow today.',
  },
  {
    year: '1924',
    title: 'Mouth-Blown Amber Vessels',
    location: 'Atelier Glassworks',
    summary:
      'To shield natural essential oils from daylight degradation, our studio adopted thick-walled amber glass apothecary jars.',
    detail:
      'The warm tint softens the flame into an amber halo while allowing each vessel to be cleaned and refilled indefinitely.',
  },
  {
    year: '2026',
    title: 'The Art of Slow Evenings',
    location: 'Modern Ritual House',
    summary:
      'Today each candle is hand-poured in small numbered runs of 250 jars, cured for fourteen days before its linen seal is pressed.',
    detail:
      'Designed to mark the transition from daytime noise to quiet evening presence—slow light with nothing artificial.',
  },
];

const SUSTAINABILITY_PILLARS = [
  {
    id: 'wax',
    label: 'Botanical Wax',
    metric: '100%',
    unit: 'Paraffin-Free',
    icon: Flame,
    headline: 'European rapeseed & ethical apiary beeswax',
    body: 'Zero petroleum paraffin, zero mineral waxes, and zero synthetic burn enhancers. Our botanical blend melts at a lower temperature for a slower, cleaner scent throw.',
  },
  {
    id: 'glass',
    label: 'Refillable Glass',
    metric: '78%',
    unit: 'Recycled Cullet',
    icon: Recycle,
    headline: 'Mouth-blown amber jars built for infinite refills',
    body: 'Every Lumen & Wick vessel is annealed for thermal durability. Drop in a compostable-wrapped wax refill cylinder in seconds instead of discarding glass.',
  },
  {
    id: 'wicks',
    label: 'Cotton Wicks',
    metric: '0 ppm',
    unit: 'Heavy Metals',
    icon: Leaf,
    headline: 'Unbleached braided cotton with paper-core stability',
    body: 'Woven to curl naturally as they burn, keeping the flame centred and virtually soot-free without zinc, lead, or chemical bleaching.',
  },
  {
    id: 'oils',
    label: 'Pure Botanicals',
    metric: '14 Days',
    unit: 'Cold Cure',
    icon: Droplets,
    headline: 'Steam-distilled oils & cold-pressed absolutes',
    body: 'Formulated without phthalates, parabens, or synthetic musks. Each batch cures for two full weeks so fragrance binds naturally to the wax.',
  },
];

export default function SectionSheet({
  activeSection,
  onSelectSection,
  onClose,
  bag,
  onUpdateBag,
  onOpenBag,
  sheetUrl,
  plateUrl,
}: SectionSheetProps) {
  const [storyIdx, setStoryIdx] = useState(0);
  const [productFilter, setProductFilter] = useState<'all' | 'signature' | 'ritual'>('all');
  const [pillarIdx, setPillarIdx] = useState(0);
  const [yearlyJars, setYearlyJars] = useState(4);

  const filteredProducts =
    productFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === productFilter);

  const bagCount = Object.values(bag).reduce((sum, n) => sum + n, 0);
  const bagTotal = PRODUCTS.reduce((sum, p) => sum + (bag[p.id] || 0) * p.price, 0);

  const activeChapter = STORY_CHAPTERS[storyIdx];
  const activePillar = SUSTAINABILITY_PILLARS[pillarIdx];
  const glassSavedKg = (yearlyJars * 0.42).toFixed(1);
  const carbonSavedKg = (yearlyJars * 1.15).toFixed(1);

  return (
    <div
      className="section-sheet"
      data-lenis-prevent
      role="region"
      aria-label={
        activeSection === 'story'
          ? 'Our Story'
          : activeSection === 'products'
            ? 'Products'
            : 'Sustainability'
      }
    >
      {/* Top utility bar inside the cream panel */}
      <div className="sheet-topbar">
        <button type="button" className="sheet-back-btn" onClick={onClose}>
          <ArrowLeft size={15} strokeWidth={1.5} />
          <span>Back to Ritual</span>
        </button>

        <div className="sheet-tabs" role="tablist" aria-label="Brand chapters">
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'story'}
            className={`sheet-tab ${activeSection === 'story' ? 'active' : ''}`}
            onClick={() => onSelectSection('story')}
          >
            Our Story
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'products'}
            className={`sheet-tab ${activeSection === 'products' ? 'active' : ''}`}
            onClick={() => onSelectSection('products')}
          >
            Products
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'sustainability'}
            className={`sheet-tab ${activeSection === 'sustainability' ? 'active' : ''}`}
            onClick={() => onSelectSection('sustainability')}
          >
            Sustainability
          </button>
        </div>

        <button
          type="button"
          className="sheet-close-btn"
          aria-label="Close section"
          onClick={onClose}
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      </div>

      {/* 1. OUR STORY */}
      {activeSection === 'story' && (
        <div className="sheet-body">
          <div className="sheet-header">
            <div>
              <p className="sheet-kicker">Heritage · Est. 1872</p>
              <h2 className="sheet-title">
                <span className="font-thin">OUR </span>
                <span className="font-semibold">STORY</span>
              </h2>
            </div>
            <p className="sheet-lead">
              For over a century and a half, Lumen &amp; Wick has treated candlelight as an
              architectural medium—poured slowly in small batches to anchor quiet evenings.
            </p>
          </div>

          <div className="story-grid">
            <div className="story-timeline">
              <div className="story-steps" role="tablist" aria-label="Heritage timeline">
                {STORY_CHAPTERS.map((chap, idx) => (
                  <button
                    key={chap.year}
                    type="button"
                    role="tab"
                    aria-selected={idx === storyIdx}
                    className={`story-step-btn ${idx === storyIdx ? 'active' : ''}`}
                    onClick={() => setStoryIdx(idx)}
                  >
                    <span className="story-step-year tabular-nums">{chap.year}</span>
                    <span className="story-step-title">{chap.title}</span>
                  </button>
                ))}
              </div>

              <div className="story-detail-card">
                <div className="story-detail-meta">
                  <span className="tabular-nums">{activeChapter.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeChapter.location}</span>
                </div>
                <h3 className="story-detail-heading">{activeChapter.title}</h3>
                <p className="story-detail-text">{activeChapter.summary}</p>
                <p className="story-detail-sub">{activeChapter.detail}</p>
                <div className="story-detail-actions">
                  <button
                    type="button"
                    className="sheet-link-btn"
                    onClick={() => onSelectSection('products')}
                  >
                    <span>Explore Collection</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    className="sheet-link-btn"
                    onClick={() => onSelectSection('sustainability')}
                  >
                    <span>Read Material Charter</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            <div className="story-media-col">
              <div className="story-photo-frame cell-box">
                <div
                  className="ph ph-tl"
                  style={{ backgroundImage: `url("${sheetUrl}")` }}
                  role="img"
                  aria-label="Woman smelling a lit amber candle"
                />
              </div>
              <div className="story-quote-card">
                <p className="story-quote">
                  &ldquo;Light should never hurry a room. When wax, wick, and air are balanced, an
                  hour feels wide enough to rest inside.&rdquo;
                </p>
                <p className="story-quote-attr">Chandlery House Archive · Since 1872</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCTS */}
      {activeSection === 'products' && (
        <div className="sheet-body">
          <div className="sheet-header">
            <div>
              <p className="sheet-kicker">Small-Batch Editions · Hand-Poured</p>
              <h2 className="sheet-title">
                <span className="font-thin">OUR </span>
                <span className="font-semibold">PRODUCTS</span>
              </h2>
            </div>

            <div className="products-controls">
              <div className="filter-group" role="group" aria-label="Filter products">
                <button
                  type="button"
                  className={`filter-btn ${productFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setProductFilter('all')}
                >
                  All Editions
                </button>
                <button
                  type="button"
                  className={`filter-btn ${productFilter === 'signature' ? 'active' : ''}`}
                  onClick={() => setProductFilter('signature')}
                >
                  Signature Jars
                </button>
                <button
                  type="button"
                  className={`filter-btn ${productFilter === 'ritual' ? 'active' : ''}`}
                  onClick={() => setProductFilter('ritual')}
                >
                  Ritual Sets
                </button>
              </div>

              <button
                type="button"
                className="bag-summary-btn tabular-nums"
                aria-live="polite"
                onClick={onOpenBag}
              >
                <ShoppingBag size={14} strokeWidth={1.6} />
                <span>Open Bag: {bagCount}</span>
                {bagCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>${bagTotal}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => {
              const qty = bag[product.id] || 0;
              return (
                <article key={product.id} className="product-item">
                  <div className="product-media cell-box">
                    {product.visual === 'plate' && (
                      <div
                        className="plate-closeup"
                        style={{ backgroundImage: `url("${plateUrl}")` }}
                        role="img"
                        aria-label={product.name}
                      />
                    )}
                    {product.visual === 'match' && (
                      <div
                        className="ph ph-bl"
                        style={{ backgroundImage: `url("${sheetUrl}")` }}
                        role="img"
                        aria-label={product.name}
                      />
                    )}
                    {product.visual === 'tray' && (
                      <div
                        className="ph ph-br"
                        style={{ backgroundImage: `url("${sheetUrl}")` }}
                        role="img"
                        aria-label={product.name}
                      />
                    )}
                  </div>

                  <div className="product-info">
                    <div className="product-meta">
                      <span>{product.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.weight}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.burnTime}</span>
                    </div>
                    <div className="product-title-row">
                      <h3 className="product-name">{product.name}</h3>
                      <span className="product-price tabular-nums">${product.price}</span>
                    </div>
                    <p className="product-notes">{product.notes}</p>

                    <div className="product-actions">
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="product-add-btn"
                          onClick={() => onUpdateBag(product.id, 1)}
                        >
                          <span>Add to Bag</span>
                          <Plus size={14} strokeWidth={1.6} />
                        </button>
                      ) : (
                        <div className="product-added-row">
                          <div className="product-qty-bar">
                            <button
                              type="button"
                              className="qty-btn"
                              aria-label={`Decrease ${product.name} quantity`}
                              onClick={() => onUpdateBag(product.id, -1)}
                            >
                              <Minus size={14} strokeWidth={1.6} />
                            </button>
                            <span className="qty-val tabular-nums">
                              <Check size={13} strokeWidth={1.8} /> {qty} in bag
                            </span>
                            <button
                              type="button"
                              className="qty-btn"
                              aria-label={`Increase ${product.name} quantity`}
                              onClick={() => onUpdateBag(product.id, 1)}
                            >
                              <Plus size={14} strokeWidth={1.6} />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="product-view-bag-btn"
                            onClick={onOpenBag}
                          >
                            View Bag
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. SUSTAINABILITY */}
      {activeSection === 'sustainability' && (
        <div className="sheet-body">
          <div className="sheet-header">
            <div>
              <p className="sheet-kicker">Earth &amp; Craft · Zero Paraffin</p>
              <h2 className="sheet-title">
                <span className="font-thin">SUSTAIN</span>
                <span className="font-semibold">ABILITY</span>
              </h2>
            </div>
            <p className="sheet-lead">
              Every Lumen &amp; Wick vessel is designed for circularity—plant-derived wax refills,
              lead-free cotton wicks, and recycled amber glass built to outlast a single pour.
            </p>
          </div>

          <div className="sustain-grid">
            <div className="sustain-pillars">
              <div className="sustain-tabs" role="tablist" aria-label="Sustainability pillars">
                {SUSTAINABILITY_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === pillarIdx}
                      className={`sustain-pillar-btn ${idx === pillarIdx ? 'active' : ''}`}
                      onClick={() => setPillarIdx(idx)}
                    >
                      <div className="sustain-pillar-top">
                        <Icon size={16} strokeWidth={1.5} />
                        <span className="sustain-metric tabular-nums">{pillar.metric}</span>
                      </div>
                      <span className="sustain-label">{pillar.label}</span>
                      <span className="sustain-unit">{pillar.unit}</span>
                    </button>
                  );
                })}
              </div>

              <div className="sustain-detail-box">
                <p className="sustain-detail-kicker">
                  {activePillar.label} · {activePillar.metric} {activePillar.unit}
                </p>
                <h3 className="sustain-detail-title">{activePillar.headline}</h3>
                <p className="sustain-detail-body">{activePillar.body}</p>
              </div>
            </div>

            <div className="sustain-impact-card">
              <div className="sustain-impact-photo cell-box">
                <div
                  className="ph ph-br"
                  style={{ backgroundImage: `url("${sheetUrl}")` }}
                  role="img"
                  aria-label="Botanical candle tray with natural cinnamon, citrus, and linen"
                />
              </div>

              <div className="sustain-calc">
                <div className="sustain-calc-head">
                  <span className="sustain-calc-label">Annual Refill Impact</span>
                  <span className="sustain-calc-jars tabular-nums">{yearlyJars} candles / year</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={yearlyJars}
                  aria-label="Candles burned per year"
                  onChange={(e) => setYearlyJars(Number(e.target.value))}
                  className="sustain-slider"
                />
                <div className="sustain-calc-stats">
                  <div>
                    <div className="sustain-stat-num tabular-nums">{glassSavedKg} kg</div>
                    <div className="sustain-stat-cap">Virgin glass saved</div>
                  </div>
                  <div>
                    <div className="sustain-stat-num tabular-nums">{carbonSavedKg} kg</div>
                    <div className="sustain-stat-cap">CO₂e avoided via refills</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
