'use strict';
(() => {
 const menu=document.querySelector('#site-menu'),reservation=document.querySelector('#reservation');
 document.querySelector('#menu-open').addEventListener('click',()=>menu.showModal());
 menu.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>menu.close()));
 const arrival=document.querySelector('#arrival'),departure=document.querySelector('#departure'),summary=document.querySelector('#stay-summary');
 arrival.min=localDay(new Date());departure.min=arrival.min;
 function refreshStay(){if(arrival.value){const next=new Date(arrival.value+'T12:00:00');next.setDate(next.getDate()+1);departure.min=localDay(next);}else{departure.min=arrival.min;}
  departure.setCustomValidity(departure.value&&arrival.value&&departure.value<=arrival.value?'Choose a departure date after arrival.':'');
  const nights=(Date.parse(departure.value)-Date.parse(arrival.value))/86400000;
  summary.textContent=Number.isFinite(nights)&&nights>0?nights+' '+(nights===1?'night':'nights')+' · Your own private home':'Your next chapter starts here.';
 }
 document.querySelectorAll('[data-reserve]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();if(menu.open)menu.close();if(checkIn){arrival.value=checkIn.value;departure.value=checkOut.value;}refreshStay();reservation.showModal();}));
 arrival.addEventListener('change',()=>{if(departure.value&&departure.value<=arrival.value)departure.value='';refreshStay();});
 departure.addEventListener('change',refreshStay);
 document.querySelector('#reservation-form').addEventListener('submit',event=>{refreshStay();if(!departure.validity.valid){event.preventDefault();departure.reportValidity();}else if(checkIn){checkIn.value=arrival.value;checkOut.value=departure.value;}});
 const pair={living:8,bedrooms:4,kitchen:6,garden:2,library:1};
 document.querySelectorAll('[data-space]').forEach(button=>button.addEventListener('click',()=>{const i=pair[button.dataset.space],image=document.querySelector('#space-detail-image');image.src=imageBase+photos[i][0]+'?im_w=720';image.alt=photos[i][1];const photoButton=document.querySelector('#space-detail-photo');photoButton.dataset.openGallery=String(i);photoButton.setAttribute('aria-label','Enlarge photograph: '+photos[i][1]);}));
 const thumbs=document.querySelector('#gallery-thumbnails');
 photos.forEach(([file,label],i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Photo '+(i+1)+': '+label);button.setAttribute('aria-pressed',String(i===0));const img=document.createElement('img');img.src=photoSrc(file,320);img.alt='';img.loading='lazy';button.append(img);button.addEventListener('click',()=>{currentPhoto=i;updatePhoto();});thumbs.append(button);});
 const setThumbs=()=>{thumbs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===currentPhoto)));};
 new MutationObserver(setThumbs).observe(document.querySelector('#gallery-count'),{childList:true});
})();
