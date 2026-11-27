/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  GARRAFON_PRODUCTS,
  INITIAL_ACTIVE_ORDER,
  INITIAL_ADDRESSES,
  INITIAL_HISTORY,
} from './data/mockData';
import {
  ActiveOrder,
  CartEntry,
  DeliveryAddress,
  FilterCategory,
  JugReturnMode,
  OrderHistoryItem,
  PaymentMethod,
  ScreenTab,
  TrackerStep,
} from './types/puragota';
import { Header } from './components/Header';
import { CatalogScreen } from './components/CatalogScreen';
import { TrackerScreen } from './components/TrackerScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { AddressSheet } from './components/AddressSheet';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenTab>(ScreenTab.PEDIR);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>(FilterCategory.TODOS);
  const [cart, setCart] = useState<CartEntry[]>([
    { productId: 'puragota-clasica-20l', quantity: 2, returnMode: JugReturnMode.RETORNO },
  ]);
  const [selectedModes, setSelectedModes] = useState<Record<string, JugReturnMode>>({});
  const [addresses, setAddresses] = useState<DeliveryAddress[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(INITIAL_ADDRESSES[0].id);
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(INITIAL_ACTIVE_ORDER);
  const [history, setHistory] = useState<OrderHistoryItem[]>(INITIAL_HISTORY);
  const [walletBalanceMxn, setWalletBalanceMxn] = useState<number>(240);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalMxn = cart.reduce((sum, item) => {
    const prod = GARRAFON_PRODUCTS.find((p) => p.id === item.productId);
    if (!prod) return sum;
    const unitPrice =
      item.returnMode === JugReturnMode.RETORNO
        ? prod.priceRefillMxn
        : prod.priceNewJugMxn;
    return sum + unitPrice * item.quantity;
  }, 0);

  const handleUpdateQuantity = (
    productId: string,
    delta: number,
    defaultMode: JugReturnMode = JugReturnMode.RETORNO
  ) => {
    const mode = selectedModes[productId] ?? defaultMode;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (!existing) {
        if (delta <= 0) return prev;
        return [...prev, { productId, quantity: delta, returnMode: mode }];
      }
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      return prev.map((item) =>
        item.productId === productId ? { ...item, quantity: nextQty } : item
      );
    });
  };

  const handleChangeReturnMode = (productId: string, mode: JugReturnMode) => {
    setSelectedModes((prev) => ({ ...prev, [productId]: mode }));
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, returnMode: mode } : item
      )
    );
  };

  const handleRepeatLastOrder = () => {
    const lastOrder = history[0];
    if (!lastOrder) return;
    setCart(lastOrder.items.map((item) => ({ ...item })));
    setIsCheckoutOpen(true);
    showToast('Cargamos tu último pedido habitual.');
  };

  const handleReorderFromHistory = (item: OrderHistoryItem) => {
    setCart(item.items.map((entry) => ({ ...entry })));
    setActiveScreen(ScreenTab.PEDIR);
    setIsCheckoutOpen(true);
    showToast('Pedido cargado para confirmar.');
  };

  const handleUseCurrentLocation = () => {
    const geoId = 'addr-gps';
    const exists = addresses.some((a) => a.id === geoId);
    if (!exists) {
      const gpsAddress: DeliveryAddress = {
        id: geoId,
        label: 'Ubicación actual',
        street: 'Av. Álvaro Obregón 162',
        neighborhood: 'Roma Norte, Cuauhtémoc',
        city: 'CDMX 06700',
        notes: 'Entrega en entrada principal.',
      };
      setAddresses((prev) => [gpsAddress, ...prev]);
    }
    setSelectedAddressId(geoId);
    showToast('Ubicación actual detectada en Roma Norte.');
  };

  const handleAddAddress = (newAddr: Omit<DeliveryAddress, 'id'>) => {
    const created: DeliveryAddress = {
      ...newAddr,
      id: `addr-${Date.now()}`,
    };
    setAddresses((prev) => [created, ...prev]);
    setSelectedAddressId(created.id);
    showToast(`Dirección "${created.label}" guardada y activada.`);
  };

  const handleConfirmOrder = ({
    scheduledWindow,
    paymentMethod,
    notes,
  }: {
    scheduledWindow: string;
    paymentMethod: PaymentMethod;
    notes: string;
  }) => {
    const discount = paymentMethod === PaymentMethod.SALDO ? cartCount * 6 : 0;
    const finalTotal = Math.max(0, cartTotalMxn - discount);

    if (paymentMethod === PaymentMethod.SALDO) {
      if (walletBalanceMxn < finalTotal) {
        showToast('Saldo insuficiente. Selecciona tarjeta o recarga tu monedero.');
        return;
      }
      setWalletBalanceMxn((prev) => prev - finalTotal);
    }

    const summaryText = cart
      .map((entry) => {
        const prod = GARRAFON_PRODUCTS.find((p) => p.id === entry.productId);
        return prod ? `${entry.quantity} × ${prod.name}` : '';
      })
      .filter(Boolean)
      .join(', ');

    const newOrderCode = `PG-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: ActiveOrder = {
      id: `ord-${Date.now()}`,
      code: newOrderCode,
      step: TrackerStep.CONFIRMADO,
      etaMinutes: 24,
      itemsSummary: summaryText,
      totalJugs: cartCount,
      totalMxn: finalTotal,
      addressLabel: selectedAddress.label,
      addressStreet: notes.trim()
        ? `${selectedAddress.street} · ${notes.trim()}`
        : `${selectedAddress.street}, ${selectedAddress.neighborhood}`,
      scheduledWindow,
      paymentMethod,
      courier: {
        name: 'Carlos Mendoza',
        unit: 'Camioneta Azul #14',
        plates: 'CDMX-482-P',
        rating: '4.9',
        phone: '+52 55 4820 1930',
      },
      placedAt: 'Ahora mismo',
    };

    const newHistoryEntry: OrderHistoryItem = {
      id: `hist-${Date.now()}`,
      dateLabel: `Hoy · ${scheduledWindow}`,
      items: cart.map((c) => ({ ...c })),
      itemsSummary: summaryText,
      totalJugs: cartCount,
      totalMxn: finalTotal,
      addressLabel: selectedAddress.label,
      status: 'En curso',
    };

    setActiveOrder(newOrder);
    setHistory((prev) => [newHistoryEntry, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setActiveScreen(ScreenTab.RASTREO);
    showToast(`¡Pedido ${newOrderCode} confirmado! Te avisaremos al salir.`);
  };

  const handleAdvanceStep = () => {
    setActiveOrder((prev) => {
      if (!prev || prev.step >= TrackerStep.ENTREGADO) return prev;
      const nextStep = (prev.step + 1) as TrackerStep;
      const nextEta =
        nextStep === TrackerStep.GARRAFONERA
          ? 18
          : nextStep === TrackerStep.EN_CAMINO
            ? 9
            : 0;
      if (nextStep === TrackerStep.ENTREGADO) {
        setHistory((h) =>
          h.map((entry, i) => (i === 0 ? { ...entry, status: 'Entregado' } : entry))
        );
      }
      return { ...prev, step: nextStep, etaMinutes: nextEta };
    });
  };

  const handleSelectStep = (step: TrackerStep) => {
    setActiveOrder((prev) => {
      if (!prev) return prev;
      const eta =
        step === TrackerStep.CONFIRMADO
          ? 24
          : step === TrackerStep.GARRAFONERA
            ? 18
            : step === TrackerStep.EN_CAMINO
              ? 11
              : 0;
      return { ...prev, step, etaMinutes: eta };
    });
  };

  const handleTopUpWallet = (amount: number) => {
    setWalletBalanceMxn((prev) => prev + amount);
    showToast(`Recargaste $${amount} MXN a tu Saldo PuraGota.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        cartCount={cartCount}
        cartTotalMxn={cartTotalMxn}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        hasActiveOrder={Boolean(activeOrder)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 md:top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#0F172A] text-white text-xs sm:text-sm font-bold shadow-level-2 flex items-center gap-2 max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#4CD7F6] shrink-0" aria-hidden="true" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Main Content Container */}
      <main
        className={`flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-8 ${cartCount > 0 ? 'pb-36 md:pb-24' : 'pb-24 md:pb-12'
          }`}
      >
        {activeScreen === ScreenTab.PEDIR && (
          <CatalogScreen
            products={GARRAFON_PRODUCTS}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onChangeReturnMode={handleChangeReturnMode}
            selectedModes={selectedModes}
            selectedAddress={selectedAddress}
            onOpenAddressSheet={() => setActiveScreen(ScreenTab.DIRECCIONES)}
            onRepeatLastOrder={handleRepeatLastOrder}
            activeOrder={activeOrder}
            onGoToTracker={() => setActiveScreen(ScreenTab.RASTREO)}
            onOpenCheckout={() => setIsCheckoutOpen(true)}
            cartCount={cartCount}
            cartTotalMxn={cartTotalMxn}
            walletBalanceMxn={walletBalanceMxn}
          />
        )}

        {activeScreen === ScreenTab.RASTREO && (
          <TrackerScreen
            activeOrder={activeOrder}
            onAdvanceStep={handleAdvanceStep}
            onSelectStep={handleSelectStep}
            onStartNewOrder={() => setActiveScreen(ScreenTab.PEDIR)}
            onNotify={showToast}
          />
        )}

        {activeScreen === ScreenTab.HISTORIAL && (
          <HistoryScreen
            walletBalanceMxn={walletBalanceMxn}
            onTopUpWallet={handleTopUpWallet}
            history={history}
            onReorderItem={handleReorderFromHistory}
          />
        )}

        {activeScreen === ScreenTab.DIRECCIONES && (
          <AddressSheet
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSelectAddress={(id) => {
              setSelectedAddressId(id);
              showToast('Dirección de entrega actualizada.');
            }}
            onAddAddress={handleAddAddress}
            onUseCurrentLocation={handleUseCurrentLocation}
          />
        )}
      </main>

      {/* Clean Editorial Footer (Desktop) */}
      <footer className="hidden md:block border-t border-[#E0F2FE] bg-white/70">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-[#3D494C]">
          <span>© 2026 Purificadora AguaFast · Agua Purificada de 20L a Domicilio en México</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveScreen(ScreenTab.PEDIR)}
              className="hover:text-[#00687A] transition-colors"
            >
              Catálogo 20L
            </button>
            <button
              type="button"
              onClick={() => setActiveScreen(ScreenTab.RASTREO)}
              className="hover:text-[#00687A] transition-colors"
            >
              Rastreo en vivo
            </button>
            <button
              type="button"
              onClick={() => setActiveScreen(ScreenTab.HISTORIAL)}
              className="hover:text-[#00687A] transition-colors"
            >
              Monedero
            </button>
          </div>
        </div>
      </footer>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        products={GARRAFON_PRODUCTS}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        onSelectAddress={setSelectedAddressId}
        onUseCurrentLocation={handleUseCurrentLocation}
        walletBalanceMxn={walletBalanceMxn}
        onConfirmOrder={handleConfirmOrder}
      />
    </div>
  );
}
