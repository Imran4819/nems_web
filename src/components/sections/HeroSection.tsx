import React from 'react';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface HeroSectionProps {
  onOpenAdmissionModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAdmissionModal }) => {
  const { t } = useLanguage();

  const stats = [
    { label: t.hero.stats.passRate, value: '100%' },
    { label: t.hero.stats.years, value: '23+' },
    { label: t.hero.stats.students, value: '1,200+' },
    { label: t.hero.stats.faculty, value: '50+' },
    { label: t.hero.stats.scholarship, value: 'Top Ranks' },
  ];

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-navy-dark)',
        marginTop: '-72px',
        paddingBottom: '5.5rem',
        color: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      <div
        className="hero-banner-bg"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(7, 21, 39, 0.92) 0%, rgba(11, 37, 69, 0.80) 55%, rgba(11, 37, 69, 0.58) 100%), url('/assets/images/nems-hero-building.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          paddingTop: 'calc(5.5rem + 72px)',
          paddingBottom: '3.5rem',
        }}
      >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '820px' }}>
          {/* Accent Gold Badge: Allied Education Society */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(10px)',
              padding: '0.45rem 1.1rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(197, 160, 89, 0.4)',
              marginBottom: '1.75rem',
            }}
          >
            <span
              style={{
                width: '3px',
                height: '14px',
                backgroundColor: 'var(--color-gold-base)',
                borderRadius: '2px',
              }}
            />
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-light)',
              }}
            >
              {t.hero.badge}
            </span>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: 'clamp(2.3rem, 4.8vw, 4.1rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#FFFFFF',
              marginBottom: '1.5rem',
              textShadow: '0 2px 10px rgba(0,0,0,0.3)',
            }}
          >
            {t.hero.titleMain}{' '}
            <span style={{ color: 'var(--color-gold-base)', display: 'inline-block' }}>
              {t.hero.titleHighlight}
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: 1.68,
              maxWidth: '740px',
              marginBottom: '2.5rem',
            }}
          >
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-group" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <button
              onClick={onOpenAdmissionModal}
              className="btn btn-primary btn-lg hero-btn"
            >
              <span>{t.hero.btnApply}</span>
              <ArrowRight size={18} />
            </button>

            <a
              href="#about"
              className="btn btn-outline-white btn-lg hero-btn"
            >
              <Compass size={18} />
              <span>{t.hero.btnAbout}</span>
            </a>
          </div>

          {/* Quick Credibility Features */}
          <div className="hero-credibility" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', opacity: 0.95 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
              <ShieldCheck size={18} color="var(--color-gold-base)" />
              <span>{t.hero.badgeSsc}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
              <ShieldCheck size={18} color="var(--color-gold-base)" />
              <span>{t.hero.badgeScholarship}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
              <ShieldCheck size={18} color="var(--color-gold-base)" />
              <span>{t.hero.badgeScout}</span>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Floating Key Metrics Ribbon */}
      <div
        style={{
          marginTop: 0,
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(7, 21, 39, 0.7)',
          backdropFilter: 'blur(10px)',
          padding: '1.5rem 0',
        }}
      >
        <div className="container">
          <div
            className="hero-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '1.25rem',
              textAlign: 'center',
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label} style={{ padding: '0.5rem' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 3.5vw, 2.2rem)',
                    fontWeight: 800,
                    color: 'var(--color-gold-light)',
                    lineHeight: 1,
                    marginBottom: '0.35rem',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.8)', fontWeight: 500 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #home {
            margin-top: -68px !important;
            padding-bottom: 3rem !important;
          }
          .hero-banner-bg {
            padding-top: calc(4rem + 68px) !important;
            padding-bottom: 2.5rem !important;
          }
        }
        @media (max-width: 576px) {
          .hero-cta-group {
            flex-direction: column !important;
          }
          .hero-btn {
            width: 100% !important;
            justify-content: center !important;
          }
          .hero-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.85rem !important;
          }
          .hero-credibility {
            flex-direction: column !important;
            gap: 0.75rem !important;
          }
        }
        @media (max-width: 375px) {
          .hero-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};
