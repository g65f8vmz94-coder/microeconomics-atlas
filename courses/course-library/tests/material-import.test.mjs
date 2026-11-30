import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createLibraryWorker} from '../worker/library.mjs';

test('两次限时导入的旧路径均已撤下',async()=>{
  const worker=createLibraryWorker();
  const bucket=new Proxy({}, {get(){throw Error('退役路径不应接触资料存储');}});
  for(const prefix of ['/api/library/material-import/','/api/library/delivery-20261125/']){
    for(const suffix of ['catalog','objects/'+'a'.repeat(64)]){
      const response=await worker.fetch(new Request('https://example.org'+prefix+suffix,
        {method:'PUT',headers:{authorization:'Bearer retired-test-value'},body:'test'}),{BUCKET:bucket});
      assert.equal(response.status,404);
    }
  }
});

test('长期管理员入口拒绝已撤下的临时凭据',async()=>{
  const worker=createLibraryWorker();
  const response=await worker.fetch(new Request('https://example.org/api/library/catalog',
    {method:'PUT',headers:{authorization:'Bearer retired-test-value'},body:'{}'}),
    {BUCKET:{},LIBRARY_UPLOAD_KEY:'active-test-value'});
  assert.equal(response.status,403);
});
