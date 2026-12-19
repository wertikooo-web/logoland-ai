const {chromium}=require('playwright');
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const html=fs.readFileSync('index.html','utf8');
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage();const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('file://'+path.resolve('index.html'));
 const counts=await page.evaluate(()=>({games:games.length,passports:methodPassports.length,routes:methodRoutes.length,words:Object.values(words).flat().length,language:Object.values(languageBank).flat().length,story:Object.values(storyBank).flat().length}));
 console.log(counts);assert.equal(counts.games,13);assert.equal(counts.passports,13);assert.equal(counts.routes,7);
 for(let i=0;i<13;i++){
 await page.evaluate(i=>openGame(i),i);
 assert(await page.locator('#dlg').evaluate(d=>d.open),'Game '+i+' did not open');
 const start=page.locator('#controls button').filter({hasText:/^Начать( занятие)?$/}).first();
 if(await start.count())await start.click();
 await page.evaluate(()=>closeGame());
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
