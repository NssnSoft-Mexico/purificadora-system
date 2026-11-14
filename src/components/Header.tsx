import React from 'react';
import { Clock, Droplets, MapPin, Navigation, ShoppingBag } from 'lucide-react';
import { ScreenTab } from '../types/puragota';
import { PuraGotaLogoMark } from './WaterIllustrations';

interface HeaderProps {
  activeScreen: ScreenTab;
  onNavigate: (screen: ScreenTab) => void;
  cartCount: number;
  cartTotalMxn: number;
  onOpenCheckout: () => void;
  hasActiveOrder: boolean;
}

const NAV_ITEMS: { id: ScreenTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: ScreenTab.PEDIR, label: 'Pedir', icon: Droplets },
  { id: ScreenTab.RASTREO, label: 'Rastreo', icon: Navigation },
  { id: ScreenTab.HISTORIAL, label: 'Historial', icon: Clock },
  { id: ScreenTab.DIRECCIONES, label: 'Direcciones', icon: MapPin },
];

export const Header: React.FC<HeaderProps> = ({
  activeScreen,
  onNavigate,
  cartCount,
  cartTotalMxn,
  onOpenCheckout,
  hasActiveOrder,
}) => {
  return (
    <>
      {/* Desktop & Mobile Top Navigation Bar (Strict 3-zone Top Bar Contract) */}
      <header className="sticky top-0 z-30 bg-[#FAF8FF]/90 backdrop-blur-md border-b border-[#06B6D4]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate(ScreenTab.PEDIR)}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-full py-1 pr-2"
          >
            <PuraGotaLogoMark className="w-7 h-7 md:w-8 md:h-8 shrink-0" />
            <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-[#0F172A]">
              PuraGota
            </span>
          </button>

          {/* Zone 2: 4 Clean Single-Line Text Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-md ${
                    isActive
                      ? 'text-[#00687A] font-bold'
                      : 'text-[#3D494C] hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#06B6D4]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center shrink-0">
            {cartCount > 0 ? (
              <button
                type="button"
                onClick={onOpenCheckout}
                className="inline-flex items-center gap-2 px-4 sm:px-5 h-9 md:h-11 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-level-3-cta transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver pedido</span>
                <span className="tabular-nums opacity-95">· ${cartTotalMxn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(hasActiveOrder ? ScreenTab.RASTREO : ScreenTab.PEDIR)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 h-9 md:h-11 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-level-3-cta transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
              >
                <span>{hasActiveOrder ? 'Ver rastreo' : 'Pedir Ahora'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (Thumb Zone) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#06B6D4]/15 pb-safe"
        aria-label="Navegación móvil"
      >
        <div className="grid grid-cols-4 items-center h-14 px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                  isActive ? 'text-[#00687A]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`}
                  aria-hidden="true"
                />
                <span className={`text-[10px] mt-0.5 leading-tight whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
