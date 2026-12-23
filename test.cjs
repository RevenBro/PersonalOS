const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
let p=await b.newPage();p.setDefaultTimeout(2500);p.on('pageerror',console.log);p.on('dialog',d=>d.accept())
await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
await p.click('.demo button')
for(let k=0;k<4;k++){
await p.click('nav .primary');await p.selectOption('#kind',String(k));await p.fill('#title','test'+k);await p.click('form .primary')}
await p.click('.box');await p.click('.row .soft');await p.reload()
assert.equal(await p.locator('.checked').count(),1)
await p.click('#settings');let dl=p.waitForEvent('download');await p.click('dialog .soft');let path=await(await dl).path();await p.keyboard.press('Escape')
await p.click('.title');await p.click('.danger');assert.equal(await p.locator('.title').count(),3)
await p.click('#settings');await p.setInputFiles('input[type=file]',path);await p.waitForSelector('dialog',{state:'hidden'});assert.equal(await p.locator('.title').count(),4)
await p.setViewportSize({width:375,height:812});for(let i=0;i<5;i++){await p.locator('#tabs button').nth(i).click();console.log(i,await p.evaluate(()=>document.body.scrollWidth))}
console.log('OK')}finally{await b.close()}})()

