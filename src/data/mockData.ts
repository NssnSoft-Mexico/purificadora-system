import {
  ActiveOrder,
  DeliveryAddress,
  FilterCategory,
  GarrafonProduct,
  JugReturnMode,
  OrderHistoryItem,
  PaymentMethod,
  TrackerStep,
} from '../types/puragota';

export const GARRAFON_PRODUCTS: GarrafonProduct[] = [
  {
    id: 'puragota-clasica-20l',
    name: 'Agua Pura Clásica 20L',
    brand: 'PuraGota Origen',
    volumeLabel: '20 Litros',
    processLabel: 'Ósmosis inversa · Luz UV',
    description: 'Sabor ligero y equilibrado para toda la familia. Desinfección triple certificada.',
    priceRefillMxn: 21,
    priceNewJugMxn: 145,
    etaMinutes: 22,
    categories: [FilterCategory.TODOS, FilterCategory.EXPRESS, FilterCategory.PROGRAMADO],
    illustrationVariant: 'clasica',
  },
  {
    id: 'puragota-alcalina-20l',
    name: 'Alcalina Mineral pH 8.5',
    brand: 'PuraGota Vital',
    volumeLabel: '20 Litros',
    processLabel: 'Ionizada · Electrolitos',
    description: 'Hidratación activa con calcio y magnesio naturales. Ideal para deporte y cocina.',
    priceRefillMxn: 64,
    priceNewJugMxn: 165,
    etaMinutes: 25,
    categories: [FilterCategory.TODOS, FilterCategory.EXPRESS],
    illustrationVariant: 'alcalina',
  },
  {
    id: 'puragota-bebe-sodio-20l',
    name: 'Ultra Ligera Baja en Sodio',
    brand: 'PuraGota Suave',
    volumeLabel: '20 Litros',
    processLabel: 'Baja mineralización',
    description: 'Pureza delicada recomendada para preparación de fórmulas, bebés y café de especialidad.',
    priceRefillMxn: 54,
    priceNewJugMxn: 155,
    etaMinutes: 28,
    categories: [FilterCategory.TODOS, FilterCategory.PROGRAMADO],
    illustrationVariant: 'baja_sodio',
  },
];

export const INITIAL_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'addr-casa',
    label: 'Casa · Roma Norte',
    street: 'Colima 184, Depto 4B',
    neighborhood: 'Roma Norte, Cuauhtémoc',
    city: 'CDMX 06700',
    notes: 'Tocar timbre 4B. Portón verde junto a la cafetería.',
    isDefault: true,
  },
  {
    id: 'addr-oficina',
    label: 'Estudio · Condesa',
    street: 'Av. Tamaulipas 142, Piso 2',
    neighborhood: 'Hipódromo Condesa',
    city: 'CDMX 06100',
    notes: 'Dejar en recepción con vigilancia.',
  },
  {
    id: 'addr-mama',
    label: 'Casa Mamá · Del Valle',
    street: 'Amores 712, Casa 3',
    neighborhood: 'Del Valle Centro',
    city: 'CDMX 03100',
    notes: 'Dejar los garrafones en la cochera techada.',
  },
];

export const INITIAL_ACTIVE_ORDER: ActiveOrder = {
  id: 'ord-9482',
  code: 'PG-9482',
  step: TrackerStep.EN_CAMINO,
  etaMinutes: 11,
  itemsSummary: '2 × Agua Pura Clásica 20L (Con envase de retorno)',
  totalJugs: 2,
  totalMxn: 92,
  addressLabel: 'Casa · Roma Norte',
  addressStreet: 'Colima 184, Depto 4B, Roma Norte',
  scheduledWindow: 'Entrega Express · Hoy',
  paymentMethod: PaymentMethod.SALDO,
  courier: {
    name: 'Carlos Mendoza',
    unit: 'Camioneta Azul #14',
    plates: 'CDMX-482-P',
    rating: '4.9',
    phone: '+52 55 4820 1930',
  },
  placedAt: 'Hace 14 min',
};

export const INITIAL_HISTORY: OrderHistoryItem[] = [
  {
    id: 'hist-01',
    dateLabel: '8 Nov 2026 · 10:15 h',
    items: [
      { productId: 'puragota-clasica-20l', quantity: 2, returnMode: JugReturnMode.RETORNO },
      { productId: 'puragota-alcalina-20l', quantity: 1, returnMode: JugReturnMode.RETORNO },
    ],
    itemsSummary: '2 × Clásica 20L, 1 × Alcalina pH 8.5',
    totalJugs: 3,
    totalMxn: 156,
    addressLabel: 'Casa · Roma Norte',
    status: 'Entregado',
  },
  {
    id: 'hist-02',
    dateLabel: '2 Nov 2026 · 17:40 h',
    items: [
      { productId: 'pack-familiar-3x20l', quantity: 1, returnMode: JugReturnMode.RETORNO },
    ],
    itemsSummary: '1 × Pack Hogar 3 Garrafones',
    totalJugs: 3,
    totalMxn: 126,
    addressLabel: 'Estudio · Condesa',
    status: 'Entregado',
  },
  {
    id: 'hist-03',
    dateLabel: '26 Oct 2026 · 09:20 h',
    items: [
      { productId: 'puragota-bebe-sodio-20l', quantity: 2, returnMode: JugReturnMode.RETORNO },
    ],
    itemsSummary: '2 × Ultra Ligera Baja en Sodio 20L',
    totalJugs: 2,
    totalMxn: 108,
    addressLabel: 'Casa · Roma Norte',
    status: 'Entregado',
  },
];

export const SCHEDULE_WINDOWS = [
  'Hoy · 18:00 - 20:00',
  'Mañana · 08:00 - 10:00',
  'Mañana · 11:00 - 13:00',
  'Mañana · 16:00 - 18:00',
];
