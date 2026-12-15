import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue, buildDraft, makeServer } from './activity-editor.mjs';
const draft={id:'draft.test-activity',sourceRef:catalogue[0].id,engine:'drag_to_target@1',entryIds:catalogue[0].entries.slice(0,2).map(e=>e.id),prompt:'Find the matching homes.',difficulty:1};
test('editor uses actual canonical formatter across three sources and two mechanics',()=>{
  for(const s of catalogue)for(const engine of s.engines){
    const out=buildDraft({...draft,sourceRef:s.id,engine,entryIds:s.entries.slice(0,2).map(e=>e.id)});
    assert.equal(out.previewOnly,true);assert.equal(out.output.questions.length,1);
    assert.equal(out.output.questions[0].knowledgeRefs.length,2);
  }
});
test('reject invalid, duplicate or unsupported choices',()=>{
  for(const bad of [{id:'published.game'},{entryIds:[draft.entryIds[0],draft.entryIds[0]]},{sourceRef:'missing'},{engine:'crossword@1'},{prompt:''},{difficulty:9}])assert.throws(()=>buildDraft({...draft,...bad}));
});
test('local HTTP editor does not accept cross-origin or oversized submissions',async()=>{
  const server=makeServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
  try{assert.match(await(await fetch(base)).text(),/KidsPlay activity workshop/);assert.equal((await(await fetch(base+'/catalogue')).json()).length,3);
    const post=(body,origin=base)=>fetch(base+'/preview',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)});
    assert.equal((await post(draft)).status,200);assert.equal((await post(draft,'https://example.org')).status,403);assert.equal((await post({...draft,prompt:'x'.repeat(17000)})).status,413);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
