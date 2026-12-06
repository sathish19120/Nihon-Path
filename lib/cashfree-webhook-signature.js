import {createHmac, timingSafeEqual} from 'node:crypto';

// Verify the exact request bytes before parsing JSON. Signature verification alone
// does not grant access: order reconciliation and idempotency are still required.
export function verifyCashfreeWebhook({secret, timestamp, signature, rawBody}) {
 if(typeof secret!=='string'||!secret||typeof timestamp!=='string'||!/^\d+$/.test(timestamp)||typeof signature!=='string'||!Buffer.isBuffer(rawBody))return false;
 if(!/^[A-Za-z0-9+/]{43}=$/.test(signature))return false;
 const received=Buffer.from(signature,'base64');
 const expected=createHmac('sha256',secret).update(timestamp,'utf8').update(rawBody).digest();
 return received.length===expected.length&&timingSafeEqual(received,expected);
}
