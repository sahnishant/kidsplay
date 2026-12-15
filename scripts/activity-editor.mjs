import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { getUsableEngines } from './formatters/registry.mjs';
import { previewRecipe } from './preview-activity.mjs';

const sources = ['animal-homes','animal-young-ones','plant-parts'].map(name =>
  JSON.parse(readFileSync(new URL('../content/knowledge/'+name+'.json', import.meta.url), 'utf8')));
const allowedEngines = new Set(['drag_to_target@1','memory_pairs@1']);
const page = readFileSync(new URL('./activity-editor.html', import.meta.url));
export const catalogue = sources.map(s => ({
  id:s.id, label:s.topic+' — '+s.id.split('.').slice(1,-1).join(' / '),
  engines:getUsableEngines(s).filter(e=>allowedEngines.has(e)),
  entries:s.entries.map(e=>({id:e.id,subject:e.subject.label,object:e.object.label}))
}));
export function buildDraft(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error('Expected a recipe object');
  const {id,sourceRef,engine,entryIds,prompt,difficulty} = body;
  const source = catalogue.find(s=>s.id===sourceRef);
  if (!source || !source.engines.includes(engine)) throw Error('Choose an available source and mechanic');
  if (typeof id!=='string'||!/^draft\.[a-z0-9][a-z0-9.-]{2,79}$/.test(id)) throw Error('Use a unique draft.* ID (lowercase letters, numbers, dots and hyphens)');
  if (!Array.isArray(entryIds)||entryIds.length<2||entryIds.length>6||new Set(entryIds).size!==entryIds.length||entryIds.some(id=>!source.entries.some(e=>e.id===id))) throw Error('Choose 2–6 distinct entries from this source');
  if (typeof prompt!=='string'||!prompt.trim()||prompt.length>240) throw Error('Write a prompt of 1–240 characters');
  if (!Number.isInteger(difficulty)||difficulty<1||difficulty>3) throw Error('Choose difficulty 1–3');
  return previewRecipe({id,sourceRef,engine,entryIds,prompt:prompt.trim(),difficulty});
}
export function makeServer() {
  return createServer(async (req,res)=>{
    const reply=(status,body,type='application/json; charset=utf-8')=>{
      res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"});
      res.end(type.startsWith('application/json')?JSON.stringify(body):body);
    };
    const host=req.headers.host;
    if (!/^127\.0\.0\.1:\d+$/.test(host??'')) return reply(403,{error:'Loopback host required'});
    if (req.method==='GET'&&req.url==='/') return reply(200,page,'text/html; charset=utf-8');
    if (req.method==='GET'&&req.url==='/catalogue') return reply(200,catalogue);
    if (req.method!=='POST'||req.url!=='/preview') return reply(404,{error:'Not found'});
    if (req.headers.origin!=='http://'+host||!/^application\/json(?:;|$)/i.test(req.headers['content-type']??'')) return reply(403,{error:'Same-origin JSON required'});
    try {
      let size=0; const chunks=[];
      for await(const chunk of req){size+=chunk.length;if(size>16384){reply(413,{error:'Request too large'});return;}chunks.push(chunk);}
      reply(200,buildDraft(JSON.parse(Buffer.concat(chunks).toString('utf8'))));
    } catch(error){ if(!res.headersSent)reply(400,{error:error.message}); }
  });
}
if (process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  makeServer().listen(4178,'127.0.0.1',()=>console.log('Local authoring editor: http://127.0.0.1:4178/'));
}
