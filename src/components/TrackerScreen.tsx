import React, { useState } from 'react';
import { Check, MessageCircle, Phone, RotateCcw, Star } from 'lucide-react';
import { ActiveOrder, TrackerStep } from '../types/puragota';
import { CourierAvatar, UrbanDeliveryMap } from './WaterIllustrations';

interface TrackerScreenProps {
  activeOrder: ActiveOrder | null;
  onAdvanceStep: () => void;
  onSelectStep: (step: TrackerStep) => void;
  onStartNewOrder: () => void;
  onNotify: (message: string) => void;
}

const TRACKER_STEPS: { step: TrackerStep; label: string; detail: string }[] = [
  {
    step: TrackerStep.CONFIRMADO,
    label: 'Confirmado',
    detail: 'Recibimos tu pedido y asignamos tus garrafones.',
  },
  {
    step: TrackerStep.GARRAFONERA,
    label: 'En garrafonera',
    detail: 'Lavado, desinfección y sellado hermético en planta.',
  },
  {
    step: TrackerStep.EN_CAMINO,
    label: 'Repartidor en camino',
    detail: 'Carlos ya va en ruta hacia tu domicilio.',
  },
  {
    step: TrackerStep.ENTREGADO,
    label: 'Entregado',
    detail: '¡Listo! Disfruta tu agua purificada PuraGota.',
  },
];

