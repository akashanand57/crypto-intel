export const formatCurrency = (n) => `$${Number(n).toLocaleString()}`;
export const normalizeSeries = (arr) => {
const base = arr[0];
return arr.map(v => ((v - base) / base) * 100);
};