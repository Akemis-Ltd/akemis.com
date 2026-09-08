import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../lib/contact-handler.ts';
const payload = {name:'Website Test', email:'visitor@example.com', topic:'2', lang:'fr',message:'A test enquiry with enough detail.',website:'',requestId:'12345678-1234-4234-8234-123456789abc'};
const config = {configured:true, from:'Website <website@example.com>'};
function request(data=payload, headers={}) {return new Request('https://akemis.com/api/contact',{method:'POST',headers:{origin:'https://akemis.com','content-type':'application/json',...headers},body:JSON.stringify(data)});}
const neverSend = async () => {assert.fail('No SMTP call should be made');};
test('rejects invalid input, spam and untrusted origins before sending',async()=>{
 const handle=createContactHandler(config,neverSend);
 for(const invalid of [null,[],{...payload,email:'bad'},{...payload,email:'a@b.com\r\nBcc:x@y.com'},{...payload,message:'short'},{...payload,topic:'99'},{...payload,lang:'de'},{...payload,website:'spam'},{...payload,requestId:'bad'}]) assert.equal((await handle(request(invalid))).status,400);
 assert.equal((await handle(request(payload,{origin:'https://evil.example'}))).status,403);
 assert.equal((await handle(request(payload,{'content-type':'text/plain'}))).status,415);
 assert.equal((await handle(request({...payload,message:'a'.repeat(25000)}))).status,413);
});
test('missing SMTP configuration returns unavailable',async()=>{assert.equal((await createContactHandler({configured:false},neverSend)(request())).status,503);});
test('uses fixed recipient and configured sender, visitor only as reply-to',async()=>{
 let mail; const handle=createContactHandler(config,async m=>{mail=m;return {accepted:['contact@akemis.com']};});
 assert.equal((await handle(request({...payload,to:'other@example.com',from:'other@example.com'}))).status,200);
 assert.deepEqual(mail.to,['contact@akemis.com']);assert.equal(mail.from,config.from);assert.equal(mail.replyTo,payload.email);assert.match(mail.text,/A test enquiry/);
});
test('SMTP rejection and network failure never report success',async()=>{
 for(const send of [async()=>({accepted:[]}),async()=>({accepted:['someone@example.com']}),async()=>{throw new Error('timeout');}]) assert.equal((await createContactHandler(config,send)(request())).status,502);
});
test('supports Traditional Chinese enquiries without a real send',async()=>{
 const handle=createContactHandler(config,async mail=>{assert.match(mail.text,/zh-Hant/);return {accepted:['contact@akemis.com']};});
 assert.equal((await handle(request({...payload,lang:'zh-Hant',message:'我們希望改善工業報價及交期估算流程。'}))).status,200);
});
