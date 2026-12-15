import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { makeServer } from './activity-editor.mjs';

const server=makeServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
let browser;
try {
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({acceptDownloads:true,viewport:{width:390,height:844}});
  const external=[];
  await context.route('**/*',route=>{if(new URL(route.request().url()).origin!==base){external.push(route.request().url());return route.abort();}return route.continue();});
  const page=await context.newPage();
  await page.goto(base);
  await page.locator('#source option').first().waitFor({state:'attached'});
  await page.locator('#source').selectOption('knowledge.plants.parts.001');
  await page.locator('#engine').selectOption('memory_pairs@1');
  await page.locator('#prompt').fill('Match the plant parts to their jobs.');
  await page.locator('#compile').click();
  await page.locator('#status').filter({hasText:'Draft inspected'}).waitFor();
  assert.equal(await page.locator('#pairs .pair').count(),2);
  const downloadPromise=page.waitForEvent('download');
  await page.locator('#save').click();
  const download=await downloadPromise;
  const recipe=JSON.parse(await readFile(await download.path(),'utf8'))[0];
  assert.equal(recipe.sourceRef,'knowledge.plants.parts.001');
  assert.equal(recipe.engine,'memory_pairs@1');
  assert.equal(recipe.entryIds.length,2);
  await page.locator('#prompt').fill('');
  assert.equal(await page.locator('#save').isDisabled(),true);
  await page.locator('#compile').click();
  await page.locator('#status').filter({hasText:'Write a prompt'}).waitFor();
  assert.deepEqual(external,[]);
  console.log('PASS: actual browser editor selection, compile, download, invalidation, rejection and no external network.');
  await context.close();
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
