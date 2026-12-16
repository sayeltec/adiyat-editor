// Loaded only after the team unlocks the encrypted templates.
(()=>{
 const origin='https://aladiyattimes.com';
 if(location.hash!=='#newsroom'||!window.opener)return;
 function receive(e){
  if(e.origin!==origin||e.source!==window.opener||e.data?.type!=='adiyat-news')return;
  removeEventListener('message',receive);
  const d=e.data;
  if(!confirm('استيراد المادة إلى قالب «خبر»؟ سيُستبدل محتوى هذا القالب المحفوظ على الجهاز.'))return;
  document.querySelector('button[data-k="news"]')?.click();
  requestAnimationFrame(()=>{
   const fields=()=>[...document.querySelectorAll('input[type=text],input:not([type]),textarea')].filter(el=>el.offsetWidth);
   if(fields().length<5)return alert('تعذّر تحديد حقول القالب');
   [d.section,d.title,d.details,d.source,'',d.credit].forEach((v,i)=>{
    const el=fields()[i];if(!el||i===4)return;
    el.value=String(v||'');el.dispatchEvent(new Event('input',{bubbles:true}));
   });
   const file=document.querySelector('input[type=file]');
   if(file&&d.picture instanceof Blob&&/^image\/(webp|jpeg|png)$/.test(d.picture.type)){
    const dt=new DataTransfer();
    dt.items.add(new File([d.picture],'aladiyat.'+d.picture.type.split('/')[1],{type:d.picture.type}));
    file.files=dt.files;
    file.dispatchEvent(new Event('change',{bubbles:true}));
   }else document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='إزالة')b.click()});
   e.source.postMessage('adiyat-done',origin);
  });
 }
 addEventListener('message',receive);
 window.opener.postMessage('adiyat-ready',origin);
})();
