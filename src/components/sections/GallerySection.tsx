import React, { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/schoolData';
import { SectionHeader } from '../common/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const allCategories = [
    { id: 'All', label: t.gallery.filters.all },
    { id: 'Batches', label: t.gallery.filters.Batches },
    { id: 'Events', label: t.gallery.filters.Events },
    { id: 'National', label: t.gallery.filters.National },
    { id: 'RepublicDay', label: t.gallery.filters.RepublicDay },
    { id: 'IndependenceDay', label: t.gallery.filters.IndependenceDay },
    { id: 'Campus', label: t.gallery.filters.Campus },
    { id: 'Sports', label: t.gallery.filters.Sports },
  ];

  const localizedGallery = GALLERY_ITEMS.map((original) => {
    const localized = t.gallery.items.find((item) => item.id === original.id);
    return {
      ...original,
      title: localized?.title || original.title,
      caption: localized?.caption || original.caption,
    };
  });

  const matchesCategory = (catId: string, itemCategory: string) => {
    if (catId === 'All') return true;
    if (catId === 'National') {
      return (
        itemCategory === 'National' ||
        itemCategory === 'RepublicDay' ||
        itemCategory === 'IndependenceDay'
      );
    }
    return itemCategory === catId;
  };

  const categories = allCategories.filter(
    (cat) => cat.id === 'All' || localizedGallery.some((item) => matchesCategory(cat.id, item.category))
  );

  const filteredItems = localizedGallery.filter((item) =>
    matchesCategory(activeCategory, item.category)
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          highlightWord={t.gallery.highlightWord}
          description={t.gallery.description}
        />

        {/* Filter Pills */}
        {categories.length > 2 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                style={{
                  padding: '0.55rem 1.3rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: activeCategory === cat.id ? 'var(--color-navy-base)' : '#FFFFFF',
                  color: activeCategory === cat.id ? '#FFFFFF' : 'var(--color-text-body)',
                  border: activeCategory === cat.id ? '1px solid var(--color-navy-base)' : '1px solid var(--color-border-subtle)',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Gallery Grid */}
        <div className="grid-3">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="card"
              onClick={() => setLightboxIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              style={{
                padding: 0,
                overflow: 'hidden',
                position: 'relative',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(7, 21, 39, 0.88) 0%, rgba(7, 21, 39, 0.15) 45%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '0.85rem',
                    left: '0.85rem',
                    right: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pointerEvents: 'none',
                  }}
                >
                  <span className="badge badge-gold-dark" style={{ background: 'rgba(7, 21, 39, 0.78)', color: '#FFFFFF' }}>
                    {(t.gallery.filters as Record<string, string>)[item.category] || item.category}
                    {item.year ? ` · ${item.year}` : ''}
                  </span>
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'rgba(7, 21, 39, 0.65)',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-hidden="true"
                  >
                    <ZoomIn size={14} />
                  </span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    bottom: '0.9rem',
                    left: '1.15rem',
                    right: '1.15rem',
                    color: '#FFFFFF',
                    pointerEvents: 'none',
                  }}
                >
                  <h3 style={{ fontSize: '1.08rem', color: '#FFFFFF', margin: 0, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Camera size={16} color="var(--color-gold-base)" />
                    <span>{item.title}</span>
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.88)', margin: '4px 0 0 0', lineHeight: '1.35' }}>
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(7, 21, 39, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
            aria-label="Close image preview"
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={22} />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
                }}
                aria-label="Previous image"
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                }}
                aria-label="Next image"
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '980px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title}
              style={{
                maxWidth: '100%',
                maxHeight: '78vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              }}
            />
            <div style={{ textAlign: 'center', color: '#FFFFFF', maxWidth: '720px' }}>
              <h3 style={{ color: '#FFFFFF', fontSize: '1.2rem', margin: 0 }}>
                {activeLightboxItem.title}
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.9rem', margin: '0.3rem 0 0 0' }}>
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
