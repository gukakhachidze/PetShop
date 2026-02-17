import React from 'react'
import { useSelector } from 'react-redux'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import PetCard from '../components/PetCard.jsx'
import CurrencySelector from '../components/CurrencySelector.jsx'

const SLIDES = [
  {
    pet: { name: 'Rex', type: 'Dog', breed: 'Corgi', image: '🐕', description: 'Rex is a playful Corgi who loves to run and play fetch. He is great with children and other pets.' },
    bg: 'linear-gradient(135deg, #0f3d22 0%, #1a6b35 60%, #22883f 100%)'
  },
  {
    pet: { name: 'Mittens', type: 'Cat', breed: 'British Shorthair', image: '🐱', description: 'Mittens is a gentle and affectionate British Shorthair. She loves to cuddle and play with toys.' },
    bg: 'linear-gradient(135deg, #0a2e1a 0%, #145228 60%, #1a6b35 100%)'
  },
  {
    pet: { name: 'Polly', type: 'Bird', breed: 'Parrot', image: '🦜', description: 'Polly is a colorful and talkative parrot. She can already say a few words and loves to whistle.' },
    bg: 'linear-gradient(135deg, #0f3d22 0%, #0a2e1a 60%, #145228 100%)'
  },
  {
    pet: { name: 'Charlie', type: 'Bird', breed: 'Macaw', image: '🦚', description: 'Charlie is a stunning Macaw with vibrant colors. He can speak many phrases and is very sociable.' },
    bg: 'linear-gradient(135deg, #145228 0%, #22883f 60%, #34a853 100%)'
  },
]

export default function HomePage() {
  const { items: pets, loading } = useSelector(s => s.pets)
  const popularPets = pets.filter(p => p.isPopular).slice(0, 5)

  return (
    <div>
      {/* ═══ HERO SLIDER ═══ */}
      <div style={{ position: 'relative' }}>
        <style>{`
          .hero-swiper .swiper-button-next,
          .hero-swiper .swiper-button-prev {
            color: rgba(255,255,255,0.8);
            background: rgba(10,46,26,0.4);
            width: 44px; height: 44px;
            border-radius: 50%;
            backdrop-filter: blur(8px);
          }
          .hero-swiper .swiper-button-next::after,
          .hero-swiper .swiper-button-prev::after { font-size: 16px; font-weight: 900; }
          .hero-swiper .swiper-pagination-bullet { background: rgba(255,255,255,0.5); opacity: 1; }
          .hero-swiper .swiper-pagination-bullet-active { background: white; }
        `}</style>
        <Swiper
          className="hero-swiper"
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop
          style={{ height: 480 }}
        >
          {SLIDES.map((slide, i) => (
            <SwiperSlide key={i}>
              <div style={{
                height: 480, background: slide.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '0 40px', position: 'relative', overflow: 'hidden'
              }}>
                {/* Background decoration */}
                <div style={{
                  position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)',
                  fontSize: '16rem', opacity: 0.12, userSelect: 'none', lineHeight: 1
                }}>{slide.pet.image}</div>

                <div style={{ maxWidth: 1100, width: '100%', display: 'flex', alignItems: 'center', gap: 48, margin: '0 auto' }}>
                  <div style={{ flex: 1, zIndex: 2 }}>
                    <span style={{
                      display: 'inline-block', background: 'rgba(255,255,255,0.15)',
                      color: 'var(--g100)', fontSize: '0.75rem', fontWeight: 700,
                      padding: '4px 14px', borderRadius: 100, marginBottom: 16,
                      border: '1px solid rgba(255,255,255,0.2)', letterSpacing: 1
                    }}>🐾 Featured Pet</span>
                    <h1 style={{
                      fontFamily: 'Fraunces, serif', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                      fontWeight: 900, color: 'white', lineHeight: 1.1,
                      marginBottom: 12, letterSpacing: -1
                    }}>
                      {slide.pet.name}
                      <span style={{ color: 'var(--g300)', fontStyle: 'italic' }}> — {slide.pet.type}</span>
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 480, marginBottom: 28 }}>
                      {slide.pet.description}
                    </p>
                    <a href="#pets" style={{
                      display: 'inline-block', padding: '13px 28px',
                      background: 'var(--g300)', color: 'var(--g900)',
                      borderRadius: 100, fontWeight: 800, fontSize: '0.95rem',
                      textDecoration: 'none', transition: 'all 0.2s',
                      boxShadow: '0 4px 20px rgba(52,168,83,0.4)'
                    }}
                      onMouseEnter={e => { e.target.style.background = 'white'; e.target.style.transform = 'translateY(-2px)' }}
                      onMouseLeave={e => { e.target.style.background = 'var(--g300)'; e.target.style.transform = 'none' }}
                    >
                      View All Pets →
                    </a>
                  </div>

                  <div style={{ flexShrink: 0, display: 'none' }} className="hero-emoji-right">
                    <span style={{ fontSize: '10rem' }}>{slide.pet.image}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ═══ MAIN CONTENT ═══ */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px 0' }}>

        {/* Currency + Section header */}
        <div id="pets" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 32, flexWrap: 'wrap', gap: 16
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--g500)', letterSpacing: 1, textTransform: 'uppercase' }}>🐾 Browse</span>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '2.2rem', fontWeight: 900, color: 'var(--g900)', letterSpacing: -1, marginTop: 4 }}>
              Our Pets
            </h2>
          </div>
          <CurrencySelector />
        </div>

        {/* Pets Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text3)', fontSize: '1.2rem' }}>🐾 Loading...</div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 24, marginBottom: 80
          }}>
            {pets.map(pet => <PetCard key={pet.id} pet={pet} />)}
          </div>
        )}

        {/* About Section */}
        <section style={{
          background: 'var(--g800)',
          borderRadius: 'var(--r-lg)',
          padding: '56px 48px',
          marginBottom: 60,
          display: 'flex', gap: 60, alignItems: 'center', flexWrap: 'wrap'
        }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--g300)', letterSpacing: 1, textTransform: 'uppercase' }}>🌿 Our Story</span>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '2rem', fontWeight: 900, color: 'white', letterSpacing: -1, margin: '10px 0 16px' }}>About PetShop</h2>
            <p style={{ color: 'rgba(200,240,210,0.75)', fontSize: '1rem', lineHeight: 1.8, marginBottom: 24 }}>
              We're dedicated to connecting loving homes with wonderful pets. Our mission is to ensure every pet finds a caring family.
            </p>
            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
              {[['500+', 'Happy Families'], ['50+', 'Breeds'], ['6+', 'Years']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'Fraunces, serif', fontSize: '2rem', fontWeight: 900, color: 'var(--g300)' }}>{n}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--g500)', fontWeight: 600 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: '6rem', opacity: 0.9 }}>🐶🐱🦜</div>
        </section>
      </div>
    </div>
  )
}
