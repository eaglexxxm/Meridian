// Meridian | Clear local Pinduoduo check-in state.
(function(){
  const key='meridian.pdd.checkin.v1';
  let ok=false;
  try {
    if(typeof $prefs!=='undefined'&&typeof $prefs.removeValueForKey==='function') ok=$prefs.removeValueForKey(key)!==false;
    else if(typeof $prefs!=='undefined') ok=$prefs.setValueForKey('null',key)!==false;
    else if(typeof $persistentStore!=='undefined') ok=$persistentStore.write('null',key)!==false;
  }catch(_){}
  const title=ok?'已清除本机凭证':'无法确认清除，请检查存储';
  if(typeof $notify==='function')$notify('拼多多百亿补贴打卡',title,'清除后如不再使用，请停用采集模块。');
  else if(typeof $notification!=='undefined')$notification.post('拼多多百亿补贴打卡',title,'');
  if(typeof $done==='function')$done({});
})();
