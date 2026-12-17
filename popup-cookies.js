function initCookies(){$('privacy').onclick=()=>$('consent').showModal();for(let [id,v] of [['allow',true],['deny',false]])$(id).onclick=()=>{consent=v;save('amiens-map',v);$('consent').close();map(selected)};$('close-consent').onclick=()=>{$('deny').click()};$('consent').addEventListener('cancel',e=>{e.preventDefault();$('deny').click()});
if(consent===null)$('consent').showModal();}
