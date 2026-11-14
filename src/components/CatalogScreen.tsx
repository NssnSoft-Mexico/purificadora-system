import React from 'react';
import { ChevronDown, MapPin, Minus, Plus, RotateCcw, Truck } from 'lucide-react';
import {
  ActiveOrder,
  CartEntry,
  DeliveryAddress,
  FilterCategory,
  GarrafonProduct,
  JugReturnMode,
} from '../types/puragota';
import { GarrafonIllustration } from './WaterIllustrations';

interface CatalogScreenProps {
  products: GarrafonProduct[];
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
  cart: CartEntry[];
  onUpdateQuantity: (productId: string, delta: number, defaultMode?: JugReturnMode) => void;
  onChangeReturnMode: (productId: string, mode: JugReturnMode) => void;
  selectedModes: Record<string, JugReturnMode>;
  selectedAddress: DeliveryAddress;
  onOpenAddressSheet: () => void;
  onRepeatLastOrder: () => void;
  activeOrder: ActiveOrder | null;
  onGoToTracker: () => void;
  onOpenCheckout: () => void;
  cartCount: number;
  cartTotalMxn: number;
  walletBalanceMxn: number;
}

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: FilterCategory.TODOS, label: 'Todos' },
  { id: FilterCategory.EXPRESS, label: 'Pedido express' },
  { id: FilterCategory.MARCAS, label: 'Marcas purificadoras' },
  { id: FilterCategory.PROGRAMADO, label: 'Horario programado' },
];

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  products,
  activeFilter,
  onFilterChange,
  cart,
  onUpdateQuantity,
  onChangeReturnMode,
  selectedModes,
  selectedAddress,
  onOpenAddressSheet,
  onRepeatLastOrder,
  activeOrder,
  onGoToTracker,
  onOpenCheckout,
  cartCount,
  cartTotalMxn,
  walletBalanceMxn,
}) => {
  const filteredProducts =
    activeFilter === FilterCategory.TODOS
      ? products
      : products.filter((p) => p.categories.includes(activeFilter));

  const getCartQty = (productId: string) =>
    cart.find((item) => item.productId === productId)?.quantity ?? 0;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero & Quick Utility Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Greeting + Address Card */}
        <div className="lg:col-span-8 bg-white rounded-[32px] p-5 sm:p-7 shadow-level-1 border border-[#E0F2FE] flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onOpenAddressSheet}
              className="group inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2 rounded-full bg-[#ECFEFF] hover:bg-[#CFFAFE] border border-[#06B6D4]/30 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              <MapPin className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold text-[#0284C7] truncate max-w-[200px] sm:max-w-[300px]">
                {selectedAddress.label} · {selectedAddress.street}
              </span>
              <ChevronDown className="w-4 h-4 text-[#0284C7] shrink-0 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </button>

            <span className="text-xs sm:text-sm font-medium text-[#3D494C]">
              Entrega promedio 22 min · CDMX
            </span>
          </div>

          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-[32px] leading-[38px] sm:text-[40px] sm:leading-[48px] font-extrabold text-[#0F172A] [text-wrap:balance]">
              Agua pura en tu puerta sin cargar un solo kilo
            </h1>
            <p className="text-sm sm:text-base text-[#3D494C] leading-relaxed">
              Elige tus garrafones de 20 litros, intercambia tus envases vacíos y sigue al repartidor en vivo hasta tu timbre.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onRepeatLastOrder}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#ECFEFF] hover:bg-[#CFFAFE] border border-[#06B6D4] text-[#0284C7] text-sm font-bold transition-colors active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Repetir último pedido</span>
            </button>

            {activeOrder && (
              <button
                type="button"
                onClick={onGoToTracker}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-[#FFF7ED] hover:bg-[#FFEDD5] border border-[#F97316]/35 text-[#9D4300] text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <Truck className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                <span>Pedido en camino · {activeOrder.etaMinutes} min</span>
              </button>
            )}
          </div>
        </div>

        {/* Tertiary Balance & Hydration Summary Card */}
        <div className="lg:col-span-4 bg-[#ECFEFF] rounded-[32px] p-5 sm:p-7 border border-[#06B6D4]/25 flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#0284C7]">Saldo PuraGota disponible</p>
            <p className="font-display text-[32px] leading-[38px] font-extrabold text-[#004063] tabular-nums">
              ${walletBalanceMxn} MXN
            </p>
            <p className="text-sm text-[#004E5C]">
              Ahorras $6 MXN por garrafón al pagar con saldo recargado.
            </p>
          </div>

          <div className="pt-3 border-t border-[#06B6D4]/20 flex items-center justify-between text-sm">
            <div>
              <p className="text-xs text-[#004E5C]">Envases en comodato</p>
              <p className="font-display text-lg font-bold text-[#0F172A] tabular-nums">3 activos</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#004E5C]">Envío express</p>
              <p className="font-display text-lg font-bold text-[#00687A]">Sin costo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Chips Row */}
      <section aria-label="Filtros de catálogo" className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {FILTER_OPTIONS.map((chip) => {
          const isSelected = activeFilter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => onFilterChange(chip.id)}
              className={`min-h-[44px] px-5 rounded-full text-sm font-bold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                isSelected
                  ? 'bg-[#06B6D4] text-white shadow-level-3-cyan'
                  : 'bg-[#F1F5F9] text-[#3D494C] hover:bg-[#E2E8F0] border border-[#CBD5E1]/60'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </section>

      {/* 20L Garrafón Product Grid */}
      <section aria-label="Catálogo de garrafones">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProducts.map((product) => {
            const currentMode = selectedModes[product.id] ?? JugReturnMode.RETORNO;
            const qty = getCartQty(product.id);
            const activePrice =
              currentMode === JugReturnMode.RETORNO
                ? product.priceRefillMxn
                : product.priceNewJugMxn;

            const isNewJugOnly = product.id === 'garrafon-nuevo-bpa-20l';

            return (
              <article
                key={product.id}
                className={`bg-white rounded-[32px] p-5 sm:p-6 transition-all flex flex-col justify-between gap-4 ${
                  qty > 0
                    ? 'shadow-level-2 border-2 border-[#06B6D4]'
                    : 'shadow-level-1 border border-[#E0F2FE] hover:border-[#06B6D4]/50'
                }`}
              >
                <div>
                  {/* Quiet 1-line unboxed metadata */}
                  <p className="text-xs font-medium text-[#3D494C] truncate">
                    {product.brand} · {product.volumeLabel} · ~{product.etaMinutes} min
                  </p>

                  {/* Illustration with cyan halo */}
                  <div className="my-4 h-36 rounded-[24px] bg-[#ECFEFF] flex items-center justify-center relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="w-28 h-28 rounded-full bg-[#CFFAFE] opacity-85"
                    />
                    <GarrafonIllustration
                      variant={product.illustrationVariant}
                      className="w-32 h-32 absolute"
                    />
                  </div>

                  {/* Interactive mode selector: Con envase de retorno vs Líquido únicamente / Envase nuevo */}
                  {!isNewJugOnly && (
                    <div
                      className="mb-3 p-1 rounded-full bg-[#F1F5F9] grid grid-cols-2 gap-1"
                      role="group"
                      aria-label={`Modalidad para ${product.name}`}
                    >
                      <button
                        type="button"
                        onClick={() => onChangeReturnMode(product.id, JugReturnMode.RETORNO)}
                        className={`min-h-[36px] px-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                          currentMode === JugReturnMode.RETORNO
                            ? 'bg-white text-[#00687A] shadow-sm'
                            : 'text-[#3D494C] hover:text-[#0F172A]'
                        }`}
                      >
                        Con envase de retorno
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeReturnMode(product.id, JugReturnMode.LIQUIDO)}
                        className={`min-h-[36px] px-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                          currentMode === JugReturnMode.LIQUIDO
                            ? 'bg-white text-[#0284C7] shadow-sm'
                            : 'text-[#3D494C] hover:text-[#0F172A]'
                        }`}
                      >
                        Sin envase (+envase)
                      </button>
                    </div>
                  )}

                  <h2 className="font-display text-[22px] leading-[28px] font-bold text-[#0F172A]">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#0284C7]">
                    {product.processLabel}
                  </p>
                  <p className="mt-2 text-sm text-[#3D494C] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Price + One-handed Pill Stepper */}
                <div className="pt-3 border-t border-[#E0F2FE] flex items-center justify-between gap-3">
                  <div>
                    <span className="font-display text-[26px] leading-[32px] font-bold text-[#0F172A] tabular-nums">
                      ${activePrice}
                    </span>
                    <span className="ml-1 text-xs font-bold text-[#3D494C]">MXN</span>
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, 1, currentMode)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[#ECFEFF] hover:bg-[#06B6D4] text-[#00687A] hover:text-white border border-[#06B6D4]/40 text-sm font-bold transition-colors active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Agregar</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#ECFEFF] border border-[#06B6D4]">
                      <button
                        type="button"
                        aria-label={`Quitar uno de ${product.name}`}
                        onClick={() => onUpdateQuantity(product.id, -1, currentMode)}
                        className="w-10 h-10 rounded-full bg-white hover:bg-[#CFFAFE] text-[#0284C7] flex items-center justify-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                      >
                        <Minus className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                      </button>
                      <span className="font-display text-[20px] font-bold text-[#0F172A] w-8 text-center tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Sumar uno de ${product.name}`}
                        onClick={() => onUpdateQuantity(product.id, 1, currentMode)}
                        className="w-10 h-10 rounded-full bg-[#06B6D4] hover:bg-[#0891B2] text-white flex items-center justify-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Floating Bottom Orange CTA (Thumb Zone on Mobile & Desktop summary bar when items > 0) */}
      {cartCount > 0 && (
        <div className="fixed bottom-16 md:bottom-6 left-0 right-0 z-30 px-4 pointer-events-none">
          <div className="max-w-xl mx-auto pointer-events-auto">
            <button
              type="button"
              onClick={onOpenCheckout}
              className="w-full min-h-[54px] px-6 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-between gap-4 shadow-level-3-cta transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              <span className="text-sm sm:text-base font-bold whitespace-nowrap">
                Pedir Ahora · {cartCount} {cartCount === 1 ? 'garrafón' : 'garrafones'}
              </span>
              <span className="font-display text-lg sm:text-xl font-extrabold tabular-nums whitespace-nowrap">
                ${cartTotalMxn} MXN →
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
