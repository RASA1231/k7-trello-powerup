const icon = new URL('icon.svg', location.href).href;
TrelloPowerUp.initialize({
 'board-buttons': t => t.memberCanWriteToModel('board') ? [{text:'宅配買取登録', icon:{dark:icon,light:icon}, callback:t=>t.modal({title:'宅配買取 | 新規登録',url:'./form.html',height:850,fullscreen:false})}] : [],
 'card-back-section': t => ({title:'K7 業務パネル',icon,content:{type:'iframe',url:t.signUrl('./form.html?mode=card'),height:900}})
}, K7_CONFIG);
