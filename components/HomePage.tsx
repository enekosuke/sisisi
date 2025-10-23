import React, { useState, useEffect, useRef } from 'react';
import type { Page } from '../types';
import { EditIcon, AutoAwesomeIcon, AutoStoriesIcon } from './Icons';

const HomePage: React.FC<{ onNavigateToCreate: () => void; onAuthOpen: (mode: 'login' | 'register') => void; }> = ({ onNavigateToCreate, onAuthOpen }) => {
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([]);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [isCtaVisible, setIsCtaVisible] = useState(false);

  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    style: {
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      animationDelay: `${Math.random() * 25}s`,
      animationDuration: `${Math.random() * 10 + 15}s`,
      '--x-end': `${Math.random() * 200 - 100}px`,
    } as React.CSSProperties,
  }));

  const handleHeroClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const newSpark = { id: Date.now(), x, y };
      setSparks(s => [...s, newSpark]);
      setTimeout(() => {
          setSparks(s => s.filter(spark => spark.id !== newSpark.id));
      }, 500);
      onNavigateToCreate();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setIsCtaVisible(true);
                observer.disconnect();
            }
        },
        { threshold: 0.1 }
    );
    if (ctaRef.current) {
        observer.observe(ctaRef.current);
    }
    return () => {
        if (ctaRef.current) {
            observer.unobserve(ctaRef.current);
        }
    };
  }, []);

  return (
    <main className="flex-1">
      <div className="flex flex-col items-center px-5 py-16 sm:px-8 md:py-24">
        <div className="flex w-full max-w-screen-2xl flex-col gap-16 md:gap-24">
          {/* HeroSection */}
          <section className="w-full relative">
            <div className="p-0 sm:p-4">
              <div 
                className="relative flex min-h-[520px] flex-col items-center justify-center gap-6 rounded-xl bg-cover bg-center bg-no-repeat p-6 text-center shadow-lg overflow-hidden" 
                style={{
                  backgroundImage: `linear-gradient(rgba(33, 26, 17, 0.5) 0%, rgba(33, 26, 17, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCFlmB4bsAzwngqVyMW-kCY_TaGtVE2s4dGnQbufqPbXOQBl6FkpmMC0qXLp-k0ZOfYJD-CDB0sU_RP7XTCzD90B4RjqEJ-YqEcMrWyPFdq566IVBkb9M7i87McrSRxY4HONqh7ANkAWiKbPN2x_5KfQ6PZSXvWGr9s2_YxO-NGgs8KXLLgjR5lj4OjuevPyuf2GMuevaFDanXZcTd_dD4gmKxJDWZhchfnEa1Js8AQYDbhVp97-Lx3qOsgmfbThijHbzmiUW2hqXA")`
                }}
              >
                <div id="particles-container">
                  {particles.map(p => <div key={p.id} className="particle" style={p.style}></div>)}
                </div>
                <div className="flex flex-col gap-4 max-w-prose mx-auto z-10">
                  <h1 className="font-heading text-4xl font-bold text-white md:text-6xl">Transforma tus palabras en sabiduría ancestral.</h1>
                  <p className="font-body text-base text-gray-200 md:text-lg">Escribe una frase, y déjanos convertirla en un refrán con alma, significado y arte.</p>
                </div>
                <button 
                    onClick={handleHeroClick}
                    className="btn btn-hero flex h-12 min-w-[84px] cursor-pointer items-center justify-center px-6 text-base font-bold text-white z-10"
                >
                  <span className="font-ui">Crear mi refrán</span>
                  {sparks.map(spark => (
                      <span key={spark.id} className="ink-spark" style={{ left: spark.x, top: spark.y }} />
                  ))}
                </button>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="flex w-full flex-col gap-6">
            <h2 className="font-heading text-3xl font-bold text-[var(--text-primary)] md:text-4xl text-center">¿Cómo funciona?</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              <div className="how-it-works-card flex flex-1 flex-col gap-3 rounded-xl border border-[var(--border-color)] bg-white/50 p-6 dark:bg-white/5">
                <EditIcon className="how-it-works-icon w-8 h-8 text-[var(--accent-ocre)]"/>
                <div className="flex flex-col gap-1">
                  <h3 className="font-ui text-lg font-bold">Escribe</h3>
                  <p className="font-body text-sm text-[var(--text-primary)]/80">Introduce una frase cotidiana, un pensamiento o una idea que quieras explorar.</p>
                </div>
              </div>
              <div className="how-it-works-card flex flex-1 flex-col gap-3 rounded-xl border border-[var(--border-color)] bg-white/50 p-6 dark:bg-white/5">
                <AutoAwesomeIcon className="how-it-works-icon w-8 h-8 text-[var(--accent-ocre)]"/>
                <div className="flex flex-col gap-1">
                  <h3 className="font-ui text-lg font-bold">Transforma</h3>
                  <p className="font-body text-sm text-[var(--text-primary)]/80">Nuestra IA analiza el significado profundo y genera un refrán original y poético.</p>
                </div>
              </div>
              <div className="how-it-works-card flex flex-1 flex-col gap-3 rounded-xl border border-[var(--border-color)] bg-white/50 p-6 dark:bg-white/5">
                <AutoStoriesIcon className="how-it-works-icon w-8 h-8 text-[var(--accent-ocre)]"/>
                <div className="flex flex-col gap-1">
                  <h3 className="font-ui text-lg font-bold">Descubre</h3>
                  <p className="font-body text-sm text-[var(--text-primary)]/80">Recibe tu refrán único acompañado de una imagen simbólica que representa su esencia.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="flex w-full flex-col gap-6">
            <h2 className="font-heading text-3xl font-bold text-[var(--text-primary)] md:text-4xl text-center">Lo que dicen nuestros sabios</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="testimonial-card group flex flex-1 transform flex-col gap-4 rounded-lg text-center">
                    <div className="testimonial-card-avatar mx-auto h-28 w-28 rounded-full bg-cover bg-center" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDVG6uePa9bCKq7Qkf-UZxogfGUrmHT3LrBJ0Q8DXGI-11x6y-0AOPD9EDIfF9Vcm9D5IhEgpQ7AyG8axi9cHgTC7cCM2q4eB6s8tpMeScV_izn_UeTxGwIw1hOV9aozMz9APFkL5G9fI2nbqqh4468Osv3QAWgvhpzDnMgy9azDqjyRrCQWWoVQXOYHrk0-DYeAElipOlgmlbGGhaLyOKYJD-yUyT0316L8hTIp0-YUh4kSzbyRjNWj-tjtCEqzY5lhT1YJYY8LPE")`}}></div>
                    <div>
                        <p className="font-ui text-base font-medium">Elena, Escritora</p>
                        <p className="font-body text-sm text-[var(--text-primary)]/80">"Una herramienta increíble para la inspiración. Convierte ideas simples en perlas de sabiduría que puedo usar en mis obras."</p>
                    </div>
                </div>
                <div className="testimonial-card group flex flex-1 transform flex-col gap-4 rounded-lg text-center">
                    <div className="testimonial-card-avatar mx-auto h-28 w-28 rounded-full bg-cover bg-center" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDl1RzFSoH1aKeQGEgTLMqDPXB_29Lk0ctlt7oKGvoYEiP7UzZ7emy-ZooqODewbdy0loOLI9d-qUG7ef7-bg1xDszphQlvrqlVGfrGLnjl6b0Tzp1PF_NvTAJJGnTo9yynQRbMQqijWiAYtvKNjCcUPrmtlPd1Zh1zNy--COLTtuvjath4NqjfhnohFhfhjhnMu2lAq2BfYnO9icR9Gdn9jMZpacAGftMFeJ9e_Qa1zuoSozfFV39Kdylx2D5SkV1QtDrS0_D5YWo")`}}></div>
                    <div>
                        <p className="font-ui text-base font-medium">Marco, Filósofo</p>
                        <p className="font-body text-sm text-[var(--text-primary)]/80">"Fascinante ver cómo la tecnología puede interpretar el lenguaje a un nivel tan poético. Me ha dado mucho en qué pensar."</p>
                    </div>
                </div>
                <div className="testimonial-card group flex flex-1 transform flex-col gap-4 rounded-lg text-center">
                    <div className="testimonial-card-avatar mx-auto h-28 w-28 rounded-full bg-cover bg-center" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDI9Kp_9Pa-BKzmdeaYmfdRSrY3FB4fwdAlGVsu_YozAVpWoETFS1q6YI8dqiYw_oe4oBAk013rlSeWUI26nTHrwvyIIMWVniOI-Kg85aVgrTWeQtBquKIh1rgF2b3DqBRK2S1rFsAQ-MVSM_vWwKL5AsnIEyNVxzNDYJPRXcgr1F7wrJEZ5QVO1ksSiaA0IQqMqo4bRXieqI3WVmuo4BYj75c3D5AmsLMfz19FAkLVHAaAdAAntquLf7EYQ-SMAemO1GK8IlgzQrY")`}}></div>
                    <div>
                        <p className="font-ui text-base font-medium">Sofía, Artista</p>
                        <p className="font-body text-sm text-[var(--text-primary)]/80">"Las imágenes que genera la IA son tan evocadoras como los refranes. Una fusión perfecta de arte y palabra."</p>
                    </div>
                </div>
            </div>
          </section>

          {/* Final CTA & Registration Section */}
          <section className="flex w-full flex-col items-center gap-8 rounded-xl bg-[var(--accent-ocre)]/5 p-8 text-center dark:bg-[var(--accent-ocre)]/10 md:p-12">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-3xl font-bold text-[var(--text-primary)] md:text-4xl">¿Listo para descubrir tu refrán?</h2>
              <p className="font-body text-[var(--text-primary)]/80">Crea una cuenta para guardar tus creaciones.</p>
            </div>
            <div className="w-full max-w-sm space-y-4">
                <div 
                    className="space-y-4"
                >
                    <input className="pointer-events-none w-full rounded-lg border-[var(--border-color)] bg-[var(--bg-color)]/50 px-4 py-2 font-body text-sm text-[var(--text-primary)]" disabled placeholder="tu.email@ejemplo.com" type="email"/>
                    <input className="pointer-events-none w-full rounded-lg border-[var(--border-color)] bg-[var(--bg-color)]/50 px-4 py-2 font-body text-sm text-[var(--text-primary)]" disabled placeholder="Contraseña" type="password"/>
                    <button 
                        ref={ctaRef}
                        type="button" 
                        onClick={() => onAuthOpen('register')}
                        className="btn btn-hero flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden px-5 text-base font-bold text-white"
                    >
                        {isCtaVisible ? (
                           <span className="typing-animation"><span>Crear mi cuenta</span></span>
                        ) : (
                           <span className="font-ui">Crear mi cuenta</span>
                        )}
                    </button>
                </div>
                 <button onClick={onNavigateToCreate} className="link-animated-underline font-ui text-sm text-[var(--text-primary)]/80">
                    Continuar sin cuenta
                 </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default HomePage;