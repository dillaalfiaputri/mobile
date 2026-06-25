export function formatRupiah(value) {
  const amount = Number(value) || 0;
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
