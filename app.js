'use strict';
/* Listing photos saved from Airbnb into images/summer/airbnb/ (11 Dec 2026). */
const imageBase='images/summer/airbnb/';
const photoSrc=(file,w)=>file.includes('/')?file:imageBase+file;
const photos=[
 ['cc821d26-01ec-49bb-ad57-3bd66daf1c78.jpg','Arboré and its private garden at dusk'],
 ['87269891-4c74-47ff-a2a6-13eb5191f472.jpg','The living room'],
 ['9385fffa-c13f-45bf-a2af-c73e4ec8838a.jpg','A welcoming corner by the staircase'],
 ['5d5d3f73-bf91-4e93-8c36-726e0abf547e.jpg','Bedroom one · King bed'],
 ['26b01f77-315c-4551-8404-cc21e85f5d1c.jpg','Soft linen in the bedrooms'],
 ['14c62e7f-212f-44a5-b9b5-98d8ef456325.jpg','Bedroom three · Wood-panelled'],
 ['9acda512-cb69-4b51-a12c-a3632b8de717.jpg','The fully equipped kitchen'],
 ['4175c7d3-a64c-426f-8b4a-4c0d53ce7ebd.jpg','The library'],
 ['a070036c-70f3-4a58-b9fb-dc7f94a11c95.jpg','Thoughtful details around the home'],
 ['f1683a7d-03dd-4a72-85fc-3b5fe78da525.jpg','Bathroom one'],
 ['464064f2-9f82-4a99-ba57-693618aa5aef.jpg','Bathroom two'],
 ['4cb84217-0f28-4302-928f-3b4a8cb3425f.jpg','Bathroom three'],
 ['9497211d-4a62-4ae2-aaf2-7907359af473.jpg','Bathroom four'],
 ['40cdb900-2fcb-4581-bb6a-ebd3dc52edf5.jpg','Bedroom two · King bed'],
 ['c7fc6f8b-dad1-4280-8fdd-777086d6eb40.jpg','Bedroom four · Carved Kashmiri woodwork'],
 ['4df86b34-9956-4681-8b72-492da32dae6d.jpg','The sitting room'],
 ['b788fd1d-d689-451b-a135-1159dd0097dc.jpg','Living room cabinetry in warm walnut'],
 ['c4bd390e-2504-4067-b90b-2aed8f647971.jpg','The dining table'],
 ['21434cb5-6d91-40e6-a034-47163da6793a.jpg','A quiet sitting nook'],
 ['8086217f-6212-4b1c-a04f-97e4fa2daec5.jpg','The arched staircase'],
 ['2f76901f-a64c-40e9-9a63-ddfd02eab265.jpg','Carved wooden doors'],
 ['cd71e6cc-dcc0-4648-9b70-f25b76d071d6.jpg','The entrance'],
 ['4a601144-7e46-41c9-ba98-0e66627f9283.jpg','Kitchen counter and appliances'],
 ['38598693-f94d-48ab-926d-0dedfbf4f281.jpg','The kitchen sink'],
 ['55ffe133-accf-42ee-8fc2-2095313d1290.jpg','The crockery cabinet'],
 ['0b3b7475-ce14-4804-9091-6c8c729e382c.jpg','Arboré across the lawn'],
 ['ea258e84-f363-41b5-99f8-5360bdc1ca1f.jpg','The garden from above'],
 ['687b8a51-d6b3-41d9-a517-e76cd0496052.jpg','Bathroom five'],
 ['89fcd3a4-1338-4491-bbd8-99e9eb062053.jpg','Bathroom detail'],
 ['e40c2500-cd4e-4025-a8dc-8cb1c706fdeb.jpg','Bathroom detail'],
 ['fdc8b624-f80e-4b16-a34f-0c0f97a4166a.jpg','Bathroom detail'],
 ['528b8934-e111-4865-bcaf-d3276beba2ed.jpg','Bathroom detail']
];
const spaces={
 living:{index:1,number:'01 / 05',title:'Good company.\nUnhurried conversations.',description:'A generous living room, natural textures and warm, homely interiors. Space to gather after a day in the city, or settle in with nothing on the agenda.',detail:'Shared moments, in a home that’s entirely yours.'},
 bedrooms:{index:3,number:'02 / 05',title:'A room to rest.\nA morning to savour.',description:'Four bedrooms give family and friends their own space to retreat. Warm wood, soft bedding and thoughtful details carry the feeling of home through the house.',detail:'All four bedrooms are in the photo gallery.'},
 kitchen:{index:6,number:'03 / 05',title:'Your table.\nYour own time.',description:'A fully equipped kitchen for easy breakfasts, family meals and a cup of filter coffee whenever you feel like it.',detail:'Refrigerator · Microwave · Coffee maker · Cooking essentials'},
 garden:{index:0,number:'04 / 05',title:'A little quiet.\nJust outside.',description:'Step into the private garden and take a moment for yourself. Outdoor space is yours to enjoy along with the entire home.',detail:'Private garden · Free parking on the premises'},
 library:{index:7,number:'05 / 05',title:'One more chapter.\nNo need to rush.',description:'Find a book, settle into a quiet corner, or make a little space for work. Arboré’s library and dedicated workspace let you set your own pace.',detail:'Books & reading material · Workspace · Wi-Fi'}
};
const gallery=document.querySelector('#gallery');let currentPhoto=0;
function updatePhoto(){const [file,caption]=photos[currentPhoto];document.querySelector('#gallery-image').src=photoSrc(file,960);document.querySelector('#gallery-image').alt=caption;document.querySelector('#gallery-caption').textContent=caption;document.querySelector('#gallery-count').textContent=String(currentPhoto+1).padStart(2,'0')+' / '+photos.length;}
document.querySelectorAll('[data-open-gallery]').forEach(button=>button.addEventListener('click',()=>{currentPhoto=Number(button.dataset.openGallery);updatePhoto();gallery.showModal();}));
document.querySelector('#gallery-prev').addEventListener('click',()=>{currentPhoto=(currentPhoto-1+photos.length)%photos.length;updatePhoto();});
document.querySelector('#gallery-next').addEventListener('click',()=>{currentPhoto=(currentPhoto+1)%photos.length;updatePhoto();});
gallery.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();currentPhoto=(currentPhoto+(event.key==='ArrowRight'?1:-1)+photos.length)%photos.length;updatePhoto();}});
document.querySelectorAll('.close-dialog').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}}));
document.querySelector('#amenities-open').addEventListener('click',()=>document.querySelector('#amenities').showModal());
document.querySelector('#privacy-open').addEventListener('click',()=>document.querySelector('#privacy').showModal());
document.querySelectorAll('[data-space]').forEach(button=>button.addEventListener('click',()=>{const s=spaces[button.dataset.space];document.querySelectorAll('[data-space]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});const img=document.querySelector('#space-image');img.src=imageBase+photos[s.index][0]+'?im_w=720';img.alt=photos[s.index][1];document.querySelector('#space-number').textContent=s.number;document.querySelector('#space-title').replaceChildren(...s.title.split('\n').flatMap((text,index)=>index?[document.createElement('br'),document.createTextNode(text)]:[document.createTextNode(text)]));document.querySelector('#space-description').textContent=s.description;document.querySelector('#space-detail').textContent=s.detail;document.querySelector('#space-photo').dataset.openGallery=String(s.index);document.querySelector('#space-photo').setAttribute('aria-label','Enlarge photograph: '+photos[s.index][1]);}));
const checkIn=document.querySelector('#check-in'),checkOut=document.querySelector('#check-out');
function localDay(date){return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,10);}
if(checkIn&&checkOut){
checkIn.min=localDay(new Date());checkOut.min=checkIn.min;
checkIn.addEventListener('change',()=>{const next=new Date(checkIn.value+'T12:00:00');if(!Number.isNaN(next.getTime())){next.setDate(next.getDate()+1);checkOut.min=localDay(next);if(checkOut.value&&checkOut.value<=checkIn.value)checkOut.value='';}checkOut.setCustomValidity('');});
checkOut.addEventListener('change',()=>checkOut.setCustomValidity(checkOut.value<=checkIn.value?'Please choose a check-out date after check-in.':''));
document.querySelector('#booking-form').addEventListener('submit',event=>{if(checkOut.value<=checkIn.value){event.preventDefault();checkOut.setCustomValidity('Please choose a check-out date after check-in.');checkOut.reportValidity();}});
}
document.querySelector('#year').textContent=new Date().getFullYear();
const icons={coffee:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 9h2a3 3 0 0 1 0 6h-2M7 3v2m5-2v2M3 23h17"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',book:'<path d="M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-3-1-6-2-10 1Zm0 0v16"/>',leaf:'<path d="M20 3C9 2 3 5 4 13c1 7 12 9 16-10ZM3 22l12-12"/>',kitchen:'<path d="M5 2v7m3-7v7M2 2v7c0 4 6 4 6 0M5 12v10M18 2c-4 4-4 9 0 10V2Zm0 10v10"/>',wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',sparkle:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm8 0v4m-2-2h4"/>',car:'<path d="m4 10 2-6h12l2 6M4 10h16a2 2 0 0 1 2 2v6H2v-6a2 2 0 0 1 2-2Zm0 8v3m16-3v3M5 14h2m10 0h2"/>'};
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[el.dataset.icon]+'</svg>';});
