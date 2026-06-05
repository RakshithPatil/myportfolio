document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const fd=new FormData(form);
      // Simple client-side handling: show a message and reset
      alert(`Thanks ${fd.get('name')} — message received.`);
      form.reset();
    })
  }
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({behavior:'smooth'});
      }
    })
  })
})
