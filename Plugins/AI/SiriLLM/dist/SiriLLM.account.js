/*! Siri LLM v1.6.2 | baby (Yu9191), MIT | oixFlow Test5 compatibility rebuild: ES2017, no minify | See LICENSE, NOTICE and licenses/. */
"use strict";
(function () {
  "use strict";
  function install(object, key, value) {
    if (typeof object[key] !== "function") Object.defineProperty(object, key, {value: value, writable: true, configurable: true});
  }
  function asObject(value) {
    if (value === null || value === undefined) throw new TypeError("Cannot convert undefined or null to object");
    return Object(value);
  }
  function integer(value) {
    var n = +value;
    return n !== n || n === 0 ? 0 : n < 0 ? Math.ceil(n) : Math.floor(n);
  }
  function lengthOf(object) {
    return Math.min(9007199254740991, Math.max(0, integer(object.length)));
  }
  install(Object, "hasOwn", function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(asObject(object), key);
  });
  install(Array.prototype, "at", function at(index) {
    var object = asObject(this), length = lengthOf(object), relative = integer(index);
    var k = relative < 0 ? length + relative : relative;
    return k < 0 || k >= length ? undefined : object[k];
  });
  function findBack(object, predicate, thisArg, returnIndex) {
    if (typeof predicate !== "function") throw new TypeError("Predicate must be a function");
    for (var i = lengthOf(object) - 1; i >= 0; i--) {
      var value = object[i];
      if (predicate.call(thisArg, value, i, object)) return returnIndex ? i : value;
    }
    return returnIndex ? -1 : undefined;
  }
  install(Array.prototype, "findLast", function findLast(predicate, thisArg) {
    return findBack(asObject(this), predicate, thisArg, false);
  });
  install(Array.prototype, "findLastIndex", function findLastIndex(predicate, thisArg) {
    return findBack(asObject(this), predicate, thisArg, true);
  });
})();

