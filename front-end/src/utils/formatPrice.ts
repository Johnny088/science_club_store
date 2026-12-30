export const formatPrice = (value: number) =>
  String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const formatUah = (value: number) => `${formatPrice(value)} ₴`;
