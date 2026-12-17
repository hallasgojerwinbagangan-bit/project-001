'use strict';
// Fetch payloads off the UI thread. Only the owning page can schedule catalog URLs.
self.onmessage = async ({data:{key,url,sha,head=false}}) => {
  const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),12000);
  try {
    const u=new URL(url);
    if(u.origin!==location.origin || !u.pathname.startsWith(new URL('./',location.href).pathname)) throw Error('Outside site');
    if(head){
      const headers=await fetch(u,{method:'HEAD',signal:controller.signal,redirect:'error'});
      // Complete the empty HEAD response before releasing it. No PDF bytes are requested.
      await headers.arrayBuffer();
      // Preserve the HTTP result so the reader can distinguish a missing file from a temporary outage.
      self.postMessage({key,body:{status:headers.status,type:headers.headers.get('content-type')}});
      return;
    }
    const res=await fetch(u,{signal:controller.signal,redirect:'error',cache:'no-cache'});
    if(!res.ok)throw Error('HTTP '+res.status);
    const bytes=await res.arrayBuffer();
    const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    if(Array.from(sum,b=>b.toString(16).padStart(2,'0')).join('')!==sha)throw Error('Content checksum mismatch');
    self.postMessage({key,body:new TextDecoder('utf-8',{fatal:true}).decode(bytes)});
  } catch(error) {self.postMessage({key,error:error.message});}
  finally {clearTimeout(timeout);}
};
