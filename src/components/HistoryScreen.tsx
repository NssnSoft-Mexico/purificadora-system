import React, { useState } from 'react';
import { CalendarClock, CheckCircle2, Plus, RotateCcw, Wallet } from 'lucide-react';
import { OrderHistoryItem } from '../types/puragota';

interface HistoryScreenProps {
  walletBalanceMxn: number;
  onTopUpWallet: (amount: number) => void;
  history: OrderHistoryItem[];
  onReorderItem: (item: OrderHistoryItem) => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  walletBalanceMxn,
  onTopUpWallet,
  history,
  onReorderItem,
}) => {
  const [weeklyPlanActive, setWeeklyPlanActive] = useState(true);
  const [weeklyDay, setWeeklyDay] = useState<'Martes' | 'Viernes'>('Martes');

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top 2-Column Summary: Wallet + Auto-Refill Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Saldo PuraGota Card */}
        <section className="lg:col-span-6 bg-[#0284C7] text-white rounded-[32px] p-6 sm:p-7 shadow-level-2 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#BAE6FD]">Monedero PuraGota</p>
              <h1 className="font-display text-[36px] leading-[42px] font-extrabold tabular-nums mt-1">
                ${walletBalanceMxn} MXN
              </h1>
              <p className="text-sm text-[#E0F2FE] mt-1">
                Recarga saldo y obtén entrega prioritaria sin comisiones.
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Wallet className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold text-[#BAE6FD]">Recarga rápida en 1 toque</p>
            <div className="flex flex-wrap gap-2.5">
              {[200, 500, 1000].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => onTopUpWallet(amount)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-white text-[#0284C7] hover:bg-[#ECFEFF] text-sm font-bold transition-transform active:scale-95 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  <span>${amount} MXN</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Weekly Refill Subscription Card */}
        <section className="lg:col-span-6 bg-white rounded-[32px] p-6 sm:p-7 shadow-level-1 border border-[#E0F2FE] flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#00687A]">
                <CalendarClock className="w-4 h-4" aria-hidden="true" />
                <span>Entrega Recurrente</span>
              </div>
              <h2 className="font-display text-[22px] leading-[28px] font-bold text-[#0F172A]">
                Nunca te quedes sin agua en casa
              </h2>
              <p className="text-sm text-[#3D494C]">
                2 × Agua Pura Clásica 20L cada semana en Casa · Roma Norte.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={weeklyPlanActive}
              onClick={() => setWeeklyPlanActive((prev) => !prev)}
              className={`relative w-14 h-8 rounded-full transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                weeklyPlanActive ? 'bg-[#06B6D4]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`block w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                  weeklyPlanActive ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
              <span className="sr-only">Activar entrega semanal automática</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E0F2FE]">
            <div className="flex items-center gap-2">
              {(['Martes', 'Viernes'] as const).map((day) => (
                <button
                  key={day}
                  type="button"
                  disabled={!weeklyPlanActive}
                  onClick={() => setWeeklyDay(day)}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-bold transition-colors ${
                    weeklyDay === day && weeklyPlanActive
                      ? 'bg-[#06B6D4] text-white'
                      : 'bg-[#F1F5F9] text-[#3D494C]'
                  } disabled:opacity-50`}
                >
                  Todos los {day}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-[#0284C7]">
              {weeklyPlanActive ? `Próxima: ${weeklyDay} · 09:00 h` : 'Pausada'}
            </span>
          </div>
        </section>
      </div>

      {/* Past Orders History List */}
      <section className="bg-white rounded-[32px] p-5 sm:p-7 shadow-level-1 border border-[#E0F2FE] space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[22px] leading-[28px] font-bold text-[#0F172A]">
            Pedidos anteriores
          </h2>
          <span className="text-xs font-bold text-[#3D494C] tabular-nums">
            {history.length} pedidos recientes
          </span>
        </div>

        <div className="divide-y divide-[#E0F2FE]">
          {history.map((order) => (
            <div
              key={order.id}
              className="py-4 first:pt-2 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-medium text-[#3D494C]">
                  {order.dateLabel} · {order.addressLabel}
                </p>
                <p className="font-display text-lg font-bold text-[#0F172A]">
                  {order.itemsSummary}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-[#00687A]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{order.status}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#0F172A]">${order.totalMxn} MXN</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onReorderItem(order)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[#ECFEFF] hover:bg-[#CFFAFE] border border-[#06B6D4] text-[#0284C7] text-sm font-bold transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Repetir pedido</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
