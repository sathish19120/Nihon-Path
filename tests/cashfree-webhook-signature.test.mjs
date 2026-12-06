import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {verifyCashfreeWebhook} from '../lib/cashfree-webhook-signature.js';
const secret='test-secret',timestamp='1700000000',rawBody=Buffer.from('{"order":{"order_id":"demo"}}');
const signature=createHmac('sha256',secret).update(timestamp).update(rawBody).digest('base64');
test('valid signature accepts the unmodified bytes',()=>assert.equal(verifyCashfreeWebhook({secret,timestamp,signature,rawBody}),true));
test('modifications, wrong keys and malformed signatures are rejected',()=>{for(const changes of [{rawBody:Buffer.from('{}')},{timestamp:'1700000001'},{secret:'wrong'},{signature:'invalid'},{rawBody:'not a buffer'}])assert.equal(verifyCashfreeWebhook({secret,timestamp,signature,rawBody,...changes}),false)});