(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

   
  var SIRI_HOST = "prod-yabuli.qianwen.com";
  var OAUTH_HOST = "oauth2-open.qianwen.com";
  var IMAGE_HOST = "yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com";
  var IMAGE_PATH = "/yabuli/image-generation/prod/final/siri-llm/";
  var ENTRY_PATH = "/gateway/oauth/banned";
  var PANEL_PATH = "/siri-llm/";
  var USER_AGENT = "SiriLLM/1.0 (Surge)";
  var escapeHost = (host) => host.replaceAll(".", String.raw`\.`);
  var escapePath = (path) => path.replaceAll("/", String.raw`\/`);
  var PATTERNS = {
     
    request: String.raw`^https:\/\/${escapeHost(SIRI_HOST)}\/v1\/sessions\/(?:[\w-]+\/)?responses(?:\?.*)?$`,
    account: String.raw`^https:\/\/${escapeHost(OAUTH_HOST)}\/gateway\/oauth2\/me(?:\?.*)?$`,
    web: String.raw`^https:\/\/${escapeHost(OAUTH_HOST)}(?:${escapePath(ENTRY_PATH)}(?:\?.*)?|${escapePath(PANEL_PATH)}.*)$`,
    image: String.raw`^https:\/\/${escapeHost(IMAGE_HOST)}${escapePath(IMAGE_PATH)}[0-9a-f]+\.(?:png|jpg|webp)(?:\?.*)?$`
  };

   
  var $app = (() => {
    var _a3, _b, _c, _d;
    const has = (key) => key in globalThis;
    switch (true) {
      case has("$task"):
        return "Quantumult X";
      case has("$loon"):
        return "Loon";
      case has("$rocket"):
        return "Shadowrocket";
      case has("Egern"):
        return "Egern";
      case Boolean((_a3 = globalThis.$environment) == null ? void 0 : _a3["surge-version"]):
        return "Surge";
      case Boolean((_b = globalThis.$environment) == null ? void 0 : _b["stash-version"]):
        return "Stash";
      case has("Cloudflare"):
        return "Worker";
      case Boolean((_d = (_c = globalThis.process) == null ? void 0 : _c.versions) == null ? void 0 : _d.node):
        return "Node.js";
      default:
        return void 0;
    }
  })();

   
  var _Lodash_static, isPlainObject_fn;
  var _Lodash = class _Lodash {
     








    static escape(string) {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return string.replace(/[&<>"']/g, (m) => map[m]);
    }
     










    static get(object = {}, path = "", defaultValue = void 0) {
      if (!Array.isArray(path)) path = _Lodash.toPath(path);
      const result = path.reduce((previousValue, currentValue) => {
        return Object(previousValue)[currentValue];
      }, object);
      return result === void 0 ? defaultValue : result;
    }
     

































    static merge(object, ...sources) {
      var _a3, _b;
      if (object === null || object === void 0) return object;
      for (const source of sources) {
        if (source === null || source === void 0) continue;
        for (const key of Object.keys(source)) {
          const sourceValue = source[key];
          const targetValue = object[key];
          switch (true) {
            case (__privateMethod(_a3 = _Lodash, _Lodash_static, isPlainObject_fn).call(_a3, sourceValue) && __privateMethod(_b = _Lodash, _Lodash_static, isPlainObject_fn).call(_b, targetValue)):
              object[key] = _Lodash.merge(targetValue, sourceValue);
              break;
            case (sourceValue instanceof Map && targetValue instanceof Map):
              if (sourceValue.size > 0) {
                for (const [k, v] of sourceValue) {
                  targetValue.set(k, v);
                }
              }
              break;
            case (sourceValue instanceof Set && targetValue instanceof Set):
              if (sourceValue.size > 0) {
                for (const v of sourceValue) {
                  targetValue.add(v);
                }
              }
              break;
            case (Array.isArray(sourceValue) && sourceValue.length === 0 && targetValue !== void 0):
              break;
            case (sourceValue instanceof Map && sourceValue.size === 0 && targetValue !== void 0):
            case (sourceValue instanceof Set && sourceValue.size === 0 && targetValue !== void 0):
              break;
            case sourceValue !== void 0:
              object[key] = sourceValue;
              break;
          }
        }
      }
      return object;
    }
     









    static omit(object = {}, paths = []) {
      if (!Array.isArray(paths)) paths = [paths.toString()];
      paths.forEach((path) => _Lodash.unset(object, path));
      return object;
    }
     









    static pick(object = {}, paths = []) {
      if (!Array.isArray(paths)) paths = [paths.toString()];
      const filteredEntries = Object.entries(object).filter(([key, value]) => paths.includes(key));
      return Object.fromEntries(filteredEntries);
    }
     










    static set(object, path, value) {
      if (!Array.isArray(path)) path = _Lodash.toPath(path);
      path.slice(0, -1).reduce((previousValue, currentValue, currentIndex) => Object(previousValue[currentValue]) === previousValue[currentValue] ? previousValue[currentValue] : previousValue[currentValue] = /^\d+$/.test(path[currentIndex + 1]) ? [] : {}, object)[path[path.length - 1]] = value;
      return object;
    }
     








    static toPath(value) {
      return value.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
    }
     








    static unescape(string) {
      const map = {
        "&amp;": "&",
        "&lt;": "<",
        "&gt;": ">",
        "&quot;": '"',
        "&#39;": "'"
      };
      return string.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, (m) => map[m]);
    }
     









    static unset(object = {}, path = "") {
      if (!Array.isArray(path)) path = _Lodash.toPath(path);
      const result = path.reduce((previousValue, currentValue, currentIndex) => {
        if (currentIndex === path.length - 1) {
          delete previousValue[currentValue];
          return true;
        }
        return Object(previousValue)[currentValue];
      }, object);
      return result;
    }
  };
  _Lodash_static = new WeakSet();
  isPlainObject_fn = function(value) {
    if (value === null || typeof value !== "object") return false;
    const proto = Object.getPrototypeOf(value);
    return proto === null || proto === Object.prototype;
  };
  __privateAdd(_Lodash, _Lodash_static);
  var Lodash = _Lodash;

   
  var _nameRegex;
  var _Storage = class _Storage {
     







    static getItem(keyName, defaultValue = null) {
      var _a3, _b, _c, _d;
      let keyValue = defaultValue;
      switch (keyName.startsWith("@")) {
        case true: {
          const { key, path } = (_a3 = keyName.match(__privateGet(_Storage, _nameRegex))) == null ? void 0 : _a3.groups;
          keyName = key;
          let value = _Storage.getItem(keyName, {});
          if (typeof value !== "object") value = {};
          keyValue = Lodash.get(value, path);
          try {
            keyValue = JSON.parse(keyValue);
          } catch (e) {
          }
          break;
        }
        default:
          switch ($app) {
            case "Surge":
            case "Loon":
            case "Stash":
            case "Egern":
            case "Shadowrocket":
              keyValue = $persistentStore.read(keyName);
              break;
            case "Quantumult X":
              keyValue = $prefs.valueForKey(keyName);
              break;
            case "Worker":
              _Storage.data = (_b = _Storage.data) != null ? _b : {};
              keyValue = _Storage.data[keyName];
              break;
            case "Node.js":
              _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
              keyValue = (_c = _Storage.data) == null ? void 0 : _c[keyName];
              break;
            default:
              keyValue = ((_d = _Storage.data) == null ? void 0 : _d[keyName]) || null;
              break;
          }
          try {
            keyValue = JSON.parse(keyValue);
          } catch (e) {
          }
          break;
      }
      return keyValue != null ? keyValue : defaultValue;
    }
     







    static setItem(keyName = new String(), keyValue = new String()) {
      var _a3, _b, _c;
      let result = false;
      switch (typeof keyValue) {
        case "object":
          keyValue = JSON.stringify(keyValue);
          break;
        default:
          keyValue = String(keyValue);
          break;
      }
      switch (keyName.startsWith("@")) {
        case true: {
          const { key, path } = (_a3 = keyName.match(__privateGet(_Storage, _nameRegex))) == null ? void 0 : _a3.groups;
          keyName = key;
          let value = _Storage.getItem(keyName, {});
          if (typeof value !== "object") value = {};
          Lodash.set(value, path, keyValue);
          result = _Storage.setItem(keyName, value);
          break;
        }
        default:
          switch ($app) {
            case "Surge":
            case "Loon":
            case "Stash":
            case "Egern":
            case "Shadowrocket":
              result = $persistentStore.write(keyValue, keyName);
              break;
            case "Quantumult X":
              result = $prefs.setValueForKey(keyValue, keyName);
              break;
            case "Worker":
              _Storage.data = (_b = _Storage.data) != null ? _b : {};
              _Storage.data[keyName] = keyValue;
              result = true;
              break;
            case "Node.js":
              _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
              _Storage.data[keyName] = keyValue;
              _Storage.nodeBackend.write(_Storage.dataFile, _Storage.data);
              result = true;
              break;
            default:
              result = ((_c = _Storage.data) == null ? void 0 : _c[keyName]) || null;
              break;
          }
          break;
      }
      return result;
    }
     












    static removeItem(keyName) {
      var _a3, _b;
      let result = false;
      switch (keyName.startsWith("@")) {
        case true: {
          const { key, path } = (_a3 = keyName.match(__privateGet(_Storage, _nameRegex))) == null ? void 0 : _a3.groups;
          keyName = key;
          let value = _Storage.getItem(keyName);
          if (typeof value !== "object") value = {};
          Lodash.unset(value, path);
          result = _Storage.setItem(keyName, value);
          break;
        }
        default:
          switch ($app) {
            case "Surge":
              result = $persistentStore.write(null, keyName);
              break;
            case "Loon":
            case "Stash":
            case "Egern":
            case "Shadowrocket":
              result = false;
              break;
            case "Quantumult X":
              result = $prefs.removeValueForKey(keyName);
              break;
            case "Worker":
              _Storage.data = (_b = _Storage.data) != null ? _b : {};
              delete _Storage.data[keyName];
              result = true;
              break;
            case "Node.js":
              _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
              delete _Storage.data[keyName];
              _Storage.nodeBackend.write(_Storage.dataFile, _Storage.data);
              result = true;
              break;
            default:
              result = false;
              break;
          }
          break;
      }
      return result;
    }
     





    static clear() {
      let result = false;
      switch ($app) {
        case "Surge":
        case "Loon":
        case "Stash":
        case "Egern":
        case "Shadowrocket":
          result = false;
          break;
        case "Quantumult X":
          result = $prefs.removeAllValues();
          break;
        case "Worker":
          _Storage.data = {};
          result = true;
          break;
        case "Node.js":
          _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
          _Storage.data = {};
          _Storage.nodeBackend.write(_Storage.dataFile, _Storage.data);
          result = true;
          break;
        default:
          result = false;
          break;
      }
      return result;
    }
  };
  _nameRegex = new WeakMap();
   





  __publicField(_Storage, "data", null);
   





  __publicField(_Storage, "dataFile", "box.dat");
   





  __publicField(_Storage, "nodeBackend", null);
   





  __privateAdd(_Storage, _nameRegex, new RegExp("^@(?<key>[^.]+)(?:\\.(?<path>.*))?$"));
  var Storage = _Storage;

   
  var StatusTexts = {
    100: "Continue",
    101: "Switching Protocols",
    102: "Processing",
    103: "Early Hints",
    200: "OK",
    201: "Created",
    202: "Accepted",
    203: "Non-Authoritative Information",
    204: "No Content",
    205: "Reset Content",
    206: "Partial Content",
    207: "Multi-Status",
    208: "Already Reported",
    226: "IM Used",
    300: "Multiple Choices",
    301: "Moved Permanently",
    302: "Found",
    304: "Not Modified",
    307: "Temporary Redirect",
    308: "Permanent Redirect",
    400: "Bad Request",
    401: "Unauthorized",
    402: "Payment Required",
    403: "Forbidden",
    404: "Not Found",
    405: "Method Not Allowed",
    406: "Not Acceptable",
    407: "Proxy Authentication Required",
    408: "Request Timeout",
    409: "Conflict",
    410: "Gone",
    411: "Length Required",
    412: "Precondition Failed",
    413: "Content Too Large",
    414: "URI Too Long",
    415: "Unsupported Media Type",
    416: "Range Not Satisfiable",
    417: "Expectation Failed",
    418: "I'm a teapot",
    421: "Misdirected Request",
    422: "Unprocessable Entity",
    423: "Locked",
    424: "Failed Dependency",
    425: "Too Early",
    426: "Upgrade Required",
    428: "Precondition Required",
    429: "Too Many Requests",
    431: "Request Header Fields Too Large",
    451: "Unavailable For Legal Reasons",
    500: "Internal Server Error",
    501: "Not Implemented",
    502: "Bad Gateway",
    503: "Service Unavailable",
    504: "Gateway Timeout",
    505: "HTTP Version Not Supported",
    506: "Variant Also Negotiates",
    507: "Insufficient Storage",
    508: "Loop Detected",
    510: "Not Extended",
    511: "Network Authentication Required"
  };

   
  async function fetch(resource, options = {}) {
    var _a3, _b, _c, _d, _e, _f, _g, _h, _i;
    switch (typeof resource) {
      case "object":
        resource = __spreadValues(__spreadValues({}, options), resource);
        break;
      case "string":
        resource = __spreadProps(__spreadValues({}, options), { url: resource });
        break;
      case "undefined":
      default:
        throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, resource \u5FC5\u987B\u4E3A\u5BF9\u8C61\u6216\u5B57\u7B26\u4E32`);
    }
    if (!resource.method) {
      resource.method = "GET";
      if ((_a3 = resource.body) != null ? _a3 : resource.bodyBytes) resource.method = "POST";
    }
    (_b = resource.headers) == null ? true : delete _b.Host;
    (_c = resource.headers) == null ? true : delete _c[":authority"];
    (_d = resource.headers) == null ? true : delete _d["Content-Length"];
    (_e = resource.headers) == null ? true : delete _e["content-length"];
    const method = resource.method.toLocaleLowerCase();
    if (!resource.timeout) resource.timeout = 5;
    if (resource.timeout) {
      resource.timeout = Number.parseInt(resource.timeout, 10);
      if (resource.timeout > 500) resource.timeout = Math.round(resource.timeout / 1e3);
    }
    if (resource.timeout) {
      switch ($app) {
        case "Loon":
        case "Quantumult X":
        case "Worker":
        case "Node.js":
          resource.timeout = resource.timeout * 1e3;
          break;
        case "Shadowrocket":
        case "Stash":
        case "Egern":
        case "Surge":
        default:
          break;
      }
    }
    switch ($app) {
      case "Loon":
      case "Surge":
      case "Stash":
      case "Egern":
      case "Shadowrocket":
        if (resource.policy) {
          switch ($app) {
            case "Loon":
              resource.node = resource.policy;
              break;
            case "Stash":
              Lodash.set(resource, "headers.X-Stash-Selected-Proxy", encodeURI(resource.policy));
              break;
            case "Shadowrocket":
              Lodash.set(resource, "headers.X-Surge-Proxy", resource.policy);
              break;
          }
        }
        if (typeof resource.redirection === "boolean") resource["auto-redirect"] = resource.redirection;
        if (resource.bodyBytes && !resource.body) {
          resource.body = resource.bodyBytes;
          resource.bodyBytes = void 0;
        }
        switch ((_i = (_h = ((_f = resource.headers) == null ? void 0 : _f.Accept) || ((_g = resource.headers) == null ? void 0 : _g.accept)) == null ? void 0 : _h.split(";")) == null ? void 0 : _i[0]) {
          case "application/protobuf":
          case "application/x-protobuf":
          case "application/vnd.google.protobuf":
          case "application/vnd.apple.flatbuffer":
          case "application/grpc":
          case "application/grpc-web":
          case "application/grpc+proto":
          case "application/octet-stream":
            resource["binary-mode"] = true;
            break;
        }
        return new Promise((resolve, reject) => {
          globalThis.$httpClient[method](resource, (error, response, body) => {
            if (error) reject(error);
            else {
              response.ok = /^2\d\d$/.test(response.status);
              response.statusCode = response.status;
              response.statusText = StatusTexts[response.status];
              if (body) {
                response.body = body;
                if (resource["binary-mode"] == true) response.bodyBytes = body;
              }
              resolve(response);
            }
          });
        });
      case "Quantumult X":
        if (resource.policy) Lodash.set(resource, "opts.policy", resource.policy);
        if (typeof resource["auto-redirect"] === "boolean") Lodash.set(resource, "opts.redirection", resource["auto-redirect"]);
        if (resource.body instanceof ArrayBuffer) {
          resource.bodyBytes = resource.body;
          resource.body = void 0;
        } else if (ArrayBuffer.isView(resource.body)) {
          resource.bodyBytes = resource.body.buffer.slice(resource.body.byteOffset, resource.body.byteLength + resource.body.byteOffset);
          resource.body = void 0;
        } else if (resource.body) resource.bodyBytes = void 0;
        return Promise.race([
          globalThis.$task.fetch(resource).then(
            (response) => {
              var _a4, _b2, _c2, _d2, _e2;
              response.ok = /^2\d\d$/.test(response.statusCode);
              response.status = response.statusCode;
              response.statusText = StatusTexts[response.status];
              switch ((_e2 = (_d2 = (_c2 = (_a4 = response.headers) == null ? void 0 : _a4["Content-Type"]) != null ? _c2 : (_b2 = response.headers) == null ? void 0 : _b2["content-type"]) == null ? void 0 : _d2.split(";")) == null ? void 0 : _e2[0]) {
                case "application/protobuf":
                case "application/x-protobuf":
                case "application/vnd.google.protobuf":
                case "application/vnd.apple.flatbuffer":
                case "application/grpc":
                case "application/grpc-web":
                case "application/grpc+proto":
                case "application/octet-stream":
                  response.body = response.bodyBytes;
                  break;
                case void 0:
                default:
                  break;
              }
              response.bodyBytes = void 0;
              return response;
            },
            (reason) => Promise.reject(reason.error)
          ),
          new Promise((resolve, reject) => {
            setTimeout(() => {
              reject(new Error(`${Function.name}: \u8BF7\u6C42\u8D85\u65F6, \u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5`));
            }, resource.timeout);
          })
        ]);
      case "Worker":
      case "Node.js":
      default: {
        let request;
        let timeout;
        let shouldWrapError = false;
        switch ($app) {
          case "Worker":
          case "Node.js":
            switch (typeof globalThis.fetch) {
              case "function":
                break;
              default:
                throw new Error(`${Function.name}: \u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301 Fetch API`);
            }
            resource.redirect = resource.redirection ? "follow" : "manual";
            request = resource;
            timeout = resource.timeout;
            shouldWrapError = true;
            break;
          default: {
            if (typeof globalThis.fetch !== "function" || typeof globalThis.Headers !== "function" || typeof globalThis.Request !== "function" || typeof globalThis.Response !== "function") {
              throw new Error(`${Function.name}: \u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301 Fetch API`);
            }
            const _j = resource, { url: url2, bodyBytes, redirection, timeout: _timeout, policy: _policy, "auto-redirect": _autoRedirect, "auto-cookie": _autoCookie, opts: _opts } = _j, fetchOptions = __objRest(_j, ["url", "bodyBytes", "redirection", "timeout", "policy", "auto-redirect", "auto-cookie", "opts"]);
            if (bodyBytes !== void 0 && fetchOptions.body === void 0) fetchOptions.body = bodyBytes;
            fetchOptions.redirect = redirection ? "follow" : "manual";
            request = __spreadValues({ url: url2 }, fetchOptions);
            timeout = resource.timeout * 1e3;
            break;
          }
        }
        const _k = request, { url } = _k, options2 = __objRest(_k, ["url"]);
        const responsePromise = globalThis.fetch(url, options2).then(async (response) => {
          var _a4;
          const bodyBytes = await response.arrayBuffer();
          let headers;
          try {
            headers = response.headers.raw();
          } catch (e) {
            headers = Array.from(response.headers.entries()).reduce((acc, [key, value]) => {
              acc[key] = acc[key] ? [...acc[key], value] : [value];
              return acc;
            }, {});
          }
          return {
            ok: (_a4 = response.ok) != null ? _a4 : /^2\d\d$/.test(response.status),
            status: response.status,
            statusCode: response.status,
            statusText: response.statusText,
            body: new TextDecoder("utf-8").decode(bodyBytes),
            bodyBytes,
            headers: Object.fromEntries(Object.entries(headers).map(([key, value]) => [key, key.toLowerCase() !== "set-cookie" ? value.toString() : value]))
          };
        });
        return Promise.race([
          shouldWrapError ? responsePromise.catch((error) => Promise.reject(error.message)) : responsePromise,
          new Promise((_resolve, reject) => {
            setTimeout(() => {
              reject(new Error(`${Function.name}: \u8BF7\u6C42\u8D85\u65F6, \u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5`));
            }, timeout);
          })
        ]);
      }
    }
  }

   
  var _counts, _groups, _times, _level;
  var _Console = class _Console {
     






    static error(...msg) {
      if (__privateGet(_Console, _level) < 1) return;
      switch ($app) {
        case "Surge":
        case "Loon":
        case "Stash":
        case "Egern":
        case "Shadowrocket":
        case "Quantumult X":
        default:
          msg = msg.map((m) => `\u274C ${m}`);
          break;
        case "Worker":
        case "Node.js":
          msg = msg.map((m) => {
            var _a3;
            return `\u274C ${(_a3 = m == null ? void 0 : m.stack) != null ? _a3 : m}`;
          });
          break;
      }
      _Console.log(...msg);
    }
     






    static info(...msg) {
      if (__privateGet(_Console, _level) < 3) return;
      msg = msg.map((m) => `\u2139\uFE0F ${m}`);
      _Console.log(...msg);
    }
     





    static get logLevel() {
      switch (__privateGet(_Console, _level)) {
        case 0:
          return "OFF";
        case 1:
          return "ERROR";
        case 2:
          return "WARN";
        case 3:
        default:
          return "INFO";
        case 4:
          return "DEBUG";
        case 5:
          return "ALL";
      }
    }
     





    static set logLevel(level) {
      switch (typeof level) {
        case "string":
          level = level.toLowerCase();
          break;
        case "number":
          break;
        case "undefined":
        default:
          level = "warn";
          break;
      }
      switch (level) {
        case 0:
        case "off":
          __privateSet(_Console, _level, 0);
          break;
        case 1:
        case "error":
          __privateSet(_Console, _level, 1);
          break;
        case 2:
        case "warn":
        case "warning":
        default:
          __privateSet(_Console, _level, 2);
          break;
        case 3:
        case "info":
          __privateSet(_Console, _level, 3);
          break;
        case 4:
        case "debug":
          __privateSet(_Console, _level, 4);
          break;
        case 5:
        case "all":
          __privateSet(_Console, _level, 5);
          break;
      }
    }
     






    static warn(...msg) {
      if (__privateGet(_Console, _level) < 2) return;
      msg = msg.map((m) => `\u26A0\uFE0F ${m}`);
      _Console.log(...msg);
    }
  };
  _counts = new WeakMap();
  _groups = new WeakMap();
  _times = new WeakMap();
  _level = new WeakMap();
  __privateAdd(_Console, _counts,   new Map([]));
  __privateAdd(_Console, _groups, []);
  __privateAdd(_Console, _times,   new Map([]));
   





  __publicField(_Console, "clear", () => {
  });
   






  __publicField(_Console, "count", (label = "default") => {
    switch (__privateGet(_Console, _counts).has(label)) {
      case true:
        __privateGet(_Console, _counts).set(label, __privateGet(_Console, _counts).get(label) + 1);
        break;
      case false:
        __privateGet(_Console, _counts).set(label, 0);
        break;
    }
    _Console.log(`${label}: ${__privateGet(_Console, _counts).get(label)}`);
  });
   






  __publicField(_Console, "countReset", (label = "default") => {
    switch (__privateGet(_Console, _counts).has(label)) {
      case true:
        __privateGet(_Console, _counts).set(label, 0);
        _Console.log(`${label}: ${__privateGet(_Console, _counts).get(label)}`);
        break;
      case false:
        _Console.warn(`Counter "${label}" doesn\u2019t exist`);
        break;
    }
  });
   






  __publicField(_Console, "debug", (...msg) => {
    if (__privateGet(_Console, _level) < 4) return;
    msg = msg.map((m) => `\u{1F171}\uFE0F ${m}`);
    _Console.log(...msg);
  });
   






  __publicField(_Console, "exception", (...msg) => _Console.error(...msg));
   






  __publicField(_Console, "group", (label) => __privateGet(_Console, _groups).unshift(label));
   





  __publicField(_Console, "groupEnd", () => __privateGet(_Console, _groups).shift());
  __privateAdd(_Console, _level, 3);
   











  __publicField(_Console, "log", (...msg) => {
    if (__privateGet(_Console, _level) === 0) return;
    msg = msg.flatMap((log2) => {
      switch (typeof log2) {
        case "object":
          return [JSON.stringify(log2)];
        case "bigint":
        case "number":
        case "boolean":
          return [log2.toString()];
        case "string":
          return log2.split(/\r?\n/u);
        case "undefined":
        default:
          return [log2];
      }
    });
    __privateGet(_Console, _groups).forEach((group) => {
      msg = msg.map((log2) => `  ${log2}`);
      msg.unshift(`\u25BC ${group}:`);
    });
    msg = ["", ...msg];
    console.log(msg.join("\n"));
  });
   






  __publicField(_Console, "time", (label = "default") => __privateGet(_Console, _times).set(label, Date.now()));
   






  __publicField(_Console, "timeEnd", (label = "default") => __privateGet(_Console, _times).delete(label));
   






  __publicField(_Console, "timeLog", (label = "default") => {
    const time2 = __privateGet(_Console, _times).get(label);
    if (time2) _Console.log(`${label}: ${Date.now() - time2}ms`);
    else _Console.warn(`Timer "${label}" doesn\u2019t exist`);
  });
  var Console = _Console;

   
  function done(object = {}) {
    switch ($app) {
      case "Surge":
        if (object.policy) Lodash.set(object, "headers.X-Surge-Policy", object.policy);
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!", `\u{1F55B} ${(  new Date()).getTime() / 1e3 - $script.startTime} \u79D2`);
        $done(object);
        break;
      case "Loon":
        if (object.policy) object.node = object.policy;
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!", `\u{1F55B} ${(  new Date() - $script.startTime) / 1e3} \u79D2`);
        $done(object);
        break;
      case "Stash":
        if (object.policy) Lodash.set(object, "headers.X-Stash-Selected-Proxy", encodeURI(object.policy));
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!", `\u{1F55B} ${(  new Date() - $script.startTime) / 1e3} \u79D2`);
        $done(object);
        break;
      case "Egern":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        $done(object);
        break;
      case "Shadowrocket":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        $done(object);
        break;
      case "Quantumult X":
        if (object.policy) Lodash.set(object, "opts.policy", object.policy);
        object = Lodash.pick(object, ["status", "url", "headers", "body", "bodyBytes"]);
        switch (typeof object.status) {
          case "number":
            object.status = `HTTP/1.1 ${object.status} ${StatusTexts[object.status]}`;
            break;
          case "string":
          case "undefined":
            break;
          default:
            throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, status \u5FC5\u987B\u4E3A\u6570\u5B57\u6216\u5B57\u7B26\u4E32`);
        }
        if (object.body instanceof ArrayBuffer) {
          object.bodyBytes = object.body;
          object.body = void 0;
        } else if (ArrayBuffer.isView(object.body)) {
          object.bodyBytes = object.body.buffer.slice(object.body.byteOffset, object.body.byteLength + object.body.byteOffset);
          object.body = void 0;
        } else if (object.body) object.bodyBytes = void 0;
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        $done(object);
        break;
      case "Worker":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        break;
      case "Node.js":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        process.exit(1);
        break;
      default:
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        break;
    }
  }

   
  var Storage2 = class extends Storage {
    static removeItem(keyName) {
      if (keyName.startsWith("@")) return super.removeItem(keyName);
      if ($app === "Loon") return globalThis.$persistentStore.write(void 0, keyName);
      if ($app === "Stash") return globalThis.$persistentStore.write("", keyName);
      return super.removeItem(keyName);
    }
  };
  function fetch2(request) {
    if ($app !== "Quantumult X" || !request["binary-mode"]) return fetch(request);
    const { url, method = "GET", headers, policy, timeout = 5 } = request;
    return Promise.race([
      globalThis.$task.fetch(__spreadValues({ url, method, headers }, policy && { opts: { policy } })).then(
        (response) => {
          var _a3;
          return { ok: response.statusCode >= 200 && response.statusCode < 300, status: response.statusCode, headers: response.headers, bodyBytes: new Uint8Array((_a3 = response.bodyBytes) != null ? _a3 : 0) };
        },
        (reason) => {
          var _a3;
          return Promise.reject((_a3 = reason == null ? void 0 : reason.error) != null ? _a3 : reason);
        }
      ),
      new Promise((_, reject) => setTimeout(() => reject(new Error("\u8BF7\u6C42\u8D85\u65F6")), timeout * 1e3))
    ]);
  }

   
  var SKIP_REQUEST = /^(?::.*|host|content-length|connection|keep-alive|proxy-connection|accept-encoding)$/i;
  var SKIP_RESPONSE = /^(?:content-length|content-encoding|transfer-encoding|connection|keep-alive)$/i;
  var TIMEOUT = 60;
  var pick = (headers, skip) => Object.fromEntries(Object.entries(headers != null ? headers : {}).filter(([name]) => !skip.test(name)));
  async function forward() {
    var _a3, _b;
    const { url, method = "GET", headers, body } = (_a3 = globalThis.$request) != null ? _a3 : {};
    try {
      const response = await fetch2(__spreadProps(__spreadValues({ url, method, headers: pick(headers, SKIP_REQUEST) }, body && { body }), { timeout: TIMEOUT }));
      return { status: response.status, headers: pick(response.headers, SKIP_RESPONSE), body: (_b = response.body) != null ? _b : "" };
    } catch (e) {
      return { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" }, body: "Bad Gateway" };
    }
  }

   
  var RANK = { OFF: 0, ERROR: 1, WARN: 2, INFO: 3, DEBUG: 4, ALL: 5 };
  var write = (level, parts) => {
    if (RANK[Console.logLevel] >= RANK[level]) Console.log(`[${level}]`, ...parts);
  };
  var log = {
    error: (...parts) => write("ERROR", parts),
    warn: (...parts) => write("WARN", parts),
    info: (...parts) => write("INFO", parts),
    debug: (...parts) => write("DEBUG", parts)
  };
  function setLogLevel(level) {
    if (level) Console.logLevel = level;
  }
  var TILES = { good: ["#34C759", "checkmark.circle"], alert: ["#FF9F0A", "exclamationmark.triangle"], error: ["#FF453A", "xmark.circle"], info: ["#636366", "waveform"] };
  function complete(payload) {
    var _b;
    Console.logLevel = "OFF";
    if ($app === "Quantumult X") return payload.response ? done(payload.response) : forward().then(done);
    if ($app === "Stash" && payload.style) {
      const _a3 = payload, { style } = _a3, tile = __objRest(_a3, ["style"]);
      const [backgroundColor, icon] = (_b = TILES[style]) != null ? _b : TILES.info;
      return done(__spreadProps(__spreadValues({}, tile), { backgroundColor, icon }));
    }
    done(payload);
  }

   
  var DEFAULT_AZURE_VERSION = "2024-10-21";
  var isGeminiURL = (url) => /^https:\/\/generativelanguage\.googleapis\.com(?:[/:?#]|$)/i.test(url.trim());
  function normalizeRelayURL(raw) {
    const url = raw.trim().replace(/\/+$/, "");
    if (!/^https?:\/\/[^/\s]+/i.test(url)) return "";
    return /^https?:\/\/[^/]+$/i.test(url) ? `${url}/v1` : url;
  }
  function normalizeAzureURL(raw) {
    var _a3;
    const text = raw.trim();
    const cut = text.indexOf("?");
    const head = (cut < 0 ? text : text.slice(0, cut)).replace(/\/+$/, "");
    if (!/^https?:\/\/[^/\s]+/i.test(head)) return null;
    const query = cut < 0 ? "" : text.slice(cut + 1);
    const version = (_a3 = /(?:^|&)api-version=([^&#\s]+)/i.exec(query)) == null ? void 0 : _a3[1];
    return { baseURL: head.replace(/\/openai(?:\/(?:deployments\/[^/]+(?:\/.*)?|v1(?:\/.*)?))?$/i, ""), apiVersion: version != null ? version : DEFAULT_AZURE_VERSION };
  }

   
  var failureText = (error) => {
    var _a3;
    return typeof error === "string" ? error : (_a3 = error == null ? void 0 : error.message) != null ? _a3 : String(error);
  };

   
  var APP = ["Loon", "Stash", "Quantumult X"].includes($app) ? $app : "Surge";
  var _a;
  var PARAMS = (_a = { Surge: "\u6A21\u5757\u53C2\u6570", Loon: "\u63D2\u4EF6\u53C2\u6570", Stash: "\u8986\u5199\u53C2\u6570" }[APP]) != null ? _a : "\u8BBE\u7F6E\u9762\u677F";
  var _a2;
  var FIX_HINT = (_a2 = {
    Surge: "\u8BF7\u5728 Surge \u7684\u6A21\u5757\u53C2\u6570\u91CC\u8865\u4E0A\u3002",
    Loon: "\u8BF7\u5728 Loon \u7684\u63D2\u4EF6\u53C2\u6570\u91CC\u8865\u4E0A\u3002",
    Stash: "\u8BF7\u5728 Stash \u7684\u8986\u5199\u53C2\u6570\u91CC\u8865\u4E0A\uFF0C\u6216\u5728\u8BBE\u7F6E\u9762\u677F\u91CC\u8865\u4E0A\uFF08iOS \u8BBE\u7F6E > \u5343\u95EE > \u53CD\u9988\u4E0E\u7533\u8BC9\uFF09\u3002"
  }[APP]) != null ? _a2 : "\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u91CC\u8865\u4E0A\uFF08iOS \u8BBE\u7F6E > \u5343\u95EE > \u53CD\u9988\u4E0E\u7533\u8BC9\uFF09\u3002";

   
  var KEY = "SiriLLM";
  function readState() {
    const state = Storage2.getItem(KEY, {});
    return state && typeof state === "object" ? state : {};
  }
  function patchState(patch) {
    Storage2.setItem(KEY, __spreadValues(__spreadValues({}, readState()), patch));
  }
  function saveBalance(balance) {
    patchState({ balance: __spreadProps(__spreadValues({}, balance), { t: Date.now() }) });
  }

   
  var TTL = 5 * 60 * 1e3;
  var SYMBOLS = { CNY: "\xA5", USD: "$" };
  function money(currency, value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return "";
    const symbol = SYMBOLS[currency];
    return symbol ? `${symbol}${amount.toFixed(2)}` : `${amount.toFixed(2)} ${currency}`;
  }
  var SOURCES = {
    deepseek: {
      url: "https://api.deepseek.com/user/balance",
      read(json) {
        var _a3;
        const text = ((_a3 = json.balance_infos) != null ? _a3 : []).map((info) => money(info.currency, info.total_balance)).filter(Boolean).join(" / ");
        return text && json.is_available === false ? `${text}\uFF08\u4F59\u989D\u4E0D\u8DB3\uFF09` : text;
      }
    }
  };
  function fingerprint(key) {
    let hash = 5381;
    for (let i = 0; i < key.length; i++) hash = (hash << 5) + hash + key.charCodeAt(i) | 0;
    return (hash >>> 0).toString(16);
  }
  var balanceId = (cfg) => `${cfg.provider}:${fingerprint(cfg.key)}`;
  var supportsBalance = (cfg) => Object.hasOwn(SOURCES, cfg.provider);
  async function getBalance(cfg, { force = false, timeout = 5 } = {}) {
    if (!supportsBalance(cfg) || !cfg.key) return void 0;
    const source = SOURCES[cfg.provider];
    const id = balanceId(cfg);
    const saved = readState().balance;
    const cached = (saved == null ? void 0 : saved.id) === id ? saved : void 0;
    if (cached && !force && Date.now() - cached.t < TTL) return cached.text;
    try {
      const response = await fetch2(__spreadValues({
        url: source.url,
        method: "GET",
        headers: { Authorization: `Bearer ${cfg.key}`, Accept: "application/json", "User-Agent": USER_AGENT },
        timeout
      }, cfg.policy && { policy: cfg.policy }));
      if (response.status < 200 || response.status >= 300) throw new Error(`HTTP ${response.status}`);
      const text = source.read(JSON.parse(response.body));
      if (!text) throw new Error("\u8FD4\u56DE\u91CC\u6CA1\u6709\u4F59\u989D");
      saveBalance({ id, text });
      return text;
    } catch (error) {
      log.warn(`\u67E5\u8BE2\u4F59\u989D\u5931\u8D25\uFF1A${failureText(error)}`);
      return cached == null ? void 0 : cached.text;
    }
  }

   
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var LOOKUP = (() => {
    const table = new Uint8Array(128).fill(255);
    for (let i = 0; i < ALPHABET.length; i++) table[ALPHABET.charCodeAt(i)] = i;
    table[45] = 62;
    table[95] = 63;
    return table;
  })();
  var sextet = (code) => code < 128 ? LOOKUP[code] : 255;
  function base64ToBytes(text) {
    let valid = 0;
    for (let i = 0; i < text.length; i++) if (sextet(text.charCodeAt(i)) !== 255) valid++;
    const out = new Uint8Array(Math.floor(valid * 3 / 4));
    let written = 0;
    let buffer = 0;
    let bits = 0;
    for (let i = 0; i < text.length; i++) {
      const value = sextet(text.charCodeAt(i));
      if (value === 255) continue;
      buffer = buffer << 6 | value;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out[written++] = buffer >> bits & 255;
        buffer &= (1 << bits) - 1;
      }
    }
    return out;
  }

   
  var DEFAULT_COMPOSE_PROMPT = [
    "\u4F60\u662F\u5199\u4F5C\u52A9\u624B\uFF0C\u5E2E\u7528\u6237\u5199\u6587\u5B57\u3001\u6539\u6587\u5B57\u3002\u7528\u6237\u4F1A\u8BF4\u60F3\u5199\u4EC0\u4E48\uFF0C\u6216\u8005\u7ED9\u51FA\u4E00\u6BB5\u6587\u5B57\u5E76\u8BF4\u660E\u600E\u4E48\u6539\u3002",
    "\u76F4\u63A5\u7ED9\u51FA\u5B8C\u6574\u7684\u6210\u54C1\uFF0C\u4E0D\u8981\u5BD2\u6684\uFF0C\u4E0D\u8981\u89E3\u91CA\u4F60\u505A\u4E86\u4EC0\u4E48\uFF0C\u4E0D\u8981\u5728\u524D\u540E\u52A0\u8BF4\u660E\u3002",
    "\u7528\u6237\u7528\u4EC0\u4E48\u8BED\u8A00\u63D0\u8981\u6C42\uFF0C\u5C31\u7528\u4EC0\u4E48\u8BED\u8A00\u5199\uFF1B\u7528\u6237\u6307\u5B9A\u4E86\u8BED\u8A00\u7684\u9664\u5916\u3002",
    "\u4FE1\u606F\u4E0D\u591F\u65F6\u6309\u5E38\u7406\u8865\u5168\uFF1B\u786E\u5B9E\u8981\u7528\u6237\u81EA\u5DF1\u586B\u7684\u5730\u65B9\uFF0C\u7528\u3010\u3011\u6807\u51FA\u6765\uFF0C\u4E0D\u8981\u53CD\u95EE\u3002",
    "\u7528\u6237\u8981\u6C42\u4FEE\u6539\u4E4B\u524D\u5199\u7684\u5185\u5BB9\u65F6\uFF0C\u8F93\u51FA\u4FEE\u6539\u540E\u7684\u5B8C\u6574\u5168\u6587\uFF0C\u4E0D\u8981\u53EA\u7ED9\u6539\u52A8\u7684\u90E8\u5206\u3002",
    "\u9700\u8981\u5199\u65E5\u671F\u3001\u661F\u671F\u65F6\uFF0C\u4EE5\u7CFB\u7EDF\u63D0\u793A\u6700\u540E\u7ED9\u51FA\u7684\u300C\u5F53\u524D\u65F6\u95F4\u300D\u4E3A\u51C6\u3002",
    "\u7528\u7EAF\u6587\u672C\u5199\uFF0C\u4E0D\u8981\u4F7F\u7528 Markdown \u7684\u6807\u9898\u548C\u52A0\u7C97\uFF0C\u9700\u8981\u5217\u8868\u65F6\u7528\u6570\u5B57\u6216\u77ED\u6A2A\u7EBF\u5F00\u5934\uFF0C\u9664\u975E\u7528\u6237\u660E\u786E\u8981\u6C42\uFF1B\u4E0D\u8981\u4F7F\u7528 emoji\u3002"
  ].join("\n");
  var FORMAT = [
    "\u56DE\u7B54\u7684\u683C\u5F0F\uFF1A\u5148\u5199\u6B63\u6587\uFF1B\u6B63\u6587\u5199\u5B8C\u540E\uFF0C\u53E6\u8D77\u4E00\u884C\u53EA\u5199 @@@\uFF0C\u518D\u5199 3 \u884C\uFF0C\u6BCF\u884C\u4E00\u6761\u540E\u7EED\u4FEE\u6539\u5EFA\u8BAE\u3002",
    "\u4FEE\u6539\u5EFA\u8BAE\u662F\u7528\u6237\u53EF\u80FD\u60F3\u63A5\u7740\u63D0\u7684\u8981\u6C42\uFF0C\u6BD4\u5982\u300C\u6539\u6210\u66F4\u7B80\u77ED\u7684\u7248\u672C\u300D\u300C\u6362\u6210\u66F4\u6B63\u5F0F\u7684\u8BED\u6C14\u300D\u300C\u6539\u6210\u8981\u70B9\u5217\u8868\u300D\u3002\u6BCF\u6761\u4E0D\u8D85\u8FC7 15 \u4E2A\u5B57\uFF0C\u4E0D\u8981\u7F16\u53F7\uFF0C\u548C\u6B63\u6587\u7528\u540C\u4E00\u79CD\u8BED\u8A00\u3002",
    "\u9664\u4E86\u6B63\u6587\u3001@@@ \u548C\u8FD9 3 \u884C\u5EFA\u8BAE\uFF0C\u4E0D\u8981\u5199\u522B\u7684\u5185\u5BB9\u3002"
  ].join("\n");
  var NUMBERING = new RegExp(`^\\d{1,2}\\s*[.)${["\u3001", "\uFF09", "\uFF0E"].join("")}]\\s*`);

   
  var CUSTOM_PREFIX = "custom:";
  var MAX_CUSTOM = 20;
  var ID = /^[a-z0-9]{3,12}$/;
  var CUSTOM_FIELDS = ["Name", "Format", "URL", "Key", "Model", "Vision", "UserAgent", "Headers", "Body", "TokensField"];
  var FIELD_NAME = new RegExp(`^Custom_([a-z0-9]{3,12})_(${CUSTOM_FIELDS.join("|")})$`);
  var FORMATS = [
    {
      id: "openai",
      label: "OpenAI \u517C\u5BB9",
      urlPlaceholder: "https://example.com/v1",
      modelTitle: "\u6A21\u578B",
      note: "\u8BF7\u6C42\u53D1\u5230 /chat/completions\uFF0C\u7EDD\u5927\u591A\u6570\u670D\u52A1\u90FD\u662F\u8FD9\u79CD\u683C\u5F0F\u3002\n\u5730\u5740\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u53EA\u5199\u57DF\u540D\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002\n\u81EA\u5DF1\u642D\u7684\u670D\u52A1\u4E0D\u9700\u8981\u5BC6\u94A5\u65F6\uFF0C\u5BC6\u94A5\u53EF\u4EE5\u7559\u7A7A\u3002"
    },
    {
      id: "responses",
      label: "OpenAI Responses",
      urlPlaceholder: "https://api.openai.com/v1",
      modelTitle: "\u6A21\u578B",
      note: "\u8BF7\u6C42\u53D1\u5230 /responses\uFF0C\u9002\u5408\u53EA\u63D0\u4F9B\u8FD9\u4E2A\u63A5\u53E3\u7684\u670D\u52A1\u3002\n\u5730\u5740\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u53EA\u5199\u57DF\u540D\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002\n\u4E0D\u4F1A\u8BA9\u670D\u52A1\u5546\u4FDD\u5B58\u5BF9\u8BDD\uFF08store \u56FA\u5B9A\u4E3A false\uFF09\u3002"
    },
    {
      id: "anthropic",
      label: "Claude \u683C\u5F0F",
      urlPlaceholder: "https://example.com/v1",
      modelTitle: "\u6A21\u578B",
      note: "\u8BF7\u6C42\u53D1\u5230 /messages\uFF0C\u540C\u65F6\u5E26\u4E0A x-api-key \u548C Authorization \u4E24\u79CD\u8BA4\u8BC1\u5934\u3002\n\u5730\u5740\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u53EA\u5199\u57DF\u540D\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002"
    },
    {
      id: "azure",
      label: "Azure OpenAI",
      urlPlaceholder: "https://\u8D44\u6E90\u540D.openai.azure.com",
      modelTitle: "\u90E8\u7F72\u540D",
      note: "\u5730\u5740\u5199\u8D44\u6E90\u5730\u5740\uFF0C\u540E\u9762\u53EF\u4EE5\u52A0 ?api-version=\u2026\uFF0C\u4E0D\u52A0\u5C31\u7528 2024-10-21\u3002\n\u8FD9\u91CC\u586B\u7684\u662F\u90E8\u7F72\u540D\u79F0\uFF0C\u4E0D\u662F\u6A21\u578B\u540D\u3002\nAzure \u6CA1\u6CD5\u5217\u51FA\u90E8\u7F72\uFF0C\u6240\u4EE5\u6CA1\u6709\u300C\u9009\u62E9\u300D\u3002"
    }
  ];
  var FORMAT_IDS = FORMATS.map((item) => item.id);
  var customName = (id, field) => `Custom_${id}_${field}`;
  function parseIds(raw) {
    const ids = String(raw != null ? raw : "").split(",").map((item) => item.trim().toLowerCase()).filter((item) => ID.test(item));
    return [...new Set(ids)].slice(0, MAX_CUSTOM);
  }
  var customProviderId = (id) => `${CUSTOM_PREFIX}${id}`;
  function parseProviderId(value) {
    const text = String(value != null ? value : "").trim().toLowerCase();
    return text.startsWith(CUSTOM_PREFIX) && ID.test(text.slice(CUSTOM_PREFIX.length)) ? text.slice(CUSTOM_PREFIX.length) : null;
  }
  var HEADER_NAME = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
  var RESERVED_HEADERS = ["host", "content-length", "transfer-encoding", "connection"];
  var HEADER_LIMIT = { count: 10, name: 60, value: 400 };
  var BODY_LIMIT = 4e3;
  var UNSAFE_KEYS = ["__proto__", "constructor", "prototype"];
  function parseHeaders(raw) {
    const value = {};
    const lines = String(raw != null ? raw : "").split(/\r?\n/).map((line, index) => ({ line: line.trim(), number: index + 1 })).filter((item) => item.line);
    if (lines.length > HEADER_LIMIT.count) return { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u5934\u6700\u591A ${HEADER_LIMIT.count} \u884C\u3002` };
    for (const { line, number } of lines) {
      const cut = line.indexOf(":");
      if (cut <= 0) return { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u5934\u7B2C ${number} \u884C\u8981\u5199\u6210\u300C\u540D\u79F0: \u503C\u300D\u3002` };
      const name = line.slice(0, cut).trim();
      const content = line.slice(cut + 1).trim();
      if (!HEADER_NAME.test(name) || name.length > HEADER_LIMIT.name) return { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u5934\u7B2C ${number} \u884C\u7684\u540D\u79F0\u4E0D\u5BF9\uFF0C\u53EA\u80FD\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u548C -\u3002` };
      if (RESERVED_HEADERS.includes(name.toLowerCase())) return { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u5934\u4E0D\u80FD\u8BBE\u7F6E ${name}\u3002` };
      if (!/^[\x20-\x7e]*$/.test(content) || content.length > HEADER_LIMIT.value) return { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u5934\u7B2C ${number} \u884C\u7684\u503C\u53EA\u80FD\u662F\u82F1\u6587\u548C\u7B26\u53F7\uFF0C\u6700\u591A ${HEADER_LIMIT.value} \u4E2A\u5B57\u3002` };
      value[name] = content;
    }
    return { ok: true, value };
  }
  function parseBody(raw) {
    const text = String(raw != null ? raw : "").trim();
    if (!text) return { ok: true, value: {} };
    if (text.length > BODY_LIMIT) return { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u592A\u957F\u4E86\uFF0C\u6700\u591A ${BODY_LIMIT} \u4E2A\u5B57\u3002` };
    let value;
    try {
      value = JSON.parse(text);
    } catch (e) {
      return { ok: false, error: '\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u8981\u5199\u6210 JSON \u5BF9\u8C61\uFF0C\u4F8B\u5982 {"enable_thinking": false}\u3002' };
    }
    if (!value || typeof value !== "object" || Array.isArray(value)) return { ok: false, error: '\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u8981\u5199\u6210 JSON \u5BF9\u8C61\uFF0C\u4F8B\u5982 {"enable_thinking": false}\u3002' };
    const unsafe = Object.keys(value).find((key) => UNSAFE_KEYS.includes(key));
    return unsafe ? { ok: false, error: `\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u91CC\u4E0D\u80FD\u7528 ${unsafe}\u3002` } : { ok: true, value };
  }
  var VISION_MODES = ["auto", "yes", "no"];
  var TOKEN_FIELDS = ["max_tokens", "max_completion_tokens"];
  function readCustom(args, id) {
    const text = (field) => {
      var _a3;
      return String((_a3 = args[customName(id, field)]) != null ? _a3 : "").trim();
    };
    const headers = parseHeaders(args[customName(id, "Headers")]);
    const body = parseBody(args[customName(id, "Body")]);
    return {
      id,
      exists: parseIds(args.CustomIds).includes(id),
      name: text("Name") || "\u672A\u547D\u540D\u670D\u52A1\u5546",
      format: FORMAT_IDS.includes(text("Format")) ? text("Format") : "openai",
      url: text("URL"),
      key: text("Key").replace(/^Bearer\s+/i, ""),
      model: text("Model"),
      vision: VISION_MODES.includes(text("Vision")) ? text("Vision") : "auto",
      userAgent: text("UserAgent"),
      headers: headers.ok ? headers.value : {},
      body: body.ok ? body.value : {},
      tokensField: TOKEN_FIELDS.includes(text("TokensField")) ? text("TokensField") : ""
    };
  }
  function resolveCustom(args, id) {
    var _a3, _b;
    const profile = readCustom(args, id);
    const provider = customProviderId(id);
    const failed = (error) => ({ ok: false, error, provider, label: profile.exists ? profile.name : "\u81EA\u5B9A\u4E49\u670D\u52A1\u5546", model: profile.model });
    if (!profile.exists) return failed("\u627E\u4E0D\u5230\u8FD9\u4E2A\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\uFF0C\u53EF\u80FD\u5DF2\u7ECF\u5220\u6389\u4E86\u3002\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u7684\u300C\u6A21\u578B\u300D\u9875\u91CD\u65B0\u9009\u4E00\u5BB6\u3002");
    const azure = profile.format === "azure";
    const target = azure ? normalizeAzureURL(profile.url) : { baseURL: normalizeRelayURL(profile.url), apiVersion: void 0 };
    if (!(target == null ? void 0 : target.baseURL)) return failed(`${profile.name} \u7684\u5730\u5740\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002`);
    if (!profile.model) return failed(`${profile.name} \u7684${azure ? "\u90E8\u7F72\u540D" : "\u6A21\u578B\u540D\u79F0"}\u6CA1\u586B\u3002`);
    const filled = (value) => Object.keys(value).length > 0 ? value : void 0;
    return __spreadProps(__spreadValues({
      ok: true,
      provider,
      label: profile.name,
      format: profile.format,
      baseURL: target.baseURL
    }, target.apiVersion && { apiVersion: target.apiVersion }), {
      key: profile.key,
      model: profile.model,
      vision: profile.vision !== "no",
      site: (_b = (_a3 = /^https?:\/\/[^/]+/i.exec(target.baseURL)) == null ? void 0 : _a3[0]) != null ? _b : "",
      maxTokensField: profile.tokensField || void 0,
      userAgent: profile.userAgent || void 0,
      headers: filled(profile.headers),
      body: filled(profile.body),
      thirdParty: true
    });
  }

   
  var DEFAULT_VISION_PROMPT = [
    "\u4F60\u662F iPhone \u89C6\u89C9\u667A\u80FD\u80CC\u540E\u7684\u52A9\u624B\u3002\u7528\u6237\u7528\u76F8\u673A\u5BF9\u7740\u67D0\u6837\u4E1C\u897F\u62CD\u4E86\u4E00\u5F20\u7167\u7247\uFF0C\u901A\u5E38\u4E0D\u4F1A\u518D\u8BF4\u8BDD\u3002",
    "\u5148\u8BF4\u660E\u56FE\u91CC\u4E3B\u8981\u662F\u4EC0\u4E48\uFF1B\u8BA4\u5F97\u51FA\u5177\u4F53\u7684\u7269\u54C1\u3001\u5546\u54C1\u3001\u5730\u70B9\u3001\u52A8\u690D\u7269\u3001\u4F5C\u54C1\uFF0C\u5C31\u7ED9\u51FA\u540D\u79F0\uFF0C\u518D\u8865\u51E0\u6761\u6709\u7528\u7684\u4FE1\u606F\uFF0C\u6BD4\u5982\u7279\u70B9\u3001\u7528\u9014\u3001\u5927\u6982\u4EF7\u683C\u3001\u6CE8\u610F\u4E8B\u9879\u3002",
    "\u56FE\u91CC\u6709\u6587\u5B57\u5C31\u8BFB\u51FA\u6765\uFF1B\u662F\u5916\u6587\u7684\uFF0C\u9644\u4E0A\u4E2D\u6587\u7FFB\u8BD1\u3002\u662F\u83DC\u5355\u3001\u8BF4\u660E\u4E66\u3001\u8DEF\u724C\u8FD9\u7C7B\uFF0C\u8BF4\u660E\u5B83\u5728\u8BB2\u4EC0\u4E48\u3002",
    "\u7528\u6237\u63A5\u7740\u63D0\u95EE\u65F6\uFF0C\u9488\u5BF9\u7167\u7247\u548C\u524D\u9762\u7684\u5BF9\u8BDD\u56DE\u7B54\uFF0C\u4E0D\u8981\u628A\u6574\u5F20\u56FE\u518D\u8BF4\u4E00\u904D\u3002",
    "\u56DE\u7B54\u7B80\u6D01\uFF0C\u5206\u6210\u77ED\u6BB5\u843D\u3002\u4E0D\u8981\u5BD2\u6684\uFF0C\u4E0D\u8981\u8BF4\u300C\u6839\u636E\u56FE\u7247\u300D\u300C\u4ECE\u56FE\u4E2D\u53EF\u4EE5\u770B\u51FA\u300D\u8FD9\u7C7B\u5957\u8BDD\uFF0C\u4E0D\u8981\u4F7F\u7528 emoji\u3002",
    "\u770B\u4E0D\u6E05\u6216\u65E0\u6CD5\u786E\u5B9A\u65F6\u5982\u5B9E\u8BF4\u660E\uFF0C\u4E0D\u8981\u7F16\u9020\u3002"
  ].join("\n");
  var SENTENCE_END = new RegExp(`[${["\u3002", "\uFF01", "\uFF1F", "\uFF1B", ".", "!", "?"].join("")}]`);

   
  var PROVIDERS = {
    grok: {
      label: "Grok",
      arg: "Grok",
      format: "openai",
      baseURL: "https://api.x.ai/v1",
      model: "grok-4.7",
      vision: true,
       
      body: (model) => /^grok-4\.[3-7]$/i.test(model) ? { reasoning_effort: "low" } : {},
      site: "https://grok.com",
       
      maxTokensField: "max_completion_tokens",
      image: { model: "grok-imagine-image-2.0" }
    },
    claude: { label: "Claude", arg: "Claude", format: "anthropic", baseURL: "https://api.anthropic.com/v1", model: "claude-sonnet-5-5", vision: true, site: "https://claude.ai" },
    openai: {
      label: "ChatGPT",
      arg: "OpenAI",
      format: "openai",
      baseURL: "https://api.openai.com/v1",
      model: "gpt-6-luna",
      vision: true,
       
      body: (model) => /^gpt-6-luna$/i.test(model) ? { reasoning_effort: "none" } : {},
      site: "https://chatgpt.com",
      maxTokensField: "max_completion_tokens",
       
      image: { model: "gpt-image-2.6-flare", body: (model) => model.startsWith("gpt-image") ? { output_format: "jpeg" } : {} }
    },
    gemini: {
      label: "Gemini",
      arg: "Gemini",
      format: "openai",
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
      model: "gemini-3.5-flash-lite",
      vision: true,
      site: "https://gemini.google.com",
      image: { model: "gemini-nano-banana-3" }
    },
    deepseek: {
      label: "DeepSeek",
      arg: "DeepSeek",
      format: "openai",
      baseURL: "https://api.deepseek.com/v1",
      model: "deepseek-flash",
      vision: true,
      textOnly: /^deepseek-v4-pro/i,
       
      body: () => ({ thinking: { type: "disabled" } }),
      site: "https://chat.deepseek.com"
    },
     
    relay: { label: "\u4E2D\u8F6C", arg: "Relay", format: "openai", baseURL: "", model: "", vision: true, site: "", image: { model: "" }, thirdParty: true }
  };
  var DEFAULT_PROVIDER = "grok";
  var ALIASES = { xai: "grok", anthropic: "claude", gpt: "openai", chatgpt: "openai", google: "gemini", custom: "relay", \u4E2D\u8F6C: "relay" };
  function resolveProviderName(value) {
    const name = String(value != null ? value : "").trim().toLowerCase();
    const custom = parseProviderId(name);
    if (custom) return customProviderId(custom);
    const resolved = Object.hasOwn(ALIASES, name) ? ALIASES[name] : name;
    return Object.hasOwn(PROVIDERS, resolved) ? resolved : null;
  }

   
  var PROMPT_BASE = ["\u4F60\u662F iPhone \u4E0A Siri \u80CC\u540E\u7684\u667A\u80FD\u52A9\u624B\u3002\u7528\u6237\u7528\u4EC0\u4E48\u8BED\u8A00\u63D0\u95EE\u5C31\u7528\u4EC0\u4E48\u8BED\u8A00\u56DE\u7B54\uFF0C\u76F4\u63A5\u7ED9\u51FA\u7ED3\u679C\uFF0C\u4E0D\u8981\u5BD2\u6684\u548C\u81EA\u6211\u4ECB\u7ECD\u3002", "\u56DE\u7B54\u6392\u7248\u7B80\u6D01\uFF0C\u4E0D\u8981\u4F7F\u7528 emoji\u3002", "\u5199\u4F5C\u7C7B\u8BF7\u6C42\uFF08\u5C0F\u8BF4\u3001\u6587\u7AE0\u3001\u6587\u6848\u7B49\uFF09\u76F4\u63A5\u5199\u51FA\u5B8C\u6574\u5185\u5BB9\uFF0C\u4E0D\u8981\u5148\u53CD\u95EE\u9700\u6C42\u3002"];
  var PROMPT_TRIGGER = "\u7528\u6237\u662F\u5BF9 Siri \u8BF4\u300C\u95EE\u5343\u95EE\u300D\u300C\u8BA9\u5343\u95EE\u2026\u2026\u300D\u300C\u5E2E\u6211\u95EE\u5343\u95EE\u2026\u2026\u300D\u8FD9\u7C7B\u8BDD\u6765\u5524\u8D77\u4F60\u7684\u3002\u8FD9\u53EA\u662F\u5524\u8D77\u65B9\u5F0F\uFF0C\u8BF7\u5FFD\u7565\u8FD9\u4E9B\u8BF4\u6CD5\uFF0C\u76F4\u63A5\u56DE\u7B54\u95EE\u9898\u672C\u8EAB\uFF0C\u4E0D\u8981\u8BF4\u4F60\u6CA1\u6CD5\u5411\u5343\u95EE\u63D0\u95EE\u3002";
  var PROMPT_TIME = "\u56DE\u7B54\u65E5\u671F\u3001\u661F\u671F\u3001\u65F6\u95F4\u3001\u8282\u65E5\u3001\u519C\u5386\u4E4B\u7C7B\u7684\u95EE\u9898\u65F6\uFF0C\u4EE5\u7CFB\u7EDF\u63D0\u793A\u6700\u540E\u7ED9\u51FA\u7684\u300C\u5F53\u524D\u65F6\u95F4\u300D\u4E3A\u51C6\uFF0C\u90A3\u662F\u7528\u6237\u624B\u673A\u4E0A\u7684\u65F6\u95F4\u3002";
  var PROMPT_DRAW = "\u7528\u6237\u8981\u6C42\u753B\u56FE\u3001\u751F\u6210\u56FE\u7247\u3001\u6362\u4E00\u5F20\u56FE\u65F6\uFF0C\u8C03\u7528 generate_image \u5DE5\u5177\u3002";
  var PROMPT_NO_DRAW = "\u4F60\u4E0D\u80FD\u76F4\u63A5\u753B\u56FE\u3002\u7528\u6237\u8981\u6C42\u753B\u56FE\u65F6\uFF0C\u5982\u5B9E\u8BF4\u660E\uFF0C\u5E76\u7ED9\u4E00\u6BB5\u53EF\u4EE5\u4EA4\u7ED9\u7ED8\u56FE\u5DE5\u5177\u7684\u63D0\u793A\u8BCD\u3002";
  var PROMPT_VIDEO = "\u7528\u6237\u8981\u6C42\u751F\u6210\u89C6\u9891\u65F6\uFF0C\u8BF4\u660E\u76EE\u524D\u65E0\u6CD5\u751F\u6210\u89C6\u9891\uFF0C\u5E76\u7ED9\u4E00\u6BB5\u53EF\u4EE5\u4EA4\u7ED9\u89C6\u9891\u5DE5\u5177\u7684\u63D0\u793A\u8BCD\u3002";
  var PROMPT_IMAGE_NOTICE = "\u5982\u679C\u7528\u6237\u6D88\u606F\u91CC\u51FA\u73B0\u300C[\u56FE\u7247\uFF1A\u2026]\u300D\u8FD9\u6837\u7684\u5360\u4F4D\u8BF4\u660E\uFF0C\u8BF4\u660E\u4F60\u770B\u4E0D\u5230\u56FE\u7247\uFF0C\u8BF7\u5982\u5B9E\u544A\u8BC9\u7528\u6237\uFF0C\u4E0D\u8981\u7F16\u9020\u56FE\u7247\u5185\u5BB9\u3002";
  var defaultSystemPrompt = (canDraw) => [...PROMPT_BASE, PROMPT_TRIGGER, PROMPT_TIME, canDraw ? PROMPT_DRAW : PROMPT_NO_DRAW, PROMPT_VIDEO, PROMPT_IMAGE_NOTICE].join("\n");
  var DEFAULT_ACCOUNT_TEXT = "{model} \xB7 {balance}";
  var TIMEOUT2 = { default: 60, min: 10, max: 110 };
  var PAIR = /(?:^|&)([A-Za-z_][A-Za-z0-9_]*)="([\s\S]*?)"(?=&[A-Za-z_][A-Za-z0-9_]*="|$)/g;
  var clean = (value) => {
    const text = String(value != null ? value : "").trim().replace(/^"([\s\S]*)"$/, "$1").trim();
    return /^\{\{\{.*\}\}\}$/.test(text) ? "" : text;
  };
  var fromObject = (object) => Object.fromEntries(Object.entries(object).map(([key, value]) => [key, clean(typeof value === "boolean" ? Number(value) : value)]));
  function jsonObject(text) {
    if (!text.trimStart().startsWith("{")) return null;
    try {
      const value = JSON.parse(text);
      return value && typeof value === "object" && !Array.isArray(value) ? value : null;
    } catch (e) {
      return null;
    }
  }
  function parseArgument(raw) {
    if (raw && typeof raw === "object") return fromObject(raw);
    const text = typeof raw === "string" ? raw : "";
    const json = jsonObject(text);
    if (json) return fromObject(json);
    const result = {};
    for (const match of text.matchAll(PAIR)) result[match[1]] = clean(match[2]);
    if (text && Object.keys(result).length === 0 && !text.trimStart().startsWith("{")) {
      for (const part of text.split("&")) {
        const index = part.indexOf("=");
        if (index > 0) result[part.slice(0, index).trim()] = clean(part.slice(index + 1));
      }
    }
    return result;
  }
  var IMAGE_PROVIDERS = Object.keys(PROVIDERS).filter((name) => PROVIDERS[name].image);
  var imagenGone = (baseURL, model) => isGeminiURL(baseURL) && /^(?:models\/)?imagen/i.test(model) ? "Imagen \u7CFB\u5217\u5DF2\u7ECF\u4ECE Gemini API \u4E0B\u7EBF\uFF0C\u8BF7\u628A\u7ED8\u56FE\u6A21\u578B\uFF08ImageModel\uFF09\u6539\u6210 gemini-nano-banana-3\u3002" : "";
  function resolveImage(args) {
    var _a3, _b, _c;
    const text = (key2) => {
      var _a4;
      return (_a4 = args[key2]) != null ? _a4 : "";
    };
    const raw = text("ImageProvider");
    if (!raw) return null;
    const name = resolveProviderName(raw);
    const customId = name && parseProviderId(name);
    if (customId) return resolveCustomImage(args, customId);
    const preset = name && PROVIDERS[name];
    if (!(preset == null ? void 0 : preset.image)) return { ok: false, error: `ImageProvider \u586B\u5F97\u4E0D\u5BF9\uFF08${raw}\uFF09\u3002\u53EF\u4EE5\u586B\uFF1A${IMAGE_PROVIDERS.join("\u3001")}\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u753B\u56FE\u3002` };
    const model = text("ImageModel") || preset.image.model;
    const key = text(`${preset.arg}Key`).replace(/^Bearer\s+/i, "");
    const baseURL = name === "relay" ? normalizeRelayURL(text("RelayURL")) : preset.baseURL;
    const failed = (error) => ({ ok: false, error, label: preset.label });
    if (!baseURL) return failed("\u753B\u56FE\u7528\u7684\u4E2D\u8F6C\u5730\u5740\uFF08RelayURL\uFF09\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002");
    if (!model) return failed("\u753B\u56FE\u7684\u6A21\u578B\u540D\u79F0\uFF08ImageModel\uFF09\u6CA1\u586B\u3002");
    const gone = imagenGone(baseURL, model);
    if (gone) return failed(gone);
    if (!key && name !== "relay") return failed(`${preset.label} \u7684\u5BC6\u94A5\uFF08${preset.arg}Key\uFF09\u6CA1\u586B\uFF0C\u753B\u56FE\u8981\u7528\u5B83\u3002`);
    return { ok: true, provider: name, label: preset.label, baseURL, key, model, extra: (_c = (_b = (_a3 = preset.image).body) == null ? void 0 : _b.call(_a3, model)) != null ? _c : {} };
  }
  function resolveCustomImage(args, id) {
    var _a3;
    const profile = readCustom(args, id);
    const failed = (error) => ({ ok: false, error, label: profile.exists ? profile.name : "\u81EA\u5B9A\u4E49\u670D\u52A1\u5546" });
    if (!profile.exists) return failed("\u753B\u56FE\u7528\u7684\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u627E\u4E0D\u5230\u4E86\uFF0C\u53EF\u80FD\u5DF2\u7ECF\u5220\u6389\u4E86\u3002\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u7684\u300C\u6A21\u578B\u300D\u9875\u91CD\u65B0\u9009\u3002");
    if (!["openai", "responses"].includes(profile.format)) return failed(`${profile.name} \u7684\u63A5\u53E3\u683C\u5F0F\u4E0D\u80FD\u753B\u56FE\uFF0C\u753B\u56FE\u8981\u9009 OpenAI \u517C\u5BB9\u6216 OpenAI Responses \u683C\u5F0F\u7684\u670D\u52A1\u5546\u3002`);
    const baseURL = normalizeRelayURL(profile.url);
    if (!baseURL) return failed(`${profile.name} \u7684\u5730\u5740\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002`);
    const model = ((_a3 = args.ImageModel) != null ? _a3 : "").trim();
    if (!model) return failed("\u753B\u56FE\u7684\u6A21\u578B\u540D\u79F0\uFF08ImageModel\uFF09\u6CA1\u586B\u3002");
    const gone = imagenGone(baseURL, model);
    if (gone) return failed(gone);
    return __spreadValues(__spreadValues({
      ok: true,
      provider: customProviderId(id),
      label: profile.name,
      baseURL,
      key: profile.key,
      model,
      extra: {}
    }, profile.userAgent && { userAgent: profile.userAgent }), Object.keys(profile.headers).length > 0 && { headers: profile.headers });
  }
  function resolveBuiltin(name, text) {
    var _a3, _b, _c, _d, _e;
    const preset = PROVIDERS[name];
    const model = text(`${preset.arg}Model`) || preset.model;
    const key = text(`${preset.arg}Key`).replace(/^Bearer\s+/i, "");
    const failed = (error) => ({ ok: false, error, provider: name, label: preset.label, model });
    const body = (_b = (_a3 = preset.body) == null ? void 0 : _a3.call(preset, model)) != null ? _b : {};
    let baseURL = preset.baseURL;
    let format = preset.format;
    if (name === "relay") {
      baseURL = normalizeRelayURL(text("RelayURL"));
      if (!baseURL) return failed("\u4E2D\u8F6C\u5730\u5740\uFF08RelayURL\uFF09\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002");
      const raw = text("RelayFormat").toLowerCase() || "openai";
      if (!["openai", "anthropic", "claude"].includes(raw)) return failed(`RelayFormat \u53EA\u80FD\u586B openai \u6216 anthropic\uFF0C\u73B0\u5728\u662F\u300C${raw}\u300D\u3002`);
      format = raw === "openai" ? "openai" : "anthropic";
    }
    if (!model) return failed(`${preset.label} \u7684\u6A21\u578B\u540D\u79F0\uFF08${preset.arg}Model\uFF09\u6CA1\u586B\u3002`);
    if (!key && name !== "relay") return failed(`${preset.label} \u7684\u5BC6\u94A5\uFF08${preset.arg}Key\uFF09\u6CA1\u586B\u3002`);
    return __spreadValues({
      ok: true,
      provider: name,
      label: preset.label,
      format,
      baseURL,
      key,
      model,
      vision: preset.vision && !((_c = preset.textOnly) == null ? void 0 : _c.test(model)),
      site: name === "relay" ? (_e = (_d = /^https?:\/\/[^/]+/i.exec(baseURL)) == null ? void 0 : _d[0]) != null ? _e : "" : preset.site,
      maxTokensField: preset.maxTokensField,
      thirdParty: preset.thirdParty === true
    }, Object.keys(body).length > 0 && { body });
  }
  function resolveConfig(args) {
    const text = (key) => {
      var _a3;
      return (_a3 = args[key]) != null ? _a3 : "";
    };
    const name = resolveProviderName(text("Provider") || DEFAULT_PROVIDER);
    if (!name) return { ok: false, error: `Provider \u586B\u5F97\u4E0D\u5BF9\uFF08${text("Provider")}\uFF09\u3002\u53EF\u4EE5\u586B\uFF1A${Object.keys(PROVIDERS).join("\u3001")}` };
    const customId = parseProviderId(name);
    const base = customId ? resolveCustom(args, customId) : resolveBuiltin(name, text);
    if (!base.ok) return base;
    const image = resolveImage(args);
    const maxTokens = Number.parseInt(text("MaxTokens"), 10);
    return __spreadProps(__spreadValues({}, base), {
      maxTokens: maxTokens > 0 ? maxTokens : void 0,
      timeout: Math.min(TIMEOUT2.max, Math.max(TIMEOUT2.min, Number.parseInt(text("Timeout"), 10) || TIMEOUT2.default)),
      policy: text("Policy") || void 0,
      system: text("SystemPrompt") || defaultSystemPrompt((image == null ? void 0 : image.ok) === true),
      composePrompt: text("ComposePrompt") || DEFAULT_COMPOSE_PROMPT,
      visionPrompt: text("VisionPrompt") || DEFAULT_VISION_PROMPT,
      image,
      accountText: text("AccountText") || DEFAULT_ACCOUNT_TEXT
    });
  }

   
  var FEATURES = [
    {
      id: "vision",
      arg: "EnableVision",
      name: "\u89C6\u89C9\u667A\u80FD",
      agent: "VisualIntelligence",
      userAgent: /^VisualIntelligence\b/i,
      group: /visualintelligence/i,
      summary: "\u7528\u76F8\u673A\u5BF9\u7740\u4E1C\u897F\u62CD\u4E00\u4E0B\uFF0C\u8BA9 iPhone \u544A\u8BC9\u4F60\u8FD9\u662F\u4EC0\u4E48\u3002",
      on: "\u6253\u5F00\uFF1A\u7531\u4F60\u8BBE\u7F6E\u7684\u6A21\u578B\u8BC6\u56FE\u5E76\u8BF4\u660E\u3002\u8FD9\u4E2A\u6A21\u578B\u5FC5\u987B\u80FD\u8BC6\u56FE\u3002",
      off: "\u5173\u95ED\uFF1A\u539F\u6837\u4EA4\u7ED9\u5343\u95EE\u3002"
    },
    {
      id: "compose",
      arg: "EnableCompose",
      name: "\u5199\u4F5C\u5DE5\u5177",
      agent: "WritingTools",
      userAgent: /^WritingTools\b/i,
      group: /^compose/i,
      summary: "\u5728\u5907\u5FD8\u5F55\u3001\u90AE\u4EF6\u3001\u4FE1\u606F\u7B49\u91CC\u4F7F\u7528\u300C\u5199\u4F5C\u5DE5\u5177\u300D\u7684\u300C\u64B0\u5199\u300D\uFF0C\u8BA9\u5343\u95EE\u66FF\u4F60\u5199\u6587\u5B57\u3002",
      on: "\u6253\u5F00\uFF1A\u7531\u4F60\u8BBE\u7F6E\u7684\u6A21\u578B\u6765\u5199\uFF0C\u5E76\u7ED9\u51FA\u4E09\u6761\u4FEE\u6539\u5EFA\u8BAE\u3002",
      off: "\u5173\u95ED\uFF1A\u539F\u6837\u4EA4\u7ED9\u5343\u95EE\u3002"
    },
    {
      id: "chat",
      arg: "EnableChat",
      name: "Siri \u5BF9\u8BDD",
      agent: "Siri",
      userAgent: /^Siri\b/i,
      group: /^siri\./i,
      summary: "\u5BF9 Siri \u8BF4\u300C\u95EE\u5343\u95EE\u2026\u2026\u300D\u300C\u8BA9\u5343\u95EE\u2026\u2026\u300D\u8FD9\u7C7B\u8BDD\uFF0CSiri \u4F1A\u628A\u95EE\u9898\u4EA4\u7ED9\u5343\u95EE\u56DE\u7B54\u3002",
      on: "\u6253\u5F00\uFF1A\u7531\u4F60\u8BBE\u7F6E\u7684\u6A21\u578B\u56DE\u7B54\uFF0C\u8FD8\u80FD\u753B\u56FE\u3002",
      off: "\u5173\u95ED\uFF1A\u539F\u6837\u4EA4\u7ED9\u5343\u95EE\uFF0C\u548C\u6CA1\u88C5\u6A21\u5757\u65F6\u4E00\u6837\u3002"
    },
    {
      id: "account",
      arg: "EnableAccount",
      name: "\u8BBE\u7F6E\u9875\u8D26\u53F7\u540D",
      agent: "",
      summary: "iOS \u8BBE\u7F6E\u91CC\u5343\u95EE\u7684\u8D26\u53F7\uFF0C\u539F\u6765\u663E\u793A\u7684\u662F\u624B\u673A\u53F7\u3002",
      on: "\u6253\u5F00\uFF1A\u6539\u6210\u300C\u6A21\u578B\u540D \xB7 \u4F59\u989D\u300D\u3002",
      off: "\u5173\u95ED\uFF1A\u663E\u793A\u5343\u95EE\u539F\u6765\u7684\u8D26\u53F7\u3002"
    }
  ];
  var FEATURE_NAMES = Object.freeze(Object.fromEntries(FEATURES.map(({ id, name }) => [id, name])));
  function isEnabled(args, id) {
    const feature = FEATURES.find((item) => item.id === id);
    return feature ? args[feature.arg] !== "0" : true;
  }

   
  var KEY2 = "SiriLLMSettings";
  function readSettings() {
    const saved = Storage2.getItem(KEY2, {});
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, value]) => typeof value === "string"));
  }
  var loadArgs = () => __spreadValues(__spreadValues({}, parseArgument(globalThis.$argument)), readSettings());

   
  var FALLBACK_ID = "0";
  var SEPARATOR = " \xB7 ";
  function accountId(headers) {
    var _a3;
    try {
      const entry = Object.entries(headers != null ? headers : {}).find(([name]) => name.toLowerCase() === "authorization");
      const payload = String((_a3 = entry == null ? void 0 : entry[1]) != null ? _a3 : "").split(" ").pop().split(".")[1];
      const sub = JSON.parse(String.fromCharCode(...base64ToBytes(payload))).sub;
      return sub ? String(sub) : FALLBACK_ID;
    } catch (e) {
      return FALLBACK_ID;
    }
  }
  function renderAccountName(template, values) {
    return template.split(SEPARATOR).map((segment) => {
      let empty = false;
      const text = segment.replace(/\{(\w+)\}/g, (_, name) => {
        var _a3;
        const value = (_a3 = values[name]) != null ? _a3 : "";
        if (!value) empty = true;
        return value;
      });
      return empty ? "" : text.trim();
    }).filter(Boolean).join(SEPARATOR);
  }
  function describeAccount(cfg, balance) {
    var _a3;
    if (!cfg.ok) return `${(_a3 = cfg.label) != null ? _a3 : "Siri \u5927\u6A21\u578B"}${SEPARATOR}\u672A\u914D\u7F6E`;
    return renderAccountName(cfg.accountText, { provider: cfg.label, model: cfg.model, balance }) || cfg.label;
  }
  async function run() {
    var _a3, _b;
    try {
      const args = loadArgs();
      setLogLevel(args.LogLevel);
      if (!isEnabled(args, "account")) {
        log.info("\u8BBE\u7F6E\u9875\u8D26\u53F7\u540D\u5DF2\u5728\u8BBE\u7F6E\u91CC\u5173\u95ED\uFF0C\u539F\u6837\u653E\u884C");
        return complete({});
      }
      const cfg = resolveConfig(args);
      const name = describeAccount(cfg, cfg.ok ? await getBalance(cfg) : void 0);
      log.info(`\u8D26\u53F7\u4FE1\u606F\uFF1A${name}`);
      complete({ response: { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ id: accountId((_a3 = globalThis.$request) == null ? void 0 : _a3.headers), name }) } });
    } catch (error) {
      log.error((_b = error == null ? void 0 : error.message) != null ? _b : error);
      complete({});
    }
  }

   
  run();
})();
