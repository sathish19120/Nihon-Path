// Evaluate only data fetched directly from Cashfree by the trusted backend.
// Browser submissions and webhook payloads must never be passed as evidence.
// This module does not itself persist payment state or grant access.
export function verifiedCashfreePayment({expected, order, payments}) {
 if (!expected || !order || !Array.isArray(payments)) return null;
 const {orderId, userId, amountPaise} = expected;
 if (typeof orderId !== 'string' || !orderId || typeof userId !== 'string' || !userId || !Number.isSafeInteger(amountPaise) || amountPaise <= 0) return null;
 const paise = value => {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(value))) return null;
  const n = Number(value); if (!Number.isFinite(n) || n <= 0) return null;
  const amount = Math.round(n * 100); return Number.isSafeInteger(amount) && Math.abs(n*100-amount)<1e-7 ? amount : null;
 };
 if (order.order_id !== orderId || order.customer_details?.customer_id !== userId || order.order_currency !== 'INR' || paise(order.order_amount) !== amountPaise || order.order_status !== 'PAID') return null;
 const matching = payments.filter(p => p && p.order_id === orderId && p.payment_status === 'SUCCESS' && p.payment_currency === 'INR' && paise(p.payment_amount) === amountPaise && (typeof p.cf_payment_id === 'string' || Number.isSafeInteger(p.cf_payment_id)) && String(p.cf_payment_id).length > 0);
 if (matching.length !== 1) return null;
 return {orderId, userId, amountPaise, paymentId:String(matching[0].cf_payment_id)};
}
