// OixBridge V3.1: synthetic local marker only.
(function(){
var k="meridian.diag.v31.", msg="", req=typeof $request!=="undefined" && $request && $request.url;
try {
var s=$persistentStore, v=s.read(k+"test"), valid=/^v3-[0-9]{13}$/.test(v||"") && Date.now()-Number(v.slice(3))>=0 && Date.now()-Number(v.slice(3))<600000;
if(req){
if(valid && s.read(k+"ack")===v) msg="A2";
else { if(!valid) v="v3-"+Date.now(); s.write(v,k+"test"); msg=s.read(k+"test")===v?"A1":"A0"; }
}else{
if(!valid) msg="B2";
else {s.write(v,k+"ack");msg=s.read(k+"ack")===v?"B1":"B3";}
}
}catch(e){msg=req?"A0":"B0";}
try{console.log("OixBridge V3.1 "+msg);if(typeof $notification!=="undefined")$notification.post("OixBridge V3.1",msg,"仅测试本地标记");}catch(e){}
if(req)$done({response:{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"},body:"<html><body><h1>"+msg+"</h1><p>OixBridge V3.1</p></body></html>"}});
else $done({});
})();
