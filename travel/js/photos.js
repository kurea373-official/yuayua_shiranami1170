// data-photos に写真番号をカンマで並べると表示されます 例: data-photos="80,81,82,83,84,85"
document.querySelectorAll('[data-photos]').forEach(box=>{
  const nums=box.dataset.photos.split(',').map(s=>s.trim()).filter(Boolean);
  for(let i=0;i<Math.max(6,nums.length);i++){
    let el;
    if(nums[i]){el=document.createElement('img');el.src='../image/'+nums[i]+(nums[i].includes('.')?'':'.jpg');el.alt='駅の写真'+(i+1);el.className='station-image';}
    else{el=document.createElement('div');el.textContent='写真'+(i+1)+'（準備中）';el.style.cssText='aspect-ratio:4/3;display:grid;place-items:center;border:2px dashed #2a3fb0;border-radius:8px;color:#2a3fb0';}
    box.appendChild(el);
  }
});
