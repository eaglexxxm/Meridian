/* 2bulu clean | oixFlow JS compatibility | 2026-12-16
 * Adapted from eight user-provided jq expressions. No network or storage access.
 */
(function () {
  "use strict";
  var routes = [
    { pattern: "^https:\\/\\/helper\\.2bulu\\.com\\/getSplash", kind: "splash" },
    { pattern: "^https:\\/\\/helper\\.2bulu\\.com\\/adConfig\\/get", kind: "adConfig" },
    { pattern: "^https:\\/\\/helper\\.2bulu\\.com\\/v\\d+(?:\\.\\d+)*\\/advert\\/getUniversalAd", kind: "universal" },
    { pattern: "^https:\\/\\/helper\\.2bulu\\.com\\/getAppEntranceConfig", kind: "entrance" },
    { pattern: "^https:\\/\\/helper\\.2bulu\\.com\\/v\\d+(?:\\.\\d+)*\\/home\\/getNavigationBar", kind: "navigation" },
    { pattern: "^https:\\/\\/helper\\.2bulu\\.com\\/promote\\/getAppUserModule", kind: "userModule" },
    { pattern: "^https:\\/\\/shop45920354\\.m\\.youzan\\.com\\/wscshop\\/shopad\\/pop-config-with-keys\\.json", kind: "shopPop" },
    { pattern: "^https:\\/\\/shop45920354\\.youzan\\.com\\/wscshop\\/shopad\\/current-ad\\.json", kind: "shopAd" }
  ];
  var adKeys = [
    "adPlatform", "adsConfig", "adIntertitialShowType",
    "adIntertitialDisplayedLimit", "adIntertitialDayDisplayedMaxCount",
    "adSplashShowTypeWhenHotStart", "showMeBaiHeAdView", "od_adsType"
  ];
  function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function route(url) {
    for (var i = 0; i < routes.length; i++) {
      if (new RegExp(routes[i].pattern).test(url)) return routes[i].kind;
    }
    return "";
  }
  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  function filter(obj, key, keep) {
    if (!Array.isArray(obj[key])) return false;
    var old = obj[key];
    var next = old.filter(function (item) { return !isObject(item) || keep(item); });
    if (next.length === old.length) return false;
    obj[key] = next;
    return true;
  }
  function rewrite(kind, json) {
    if (!isObject(json)) return false;
    switch (kind) {
      case "splash":
        json.infos = []; return true;
      case "adConfig":
        json.data = {}; return true;
      case "universal":
        json.data = []; return true;
      case "shopAd":
        json.data = null; return true;
      case "shopPop":
        return filter(json, "data", function (item) { return item.popType !== "pop_ad"; });
      case "navigation":
        return isObject(json.data) && filter(json.data, "columns", function (item) {
          return item.pageType !== 6 && item.pageType !== 7;
        });
      case "userModule":
        return filter(json, "data", function (item) {
          return item.sort !== 2 && item.name !== "我的小程序";
        });
      case "entrance":
        if (typeof json.configData !== "string") return false;
        var config = JSON.parse(json.configData);
        if (!isObject(config)) return false;
        var changed = false;
        for (var i = 0; i < adKeys.length; i++) {
          if (hasOwn(config, adKeys[i])) {
            delete config[adKeys[i]];
            changed = true;
          }
        }
        if (changed) json.configData = JSON.stringify(config);
        return changed;
      default:
        return false;
    }
  }
  var result = {};
  try {
    var kind = typeof $request !== "undefined" && $request && typeof $request.url === "string"
      ? route($request.url) : "";
    if (kind && typeof $response !== "undefined" && $response && typeof $response.body === "string") {
      var original = $response.body;
      var body = JSON.parse(original);
      if (rewrite(kind, body)) {
        var updated = JSON.stringify(body);
        if (updated !== original) result = { body: updated };
      }
    }
  } catch (error) {
    // Invalid response or configData: keep original response intact.
    result = {};
  }
  $done(result);
})();
