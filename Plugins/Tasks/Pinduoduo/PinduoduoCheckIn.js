// Meridian | Pinduoduo daily check-in, 2026-12-19.
// Independent implementation; endpoint observations based on ZenMoFiShi's 2026-12-19 module.
// Only intended for the device owner's own account. Never log or export session material.
(function () {
  'use strict';
  const NAME = '拼多多百亿补贴打卡';
  const KEY = 'meridian.pdd.checkin.v1';
  const ORIGIN = 'https://m.pinduoduo.net';
  const BASE = ORIGIN + '/proxy/api/api/brand-burberry/bybt_point/';
  const PAGE = ORIGIN + '/tandy_vase.html?__rp_name=xbrand_points_landing&access_from=home&anchor_module=point_sign_module';
  const ROUTE = /^https:\/\/m\.pinduoduo\.net\/proxy\/api\/api\/brand-burberry\/bybt_point\/index(?:\?[^#]*)?$/;
  const read = () => {
    const raw = typeof $prefs !== 'undefined' ? $prefs.valueForKey(KEY) : $persistentStore.read(KEY);
    try { return JSON.parse(raw || 'null'); } catch (_) { return null; }
  };
  const write = value => typeof $prefs !== 'undefined' ? $prefs.setValueForKey(JSON.stringify(value),KEY) : $persistentStore.write(JSON.stringify(value),KEY);
  const clear = () => typeof $prefs !== 'undefined' && typeof $prefs.removeValueForKey === 'function' ? $prefs.removeValueForKey(KEY) : write(null);
  const notify = (title,body='') => {
    if (typeof $notify === 'function') $notify(NAME,title,body);
    else if (typeof $notification !== 'undefined') $notification.post(NAME,title,body);
    else console.log(NAME + ': ' + title + ' ' + body);
  };
  const header = (h,n) => {
    const key = Object.keys(h || {}).find(k=>k.toLowerCase()===n.toLowerCase());
    return key ? String(h[key] || '').trim() : '';
  };
  const valid = s => typeof s === 'string' && s.length > 0 && s.length <= 8192 && !/[\r\n;]/.test(s);
  const cookies = text => {
    const result = Object.create(null);
    for (const part of String(text || '').split(';')) {
      const i = part.indexOf('=');
      if (i < 1) continue;
      const name = part.slice(0,i).trim(), value = part.slice(i+1).trim();
      // Explicit allowlist; do not accumulate arbitrary site cookies.
      if (['PDDAccessToken','pdd_user_id','pdd_user_uin'].includes(name) && valid(value)) result[name]=value;
    }
    return result;
  };
  const day = () => {
    const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  };
  function capture(req) {
    if (!req || req.method !== 'POST' || !ROUTE.test(String(req.url||''))) return;
    const h = req.headers||{}, c = cookies(header(h,'cookie'));
    const queryId = (String(req.url).match(/[?&]pdduid=([0-9]+)(?:&|$)/)||[])[1] || '';
    const uid=c.pdd_user_id || queryId;
    if (!/^[1-9][0-9]*$/.test(uid||'') || (queryId && queryId!=='0' && queryId!==uid)) return;
    const headToken=header(h,'accesstoken'), token=c.PDDAccessToken || headToken;
    if (!valid(token) || (headToken && c.PDDAccessToken && headToken!==c.PDDAccessToken)) return;
    const previous=read();
    // Replace the whole session atomically on account changes; never merge credentials.
    const session={uid,token,cookieUin:c.pdd_user_uin||'',ua:header(h,'user-agent'),capturedAt:Date.now()};
    // A request without a new anti-token must not inherit one from a different request.
    // Do not generate or work around anti-abuse challenges.
    const anti=header(h,'anti-token');
    if (valid(anti)) session.anti=anti;
    if (previous && previous.uid===uid && previous.token===token) {
      session.lastRunDate=previous.lastRunDate;
      session.lastResult=previous.lastResult;
    }
    if (write(session)===false) {notify('凭证保存失败','请检查本机脚本存储权限');return;}
    if (!previous || previous.token!==token || previous.uid!==uid) notify('本机凭证已保存','不显示或上传凭证；请手动运行打卡测试。');
  }
  async function post(session,action,payload) {
    if (!['index','manual_sign'].includes(action)) throw Error('route');
    const cookie='PDDAccessToken='+session.token+'; pdd_user_id='+session.uid+(session.cookieUin?'; pdd_user_uin='+session.cookieUin:'');
    const opts={url:BASE+action+'?pdduid='+encodeURIComponent(session.uid),method:'POST',headers:{
      'Accept':'application/json','Content-Type':'application/json;charset=UTF-8','Origin':ORIGIN,'Referer':PAGE,'Cookie':cookie,'p-mode':'1'
    },body:JSON.stringify(payload),opts:{redirection:false,'auto-cookie':false,'skip-cert-verify':false}};
    if (typeof session.ua==='string'&&session.ua.length>0&&session.ua.length<=2048&&!/[\r\n]/.test(session.ua)) opts.headers['User-Agent']=session.ua;
    if (valid(session.anti)) opts.headers['anti-token']=session.anti;
    let response;
    if (typeof $task !== 'undefined' && typeof $task.fetch==='function') response=await $task.fetch(opts);
    else if (typeof $httpClient !== 'undefined') response=await new Promise((resolve,reject)=>{
      $httpClient.post({url:opts.url,headers:opts.headers,body:opts.body,'auto-redirect':false,'auto-cookie':false,timeout:20},(err,r,body)=>err?reject(Error('network')):resolve({statusCode:r.status||r.statusCode,body}));
    });
    else throw Error('runtime');
    let data; try { data=JSON.parse(response.body); } catch (_) { return {ok:false,status:Number(response.statusCode)||0}; }
    return {ok:Number(response.statusCode)===200,data,status:Number(response.statusCode)||0};
  }
  const code = d => Number(d && (d.error_code ?? d.errorCode) || 0);
  const auth = r => r.status===401 || [40001,40003,43058].includes(code(r.data));
  const risk = r => r.status===403 || r.status===429 || [54001,54002,54003,43042,10018].includes(code(r.data)) || /风控|验证|频繁|拦截|异常|anti/i.test(String(r.data&&(r.data.error_msg||r.data.errorMsg||r.data.message)||''));
  const ok = r => r.ok && r.data && r.data.success!==false && !auth(r) && !risk(r) && code(r.data)===0;
  const summary = r => {
    const d=r&&r.data&&(r.data.result||r.data.data)||{}, sign=d.signIn||d.sign_in||{};
    const items=sign.sevenSignItemList||sign.seven_sign_item_list;
    const item=Array.isArray(items)?items.find(x=>x&&(x.todayItem===true||x.today_item===true)):null;
    const st=item?Number(item.status):-1, button=Number(sign.signBtnStatus??sign.sign_btn_status??-1);
    let state='unknown';
    if (item&&(item.isDraw===true||item.is_draw===true)) state='draw';
    else if (item&&st===0 || !item&&button===0) state='can';
    else if (item&&[1,3].includes(st) || !item&&button>0) state='signed';
    const val = v => v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
    return {state,point:val(d.point??d.userPoint),days:val(sign.signInStatus??sign.sign_in_status)};
  };
  const show = a => [a.point===null?'':'积分：'+a.point,a.days===null?'':'连续打卡：'+a.days+' 天'].filter(Boolean).join('\n');
  function mark(s,result) {
    const current=read();
    if(current&&current.uid===s.uid&&current.token===s.token) {current.lastRunDate=day();current.lastResult=result;write(current);}
  }
  function fail(r,s) {
    if (auth(r)) {
      const current=read();
      if(current&&current.uid===s.uid&&current.token===s.token) clear();
      notify('凭证失效','已经清理失效凭证，请重新登录后打开会员页。');
    } else if (risk(r)) notify('平台要求验证或限流','已停止，不自动绕过或重试。');
    else notify('请求未成功','HTTP '+r.status+'；未执行额外操作。');
  }
  async function task() {
    const st=read();
    if(!st||!valid(st.token)||!(/^[1-9][0-9]*$/).test(st.uid||'')){notify('未配置本机凭证','请先检查模块与自动化是否共享本地存储。');return;}
    if(st.lastRunDate===day()&&['signed','draw','submitted'].includes(st.lastResult)){notify('今日已处理','不会重复提交；如上次结果待确认请在会员页核对。');return;}
    const result=await post(st,'index',{access_from:'home',isPostRisk:true});
    if(!ok(result)){fail(result,st);return;}
    const before=summary(result);
    if(before.state==='signed'||before.state==='draw'){mark(st,before.state);notify(before.state==='draw'?'抽奖日已跳过':'今日已打卡',show(before));return;}
    if(before.state!=='can'){notify('今日状态无法确认','未提交打卡。');return;}
    // Session may have changed during the query; never submit for a replaced account.
    const current=read();if(!current||current.uid!==st.uid||current.token!==st.token){notify('账号状态发生变化','已停止，请手动确认。');return;}
    mark(st,'submitted');
    const signed=await post(st,'manual_sign',{is_draw:false,isPostRisk:true});
    if(!ok(signed)){fail(signed,st);return;}
    // Confirm by querying once, not by resubmitting the action.
    const check=await post(st,'index',{access_from:'home',isPostRisk:true});
    if(ok(check)&&summary(check).state==='signed'){const after=summary(check);mark(st,'signed');notify('打卡成功',show(after));}
    else {mark(st,'submitted');notify('已提交，结果待确认','请在拼多多会员页核对，不自动重复打卡。');}
  }
  const finish=()=>{if(typeof $done==='function')$done({});};
  if(typeof $request!=='undefined'&&$request&&$request.url){
    try{capture($request);}catch(_){notify('模块运行异常','未显示任何凭证。');}finally{finish();}
  } else {
    const arg=typeof $argument==='string'?$argument.trim():'';
    if(arg==='clear'){try{clear();notify('已清除本机凭证');}finally{finish();}return;}
    task().catch(()=>notify('任务异常','请求异常，未打印原始响应。')).then(finish);
  }
})();
