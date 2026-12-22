// Meridian | Pinduoduo daily check-in (oixFlow fixed), 2026-12-22.
// Independent implementation; endpoint observations based on ZenMoFiShi's 2026-12-19 module
// and multi-host capture diagnostics from Patato-H / zhiaon / mickeu references.
// Only intended for the device owner's own account. Never log or export session material.
(function () {
  'use strict';

  const NAME = '拼多多百亿补贴打卡';
  const KEY = 'meridian.pdd.checkin.v1';
  const ORIGIN = 'https://m.pinduoduo.net';
  const BASE = ORIGIN + '/proxy/api/api/brand-burberry/bybt_point/';
  const DEFAULT_PAGE = ORIGIN + '/tandy_vase.html?__rp_name=xbrand_points_landing&access_from=home&anchor_module=point_sign_module';
  const DEFAULT_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Model/iPhone15,3 phh_ios_version/8.35.0 phh_ios_build/202612071710 pversion/0';
  const WEB_HOSTS = /^https:\/\/(?:m\.pinduoduo\.net|mobile\.yangkeduo\.com)\//i;
  const API_HOST = /^https:\/\/api\.pinduoduo\.com\/api\//i;

  const hasPS = typeof $persistentStore !== 'undefined' && $persistentStore && typeof $persistentStore.read === 'function';
  const hasPrefs = typeof $prefs !== 'undefined' && $prefs && typeof $prefs.valueForKey === 'function';

  const readFrom = (fn) => {
    try {
      const v = JSON.parse(fn() || 'null');
      return v && typeof v === 'object' ? v : null;
    } catch (_) {
      return null;
    }
  };

  const read = () => {
    if (hasPS) {
      const psVal = readFrom(() => $persistentStore.read(KEY));
      if (psVal) return psVal;
    }
    if (hasPrefs) {
      const prefVal = readFrom(() => $prefs.valueForKey(KEY));
      if (prefVal) return prefVal;
    }
    return null;
  };

  const write = (value) => {
    const serialized = JSON.stringify(value);
    let okPS = null;
    let okPrefs = null;
    if (hasPS) {
      try { okPS = $persistentStore.write(serialized, KEY) !== false; } catch (_) { okPS = false; }
    }
    if (hasPrefs) {
      try { okPrefs = $prefs.setValueForKey(serialized, KEY) !== false; } catch (_) { okPrefs = false; }
    }
    if (okPS === null && okPrefs === null) return false;
    return okPS === true || okPrefs === true;
  };

  const clear = () => {
    if (hasPS) {
      try { $persistentStore.write('null', KEY); } catch (_) {}
    }
    if (hasPrefs) {
      try {
        if (typeof $prefs.removeValueForKey === 'function') $prefs.removeValueForKey(KEY);
        else $prefs.setValueForKey('null', KEY);
      } catch (_) {}
    }
  };

  const notify = (title, body = '') => {
    try {
      if (typeof $notification !== 'undefined' && typeof $notification.post === 'function') {
        $notification.post(NAME, title, body);
        return;
      }
      if (typeof $notify === 'function') {
        $notify(NAME, title, body);
        return;
      }
    } catch (_) {}
    console.log(NAME + ': ' + title + (body ? ' | ' + body : ''));
  };

  const log = (msg) => {
    try { console.log('[' + NAME + '] ' + msg); } catch (_) {}
  };

  const header = (h, n) => {
    if (!h || typeof h !== 'object') return '';
    const target = n.toLowerCase();
    if (Array.isArray(h)) {
      const hit = h.find((pair) => pair && String(pair.field || pair[0] || '').toLowerCase() === target);
      return hit ? String(hit.value !== undefined ? hit.value : (hit[1] || '')).trim() : '';
    }
    const key = Object.keys(h).find((k) => k.toLowerCase() === target);
    return key ? String(h[key] || '').trim() : '';
  };

  const valid = (s, maxLen = 8192) =>
    typeof s === 'string' && s.length > 0 && s.length <= maxLen && !/[\r\n;\x00]/.test(s);

  const cookies = (text) => {
    const result = Object.create(null);
    for (const part of String(text || '').split(';')) {
      const i = part.indexOf('=');
      if (i < 1) continue;
      const name = part.slice(0, i).trim();
      const value = part.slice(i + 1).trim();
      // Explicit allowlist; do not accumulate arbitrary site cookies.
      if (['PDDAccessToken', 'pdd_user_id', 'pdd_user_uin'].includes(name) && valid(value)) {
        result[name] = value;
      }
    }
    return result;
  };

  const day = () => {
    const d = new Date(Date.now() + 8 * 3600000);
    return d.toISOString().slice(0, 10);
  };

  const sleep = (ms) => new Promise((resolve) => {
    if (typeof setTimeout === 'function') setTimeout(resolve, ms);
    else resolve();
  });

  function capture(req, argRaw) {
    if (!req || !req.url) return;
    if (/capture\s*=\s*(?:false|0|off)\b/i.test(argRaw)) return;

    const url = String(req.url || '');
    const isApi = API_HOST.test(url);
    const isWeb = WEB_HOSTS.test(url);
    if (!isApi && !isWeb) return;

    const h = req.headers || {};
    const c = cookies(header(h, 'cookie'));
    const queryId = (url.match(/[?&]pdduid=([1-9][0-9]*)(?:[&#]|$)/) || [])[1] || '';
    const candidateUid = (isApi ? (queryId || c.pdd_user_id) : (c.pdd_user_id || queryId)) || '';
    const headToken = header(h, 'accesstoken');
    const candidateToken = isApi ? (headToken || c.PDDAccessToken || '') : (c.PDDAccessToken || headToken || '');
    const anti = header(h, 'anti-token');
    const ua = header(h, 'user-agent');
    const referer = header(h, 'referer');

    // Ignore requests carrying no relevant identity/token/anti-token signals.
    if (!candidateUid && !candidateToken && !(anti && anti.length >= 20)) return;

    const previous = read();
    const uidChanged = Boolean(candidateUid && previous && previous.uid && previous.uid !== candidateUid);
    // Replace the whole session atomically on account changes; never merge credentials across accounts.
    const next = uidChanged ? {} : Object.assign({}, previous || {});

    const uid = candidateUid || next.uid || '';
    if (/^[1-9][0-9]*$/.test(uid)) next.uid = uid;

    let tokenChanged = false;
    if (valid(candidateToken)) {
      tokenChanged = next.token !== candidateToken;
      next.token = candidateToken;
    }

    if (!isApi) {
      if (valid(c.pdd_user_uin)) next.cookieUin = c.pdd_user_uin;
      if (typeof ua === 'string' && /iPhone|iPad|Android/i.test(ua) && ua.length <= 2048 && !/[\r\n\x00]/.test(ua)) {
        next.ua = ua;
      }
      if (WEB_HOSTS.test(referer) && /xbrand_points_landing|tandy_vase/i.test(referer) && referer.length <= 2048 && !/[\r\n\x00]/.test(referer)) {
        next.pageUrl = referer;
      }
    }

    if (tokenChanged || uidChanged) {
      delete next.lastRunDate;
      delete next.lastResult;
      if (!valid(anti)) delete next.anti;
    }
    if (valid(anti) && anti.length >= 20) {
      next.anti = anti;
    }

    const changed = JSON.stringify(previous || {}) !== JSON.stringify(next);
    if (!changed) return;

    next.capturedAt = Date.now();
    if (!write(next)) {
      notify('凭证保存失败', '请检查本地脚本存储权限（$persistentStore / $prefs）');
      return;
    }

    const complete = valid(next.token) && /^[1-9][0-9]*$/.test(next.uid || '');
    log('捕获更新：host=' + (isApi ? 'api' : 'web') + ' uid=' + (next.uid ? '有' : '缺') + ' token=' + (next.token ? '有' : '缺') + ' anti=' + (next.anti ? '有' : '无'));

    if (complete && (!previous || previous.token !== next.token || previous.uid !== next.uid)) {
      notify('本机凭证已保存', '不显示或上传凭证；可在自动化中手动运行测试。');
    }
  }

  function parseManualArg(raw) {
    const text = String(raw || '').trim();
    if (!text) return null;
    if (/^(?:clear|status)$/i.test(text) || /^mode\s*=|^capture\s*=/i.test(text)) return null;
    if (/[\r\n\x00]/.test(text) || text.length > 16384) throw new Error('手动参数格式无效');
    if (text.indexOf(';') >= 0 || /PDDAccessToken=/i.test(text) || /(?:^|[&;])\s*pdd_user_id=/i.test(text)) {
      const c = cookies(text.replace(/^cookie\s*:\s*/i, ''));
      if (!valid(c.PDDAccessToken)) throw new Error('手动 Cookie 缺少有效的 PDDAccessToken');
      return { token: c.PDDAccessToken, uid: c.pdd_user_id || '', cookieUin: c.pdd_user_uin || '' };
    }
    if (!valid(text) || /\s/.test(text) || text.length < 16) throw new Error('手动 Token 格式无效');
    return { token: text, uid: '', cookieUin: '' };
  }

  async function post(session, action, payload) {
    if (!['index', 'manual_sign'].includes(action)) throw new Error('非法接口');
    const cookie = 'PDDAccessToken=' + session.token + '; pdd_user_id=' + session.uid +
      (session.cookieUin ? '; pdd_user_uin=' + session.cookieUin : '');
    const ua = (typeof session.ua === 'string' && session.ua.length > 0 && session.ua.length <= 2048 && !/[\r\n\x00]/.test(session.ua))
      ? session.ua : DEFAULT_UA;
    const headers = {
      'Accept': 'application/json, text/plain, */*',
      'Content-Type': 'application/json;charset=UTF-8',
      'Origin': ORIGIN,
      'Referer': session.pageUrl || DEFAULT_PAGE,
      'User-Agent': ua,
      'Cookie': cookie,
      'p-mode': '1'
    };
    if (valid(session.anti)) headers['anti-token'] = session.anti;

    const url = BASE + action + '?pdduid=' + encodeURIComponent(session.uid);
    const bodyStr = JSON.stringify(payload);

    let response;
    if (typeof $httpClient !== 'undefined' && typeof $httpClient.post === 'function') {
      response = await new Promise((resolve, reject) => {
        $httpClient.post({
          url,
          headers,
          body: bodyStr,
          'auto-redirect': false,
          'auto-cookie': false,
          timeout: 20
        }, (err, r, body) => {
          if (err || !r) {
            reject(new Error('network:' + String(err || 'empty response')));
            return;
          }
          resolve({ statusCode: Number(r.status || r.statusCode) || 0, body });
        });
      });
    } else if (typeof $task !== 'undefined' && typeof $task.fetch === 'function') {
      response = await $task.fetch({
        url,
        method: 'POST',
        headers,
        body: bodyStr,
        opts: { redirection: false, 'auto-cookie': false, 'skip-cert-verify': false }
      });
    } else {
      throw new Error('runtime:无可用的 HTTP 客户端（$httpClient / $task.fetch）');
    }

    const status = Number(response && (response.statusCode || response.status)) || 0;
    const rawBody = response && response.body != null ? String(response.body) : '';
    let data;
    try { data = JSON.parse(rawBody); } catch (_) { return { ok: false, status }; }
    return { ok: status === 200, data, status };
  }

  const code = (d) => Number((d && (d.error_code ?? d.errorCode)) || 0);
  const auth = (r) => r.status === 401 || [40001, 40003, 43058].includes(code(r.data));
  const risk = (r) => r.status === 403 || r.status === 429 ||
    [54001, 54002, 54003, 43042, 10018].includes(code(r.data)) ||
    /风控|验证|频繁|拦截|异常|anti/i.test(String((r.data && (r.data.error_msg || r.data.errorMsg || r.data.message)) || ''));
  const ok = (r) => r.ok && r.data && r.data.success !== false && !auth(r) && !risk(r) && code(r.data) === 0;

  const summary = (r) => {
    const d = (r && r.data && (r.data.result || r.data.data)) || {};
    const sign = d.signIn || d.sign_in || {};
    const items = sign.sevenSignItemList || sign.seven_sign_item_list;
    const list = Array.isArray(items) ? items : [];
    const item = list.find((x) => x && (x.todayItem === true || x.today_item === true)) ||
      list.find((x) => x && [0, 3].includes(Number(x.status)));
    const st = item ? Number(item.status) : -1;
    const button = Number(sign.signBtnStatus ?? sign.sign_btn_status ?? -1);
    let state = 'unknown';
    if (item && (item.isDraw === true || item.is_draw === true)) state = 'draw';
    else if ((item && st === 0) || (!item && button === 0)) state = 'can';
    else if ((item && [1, 3].includes(st)) || (!item && button > 0)) state = 'signed';
    const val = (v) => (v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v))) ? Number(v) : null;
    return { state, point: val(d.point ?? d.userPoint), days: val(sign.signInStatus ?? sign.sign_in_status) };
  };

  const show = (a) => [a.point === null ? '' : '积分：' + a.point, a.days === null ? '' : '连续打卡：' + a.days + ' 天'].filter(Boolean).join('\n');

  function mark(s, result) {
    if (s.manualOnly) return;
    const current = read();
    if (current && current.uid === s.uid && current.token === s.token) {
      current.lastRunDate = day();
      current.lastResult = result;
      write(current);
    }
  }

  function fail(r, s) {
    if (auth(r)) {
      if (!s.manualOnly) {
        const current = read();
        if (current && current.uid === s.uid && current.token === s.token) clear();
      }
      notify('凭证失效', '已清理失效凭证，请重新打开拼多多百亿补贴会员页。');
    } else if (risk(r)) {
      notify('平台要求验证或限流', '已停止，不自动绕过或重试。');
    } else {
      const c = code(r.data);
      notify('请求未成功', 'HTTP ' + r.status + (c ? ' / error_code ' + c : '') + '；未执行额外操作。');
    }
  }

  function reportStatus() {
    const st = read();
    const stores = [hasPS ? '$persistentStore' : '', hasPrefs ? '$prefs' : ''].filter(Boolean).join('+') || '无';
    const net = (typeof $httpClient !== 'undefined' ? '$httpClient' : '') || (typeof $task !== 'undefined' ? '$task.fetch' : '') || '无';
    if (!st) {
      notify('本机状态检查', '存储接口：' + stores + '\n网络接口：' + net + '\n结果：未读到任何本机凭证（若模块已提示保存但此处为空，说明模块与自动化存储未共享）');
      return;
    }
    const mins = st.capturedAt ? Math.max(0, Math.round((Date.now() - st.capturedAt) / 60000)) : null;
    notify('本机状态检查', [
      '存储接口：' + stores + ' / 网络：' + net,
      'uid：' + (/^[1-9][0-9]*$/.test(st.uid || '') ? '已保存' : '缺失') + '，token：' + (valid(st.token) ? '已保存' : '缺失'),
      'anti-token：' + (valid(st.anti) ? '有' : '无') + '，UA：' + (st.ua ? '有' : '默认'),
      mins !== null ? '捕获距今：' + mins + ' 分钟' : '',
      st.lastRunDate ? '最近记录：' + st.lastRunDate + ' (' + (st.lastResult || '-') + ')' : ''
    ].filter(Boolean).join('\n'));
  }

  async function task(argRaw) {
    const stored = read();
    const manual = parseManualArg(argRaw);
    const st = manual ? {
      uid: manual.uid || (stored && stored.uid) || '',
      token: manual.token,
      cookieUin: manual.cookieUin || (stored && stored.cookieUin) || '',
      ua: (stored && stored.ua) || '',
      anti: (stored && stored.anti) || '',
      pageUrl: (stored && stored.pageUrl) || '',
      manualOnly: true
    } : stored;

    if (!st || !valid(st.token) || !(/^[1-9][0-9]*$/).test(st.uid || '')) {
      const stores = [hasPS ? '$persistentStore' : '', hasPrefs ? '$prefs' : ''].filter(Boolean).join('+') || '无';
      notify('未配置本机凭证', '存储接口(' + stores + ')中缺少完整 uid/token。先确认模块抓包命中；若模块提示已保存但此处仍为空，请在自动化参数直接填单行 Cookie。');
      return;
    }

    if (!st.manualOnly && st.lastRunDate === day() && ['signed', 'draw', 'submitted'].includes(st.lastResult)) {
      notify('今日已处理', '不会重复提交；如上次结果待确认请在会员页核对。');
      return;
    }

    const result = await post(st, 'index', { access_from: 'home', isPostRisk: true });
    if (!ok(result)) { fail(result, st); return; }

    const before = summary(result);
    if (before.state === 'signed' || before.state === 'draw') {
      mark(st, before.state);
      notify(before.state === 'draw' ? '抽奖日已跳过' : '今日已打卡', show(before));
      return;
    }
    if (before.state !== 'can') {
      notify('今日状态无法确认', '未提交打卡。');
      return;
    }

    if (!st.manualOnly) {
      const current = read();
      if (!current || current.uid !== st.uid || current.token !== st.token) {
        notify('账号状态发生变化', '已停止，请手动确认。');
        return;
      }
    }

    mark(st, 'submitted');
    const signed = await post(st, 'manual_sign', { is_draw: false, isPostRisk: true });
    if (!ok(signed)) { fail(signed, st); return; }

    await sleep(1000);
    const check = await post(st, 'index', { access_from: 'home', isPostRisk: true });
    if (ok(check) && summary(check).state === 'signed') {
      const after = summary(check);
      mark(st, 'signed');
      notify('打卡成功', show(after));
    } else {
      mark(st, 'submitted');
      notify('已提交，结果待确认', '请在拼多多会员页核对，不自动重复打卡。');
    }
  }

  const finish = () => { if (typeof $done === 'function') $done({}); };
  const argRaw = typeof $argument === 'string' ? $argument.trim() : '';

  if (typeof $request !== 'undefined' && $request && $request.url) {
    try {
      capture($request, argRaw);
    } catch (_) {
      log('capture 异常，已放行请求');
    } finally {
      finish();
    }
  } else {
    if (/^clear$/i.test(argRaw)) {
      try { clear(); notify('已清除本机凭证'); } finally { finish(); }
      return;
    }
    if (/^status$/i.test(argRaw)) {
      try { reportStatus(); } finally { finish(); }
      return;
    }
    task(argRaw).catch((e) => {
      const msg = e && e.message ? String(e.message).slice(0, 120) : '未知异常';
      notify('任务异常', msg);
    }).then(finish);
  }
})();
