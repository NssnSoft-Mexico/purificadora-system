export enum ScreenTab {
  PEDIR = 'pedir',
  RASTREO = 'rastreo',
  HISTORIAL = 'historial',
  DIRECCIONES = 'direcciones',
}

export enum FilterCategory {
  TODOS = 'todos',
  EXPRESS = 'express',
  MARCAS = 'marcas',
  PROGRAMADO = 'programado',
}

export enum JugReturnMode {
  RETORNO = 'retorno',
  LIQUIDO = 'liquido',
}

export enum TrackerStep {
  CONFIRMADO = 0,
  GARRAFONERA = 1,
  EN_CAMINO = 2,
  ENTREGADO = 3,
}

export enum PaymentMethod {
  SALDO = 'saldo',
  TARJETA = 'tarjeta',
  EFECTIVO = 'efectivo',
}

export interface GarrafonProduct {
  id: string;
  name: string;
  brand: string;
  volumeLabel: string;
  processLabel: string;
  description: string;
  priceRefillMxn: number;
  priceNewJugMxn: number;
  etaMinutes: number;
  categories: FilterCategory[];
  illustrationVariant: 'clasica' | 'alcalina' | 'baja_sodio' | 'nuevo_envase' | 'pack_familiar' | 'epura_bonafont';
}

export interface CartEntry {
  productId: string;
  quantity: number;
  returnMode: JugReturnMode;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  street: string;
  neighborhood: string;
  city: string;
  notes: string;
  isDefault?: boolean;
}

export interface ActiveOrder {
  id: string;
  code: string;
  step: TrackerStep;
  etaMinutes: number;
  itemsSummary: string;
  totalJugs: number;
  totalMxn: number;
  addressLabel: string;
  addressStreet: string;
  scheduledWindow: string;
  paymentMethod: PaymentMethod;
  courier: {
    name: string;
    unit: string;
    plates: string;
    rating: string;
    phone: string;
  };
  placedAt: string;
}

export interface OrderHistoryItem {
  id: string;
  dateLabel: string;
  items: CartEntry[];
  itemsSummary: string;
  totalJugs: number;
  totalMxn: number;
  addressLabel: string;
  status: 'Entregado' | 'En curso';
}
