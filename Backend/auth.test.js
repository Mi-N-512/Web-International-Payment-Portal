import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
const { default: auth } = await import('./middleware/authMiddleware.js');
function response() { return { code: null, status(c) { this.code=c;return this; }, send() {}, json() {} }; }
test('rejects missing and tampered bearer credentials', () => {
  for (const headers of [{}, {authorization:'Bearer invalid'}]) {
    const res=response();let accepted=false;
    auth({headers},res,()=>{accepted=true;});
    assert.equal(accepted,false);assert.equal(res.code,401);
  }
});
test('accepts a correctly signed synthetic bearer token', () => {
  const token=jwt.sign({userId:'synthetic',role:'customer'},process.env.JWT_SECRET,{expiresIn:'1m'});
  let accepted=false;const res=response();
  auth({headers:{authorization:`Bearer ${token}`}},res,()=>{accepted=true;});
  assert.equal(accepted,true);assert.equal(res.code,null);
});
