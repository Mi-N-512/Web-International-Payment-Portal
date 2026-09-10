import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import cookieParser from 'cookie-parser';
import { setupCSRF } from './middleware/csrfAndHttps.js';
test('CSRF endpoint supplies a usable matching cookie/header token', async () => {
  const app=express();app.use(cookieParser());
  const {csrf, requireDoubleSubmit}=setupCSRF(app);
  app.post('/probe',csrf,requireDoubleSubmit,(_req,res)=>res.json({ok:true}));
  const server=app.listen(0,'127.0.0.1');
  await new Promise(resolve=>server.once('listening',resolve));
  try {
    const base=`http://127.0.0.1:${server.address().port}`;
    const response=await fetch(base+'/csrf-token');
    const {csrfToken}=await response.json();
    const cookies=response.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');
    const accepted=await fetch(base+'/probe',{method:'POST',headers:{Cookie:cookies,'X-XSRF-TOKEN':csrfToken}});
    assert.equal(accepted.status,200);
    const rejected=await fetch(base+'/probe',{method:'POST',headers:{Cookie:cookies}});
    assert.equal(rejected.status,403);
  } finally {await new Promise(resolve=>server.close(resolve));}
});