export const TrackerScreen: React.FC<TrackerScreenProps> = ({
  activeOrder,
  onAdvanceStep,
  onSelectStep,
  onStartNewOrder,
  onNotify,
}) => {
  const [quickNoteSent, setQuickNoteSent] = useState<string | null>(null);

  if (!activeOrder) {
    return (
      <div className="bg-white rounded-[32px] p-8 sm:p-12 shadow-level-1 border border-[#E0F2FE] text-center max-w-xl mx-auto space-y-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
          No tienes un pedido activo en este momento
        </h1>
        <p className="text-sm sm:text-base text-[#3D494C]">
          Cuando confirmes tus garrafones, aquí podrás seguir el llenado y el recorrido del repartidor minuto a minuto.
        </p>
        <button
          type="button"
          onClick={onStartNewOrder}
          className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-level-3-cta transition-transform active:scale-[0.98]"
        >
          Pedir Garrafones Ahora
        </button>
      </div>
    );
  }

  const currentStepInfo = TRACKER_STEPS[activeOrder.step];

  const handleQuickMessage = (msg: string) => {
    setQuickNoteSent(msg);
    onNotify(`Mensaje enviado a ${activeOrder.courier.name}: "${msg}"`);
  };

  return (
    <div className="space-y-6">
      {/* Main Live Tracker Card */}
      <section className="bg-white rounded-[32px] p-5 sm:p-8 shadow-level-2 border border-[#E0F2FE] space-y-6">
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#0284C7]">
              Pedido {activeOrder.code} · {activeOrder.scheduledWindow}
            </p>
            <h1 className="font-display text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] font-extrabold text-[#0F172A]">
              {activeOrder.step === TrackerStep.ENTREGADO
                ? 'Garrafones entregados'
                : `Llega en ${activeOrder.etaMinutes} min`}
            </h1>
            <p className="text-sm text-[#3D494C]">{currentStepInfo.detail}</p>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <span className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
              ${activeOrder.totalMxn} MXN
            </span>
            <span className="text-xs font-medium text-[#3D494C]">
              {activeOrder.totalJugs} {activeOrder.totalJugs === 1 ? 'garrafón' : 'garrafones'} · {activeOrder.placedAt}
            </span>
          </div>
        </div>

        {/* 4-Step Segmented Capsule Progress Tracker */}
        <div className="pt-2" role="region" aria-label="Progreso de entrega">
          <div className="grid grid-cols-4 gap-2 sm:gap-3 items-start">
            {TRACKER_STEPS.map((item, idx) => {
              const isCompleted = idx < activeOrder.step;
              const isActive = idx === activeOrder.step;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => onSelectStep(item.step)}
                  className="group flex flex-col items-center text-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-2xl p-1"
                >
                  <div className="w-full flex items-center gap-1.5">
                    <div
                      className={`h-3 w-full rounded-full transition-all duration-300 ${
                        isCompleted
                          ? 'bg-[#06B6D4]'
                          : isActive
                          ? 'bg-[#06B6D4] animate-tracker-pulse'
                          : 'bg-[#E2E8F0]'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-center gap-1">
                    {isCompleted && (
                      <span className="w-4 h-4 rounded-full bg-[#ECFEFF] text-[#00687A] inline-flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                      </span>
                    )}
                    <span
                      className={`text-[11px] sm:text-xs leading-tight ${
                        isActive
                          ? 'font-bold text-[#00687A]'
                          : isCompleted
                          ? 'font-bold text-[#0F172A]'
                          : 'font-medium text-[#64748B]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Urban Map + Courier & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <UrbanDeliveryMap step={activeOrder.step} />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-[#FAF8FF] rounded-[28px] p-5 border border-[#06B6D4]/15">
            {/* Courier Card */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <CourierAvatar className="w-14 h-14 shrink-0" />
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold text-[#0F172A] truncate">
                    {activeOrder.courier.name}
                  </p>
                  <p className="text-xs font-medium text-[#3D494C] truncate">
                    {activeOrder.courier.unit} · {activeOrder.courier.plates}
                  </p>
                  <p className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] mt-0.5 tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#F97316] text-[#F97316]" aria-hidden="true" />
                    <span>{activeOrder.courier.rating} · Repartidor verificado</span>
                  </p>
                </div>
              </div>

              <a
                href={`tel:${activeOrder.courier.phone.replace(/\s+/g, '')}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNotify(`Llamando a ${activeOrder.courier.name} (${activeOrder.courier.phone})`);
                }}
                aria-label={`Llamar a ${activeOrder.courier.name}`}
                className="w-12 h-12 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center shrink-0 shadow-level-3-cta transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

            {/* Order Summary Lines */}
            <div className="py-3 border-y border-[#06B6D4]/15 space-y-1.5 text-sm">
              <p className="font-bold text-[#0F172A]">{activeOrder.addressLabel}</p>
              <p className="text-[#3D494C]">{activeOrder.addressStreet}</p>
              <p className="text-[#00687A] font-medium">{activeOrder.itemsSummary}</p>
            </div>

            {/* Quick Instruction Chips */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#3D494C]">Mensaje rápido al repartidor</p>
              <div className="flex flex-wrap gap-2">
                {['Ya voy bajando', 'Dejar en caseta', 'Tocar timbre'].map((msg) => (
                  <button
                    key={msg}
                    type="button"
                    onClick={() => handleQuickMessage(msg)}
                    className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                      quickNoteSent === msg
                        ? 'bg-[#06B6D4] text-white'
                        : 'bg-white hover:bg-[#ECFEFF] text-[#0284C7] border border-[#06B6D4]/30'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{msg}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Stage Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E0F2FE]">
          <p className="text-xs text-[#3D494C]">
            Toca cualquier etapa de la barra superior o avanza el estado para probar el rastreo.
          </p>
          <div className="flex items-center gap-3">
            {activeOrder.step < TrackerStep.ENTREGADO ? (
              <button
                type="button"
                onClick={onAdvanceStep}
                className="min-h-[44px] px-5 rounded-full bg-[#ECFEFF] hover:bg-[#CFFAFE] border border-[#06B6D4] text-[#0284C7] text-sm font-bold transition-colors whitespace-nowrap"
              >
                Simular siguiente etapa →
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartNewOrder}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold shadow-level-3-cta transition-transform active:scale-[0.98] whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Pedir más garrafones</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
