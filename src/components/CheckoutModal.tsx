import React, { useState } from 'react';
import { Check, MapPin, Navigation, X } from 'lucide-react';
import {
  CartEntry,
  DeliveryAddress,
  GarrafonProduct,
  JugReturnMode,
  PaymentMethod,
} from '../types/puragota';
import { SCHEDULE_WINDOWS } from '../data/mockData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  products: GarrafonProduct[];
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  onUseCurrentLocation: () => void;
  walletBalanceMxn: number;
  onConfirmOrder: (payload: {
    scheduledWindow: string;
    paymentMethod: PaymentMethod;
    notes: string;
  }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  products,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onUseCurrentLocation,
  walletBalanceMxn,
  onConfirmOrder,
}) => {
  const [deliveryMode, setDeliveryMode] = useState<'express' | 'programado'>('express');
  const [selectedWindow, setSelectedWindow] = useState(SCHEDULE_WINDOWS[0]);
  const [emptyJugsReady, setEmptyJugsReady] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.SALDO);
  const [deliveryNotes, setDeliveryNotes] = useState('');

  if (!isOpen) return null;

  const lineItems = cart
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      if (!product) return null;
      const unitPrice =
        entry.returnMode === JugReturnMode.RETORNO
          ? product.priceRefillMxn
          : product.priceNewJugMxn;
      return {
        ...entry,
        product,
        unitPrice,
        subtotal: unitPrice * entry.quantity,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const totalJugs = lineItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalMxn = lineItems.reduce((sum, i) => sum + i.subtotal, 0);
  const walletDiscount = paymentMethod === PaymentMethod.SALDO ? totalJugs * 6 : 0;
  const totalMxn = Math.max(0, subtotalMxn - walletDiscount);
  const hasReturnJugs = lineItems.some((i) => i.returnMode === JugReturnMode.RETORNO);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmOrder({
      scheduledWindow:
        deliveryMode === 'express' ? 'Entrega Express · 20-30 min' : selectedWindow,
      paymentMethod,
      notes: deliveryNotes,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0F172A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
    >
      <div className="w-full md:max-w-2xl max-h-[92vh] bg-[#FAF8FF] rounded-t-[48px] md:rounded-[40px] shadow-level-2 flex flex-col overflow-hidden">
        {/* Grab handle on mobile */}
        <div className="pt-3 pb-1 flex justify-center md:hidden">
          <div className="w-12 h-1.5 rounded-full bg-[#CBD5E1]" />
        </div>

        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-[#06B6D4]/15 bg-white">
          <div>
            <h2 id="checkout-title" className="font-display text-2xl font-bold text-[#0F172A]">
              Confirmar tu pedido
            </h2>
            <p className="text-xs font-medium text-[#3D494C]">
              {totalJugs} {totalJugs === 1 ? 'garrafón' : 'garrafones'} · Envío sin costo
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar resumen de pedido"
            className="w-11 h-11 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {/* 1. Dirección de entrega (Circular Pure Radios) */}
          <fieldset className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <legend className="font-display text-lg font-bold text-[#0F172A]">
                1. ¿A dónde enviamos?
              </legend>
              <button
                type="button"
                onClick={onUseCurrentLocation}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:text-[#00687A] min-h-[36px] px-2 rounded-full"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Usar mi ubicación actual</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {addresses.map((addr) => {
                const isSelected = addr.id === selectedAddressId;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => onSelectAddress(addr.id)}
                    className={`w-full text-left p-4 rounded-[24px] bg-white flex items-center gap-3.5 transition-all ${
                      isSelected
                        ? 'border-2 border-[#06B6D4] shadow-level-1'
                        : 'border border-[#CBD5E1]/70 hover:border-[#06B6D4]/50'
                    }`}
                  >
                    {/* Circular pure radio with cyan droplet center */}
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#06B6D4]' : 'border-[#CBD5E1]'
                      }`}
                    >
                      {isSelected && <span className="w-3 h-3 rounded-full bg-[#06B6D4]" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm text-[#0F172A]">{addr.label}</p>
                      <p className="text-xs text-[#3D494C] truncate">
                        {addr.street} · {addr.neighborhood}
                      </p>
                    </div>
                    <MapPin className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {/* Capsule Delivery Notes Input */}
            <div>
              <label htmlFor="delivery-notes" className="sr-only">
                Indicaciones para el repartidor
              </label>
              <input
                id="delivery-notes"
                type="text"
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                placeholder="Indicaciones (ej. Dejar en caseta, tocar timbre 4B)"
                className="w-full h-[52px] px-5 rounded-full bg-white border-[1.5px] border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:outline-none focus:border-[#06B6D4] focus:ring-[3px] focus:ring-[#CFFAFE]"
              />
            </div>
          </fieldset>

          {/* 2. Horario de entrega */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              2. Horario de entrega
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeliveryMode('express')}
                className={`min-h-[48px] px-4 rounded-full text-sm font-bold transition-colors ${
                  deliveryMode === 'express'
                    ? 'bg-[#06B6D4] text-white shadow-level-3-cyan'
                    : 'bg-white text-[#3D494C] border border-[#CBD5E1]'
                }`}
              >
                Express (20–30 min)
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode('programado')}
                className={`min-h-[48px] px-4 rounded-full text-sm font-bold transition-colors ${
                  deliveryMode === 'programado'
                    ? 'bg-[#06B6D4] text-white shadow-level-3-cyan'
                    : 'bg-white text-[#3D494C] border border-[#CBD5E1]'
                }`}
              >
                Horario programado
              </button>
            </div>

            {deliveryMode === 'programado' && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {SCHEDULE_WINDOWS.map((win) => (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setSelectedWindow(win)}
                    className={`min-h-[44px] px-3 rounded-2xl text-xs font-bold transition-colors ${
                      selectedWindow === win
                        ? 'bg-[#ECFEFF] border-2 border-[#06B6D4] text-[#00687A]'
                        : 'bg-white border border-[#CBD5E1] text-[#3D494C]'
                    }`}
                  >
                    {win}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 3. Verificación de envase vacío (8px rounded cyan checkbox) */}
          {hasReturnJugs && (
            <button
              type="button"
              onClick={() => setEmptyJugsReady((prev) => !prev)}
              className="w-full p-4 rounded-[24px] bg-[#ECFEFF] border border-[#06B6D4]/30 flex items-center gap-3.5 text-left"
            >
              <span
                className={`w-6 h-6 rounded-[8px] flex items-center justify-center shrink-0 transition-colors ${
                  emptyJugsReady
                    ? 'bg-[#06B6D4] text-white'
                    : 'bg-white border-2 border-[#CBD5E1]'
                }`}
              >
                {emptyJugsReady && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
              </span>
              <span className="text-sm font-medium text-[#004E5C]">
                Tengo mis garrafones vacíos listos para entregar al repartidor
              </span>
            </button>
          )}

          {/* 4. Método de pago */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              3. Forma de pago
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: PaymentMethod.SALDO,
                  label: 'Saldo PuraGota',
                  sub: `$${walletBalanceMxn} MXN · -$6/garrafón`,
                },
                {
                  id: PaymentMethod.TARJETA,
                  label: 'Tarjeta ••4821',
                  sub: 'Cargo automático',
                },
                {
                  id: PaymentMethod.EFECTIVO,
                  label: 'Efectivo',
                  sub: 'Paga al recibir',
                },
              ].map((opt) => {
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-3.5 rounded-[22px] text-left transition-all ${
                      active
                        ? 'bg-[#ECFEFF] border-2 border-[#06B6D4]'
                        : 'bg-white border border-[#CBD5E1]'
                    }`}
                  >
                    <p className="text-sm font-bold text-[#0F172A]">{opt.label}</p>
                    <p className="text-xs text-[#3D494C] mt-0.5 tabular-nums">{opt.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Resumen de importes */}
          <div className="bg-white rounded-[24px] p-4 border border-[#E0F2FE] space-y-2 text-sm">
            {lineItems.map((item) => (
              <div key={`${item.productId}-${item.returnMode}`} className="flex justify-between gap-3">
                <span className="text-[#3D494C]">
                  {item.quantity} × {item.product.name}
                </span>
                <span className="font-bold text-[#0F172A] tabular-nums">
                  ${item.subtotal} MXN
                </span>
              </div>
            ))}
            {walletDiscount > 0 && (
              <div className="flex justify-between gap-3 text-[#00687A] font-bold">
                <span>Descuento Saldo PuraGota</span>
                <span className="tabular-nums">-${walletDiscount} MXN</span>
              </div>
            )}
            <div className="pt-2 border-t border-[#E0F2FE] flex justify-between items-baseline">
              <span className="font-bold text-[#0F172A]">Total a pagar</span>
              <span className="font-display text-2xl font-extrabold text-[#0F172A] tabular-nums">
                ${totalMxn} MXN
              </span>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-1 pb-safe">
            <button
              type="submit"
              className="w-full min-h-[54px] px-6 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-base shadow-level-3-cta transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              Confirmar Garrafones · ${totalMxn} MXN
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
