import React, { useState } from 'react';
import { Check, MapPin, Navigation, Plus } from 'lucide-react';
import { DeliveryAddress } from '../types/puragota';

interface AddressSheetProps {
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  onAddAddress: (address: Omit<DeliveryAddress, 'id'>) => void;
  onUseCurrentLocation: () => void;
}

export const AddressSheet: React.FC<AddressSheetProps> = ({
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
  onUseCurrentLocation,
}) => {
  const [label, setLabel] = useState('');
  const [street, setStreet] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [notes, setNotes] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!street.trim() || !neighborhood.trim()) return;
    onAddAddress({
      label: label.trim() || 'Nueva dirección',
      street: street.trim(),
      neighborhood: neighborhood.trim(),
      city: 'CDMX',
      notes: notes.trim() || 'Tocar timbre al llegar.',
    });
    setLabel('');
    setStreet('');
    setNeighborhood('');
    setNotes('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Saved Addresses */}
      <section className="lg:col-span-7 bg-white rounded-[32px] p-5 sm:p-7 shadow-level-1 border border-[#E0F2FE] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-[28px] leading-[34px] font-bold text-[#0F172A]">
              Tus direcciones
            </h1>
            <p className="text-sm text-[#3D494C]">
              Selecciona dónde entregaremos tus próximos garrafones.
            </p>
          </div>

          <button
            type="button"
            onClick={onUseCurrentLocation}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#ECFEFF] hover:bg-[#CFFAFE] border border-[#06B6D4]/40 text-xs sm:text-sm font-bold text-[#0284C7] transition-colors"
          >
            <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Usar mi ubicación actual</span>
          </button>
        </div>

        <div className="space-y-3">
          {addresses.map((addr) => {
            const isSelected = addr.id === selectedAddressId;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => onSelectAddress(addr.id)}
                className={`w-full text-left p-5 rounded-[28px] transition-all flex items-start justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#ECFEFF] border-2 border-[#06B6D4] shadow-level-1'
                    : 'bg-[#FAF8FF] border border-[#CBD5E1]/70 hover:border-[#06B6D4]/50'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-[#06B6D4] bg-white' : 'border-[#CBD5E1] bg-white'
                    }`}
                  >
                    {isSelected && <span className="w-3 h-3 rounded-full bg-[#06B6D4]" />}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-lg font-bold text-[#0F172A]">
                        {addr.label}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00687A]">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          <span>Activa</span>
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#0F172A]">{addr.street}</p>
                    <p className="text-xs text-[#3D494C]">
                      {addr.neighborhood} · {addr.city}
                    </p>
                    <p className="text-xs text-[#0284C7] pt-0.5">{addr.notes}</p>
                  </div>
                </div>
                <MapPin className="w-5 h-5 text-[#0284C7] shrink-0 mt-1" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Add New Address Form */}
      <section className="lg:col-span-5 bg-white rounded-[32px] p-5 sm:p-7 shadow-level-1 border border-[#E0F2FE] space-y-4">
        <h2 className="font-display text-[22px] leading-[28px] font-bold text-[#0F172A]">
          Agregar nueva dirección
        </h2>

        <form onSubmit={handleCreate} className="space-y-3.5">
          <div>
            <label htmlFor="addr-label" className="block text-xs font-bold text-[#3D494C] mb-1.5 pl-2">
              Nombre del lugar
            </label>
            <input
              id="addr-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Ej. Departamento Polanco"
              className="w-full h-[52px] px-5 rounded-full bg-white border-[1.5px] border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:outline-none focus:border-[#06B6D4] focus:ring-[3px] focus:ring-[#CFFAFE]"
            />
          </div>

          <div>
            <label htmlFor="addr-street" className="block text-xs font-bold text-[#3D494C] mb-1.5 pl-2">
              Calle, número e interior
            </label>
            <div className="relative">
              <input
                id="addr-street"
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Ej. Homero 418, Int. 302"
                className="w-full h-[52px] pl-5 pr-12 rounded-full bg-white border-[1.5px] border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:outline-none focus:border-[#06B6D4] focus:ring-[3px] focus:ring-[#CFFAFE]"
              />
              <button
                type="button"
                onClick={() => {
                  setStreet('Av. Sonora 128, Depto 3');
                  setNeighborhood('Hipódromo Condesa');
                }}
                title="Autocompletar con ubicación actual"
                aria-label="Autocompletar con ubicación actual"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full hover:bg-[#ECFEFF] text-[#0284C7] flex items-center justify-center"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="addr-colonia" className="block text-xs font-bold text-[#3D494C] mb-1.5 pl-2">
              Colonia y Alcaldía
            </label>
            <input
              id="addr-colonia"
              type="text"
              required
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder="Ej. Polanco IV Sección, Miguel Hidalgo"
              className="w-full h-[52px] px-5 rounded-full bg-white border-[1.5px] border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:outline-none focus:border-[#06B6D4] focus:ring-[3px] focus:ring-[#CFFAFE]"
            />
          </div>

          <div>
            <label htmlFor="addr-notes" className="block text-xs font-bold text-[#3D494C] mb-1.5 pl-2">
              Referencias de entrega
            </label>
            <input
              id="addr-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Portón blanco, dejar con el portero"
              className="w-full h-[52px] px-5 rounded-full bg-white border-[1.5px] border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:outline-none focus:border-[#06B6D4] focus:ring-[3px] focus:ring-[#CFFAFE]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[52px] px-6 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-level-3-cta transition-transform active:scale-[0.98]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>Guardar Dirección</span>
          </button>
        </form>
      </section>
    </div>
  );
};
