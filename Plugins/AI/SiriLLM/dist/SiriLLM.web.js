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

   
  function time(format, ts) {
    const date = ts ? new Date(ts) :   new Date();
    const Time = {
      YY: date.getFullYear().toString().substring(3),
      yyyy: date.getFullYear().toString(),
      MM: (date.getMonth() + 1).toString().padStart(2, "0"),
      dd: date.getDate().toString().padStart(2, "0"),
      HH: date.getHours().toString().padStart(2, "0"),
      mm: date.getMinutes().toString().padStart(2, "0"),
      sss: date.getMilliseconds().toString().padStart(3, "0"),
      ss: date.getSeconds().toString().padStart(2, "0"),
      S: `${Math.floor(date.getMonth() / 3) + 1}`
    };
    for (const [key, value] of Object.entries(Time)) {
      format = format.replace(key, value);
    }
    return format;
  }

   
  function wait(delay = 1e3) {
    return new Promise((resolve) => setTimeout(resolve, delay));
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

   
  var headerOf = (headers, name) => {
    var _a3, _b;
    return String((_b = (_a3 = Object.entries(headers != null ? headers : {}).find(([key]) => key.toLowerCase() === name.toLowerCase())) == null ? void 0 : _a3[1]) != null ? _b : "");
  };

   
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

   
  var DEFAULT_AZURE_VERSION = "2024-10-21";
  var GEMINI_ROOT = "https://generativelanguage.googleapis.com/v1beta";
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
  var TEMPLATES = [
    { id: "blank-openai", group: "\u901A\u7528", name: "OpenAI \u517C\u5BB9", format: "openai", url: "", note: "\u81EA\u5DF1\u586B\u5730\u5740\uFF0C\u5927\u591A\u6570\u670D\u52A1\u90FD\u80FD\u7528" },
    { id: "blank-claude", group: "\u901A\u7528", name: "Claude \u683C\u5F0F", format: "anthropic", url: "", note: "\u63D0\u4F9B /messages \u63A5\u53E3\u7684\u670D\u52A1" },
    { id: "openai-responses", group: "\u901A\u7528", name: "OpenAI Responses", format: "responses", url: "https://api.openai.com/v1", note: "\u8D70 /responses \u63A5\u53E3" },
    { id: "azure", group: "\u901A\u7528", name: "Azure OpenAI", format: "azure", url: "", note: "\u5730\u5740\u662F https://\u8D44\u6E90\u540D.openai.azure.com\uFF0C\u6A21\u578B\u5904\u586B\u90E8\u7F72\u540D" },
    { id: "openrouter", group: "\u5E38\u7528\u670D\u52A1", name: "OpenRouter", format: "openai", url: "https://openrouter.ai/api/v1", note: "\u4E00\u4E2A\u5BC6\u94A5\u7528\u5F88\u591A\u5BB6\u7684\u6A21\u578B" },
    { id: "siliconflow", group: "\u5E38\u7528\u670D\u52A1", name: "\u7845\u57FA\u6D41\u52A8", format: "openai", url: "https://api.siliconflow.cn/v1", note: "\u56FD\u5185\uFF0C\u5F00\u6E90\u6A21\u578B\u591A" },
    { id: "dashscope", group: "\u5E38\u7528\u670D\u52A1", name: "\u901A\u4E49\u5343\u95EE\uFF08\u767E\u70BC\uFF09", format: "openai", url: "https://dashscope.aliyuncs.com/compatible-mode/v1", note: "\u963F\u91CC\u4E91\u767E\u70BC\u7684\u517C\u5BB9\u6A21\u5F0F" },
    { id: "moonshot", group: "\u5E38\u7528\u670D\u52A1", name: "Kimi\uFF08\u6708\u4E4B\u6697\u9762\uFF09", format: "openai", url: "https://api.moonshot.cn/v1", note: "\u56FD\u5185" },
    { id: "zhipu", group: "\u5E38\u7528\u670D\u52A1", name: "\u667A\u8C31 GLM", format: "openai", url: "https://open.bigmodel.cn/api/paas/v4", note: "\u56FD\u5185" },
    { id: "volcengine", group: "\u5E38\u7528\u670D\u52A1", name: "\u706B\u5C71\u65B9\u821F\uFF08\u8C46\u5305\uFF09", format: "openai", url: "https://ark.cn-beijing.volces.com/api/v3", note: "\u6A21\u578B\u5904\u586B\u6A21\u578B\u540D\u6216\u63A5\u5165\u70B9 ID" },
    { id: "minimax", group: "\u5E38\u7528\u670D\u52A1", name: "MiniMax\uFF08Claude \u683C\u5F0F\uFF09", format: "anthropic", url: "https://api.minimax.cn/anthropic/v1", note: "\u56FD\u5185\uFF0C\u7528 Claude \u683C\u5F0F" },
    { id: "mistral", group: "\u5E38\u7528\u670D\u52A1", name: "Mistral", format: "openai", url: "https://api.mistral.ai/v1", note: "" },
    { id: "groq", group: "\u5E38\u7528\u670D\u52A1", name: "Groq", format: "openai", url: "https://api.groq.com/openai/v1", note: "\u901F\u5EA6\u5F88\u5FEB" },
    { id: "together", group: "\u5E38\u7528\u670D\u52A1", name: "Together AI", format: "openai", url: "https://api.together.xyz/v1", note: "" },
    { id: "fireworks", group: "\u5E38\u7528\u670D\u52A1", name: "Fireworks AI", format: "openai", url: "https://api.fireworks.ai/inference/v1", note: "" },
    { id: "cerebras", group: "\u5E38\u7528\u670D\u52A1", name: "Cerebras", format: "openai", url: "https://api.cerebras.ai/v1", note: "\u901F\u5EA6\u5F88\u5FEB" },
    { id: "nvidia", group: "\u5E38\u7528\u670D\u52A1", name: "NVIDIA NIM", format: "openai", url: "https://integrate.api.nvidia.com/v1", note: "" },
    { id: "huggingface", group: "\u5E38\u7528\u670D\u52A1", name: "Hugging Face", format: "openai", url: "https://router.huggingface.co/v1", note: "" },
    { id: "modelscope", group: "\u5E38\u7528\u670D\u52A1", name: "\u9B54\u642D ModelScope", format: "openai", url: "https://api-inference.modelscope.cn/v1", note: "\u56FD\u5185" },
    { id: "ollama", group: "\u672C\u673A", name: "Ollama", format: "openai", url: "", note: "\u5730\u5740\u586B http://\u7535\u8111\u7684\u5C40\u57DF\u7F51\u5730\u5740:11434/v1\uFF0C\u4E0D\u9700\u8981\u5BC6\u94A5" },
    { id: "lmstudio", group: "\u672C\u673A", name: "LM Studio", format: "openai", url: "", note: "\u5730\u5740\u586B http://\u7535\u8111\u7684\u5C40\u57DF\u7F51\u5730\u5740:1234/v1\uFF0C\u4E0D\u9700\u8981\u5BC6\u94A5" }
  ];
  var customName = (id, field) => `Custom_${id}_${field}`;
  function parseCustomName(name) {
    const match = FIELD_NAME.exec(name);
    return match ? { id: match[1], field: match[2] } : null;
  }
  function parseIds(raw) {
    const ids = String(raw != null ? raw : "").split(",").map((item) => item.trim().toLowerCase()).filter((item) => ID.test(item));
    return [...new Set(ids)].slice(0, MAX_CUSTOM);
  }
  var isCustomId = (id) => ID.test(id);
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
       
      body: (model2) => /^grok-4\.[3-7]$/i.test(model2) ? { reasoning_effort: "low" } : {},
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
       
      body: (model2) => /^gpt-6-luna$/i.test(model2) ? { reasoning_effort: "none" } : {},
      site: "https://chatgpt.com",
      maxTokensField: "max_completion_tokens",
       
      image: { model: "gpt-image-2.6-flare", body: (model2) => model2.startsWith("gpt-image") ? { output_format: "jpeg" } : {} }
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
    const json2 = jsonObject(text);
    if (json2) return fromObject(json2);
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
  var imagenGone = (baseURL, model2) => isGeminiURL(baseURL) && /^(?:models\/)?imagen/i.test(model2) ? "Imagen \u7CFB\u5217\u5DF2\u7ECF\u4ECE Gemini API \u4E0B\u7EBF\uFF0C\u8BF7\u628A\u7ED8\u56FE\u6A21\u578B\uFF08ImageModel\uFF09\u6539\u6210 gemini-nano-banana-3\u3002" : "";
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
    const model2 = text("ImageModel") || preset.image.model;
    const key = text(`${preset.arg}Key`).replace(/^Bearer\s+/i, "");
    const baseURL = name === "relay" ? normalizeRelayURL(text("RelayURL")) : preset.baseURL;
    const failed = (error) => ({ ok: false, error, label: preset.label });
    if (!baseURL) return failed("\u753B\u56FE\u7528\u7684\u4E2D\u8F6C\u5730\u5740\uFF08RelayURL\uFF09\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002");
    if (!model2) return failed("\u753B\u56FE\u7684\u6A21\u578B\u540D\u79F0\uFF08ImageModel\uFF09\u6CA1\u586B\u3002");
    const gone = imagenGone(baseURL, model2);
    if (gone) return failed(gone);
    if (!key && name !== "relay") return failed(`${preset.label} \u7684\u5BC6\u94A5\uFF08${preset.arg}Key\uFF09\u6CA1\u586B\uFF0C\u753B\u56FE\u8981\u7528\u5B83\u3002`);
    return { ok: true, provider: name, label: preset.label, baseURL, key, model: model2, extra: (_c = (_b = (_a3 = preset.image).body) == null ? void 0 : _b.call(_a3, model2)) != null ? _c : {} };
  }
  function resolveCustomImage(args, id) {
    var _a3;
    const profile = readCustom(args, id);
    const failed = (error) => ({ ok: false, error, label: profile.exists ? profile.name : "\u81EA\u5B9A\u4E49\u670D\u52A1\u5546" });
    if (!profile.exists) return failed("\u753B\u56FE\u7528\u7684\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u627E\u4E0D\u5230\u4E86\uFF0C\u53EF\u80FD\u5DF2\u7ECF\u5220\u6389\u4E86\u3002\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u7684\u300C\u6A21\u578B\u300D\u9875\u91CD\u65B0\u9009\u3002");
    if (!["openai", "responses"].includes(profile.format)) return failed(`${profile.name} \u7684\u63A5\u53E3\u683C\u5F0F\u4E0D\u80FD\u753B\u56FE\uFF0C\u753B\u56FE\u8981\u9009 OpenAI \u517C\u5BB9\u6216 OpenAI Responses \u683C\u5F0F\u7684\u670D\u52A1\u5546\u3002`);
    const baseURL = normalizeRelayURL(profile.url);
    if (!baseURL) return failed(`${profile.name} \u7684\u5730\u5740\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002`);
    const model2 = ((_a3 = args.ImageModel) != null ? _a3 : "").trim();
    if (!model2) return failed("\u753B\u56FE\u7684\u6A21\u578B\u540D\u79F0\uFF08ImageModel\uFF09\u6CA1\u586B\u3002");
    const gone = imagenGone(baseURL, model2);
    if (gone) return failed(gone);
    return __spreadValues(__spreadValues({
      ok: true,
      provider: customProviderId(id),
      label: profile.name,
      baseURL,
      key: profile.key,
      model: model2,
      extra: {}
    }, profile.userAgent && { userAgent: profile.userAgent }), Object.keys(profile.headers).length > 0 && { headers: profile.headers });
  }
  var resolveImageConfig = (args) => resolveImage(args);
  function resolveBuiltin(name, text) {
    var _a3, _b, _c, _d, _e;
    const preset = PROVIDERS[name];
    const model2 = text(`${preset.arg}Model`) || preset.model;
    const key = text(`${preset.arg}Key`).replace(/^Bearer\s+/i, "");
    const failed = (error) => ({ ok: false, error, provider: name, label: preset.label, model: model2 });
    const body = (_b = (_a3 = preset.body) == null ? void 0 : _a3.call(preset, model2)) != null ? _b : {};
    let baseURL = preset.baseURL;
    let format = preset.format;
    if (name === "relay") {
      baseURL = normalizeRelayURL(text("RelayURL"));
      if (!baseURL) return failed("\u4E2D\u8F6C\u5730\u5740\uFF08RelayURL\uFF09\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002");
      const raw = text("RelayFormat").toLowerCase() || "openai";
      if (!["openai", "anthropic", "claude"].includes(raw)) return failed(`RelayFormat \u53EA\u80FD\u586B openai \u6216 anthropic\uFF0C\u73B0\u5728\u662F\u300C${raw}\u300D\u3002`);
      format = raw === "openai" ? "openai" : "anthropic";
    }
    if (!model2) return failed(`${preset.label} \u7684\u6A21\u578B\u540D\u79F0\uFF08${preset.arg}Model\uFF09\u6CA1\u586B\u3002`);
    if (!key && name !== "relay") return failed(`${preset.label} \u7684\u5BC6\u94A5\uFF08${preset.arg}Key\uFF09\u6CA1\u586B\u3002`);
    return __spreadValues({
      ok: true,
      provider: name,
      label: preset.label,
      format,
      baseURL,
      key,
      model: model2,
      vision: preset.vision && !((_c = preset.textOnly) == null ? void 0 : _c.test(model2)),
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
  function maskKey(key) {
    return key.length > 12 ? `${key.slice(0, 4)}\u2026${key.slice(-4)}` : "\u5DF2\u586B\u5199";
  }

   
  var KEY = "SiriLLMSettings";
  function readSettings() {
    const saved = Storage2.getItem(KEY, {});
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, value]) => typeof value === "string"));
  }
  var loadArgs = () => __spreadValues(__spreadValues({}, parseArgument(globalThis.$argument)), readSettings());
  function saveSettings({ set = {}, remove = [] } = {}) {
    const next = __spreadValues(__spreadValues({}, readSettings()), set);
    for (const name of remove) delete next[name];
    pruneCustom(next);
    if (Object.keys(next).length > 0) Storage2.setItem(KEY, next);
    else Storage2.removeItem(KEY);
    return next;
  }
  function pruneCustom(settings) {
    const ids = new Set(parseIds(settings.CustomIds));
    if (ids.size === 0) delete settings.CustomIds;
    for (const name of Object.keys(settings)) {
      const parsed = parseCustomName(name);
      if (parsed && !ids.has(parsed.id)) delete settings[name];
    }
  }
  function clearSettings({ keepCustom = false } = {}) {
    const kept = keepCustom ? Object.entries(readSettings()).filter(([name]) => name === "CustomIds" || parseCustomName(name)) : [];
    if (kept.length > 0) Storage2.setItem(KEY, Object.fromEntries(kept));
    else Storage2.removeItem(KEY);
  }

   
  var pad = (n) => String(n).padStart(2, "0");
  var WEEKDAYS = "\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D";
  function lunarDayName(day) {
    if (day === 10) return "\u521D\u5341";
    if (day === 20) return "\u4E8C\u5341";
    if (day === 30) return "\u4E09\u5341";
    return ["\u521D", "\u5341", "\u5EFF"][Math.floor(day / 10)] + "\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[day % 10 - 1];
  }
  function lunarText(date, intl) {
    try {
      const format = new intl.DateTimeFormat("zh-CN-u-ca-chinese", { year: "numeric", month: "long", day: "numeric" });
      if (format.resolvedOptions().calendar !== "chinese") return "";
      const parts = Object.fromEntries(format.formatToParts(date).map((part) => [part.type, part.value]));
      const day = Number.parseInt(parts.day, 10);
      return parts.yearName && parts.month && day >= 1 && day <= 30 ? `${parts.yearName}\u5E74${parts.month}${lunarDayName(day)}` : "";
    } catch (e) {
      return "";
    }
  }
  function timeZoneName(intl) {
    var _a3;
    try {
      return (_a3 = intl.DateTimeFormat().resolvedOptions().timeZone) != null ? _a3 : "";
    } catch (e) {
      return "";
    }
  }
  function describeNow(date =   new Date(), intl = globalThis.Intl) {
    const offset = -date.getTimezoneOffset();
    const minutes = Math.abs(offset) % 60;
    const utc = `UTC${offset >= 0 ? "+" : "-"}${Math.floor(Math.abs(offset) / 60)}${minutes ? `:${pad(minutes)}` : ""}`;
    const zone = [utc, timeZoneName(intl)].filter(Boolean).join("\uFF0C");
    const lunar = lunarText(date, intl);
    return `\u5F53\u524D\u65F6\u95F4\uFF1A${date.getFullYear()}\u5E74${date.getMonth() + 1}\u6708${date.getDate()}\u65E5 \u661F\u671F${WEEKDAYS[date.getDay()]} ${pad(date.getHours())}:${pad(date.getMinutes())}\uFF08${zone}\uFF09${lunar ? `\uFF0C\u519C\u5386${lunar}` : ""}\u3002`;
  }

   
  var ANTHROPIC_VERSION = "2023-06-01";
  var ANTHROPIC_DEFAULT_MAX_TOKENS = 16e3;
  var UpstreamError = class extends Error {
    constructor(message, status) {
      super(message);
      this.name = "UpstreamError";
      this.status = status;
    }
  };
  var failureText = (error) => {
    var _a3;
    return typeof error === "string" ? error : (_a3 = error == null ? void 0 : error.message) != null ? _a3 : String(error);
  };
  var DROPPED = /\bEOF\b|connection reset|broken pipe|socket hang up|stream closed|unexpected end/i;
  var BUSY_STATUS = 503;
  var BUSY_PAUSE_MS = 1e3;
  var MIN_RETRY_SECONDS = 10;
  async function fetchWithRetry(request, now = Date.now, pause = wait) {
    const started = now();
    const secondsLeft2 = () => Math.floor(((Number(request.timeout) || 0) * 1e3 - (now() - started)) / 1e3);
    let response;
    let left;
    try {
      response = await fetch2(request);
    } catch (error) {
      left = secondsLeft2();
      if (!DROPPED.test(failureText(error)) || left < MIN_RETRY_SECONDS) throw error;
      return fetch2(__spreadProps(__spreadValues({}, request), { timeout: left }));
    }
    if (response.status !== BUSY_STATUS) return response;
    left = secondsLeft2();
    if (left < MIN_RETRY_SECONDS) return response;
    log.info(`\u4E0A\u6E38\u56DE ${BUSY_STATUS}\uFF08\u592A\u5FD9\uFF09\uFF0C${BUSY_PAUSE_MS / 1e3} \u79D2\u540E\u91CD\u53D1\u4E00\u6B21`);
    await pause(BUSY_PAUSE_MS);
    return fetch2(__spreadProps(__spreadValues({}, request), { timeout: left - BUSY_PAUSE_MS / 1e3 }));
  }
  function endpoint(baseURL, path) {
    const base = baseURL.trim().replace(/\/+$/, "");
    return base.endsWith(path) ? base : `${base}${path}`;
  }
  var apiRoot = (baseURL) => baseURL.trim().replace(/\/+$/, "").replace(/\/(?:chat\/completions|messages|responses)$/, "");
  function authHeaders(cfg) {
    if (cfg.format === "anthropic") {
      const headers = { "anthropic-version": ANTHROPIC_VERSION };
      if (cfg.key) {
        headers["x-api-key"] = cfg.key;
        if (cfg.thirdParty || cfg.provider === "relay") headers.Authorization = `Bearer ${cfg.key}`;
      }
      return headers;
    }
    if (cfg.format === "azure") return cfg.key ? { "api-key": cfg.key } : {};
    return cfg.key ? { Authorization: `Bearer ${cfg.key}` } : {};
  }
  function mergeHeaders(base, extra) {
    const result = __spreadValues({}, base);
    for (const [name, value] of Object.entries(extra != null ? extra : {})) {
      for (const existing of Object.keys(result)) if (existing.toLowerCase() === name.toLowerCase()) delete result[existing];
      result[name] = value;
    }
    return result;
  }
  var requestHeaders = (cfg, defaults = {}) => mergeHeaders(__spreadValues(__spreadProps(__spreadValues({}, defaults), { Accept: "application/json", "User-Agent": cfg.userAgent || USER_AGENT }), authHeaders(cfg)), cfg.headers);
  function openAIContent(parts) {
    if (parts.every((p) => p.type === "text")) return parts.map((p) => p.text).join("\n");
    return parts.map((p) => p.type === "text" ? { type: "text", text: p.text } : { type: "image_url", image_url: { url: `data:${p.mime};base64,${p.data}` } });
  }
  var anthropicBlock = (part) => part.type === "text" ? { type: "text", text: part.text } : { type: "image", source: { type: "base64", media_type: part.mime, data: part.data } };
  var responsesPart = (role, part) => part.type === "text" ? { type: role === "assistant" ? "output_text" : "input_text", text: part.text } : { type: "input_image", image_url: `data:${part.mime};base64,${part.data}` };
  var azureEndpoint = (cfg, path) => {
    var _a3;
    return `${cfg.baseURL.replace(/\/+$/, "")}/openai/deployments/${encodeURIComponent(cfg.model)}${path}?api-version=${encodeURIComponent((_a3 = cfg.apiVersion) != null ? _a3 : DEFAULT_AZURE_VERSION)}`;
  };
  function buildRequest(cfg, system, messages, { maxTokens = cfg.maxTokens, tools } = {}) {
    var _a3;
    const headers = requestHeaders(cfg, { "Content-Type": "application/json" });
    const finish = (url, body2) => ({ url, headers, body: JSON.stringify(__spreadValues(__spreadValues({}, body2), cfg.body)) });
    if (cfg.format === "anthropic") {
      const body2 = {
        model: cfg.model,
        max_tokens: maxTokens || ANTHROPIC_DEFAULT_MAX_TOKENS,
        system,
        messages: messages.map((m) => ({ role: m.role, content: m.parts.map(anthropicBlock) }))
      };
      if (tools == null ? void 0 : tools.length) body2.tools = tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.parameters }));
      return finish(endpoint(cfg.baseURL, "/messages"), body2);
    }
    if (cfg.format === "responses") {
      const body2 = { model: cfg.model, stream: false, store: false, instructions: system, input: messages.map((m) => ({ role: m.role, content: m.parts.map((part) => responsesPart(m.role, part)) })) };
      if (maxTokens) body2.max_output_tokens = maxTokens;
      if (tools == null ? void 0 : tools.length) body2.tools = tools.map((t) => ({ type: "function", name: t.name, description: t.description, parameters: t.parameters }));
      return finish(endpoint(cfg.baseURL, "/responses"), body2);
    }
    const body = {
      model: cfg.model,
      stream: false,
      messages: [{ role: "system", content: system }, ...messages.map((m) => ({ role: m.role, content: openAIContent(m.parts) }))]
    };
    if (maxTokens) body[(_a3 = cfg.maxTokensField) != null ? _a3 : "max_tokens"] = maxTokens;
    if (tools == null ? void 0 : tools.length) body.tools = tools.map((t) => ({ type: "function", function: { name: t.name, description: t.description, parameters: t.parameters } }));
    return finish(cfg.format === "azure" ? azureEndpoint(cfg, "/chat/completions") : endpoint(cfg.baseURL, "/chat/completions"), body);
  }
  function errorMessage(body) {
    var _a3, _b, _c, _d;
    let message = body.trim();
    try {
      const json2 = JSON.parse(body);
      const error = (_c = (_b = (_a3 = json2.error) != null ? _a3 : json2.message) != null ? _b : json2.detail) != null ? _c : json2;
      message = typeof error === "string" ? error : (_d = error.message) != null ? _d : JSON.stringify(error);
    } catch (e) {
    }
    return message.replace(/\s+/g, " ").slice(0, 200) || "\uFF08\u6CA1\u6709\u5185\u5BB9\uFF09";
  }
  function notJsonError(status, body, contentType = "") {
    if (body.trim()) return new UpstreamError(`\u4E0A\u6E38\u8FD4\u56DE\u7684\u4E0D\u662F JSON\uFF1A${errorMessage(body)}`);
    return new UpstreamError(`\u4E0A\u6E38\u8FD4\u56DE ${status}\uFF0C\u4F46\u5185\u5BB9\u662F\u7A7A\u7684${contentType ? `\uFF08Content-Type: ${contentType}\uFF09` : ""}\u3002\u53EF\u80FD\u662F\u8FD9\u4E2A\u5165\u53E3\u6CA1\u5F00\u653E\u8FD9\u4E2A\u63A5\u53E3\uFF0C\u6216\u88AB\u5B83\u524D\u9762\u7684\u9632\u62A4\u62E6\u4E86\u3002`);
  }
  function toolArguments(raw) {
    if (raw && typeof raw === "object") return raw;
    try {
      return JSON.parse(String(raw));
    } catch (e) {
      return {};
    }
  }
  function extractResponses(json2) {
    const parts = json2.output.filter((item) => item.type === "message").flatMap((item) => typeof item.content === "string" ? [{ type: "output_text", text: item.content }] : Array.isArray(item.content) ? item.content : []);
    const text = parts.filter((part) => part.type === "output_text" || part.type === "text").map((part) => {
      var _a3;
      return (_a3 = part.text) != null ? _a3 : "";
    }).join("");
    const refusal = parts.filter((part) => part.type === "refusal").map((part) => {
      var _a3;
      return (_a3 = part.refusal) != null ? _a3 : "";
    }).join("");
    return {
      text: text || refusal || (typeof json2.output_text === "string" ? json2.output_text : ""),
      toolCalls: json2.output.filter((item) => item.type === "function_call").map((item) => ({ name: item.name, arguments: toolArguments(item.arguments) }))
    };
  }
  function extractReply(json2) {
    var _a3, _b, _c, _d, _e, _f, _g, _h, _i;
    if (json2.type === "error" || json2.error) throw new UpstreamError(`\u4E0A\u6E38\u62A5\u9519\uFF1A${errorMessage(JSON.stringify(json2))}`);
    if (json2.type === "response.output_text.delta") return { text: String((_a3 = json2.delta) != null ? _a3 : ""), toolCalls: [] };
    if (json2.type === "response.failed") throw new UpstreamError(`\u4E0A\u6E38\u62A5\u9519\uFF1A${errorMessage(JSON.stringify((_c = (_b = json2.response) == null ? void 0 : _b.error) != null ? _c : json2))}`);
    if (Array.isArray(json2.output)) return extractResponses(json2);
    if (typeof json2.type === "string" && json2.type.startsWith("response.")) return { text: "", toolCalls: [] };
    if (json2.type === "content_block_delta") return { text: ((_d = json2.delta) == null ? void 0 : _d.type) === "text_delta" ? json2.delta.text : "", toolCalls: [] };
    if (Array.isArray(json2.content)) {
      return {
        text: json2.content.filter((block) => block.type === "text").map((block) => block.text).join(""),
        toolCalls: json2.content.filter((block) => block.type === "tool_use").map((block) => ({ name: block.name, arguments: toolArguments(block.input) }))
      };
    }
    const choice = (_e = json2.choices) == null ? void 0 : _e[0];
    const message = choice == null ? void 0 : choice.message;
    const content = (_h = (_g = message == null ? void 0 : message.content) != null ? _g : (_f = choice == null ? void 0 : choice.delta) == null ? void 0 : _f.content) != null ? _h : message == null ? void 0 : message.refusal;
    return {
      text: Array.isArray(content) ? content.map((part) => {
        var _a4;
        return (_a4 = part.text) != null ? _a4 : "";
      }).join("") : typeof content === "string" ? content : "",
      toolCalls: ((_i = message == null ? void 0 : message.tool_calls) != null ? _i : []).map((call) => {
        var _a4, _b2;
        return { name: (_a4 = call.function) == null ? void 0 : _a4.name, arguments: toolArguments((_b2 = call.function) == null ? void 0 : _b2.arguments) };
      })
    };
  }
  function parseResponse(status, body, contentType) {
    if (status < 200 || status >= 300) throw new UpstreamError(`\u4E0A\u6E38\u8FD4\u56DE ${status}\uFF1A${errorMessage(body)}`, status);
    const reply = parseReplyBody(body, status, contentType);
    return __spreadProps(__spreadValues({}, reply), { text: stripThinking(reply.text) });
  }
  function parseReplyBody(body, status, contentType) {
    if (/^\s*(data|event):/.test(body)) {
      const text = body.split(/\r?\n\r?\n/).flatMap((block) => block.split(/\r?\n/).filter((line) => line.startsWith("data:"))).map((line) => line.slice(5).trim()).filter((data) => data && data !== "[DONE]").map((data) => extractReply(JSON.parse(data)).text).join("");
      return { text, toolCalls: [] };
    }
    let json2;
    try {
      json2 = JSON.parse(body);
    } catch (e) {
      throw notJsonError(status, body, contentType);
    }
    return extractReply(json2);
  }
  var THINK_BLOCK = /^\s*<(think|thinking|thought|reasoning)>[\s\S]*?<\/\1>\s*/i;
  function stripThinking(text) {
    let rest = text;
    while (THINK_BLOCK.test(rest)) rest = rest.replace(THINK_BLOCK, "");
    return rest;
  }
  async function callModel(cfg, messages, { maxTokens, timeout = cfg.timeout, tools, now =   new Date(), system = cfg.system } = {}) {
    const request = buildRequest(cfg, `${system}

${describeNow(now)}`, messages, __spreadProps(__spreadValues({}, maxTokens !== void 0 && { maxTokens }), { tools }));
    let response;
    try {
      response = await fetchWithRetry(__spreadValues({ url: request.url, method: "POST", headers: request.headers, body: request.body, timeout }, cfg.policy && { policy: cfg.policy }));
    } catch (error) {
      throw new UpstreamError(`\u8FDE\u4E0D\u4E0A\u6A21\u578B\u670D\u52A1\uFF1A${failureText(error)}`);
    }
    return parseResponse(response.status, typeof response.body === "string" ? response.body : "", headerOf(response.headers, "content-type"));
  }

   
  var APP = ["Loon", "Stash", "Quantumult X"].includes($app) ? $app : "Surge";
  var _a;
  var PARAMS = (_a = { Surge: "\u6A21\u5757\u53C2\u6570", Loon: "\u63D2\u4EF6\u53C2\u6570", Stash: "\u8986\u5199\u53C2\u6570" }[APP]) != null ? _a : "\u8BBE\u7F6E\u9762\u677F";
  var _a2;
  var FIX_HINT = (_a2 = {
    Surge: "\u8BF7\u5728 Surge \u7684\u6A21\u5757\u53C2\u6570\u91CC\u8865\u4E0A\u3002",
    Loon: "\u8BF7\u5728 Loon \u7684\u63D2\u4EF6\u53C2\u6570\u91CC\u8865\u4E0A\u3002",
    Stash: "\u8BF7\u5728 Stash \u7684\u8986\u5199\u53C2\u6570\u91CC\u8865\u4E0A\uFF0C\u6216\u5728\u8BBE\u7F6E\u9762\u677F\u91CC\u8865\u4E0A\uFF08iOS \u8BBE\u7F6E > \u5343\u95EE > \u53CD\u9988\u4E0E\u7533\u8BC9\uFF09\u3002"
  }[APP]) != null ? _a2 : "\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u91CC\u8865\u4E0A\uFF08iOS \u8BBE\u7F6E > \u5343\u95EE > \u53CD\u9988\u4E0E\u7533\u8BC9\uFF09\u3002";

   
  var KEY2 = "SiriLLM";
  var CHUNK_CHARS = 3e6;
  var MAX_CHUNKS = 4;
  function readState() {
    const state = Storage2.getItem(KEY2, {});
    return state && typeof state === "object" ? state : {};
  }
  function patchState(patch) {
    Storage2.setItem(KEY2, __spreadValues(__spreadValues({}, readState()), patch));
  }
  function recordTest({ ok: ok2, ms, provider, model: model2, error }) {
    patchState({ test: { ok: ok2, ms, provider, model: model2, t: Date.now(), error: error == null ? void 0 : error.slice(0, 200) } });
  }
  function resetStats() {
    patchState({ ok: 0, fail: 0, passed: 0, last: void 0, test: void 0, history: void 0 });
  }
  function saveBalance(balance2) {
    patchState({ balance: __spreadProps(__spreadValues({}, balance2), { t: Date.now() }) });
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
      read(json2) {
        var _a3;
        const text = ((_a3 = json2.balance_infos) != null ? _a3 : []).map((info) => money(info.currency, info.total_balance)).filter(Boolean).join(" / ");
        return text && json2.is_available === false ? `${text}\uFF08\u4F59\u989D\u4E0D\u8DB3\uFF09` : text;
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
  function cachedBalance(cfg) {
    if (!supportsBalance(cfg) || !cfg.key) return void 0;
    const saved = readState().balance;
    return (saved == null ? void 0 : saved.id) === balanceId(cfg) ? saved.text : void 0;
  }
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
  function bytesToBase64(bytes) {
    const parts = [];
    const total = bytes.length;
    for (let start = 0; start < total; start += 3e3) {
      let piece = "";
      const end = Math.min(start + 3e3, total);
      for (let i = start; i < end; i += 3) {
        const a = bytes[i];
        const b = i + 1 < total ? bytes[i + 1] : 0;
        const c = i + 2 < total ? bytes[i + 2] : 0;
        piece += ALPHABET[a >> 2] + ALPHABET[(a & 3) << 4 | b >> 4] + (i + 1 < total ? ALPHABET[(b & 15) << 2 | c >> 6] : "=") + (i + 2 < total ? ALPHABET[c & 63] : "=");
      }
      parts.push(piece);
    }
    return parts.join("");
  }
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
  var EXTENSIONS = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
  function describeImage(bytes) {
    const be32 = (i) => (bytes[i] << 24 | bytes[i + 1] << 16 | bytes[i + 2] << 8 | bytes[i + 3]) >>> 0;
    const be16 = (i) => bytes[i] << 8 | bytes[i + 1];
    const le16 = (i) => bytes[i] | bytes[i + 1] << 8;
    const le24 = (i) => bytes[i] | bytes[i + 1] << 8 | bytes[i + 2] << 16;
    const ascii = (i, length) => String.fromCharCode(...bytes.subarray(i, i + length));
    const result = (mime, width, height) => ({ mime, ext: EXTENSIONS[mime], width, height, known: true });
    if (bytes.length >= 24 && bytes[0] === 137 && ascii(1, 3) === "PNG") return result("image/png", be32(16), be32(20));
    if (bytes.length >= 4 && bytes[0] === 255 && bytes[1] === 216) {
      let i = 2;
      while (i + 9 < bytes.length) {
        if (bytes[i] !== 255) {
          i++;
          continue;
        }
        const marker = bytes[i + 1];
        if (marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204) return result("image/jpeg", be16(i + 7), be16(i + 5));
        i += marker === 216 || marker === 1 || marker >= 208 && marker <= 215 ? 2 : 2 + be16(i + 2);
      }
      return result("image/jpeg", 1024, 1024);
    }
    if (bytes.length >= 30 && ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") {
      const kind = ascii(12, 4);
      if (kind === "VP8X") return result("image/webp", 1 + le24(24), 1 + le24(27));
      if (kind === "VP8L") return result("image/webp", 1 + ((bytes[22] & 63) << 8 | bytes[21]), 1 + ((bytes[24] & 15) << 10 | bytes[23] << 2 | (bytes[22] & 192) >> 6));
      if (kind === "VP8 ") return result("image/webp", le16(26) & 16383, le16(28) & 16383);
      return result("image/webp", 1024, 1024);
    }
    return { mime: "image/png", ext: "png", width: 1024, height: 1024, known: false };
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
  var describeFeatures = (args) => FEATURES.map(({ id, arg, name, agent, summary, on, off }) => ({
    id,
    arg,
    name,
    summary,
    on,
    off,
    basis: agent ? `\u8BF7\u6C42\u7684 User-Agent \u4EE5 ${agent} \u5F00\u5934` : "\u8BF7\u6C42\u8D26\u53F7\u4FE1\u606F\u7684\u63A5\u53E3",
    enabled: isEnabled(args, id)
  }));

   
  var SEPARATOR = " \xB7 ";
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
  function describeAccount(cfg, balance2) {
    var _a3;
    if (!cfg.ok) return `${(_a3 = cfg.label) != null ? _a3 : "Siri \u5927\u6A21\u578B"}${SEPARATOR}\u672A\u914D\u7F6E`;
    return renderAccountName(cfg.accountText, { provider: cfg.label, model: cfg.model, balance: balance2 }) || cfg.label;
  }

   
  var official = (id) => {
    const { arg, label, model: model2 } = PROVIDERS[id];
    return [
      { name: `${arg}Key`, value: "", desc: [`[${label}] \u5BC6\u94A5`, "\u5728\u5B98\u65B9\u5F00\u53D1\u8005\u5E73\u53F0\u521B\u5EFA\uFF0C\u7F51\u9875\u7248\u7684\u8BA2\u9605\u767B\u5F55\u4E0D\u80FD\u7528\u3002"] },
      { name: `${arg}Model`, value: model2, desc: [`[${label}] \u6A21\u578B\u540D\u79F0`, "\u6539\u6210\u4F60\u7684\u8D26\u53F7\u80FD\u7528\u7684\u6A21\u578B\u3002"] }
    ];
  };
  var ON_OFF = ["1", "0"];
  var ARGUMENTS = [
    {
      name: "Provider",
      value: DEFAULT_PROVIDER,
      options: Object.keys(PROVIDERS),
      desc: ["[\u5BF9\u8BDD] \u73B0\u5728\u7528\u54EA\u4E00\u5BB6", "    \u251C grok: Grok\uFF08xAI\uFF09", "    \u251C claude: Claude\uFF08Anthropic\uFF09", "    \u251C openai: ChatGPT\uFF08OpenAI\uFF09", "    \u251C gemini: Gemini\uFF08Google\uFF09", "    \u251C deepseek: DeepSeek", "    \u2514 relay: \u666E\u901A\u4E2D\u8F6C\uFF08OpenAI \u517C\u5BB9\uFF09", "\u60F3\u6362\u4E00\u5BB6\uFF0C\u53EA\u6539\u8FD9\u4E00\u9879\u3002"]
    },
    ...["grok", "claude", "openai", "gemini", "deepseek"].flatMap(official),
    { name: "RelayURL", value: "", desc: ["[\u4E2D\u8F6C] \u5730\u5740", "\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u4F8B\u5982 https://example.com/v1\u3002", "\u53EA\u5199\u57DF\u540D\u65F6\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002"] },
    { name: "RelayKey", value: "", desc: ["[\u4E2D\u8F6C] \u5BC6\u94A5", "\u81EA\u5DF1\u642D\u7684\u4E2D\u8F6C\u4E0D\u9700\u8981\u5BC6\u94A5\u65F6\u53EF\u4EE5\u7559\u7A7A\u3002"] },
    { name: "RelayModel", value: "", desc: ["[\u4E2D\u8F6C] \u6A21\u578B\u540D\u79F0", "\u6309\u4E2D\u8F6C\u7ED9\u7684\u540D\u79F0\u586B\u5199\uFF0C\u5FC5\u586B\u3002"] },
    { name: "RelayFormat", value: "openai", options: ["openai", "anthropic"], desc: ["[\u4E2D\u8F6C] \u63A5\u53E3\u683C\u5F0F", "    \u251C openai: OpenAI \u683C\u5F0F\uFF08\u7EDD\u5927\u591A\u6570\u4E2D\u8F6C\uFF09", "    \u2514 anthropic: Claude \u683C\u5F0F", "\u4E0D\u786E\u5B9A\u5C31\u4FDD\u6301 openai\u3002"] },
    {
      name: "ImageProvider",
      value: "",
      desc: ["[\u753B\u56FE] \u7528\u54EA\u4E00\u5BB6\u753B\u56FE", "    \u251C grok", "    \u251C openai", "    \u251C gemini", "    \u2514 relay: \u7528\u4E0A\u9762\u4E2D\u8F6C\u7684\u5730\u5740\u548C\u5BC6\u94A5", "\u7559\u7A7A\u8868\u793A\u4E0D\u753B\u56FE\u3002", "\u5BC6\u94A5\u7528\u4E0A\u9762\u5BF9\u5E94\u90A3\u4E00\u5BB6\u7684\u3002", "\u5BF9\u8BDD\u6A21\u578B\u9700\u8981\u652F\u6301\u5DE5\u5177\u8C03\u7528\u3002"]
    },
    { name: "ImageModel", value: "", desc: ["[\u753B\u56FE] \u6A21\u578B\u540D\u79F0", "\u7559\u7A7A\u7528\u9ED8\u8BA4\u3002\u7528 relay \u753B\u56FE\u65F6\u5FC5\u586B\u3002"] },
    { name: "SystemPrompt", value: "", desc: ["[\u901A\u7528] \u7CFB\u7EDF\u63D0\u793A\u8BCD", "\u7559\u7A7A\u7528\u5185\u7F6E\u7684\u3002", "\u91CC\u9762\u4E0D\u8981\u51FA\u73B0\u82F1\u6587\u53CC\u5F15\u53F7\u3002"] },
    { name: "ComposePrompt", value: "", desc: ["[\u521B\u4F5C] \u7CFB\u7EDF\u63D0\u793A\u8BCD", "\u5199\u4F5C\u5DE5\u5177\u91CC\u7684\u300C\u64B0\u5199\u300D\u7528\u3002\u7559\u7A7A\u7528\u5185\u7F6E\u7684\u3002", "\u91CC\u9762\u4E0D\u8981\u51FA\u73B0\u82F1\u6587\u53CC\u5F15\u53F7\u3002", "\u8F93\u51FA\u683C\u5F0F\u7684\u8981\u6C42\uFF08\u6B63\u6587\u52A0\u4E09\u6761\u4FEE\u6539\u5EFA\u8BAE\uFF09\u4F1A\u81EA\u52A8\u9644\u5728\u540E\u9762\uFF0C\u4E0D\u7528\u5199\u3002"] },
    { name: "VisionPrompt", value: "", desc: ["[\u89C6\u89C9\u667A\u80FD] \u7CFB\u7EDF\u63D0\u793A\u8BCD", "\u76F8\u673A\u8BC6\u56FE\u7528\u3002\u7559\u7A7A\u7528\u5185\u7F6E\u7684\u3002", "\u91CC\u9762\u4E0D\u8981\u51FA\u73B0\u82F1\u6587\u53CC\u5F15\u53F7\u3002"] },
    { name: "MaxTokens", value: "", desc: ["[\u901A\u7528] \u56DE\u7B54\u6700\u591A\u591A\u5C11 token", "\u7559\u7A7A\u7531\u670D\u52A1\u5546\u51B3\u5B9A\uFF08Claude \u9ED8\u8BA4 16000\uFF09\u3002"] },
    { name: "Timeout", value: "60", desc: ["[\u901A\u7528] \u6700\u591A\u7B49\u591A\u5C11\u79D2", "\u8981\u7B49\u6A21\u578B\u5199\u5B8C\u624D\u4F1A\u663E\u793A\uFF0C\u753B\u56FE\u66F4\u6162\u3002", "\u8303\u56F4 10 \u5230 110\uFF0C\u9ED8\u8BA4 60\u3002"] },
    { name: "Policy", value: "", desc: ["[\u901A\u7528] \u8BF7\u6C42\u6A21\u578B\u65F6\u8D70\u54EA\u4E2A\u7B56\u7565", "\u7559\u7A7A\u6309\u4F60\u7684\u89C4\u5219\u81EA\u52A8\u9009\u3002", "\u8FDE\u4E0D\u4E0A\u65F6\uFF0C\u586B\u4F60\u7684\u4EE3\u7406\u7B56\u7565\u7EC4\u540D\u79F0\u3002"] },
    {
      name: "AccountText",
      value: DEFAULT_ACCOUNT_TEXT,
      desc: ["[\u8BBE\u7F6E\u9875] \u8D26\u53F7\u540D\u5904\u663E\u793A\u7684\u6587\u5B57", "\u53EF\u4EE5\u7528\uFF1A{provider} \u670D\u52A1\u5546\u3001{model} \u6A21\u578B\u540D\u3001{balance} \u4F59\u989D\u3002", "\u7528\u300C \xB7 \u300D\u9694\u5F00\u6210\u51E0\u6BB5\uFF0C\u54EA\u4E00\u6BB5\u7684\u5185\u5BB9\u662F\u7A7A\u7684\uFF0C\u8FD9\u4E00\u6BB5\u5C31\u4E0D\u663E\u793A\u3002", "\u76EE\u524D\u53EA\u6709 DeepSeek \u80FD\u67E5\u4F59\u989D\u3002"]
    },
    { name: "EnableChat", value: "1", options: ON_OFF, desc: ["[\u63A5\u7BA1] Siri \u5BF9\u8BDD", "    \u251C 1: \u7528\u4F60\u7684\u6A21\u578B\u56DE\u7B54\uFF08\u9ED8\u8BA4\uFF09", "    \u2514 0: \u539F\u6837\u4EA4\u7ED9\u5343\u95EE"] },
    { name: "EnableCompose", value: "1", options: ON_OFF, desc: ["[\u63A5\u7BA1] \u5199\u4F5C\u5DE5\u5177\u91CC\u7684\u300C\u64B0\u5199\u300D", "    \u251C 1: \u7528\u4F60\u7684\u6A21\u578B\u6765\u5199\uFF08\u9ED8\u8BA4\uFF09", "    \u2514 0: \u539F\u6837\u4EA4\u7ED9\u5343\u95EE"] },
    { name: "EnableVision", value: "1", options: ON_OFF, desc: ["[\u63A5\u7BA1] \u89C6\u89C9\u667A\u80FD\uFF08\u76F8\u673A\u8BC6\u56FE\uFF09", "    \u251C 1: \u7528\u4F60\u7684\u6A21\u578B\u8BC6\u56FE\uFF08\u9ED8\u8BA4\uFF09\uFF0C\u6A21\u578B\u5FC5\u987B\u80FD\u8BC6\u56FE", "    \u2514 0: \u539F\u6837\u4EA4\u7ED9\u5343\u95EE"] },
    { name: "EnableAccount", value: "1", options: ON_OFF, desc: ["[\u63A5\u7BA1] \u8BBE\u7F6E\u9875\u91CC\u7684\u8D26\u53F7\u540D", "    \u251C 1: \u663E\u793A\u300C\u6A21\u578B\u540D \xB7 \u4F59\u989D\u300D\uFF08\u9ED8\u8BA4\uFF09", "    \u2514 0: \u663E\u793A\u5343\u95EE\u539F\u6765\u7684\u8D26\u53F7"] },
    { name: "LogLevel", value: "WARN", options: ["OFF", "ERROR", "WARN", "INFO", "DEBUG", "ALL"], desc: ["[\u8C03\u8BD5] \u65E5\u5FD7\u7B49\u7EA7", "    \u251C OFF: \u5173\u95ED", "    \u251C ERROR: \u53EA\u8BB0\u5F55\u9519\u8BEF", "    \u251C WARN: \u8B66\u544A\u53CA\u4EE5\u4E0A\uFF08\u9ED8\u8BA4\uFF09", "    \u251C INFO: \u4FE1\u606F\u53CA\u4EE5\u4E0A", "    \u251C DEBUG: \u8C03\u8BD5", "    \u2514 ALL: \u5168\u90E8"] }
  ];

   
  var secondsLeft = (started, timeout, now = Date.now()) => Math.floor((started + timeout * 1e3 - now) / 1e3);

   
  var MAX_IMAGE_BYTES = MAX_CHUNKS * CHUNK_CHARS * 3 / 4;
  var megabytes = (size) => (Math.ceil(size / 1e5) / 10).toFixed(1);
  function buildImageRequest(image, prompt) {
    const headers = { "Content-Type": "application/json", Accept: "application/json", "User-Agent": image.userAgent || USER_AGENT };
    if (isGeminiURL(image.baseURL)) {
      return {
        url: `${GEMINI_ROOT}/models/${encodeURIComponent(image.model.replace(/^models\//, ""))}:generateContent`,
        headers: mergeHeaders(__spreadValues(__spreadValues({}, headers), image.key && { "x-goog-api-key": image.key }), image.headers),
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseModalities: ["IMAGE"] } })
      };
    }
    return {
      url: endpoint(image.baseURL, "/images/generations"),
      headers: mergeHeaders(__spreadValues(__spreadValues({}, headers), image.key && { Authorization: `Bearer ${image.key}` }), image.headers),
      body: JSON.stringify(__spreadValues({ model: image.model, prompt }, image.extra))
    };
  }
  function geminiImage(json2) {
    var _a3, _b, _c, _d, _e;
    const candidate = (_a3 = json2.candidates) == null ? void 0 : _a3[0];
    const parts = (_c = (_b = candidate == null ? void 0 : candidate.content) == null ? void 0 : _b.parts) != null ? _c : [];
    for (const part of parts) {
      const blob = (_d = part.inlineData) != null ? _d : part.inline_data;
      if (!part.thought && (blob == null ? void 0 : blob.data)) return { b64: blob.data };
    }
    const blocked = (_e = json2.promptFeedback) == null ? void 0 : _e.blockReason;
    if (blocked) throw new UpstreamError(`\u4E0A\u6E38\u62E6\u622A\u4E86\u8FD9\u4E2A\u63CF\u8FF0\uFF08${blocked}\uFF09\uFF0C\u6362\u4E2A\u8BF4\u6CD5\u518D\u8BD5\u3002`);
    const said = parts.filter((part) => !part.thought && typeof part.text === "string").map((part) => part.text).join(" ").replace(/\s+/g, " ").trim().slice(0, 120);
    const reason = candidate == null ? void 0 : candidate.finishReason;
    if (reason && reason !== "STOP") throw new UpstreamError(`\u4E0A\u6E38\u6CA1\u6709\u51FA\u56FE\uFF08${reason}\uFF09${said ? `\uFF1A${said}` : "\u3002"}`);
    throw new UpstreamError(said ? `\u4E0A\u6E38\u53EA\u56DE\u4E86\u6587\u5B57\uFF0C\u6CA1\u6709\u51FA\u56FE\uFF1A${said}` : "\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u56FE\u7247\u3002");
  }
  function parseImageResponse(status, body, contentType) {
    var _a3, _b, _c, _d;
    if (status < 200 || status >= 300) throw new UpstreamError(`\u4E0A\u6E38\u8FD4\u56DE ${status}\uFF1A${errorMessage(body)}`, status);
    let json2;
    try {
      json2 = JSON.parse(body);
    } catch (e) {
      throw notJsonError(status, body, contentType);
    }
    if (json2.error) throw new UpstreamError(`\u4E0A\u6E38\u62A5\u9519\uFF1A${errorMessage(JSON.stringify(json2))}`);
    if (Array.isArray(json2.candidates) || json2.promptFeedback) return geminiImage(json2);
    const item = (_c = (_a3 = json2.data) == null ? void 0 : _a3[0]) != null ? _c : (_b = json2.images) == null ? void 0 : _b[0];
    if ((item == null ? void 0 : item.b64_json) || (item == null ? void 0 : item.b64)) return { b64: (_d = item.b64_json) != null ? _d : item.b64 };
    if (typeof (item == null ? void 0 : item.url) === "string") return { url: item.url };
    throw new UpstreamError("\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u56FE\u7247\u3002");
  }
  async function downloadImage(url, { timeout, policy }) {
    var _a3;
    let response;
    try {
      response = await fetchWithRetry(__spreadValues({ url, method: "GET", headers: { Accept: "image/*", "User-Agent": USER_AGENT }, timeout, "binary-mode": true }, policy && { policy }));
    } catch (error) {
      throw new UpstreamError(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1A${failureText(error)}`);
    }
    if (response.status < 200 || response.status >= 300) throw new UpstreamError(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1AHTTP ${response.status}`, response.status);
    const data = (_a3 = response.bodyBytes) != null ? _a3 : response.body;
    if (!ArrayBuffer.isView(data)) throw new UpstreamError("\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1A\u62FF\u5230\u7684\u4E0D\u662F\u56FE\u7247\u6570\u636E\u3002");
    return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  }
  async function generateImage(image, prompt, { timeout, policy }) {
    const started = Date.now();
    const request = buildImageRequest(image, prompt);
    let response;
    try {
      response = await fetchWithRetry(__spreadValues(__spreadProps(__spreadValues({}, request), { method: "POST", timeout }), policy && { policy }));
    } catch (error) {
      throw new UpstreamError(`\u8FDE\u4E0D\u4E0A\u753B\u56FE\u670D\u52A1\uFF1A${failureText(error)}`);
    }
    const result = parseImageResponse(response.status, typeof response.body === "string" ? response.body : "", headerOf(response.headers, "content-type"));
    const left = Math.max(1, secondsLeft(started, timeout));
    const bytes = result.b64 ? base64ToBytes(result.b64) : await downloadImage(result.url, { timeout: left, policy });
    if (bytes.length === 0) throw new UpstreamError("\u4E0A\u6E38\u8FD4\u56DE\u7684\u56FE\u7247\u662F\u7A7A\u7684\u3002");
    return bytes;
  }
  function inspectImage(bytes) {
    if (bytes.length > MAX_IMAGE_BYTES) throw new UpstreamError(`\u56FE\u7247\u592A\u5927\uFF08${megabytes(bytes.length)} MB\uFF09\uFF0C\u8D85\u8FC7\u4E86\u672C\u5730\u80FD\u5B58\u7684 ${megabytes(MAX_IMAGE_BYTES)} MB\u3002\u8BF7\u6362\u66F4\u5C0F\u7684\u5C3A\u5BF8\uFF0C\u6216\u8BA9\u7ED8\u56FE\u670D\u52A1\u8FD4\u56DE JPEG\u3002`);
    const info = describeImage(bytes);
    if (!info.known) throw new UpstreamError("\u4E0A\u6E38\u8FD4\u56DE\u7684\u56FE\u7247\u683C\u5F0F\u4E0D\u652F\u6301\uFF08\u53EA\u652F\u6301 PNG\u3001JPEG\u3001WebP\uFF09\u3002");
    return info;
  }

   
  var MAX_MODELS = 500;
  var NOT_CHAT = /embed|rerank|tts|transcribe|whisper|moderation|dall-e|gpt-image|imagen|nano-banana|gemini-[a-z0-9.-]*-image|stable-diffusion|sdxl|flux|seedream|seedance|kling|cogview|recraft|grok-imagine/i;
  var isChatModel = (id) => !NOT_CHAT.test(id);
  function buildModelsRequest(source) {
    const root = apiRoot(source.baseURL);
    return {
      url: source.format === "anthropic" ? `${root}/models?limit=1000` : `${root}/models`,
      headers: requestHeaders(source)
    };
  }
  function parseModels(status, body, contentType) {
    var _a3;
    if (status < 200 || status >= 300) throw new UpstreamError(`\u4E0A\u6E38\u8FD4\u56DE ${status}\uFF1A${errorMessage(body)}`, status);
    let json2;
    try {
      json2 = JSON.parse(body);
    } catch (e) {
      throw notJsonError(status, body, contentType);
    }
    if (json2 == null ? void 0 : json2.error) throw new UpstreamError(`\u4E0A\u6E38\u62A5\u9519\uFF1A${errorMessage(JSON.stringify(json2))}`);
    const list = Array.isArray(json2) ? json2 : (_a3 = json2 == null ? void 0 : json2.data) != null ? _a3 : json2 == null ? void 0 : json2.models;
    const ids = (Array.isArray(list) ? list : []).map((item) => {
      var _a4;
      return typeof item === "string" ? item : (_a4 = item == null ? void 0 : item.id) != null ? _a4 : item == null ? void 0 : item.name;
    }).filter((id) => typeof id === "string" && id !== "").map((id) => id.replace(/^models\//, ""));
    return [...new Set(ids)].sort().slice(0, MAX_MODELS);
  }
  async function listModels(source, { timeout = 15 } = {}) {
    if (source.format === "azure") throw new UpstreamError("Azure OpenAI \u6CA1\u6CD5\u5217\u51FA\u90E8\u7F72\uFF0C\u8BF7\u76F4\u63A5\u586B\u90E8\u7F72\u540D\u79F0\u3002");
    const { url, headers } = buildModelsRequest(source);
    let response;
    try {
      response = await fetch2(__spreadValues({ url, method: "GET", headers, timeout }, source.policy && { policy: source.policy }));
    } catch (error) {
      throw new UpstreamError(`\u8FDE\u4E0D\u4E0A\u6A21\u578B\u670D\u52A1\uFF1A${failureText(error)}`);
    }
    return parseModels(response.status, typeof response.body === "string" ? response.body : "", headerOf(response.headers, "content-type"));
  }

   
  var PING = "\u53EA\u56DE\u590D\uFF1Apong";
  async function testModel(cfg, { text = PING, timeout = cfg.timeout } = {}) {
    var _a3;
    const started = Date.now();
    const base = { provider: cfg.provider, model: cfg.model };
    try {
      const reply = await callModel(cfg, [{ role: "user", parts: [{ type: "text", text }] }], { timeout });
      return __spreadProps(__spreadValues({}, base), { ok: true, ms: Date.now() - started, reply: reply.text.trim() });
    } catch (error) {
      return __spreadProps(__spreadValues({}, base), { ok: false, ms: Date.now() - started, error: (_a3 = error == null ? void 0 : error.message) != null ? _a3 : String(error) });
    }
  }

   
  var stamp = (ts) => time("MM-dd HH:mm", ts);
  var seconds = (ms) => `${(ms / 1e3).toFixed(1)} \u79D2`;
  var SEPARATOR2 = " \xB7 ";
  var outcomeLine = (item, extras) => {
    var _a3;
    return [item.ok ? "\u6210\u529F" : "\u5931\u8D25", stamp(item.t), seconds(item.ms), ...item.ok ? extras : [(_a3 = item.error) != null ? _a3 : "\u672A\u77E5\u539F\u56E0"]].join(SEPARATOR2);
  };
  var describeTest = (test2) => outcomeLine(test2, []);
  var describeEntry = (entry2) => {
    var _a3, _b, _c, _d, _e, _f;
    return {
      when: stamp(entry2.t),
      feature: (_a3 = entry2.feature) != null ? _a3 : "chat",
      pass: entry2.pass === true,
      ok: entry2.ok === true,
      kind: (_b = entry2.kind) != null ? _b : "text",
      seconds: typeof entry2.ms === "number" ? seconds(entry2.ms) : "",
      chars: (_c = entry2.chars) != null ? _c : 0,
      label: (_d = entry2.label) != null ? _d : "",
      model: (_e = entry2.model) != null ? _e : "",
      error: (_f = entry2.error) != null ? _f : ""
    };
  };

   
  var LIMIT = { key: 400, model: 200, url: 300, prompt: 8e3, line: 200, name: 30 };
  var LOG_LEVELS = ["OFF", "ERROR", "WARN", "INFO", "DEBUG", "ALL"];
  var CONTROL = /[\u0000-\u001f\u007f]/;
  var ok = (value) => ({ value });
  var fail = (error) => ({ error });
  function singleLine(raw, label, max) {
    const value = raw.trim();
    if (CONTROL.test(value)) return fail(`${label}\u91CC\u4E0D\u80FD\u6709\u6362\u884C\u6216\u7279\u6B8A\u5B57\u7B26\u3002`);
    return value.length > max ? fail(`${label}\u592A\u957F\u4E86\uFF0C\u6700\u591A ${max} \u4E2A\u5B57\u3002`) : ok(value);
  }
  var secret = (label) => (raw) => {
    const line = singleLine(raw, label, LIMIT.key);
    if (line.error) return line;
    const value = line.value.replace(/^Bearer\s+/i, "");
    return /^[\x21-\x7e]*$/.test(value) ? ok(value) : fail(`${label}\u91CC\u6709\u7A7A\u683C\u6216\u4E2D\u6587\uFF0C\u8BF7\u68C0\u67E5\u662F\u4E0D\u662F\u591A\u590D\u5236\u4E86\u5185\u5BB9\u3002`);
  };
  var model = (label) => (raw) => {
    const line = singleLine(raw, label, LIMIT.model);
    return line.error || !/\s/.test(line.value) ? line : fail(`${label}\u91CC\u4E0D\u80FD\u6709\u7A7A\u683C\u3002`);
  };
  var integer = (label, min, max) => (raw) => {
    const text = raw.trim();
    if (!text) return ok("");
    const number = /^\d{1,9}$/.test(text) ? Number(text) : Number.NaN;
    return number >= min && number <= max ? ok(String(number)) : fail(`${label}\u8981\u586B ${min} \u5230 ${max} \u4E4B\u95F4\u7684\u6574\u6570\uFF0C\u6216\u8005\u7559\u7A7A\u3002`);
  };
  var ON = ["1", "true", "on", "yes", "\u5F00", "\u6253\u5F00", "\u5F00\u542F", "\u542F\u7528"];
  var OFF = ["0", "false", "off", "no", "\u5173", "\u5173\u95ED", "\u7981\u7528"];
  var toggle = (raw) => {
    const text = raw.trim().toLowerCase();
    if (ON.includes(text)) return ok("1");
    return OFF.includes(text) ? ok("0") : fail("\u5F00\u5173\u53EA\u80FD\u586B 1\uFF08\u6253\u5F00\uFF09\u6216 0\uFF08\u5173\u95ED\uFF09\u3002");
  };
  var RULES = {
    Provider: (raw) => {
      if (!raw.trim()) return ok("");
      const name = resolveProviderName(raw);
      return name ? ok(name) : fail(`\u4E0D\u8BA4\u8BC6\u7684\u670D\u52A1\u5546\uFF1A${raw.trim()}`);
    },
    RelayURL: (raw) => {
      const line = singleLine(raw, "\u4E2D\u8F6C\u5730\u5740", LIMIT.url);
      if (line.error || !line.value) return line;
      const url = normalizeRelayURL(line.value);
      return url && !/\s/.test(url) ? ok(url) : fail("\u4E2D\u8F6C\u5730\u5740\u8981\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002");
    },
    RelayFormat: (raw) => {
      const text = raw.trim().toLowerCase();
      if (!text) return ok("");
      return ["openai", "anthropic", "claude"].includes(text) ? ok(text === "openai" ? "openai" : "anthropic") : fail("\u63A5\u53E3\u683C\u5F0F\u53EA\u80FD\u9009 OpenAI \u6216 Claude\u3002");
    },
    ImageProvider: (raw) => {
      if (!raw.trim()) return ok("");
      const name = resolveProviderName(raw);
      return name && (IMAGE_PROVIDERS.includes(name) || parseProviderId(name)) ? ok(name) : fail(`\u7ED8\u56FE\u53EA\u652F\u6301\uFF1A${IMAGE_PROVIDERS.join("\u3001")}\uFF0C\u6216\u8005 OpenAI \u517C\u5BB9\u683C\u5F0F\u7684\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u3002`);
    },
     
    CustomIds: (raw) => {
      const ids = raw.split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
      const bad = ids.find((id) => !isCustomId(id));
      if (bad) return fail(`\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u7684\u7F16\u53F7\u4E0D\u5BF9\uFF1A${bad}`);
      const unique = [...new Set(ids)];
      return unique.length > MAX_CUSTOM ? fail(`\u6700\u591A\u6DFB\u52A0 ${MAX_CUSTOM} \u4E2A\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u3002`) : ok(unique.join(","));
    },
    ImageModel: model("\u7ED8\u56FE\u7684\u6A21\u578B\u540D\u79F0"),
    SystemPrompt: (raw) => {
      const value = raw.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
      return value.length > LIMIT.prompt ? fail(`\u7CFB\u7EDF\u63D0\u793A\u8BCD\u592A\u957F\u4E86\uFF0C\u6700\u591A ${LIMIT.prompt} \u4E2A\u5B57\u3002`) : ok(value);
    },
    MaxTokens: integer("\u56DE\u7B54\u957F\u5EA6\u4E0A\u9650", 1, 1e6),
    Timeout: integer("\u6700\u591A\u7B49\u5F85\u7684\u79D2\u6570", TIMEOUT2.min, TIMEOUT2.max),
    Policy: (raw) => singleLine(raw, "\u8BF7\u6C42\u7B56\u7565", LIMIT.line),
    AccountText: (raw) => singleLine(raw, "\u8D26\u53F7\u540D\u683C\u5F0F", LIMIT.line),
    LogLevel: (raw) => {
      const level = raw.trim().toUpperCase();
      return !level || LOG_LEVELS.includes(level) ? ok(level) : fail(`\u65E5\u5FD7\u7B49\u7EA7\u53EA\u80FD\u9009\uFF1A${LOG_LEVELS.join("\u3001")}\u3002`);
    }
  };
  RULES.ComposePrompt = (raw) => {
    const out = RULES.SystemPrompt(raw);
    return out.error ? fail(out.error.replace("\u7CFB\u7EDF\u63D0\u793A\u8BCD", "\u521B\u4F5C\u63D0\u793A\u8BCD")) : out;
  };
  RULES.VisionPrompt = (raw) => {
    const out = RULES.SystemPrompt(raw);
    return out.error ? fail(out.error.replace("\u7CFB\u7EDF\u63D0\u793A\u8BCD", "\u89C6\u89C9\u667A\u80FD\u63D0\u793A\u8BCD")) : out;
  };
  for (const { arg } of FEATURES) RULES[arg] = toggle;
  for (const { arg, label } of Object.values(PROVIDERS)) {
    RULES[`${arg}Key`] = secret(`${label} \u7684\u5BC6\u94A5`);
    RULES[`${arg}Model`] = model(`${label} \u7684\u6A21\u578B\u540D\u79F0`);
  }
  var CUSTOM_RULES = {
    Name: (raw) => singleLine(raw, "\u670D\u52A1\u5546\u540D\u79F0", LIMIT.name),
    Format: (raw) => {
      const text = raw.trim().toLowerCase();
      return !text || FORMATS.some((item) => item.id === text) ? ok(text) : fail(`\u63A5\u53E3\u683C\u5F0F\u53EA\u80FD\u9009\uFF1A${FORMATS.map((item) => item.label).join("\u3001")}\u3002`);
    },
    URL: (raw) => {
      const line = singleLine(raw, "\u670D\u52A1\u5546\u5730\u5740", LIMIT.url);
      if (line.error || !line.value) return line;
      return /^https?:\/\/[^/\s]+/i.test(line.value) && !/\s/.test(line.value) ? line : fail("\u670D\u52A1\u5546\u5730\u5740\u8981\u4EE5 http:// \u6216 https:// \u5F00\u5934\u3002");
    },
    Key: secret("\u670D\u52A1\u5546\u7684\u5BC6\u94A5"),
    Model: model("\u6A21\u578B\u540D\u79F0"),
    Vision: (raw) => {
      const text = raw.trim().toLowerCase();
      return !text || VISION_MODES.includes(text) ? ok(text) : fail("\u8BC6\u56FE\u80FD\u529B\u53EA\u80FD\u9009\uFF1A\u81EA\u52A8\u3001\u80FD\u8BC6\u56FE\u3001\u4E0D\u80FD\u8BC6\u56FE\u3002");
    },
    UserAgent: (raw) => {
      const line = singleLine(raw, "User-Agent", LIMIT.line);
      return line.error || /^[\x20-\x7e]*$/.test(line.value) ? line : fail("User-Agent \u53EA\u80FD\u662F\u82F1\u6587\u548C\u7B26\u53F7\u3002");
    },
    Headers: (raw) => {
      const out = parseHeaders(raw);
      return out.ok ? ok(raw.replace(/\r\n?/g, "\n").trim()) : fail(out.error);
    },
    Body: (raw) => {
      const out = parseBody(raw);
      return out.ok ? ok(raw.trim()) : fail(out.error);
    },
    TokensField: (raw) => {
      const text = raw.trim();
      return !text || TOKEN_FIELDS.includes(text) ? ok(text) : fail("\u56DE\u7B54\u957F\u5EA6\u5B57\u6BB5\u53EA\u80FD\u9009 max_tokens \u6216 max_completion_tokens\u3002");
    }
  };
  function ruleOf(name) {
    if (Object.hasOwn(RULES, name)) return RULES[name];
    const custom = parseCustomName(name);
    return custom ? CUSTOM_RULES[custom.field] : void 0;
  }
  var SETTING_NAMES = Object.freeze(Object.keys(RULES));
  var isSettingName = (name) => ruleOf(name) !== void 0;
  function normalizeValues(values) {
    const result = {};
    const errors = [];
    if (!values || typeof values !== "object" || Array.isArray(values)) return { values: result, errors: [{ name: "", error: "\u63D0\u4EA4\u7684\u5185\u5BB9\u683C\u5F0F\u4E0D\u5BF9\u3002" }] };
    for (const [name, raw] of Object.entries(values)) {
      const rule = ruleOf(name);
      if (!rule) errors.push({ name, error: `\u4E0D\u8BA4\u8BC6\u7684\u8BBE\u7F6E\u9879\uFF1A${name}` });
      else if (typeof raw !== "string" && typeof raw !== "number") errors.push({ name, error: "\u586B\u7684\u5185\u5BB9\u4E0D\u662F\u6587\u5B57\u3002" });
      else {
        const out = rule(String(raw));
        if (out.error) errors.push({ name, error: out.error });
        else result[name] = out.value;
      }
    }
    return { values: result, errors };
  }

   
  var WAIT = { test: 50, models: 15, draw: 55, balance: 8 };
  var DRAW_PROMPT = "a baby penguin on an ice floe, flat illustration";
  var VERSION = false ? "" : "1.6.2";
  var ApiError = class extends Error {
    constructor(message, status = 400) {
      super(message);
      this.name = "ApiError";
      this.status = status;
    }
  };
  var plain = (text) => text.replace(/\uff08[A-Za-z]+\uff09/g, "");
  var DEFAULTS = Object.fromEntries(ARGUMENTS.map(({ name, value }) => [name, value]));
  var SECRET_NAMES = new Set(Object.values(PROVIDERS).map(({ arg }) => `${arg}Key`));
  var describeProviders = () => Object.entries(PROVIDERS).map(([id, { label, arg, model: model2, image }]) => ({ id, label, arg, model: model2, relay: id === "relay", balance: supportsBalance({ provider: id }), image: image ? { model: image.model } : null }));
  function summarize(cfg, image) {
    return __spreadProps(__spreadValues({
      ok: cfg.ok
    }, cfg.ok ? {} : { error: plain(cfg.error) }), {
      label: cfg.label,
      model: cfg.model,
      image: image === null ? null : image.ok ? { ok: true, label: image.label, model: image.model } : { ok: false, error: plain(image.error) }
    });
  }
  function buildView() {
    var _a3, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
    const args = loadArgs();
    const cfg = resolveConfig(args);
    const features = describeFeatures(args);
    const state = readState();
    const values = {};
    const secrets = {};
    for (const { name, value } of ARGUMENTS) {
      if (SECRET_NAMES.has(name)) {
        const key = ((_a3 = args[name]) != null ? _a3 : "").replace(/^Bearer\s+/i, "");
        secrets[name] = key ? { hint: key.length > 12 ? maskKey(key) : "" } : null;
      } else {
        values[name] = (_b = args[name]) != null ? _b : value;
      }
    }
    values.Provider = (_c = resolveProviderName(args.Provider || DEFAULT_PROVIDER)) != null ? _c : values.Provider;
    values.ImageProvider = (_e = resolveProviderName((_d = args.ImageProvider) != null ? _d : "")) != null ? _e : values.ImageProvider;
    const format = String((_f = values.RelayFormat) != null ? _f : "").toLowerCase();
    values.RelayFormat = format === "claude" ? "anthropic" : format || "openai";
    for (const item of features) values[item.arg] = item.enabled ? "1" : "0";
    const customIds = parseIds(args.CustomIds);
    values.CustomIds = customIds.join(",");
    for (const id of customIds) {
      for (const field of CUSTOM_FIELDS) {
        const name = customName(id, field);
        if (field === "Key") {
          const key = ((_g = args[name]) != null ? _g : "").replace(/^Bearer\s+/i, "");
          secrets[name] = key ? { hint: key.length > 12 ? maskKey(key) : "" } : null;
        } else values[name] = (_h = args[name]) != null ? _h : "";
      }
    }
    const balance2 = cfg.ok ? cachedBalance(cfg) : void 0;
    const test2 = ((_i = state.test) == null ? void 0 : _i.provider) === cfg.provider && ((_j = state.test) == null ? void 0 : _j.model) === cfg.model ? state.test : null;
    const records = Array.isArray(state.history) ? state.history : [];
    const finished = records.filter((entry2) => entry2.ok === true && typeof entry2.ms === "number");
    const total = ((_k = state.ok) != null ? _k : 0) + ((_l = state.fail) != null ? _l : 0);
    const stats = {
      ok: (_m = state.ok) != null ? _m : 0,
      fail: (_n = state.fail) != null ? _n : 0,
      passed: (_o = state.passed) != null ? _o : 0,
      total,
      rate: total ? Math.round(((_p = state.ok) != null ? _p : 0) / total * 100) : null,
      average: finished.length ? `${(finished.reduce((sum, entry2) => sum + entry2.ms, 0) / finished.length / 1e3).toFixed(1)} \u79D2` : ""
    };
    return {
      ok: true,
      version: VERSION,
      values,
      secrets,
      saved: Object.keys(readSettings()),
      providers: describeProviders(),
      builtin: { plain: defaultSystemPrompt(false), draw: defaultSystemPrompt(true), compose: DEFAULT_COMPOSE_PROMPT, vision: DEFAULT_VISION_PROMPT },
      limits: { timeout: TIMEOUT2, custom: MAX_CUSTOM },
      defaults: { userAgent: USER_AGENT },
      formats: FORMATS,
      customFields: CUSTOM_FIELDS,
      templates: TEMPLATES,
      features,
      stats,
      history: records.map(describeEntry),
      config: summarize(cfg, resolveImageConfig(args)),
      status: {
        test: test2 ? describeTest(test2) : "",
        testOk: test2 ? test2.ok : null,
        balance: balance2 != null ? balance2 : null,
        balanceSupported: cfg.ok && supportsBalance(cfg),
        accountName: describeAccount(cfg, balance2)
      }
    };
  }
  function draftArgs(values) {
    const { values: clean2, errors } = normalizeValues(values != null ? values : {});
    if (errors.length > 0) throw new ApiError(errors.map((item) => item.error).join("\n"));
    return __spreadValues(__spreadValues({}, loadArgs()), clean2);
  }
  function withPlaceholderModels(args) {
    var _a3, _b;
    const patch = {};
    const chat = resolveProviderName(args.Provider || DEFAULT_PROVIDER);
    const customId = chat && parseProviderId(chat);
    if (customId) {
      if (!args[customName(customId, "Model")]) patch[customName(customId, "Model")] = "-";
    } else if (chat && !PROVIDERS[chat].model && !args[`${PROVIDERS[chat].arg}Model`]) patch[`${PROVIDERS[chat].arg}Model`] = "-";
    const image = resolveProviderName((_a3 = args.ImageProvider) != null ? _a3 : "");
    const imageDefault = image && !parseProviderId(image) ? (_b = PROVIDERS[image].image) == null ? void 0 : _b.model : "";
    if (image && !imageDefault && !args.ImageModel) patch.ImageModel = "-";
    return __spreadValues(__spreadValues({}, args), patch);
  }
  function save({ set = {}, remove = [] }) {
    const { values, errors } = normalizeValues(set);
    if (errors.length > 0) throw new ApiError(errors.map((item) => item.error).join("\n"));
    if (!Array.isArray(remove) || remove.some((name) => !isSettingName(name))) throw new ApiError("\u8981\u6062\u590D\u7684\u8BBE\u7F6E\u9879\u4E0D\u5BF9\u3002");
    saveSettings({ set: values, remove });
    return buildView();
  }
  async function test({ values, prompt }) {
    const cfg = resolveConfig(draftArgs(values));
    if (!cfg.ok) return { ok: false, error: plain(cfg.error) };
    const text = typeof prompt === "string" ? prompt.trim().slice(0, 2e3) : "";
    const _a3 = await testModel(cfg, __spreadProps(__spreadValues({}, text && { text }), { timeout: Math.min(cfg.timeout, WAIT.test) })), { reply } = _a3, result = __objRest(_a3, ["reply"]);
    recordTest(result);
    return __spreadValues({ ok: result.ok, label: cfg.label, model: cfg.model, ms: result.ms }, result.ok ? { reply } : { error: result.error });
  }
  async function models({ values, target }) {
    const args = withPlaceholderModels(draftArgs(values));
    let source;
    if (target === "image") {
      const image = resolveImageConfig(args);
      if (!image) return { ok: false, error: "\u8FD8\u6CA1\u6709\u9009\u7ED8\u56FE\u7684\u670D\u52A1\u5546\u3002" };
      if (!image.ok) return { ok: false, error: plain(image.error) };
      source = __spreadValues(__spreadProps(__spreadValues({}, image), { format: "openai" }), args.Policy && { policy: args.Policy });
    } else {
      source = resolveConfig(args);
      if (!source.ok) return { ok: false, error: plain(source.error) };
    }
    try {
      const all = await listModels(source, { timeout: WAIT.models });
      return target === "image" ? { ok: true, models: all, hidden: [] } : { ok: true, models: all.filter(isChatModel), hidden: all.filter((id) => !isChatModel(id)) };
    } catch (error) {
      return { ok: false, error: failureText(error) };
    }
  }
  async function draw({ values, prompt }) {
    const args = draftArgs(values);
    const image = resolveImageConfig(args);
    if (!image) return { ok: false, error: "\u8FD8\u6CA1\u6709\u9009\u7ED8\u56FE\u7684\u670D\u52A1\u5546\u3002" };
    if (!image.ok) return { ok: false, error: plain(image.error) };
    const text = (typeof prompt === "string" ? prompt.trim().slice(0, 2e3) : "") || DRAW_PROMPT;
    const started = Date.now();
    const base = { label: image.label, model: image.model };
    try {
      const bytes = await generateImage(image, text, __spreadValues({ timeout: WAIT.draw }, args.Policy && { policy: args.Policy }));
      const info = inspectImage(bytes);
      return __spreadProps(__spreadValues({ ok: true }, base), { ms: Date.now() - started, mime: info.mime, width: info.width, height: info.height, size: bytes.length, b64: bytesToBase64(bytes) });
    } catch (error) {
      return __spreadProps(__spreadValues({ ok: false }, base), { ms: Date.now() - started, error: failureText(error) });
    }
  }
  async function balance() {
    const cfg = resolveConfig(loadArgs());
    if (!cfg.ok || !supportsBalance(cfg)) return { ok: true, balance: null };
    const text = await getBalance(cfg, { force: true, timeout: WAIT.balance });
    return { ok: true, balance: text != null ? text : null, accountName: describeAccount(cfg, text) };
  }
  var ACTIONS = {
    state: () => buildView(),
    save,
    test,
    models,
    draw,
    balance,
     
    reset: () => {
      clearSettings({ keepCustom: true });
      return buildView();
    },
     
    "clear-stats": () => {
      resetStats();
      return buildView();
    }
  };
  var ACTION_NAMES = Object.freeze(Object.keys(ACTIONS));
  async function handleApi(action, rawBody) {
    const handler = Object.hasOwn(ACTIONS, action) ? ACTIONS[action] : void 0;
    if (!handler) throw new ApiError("\u6CA1\u6709\u8FD9\u4E2A\u64CD\u4F5C\u3002", 404);
    let body = {};
    if (rawBody) {
      try {
        body = JSON.parse(rawBody);
      } catch (e) {
        throw new ApiError("\u63D0\u4EA4\u7684\u5185\u5BB9\u4E0D\u662F JSON\u3002");
      }
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new ApiError("\u63D0\u4EA4\u7684\u5185\u5BB9\u683C\u5F0F\u4E0D\u5BF9\u3002");
    }
    return handler(body);
  }

   
  var KEY3 = "SiriLLMPanelToken";
  var TOKEN_TTL = 2 * 60 * 60 * 1e3;
  function randomToken(bytes = 16, source = globalThis.crypto) {
    const data = new Uint8Array(bytes);
    if (typeof (source == null ? void 0 : source.getRandomValues) === "function") source.getRandomValues(data);
    else for (let i = 0; i < bytes; i++) data[i] = Math.floor(Math.random() * 256);
    return Array.from(data, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  function sameText(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }
  var isLive = (saved, now) => Boolean(saved && typeof saved === "object" && typeof saved.token === "string" && saved.token && typeof saved.t === "number" && now - saved.t >= 0 && now - saved.t < TOKEN_TTL);
  function issueToken(now = Date.now()) {
    const saved = Storage2.getItem(KEY3, null);
    if (isLive(saved, now)) {
      Storage2.setItem(KEY3, { token: saved.token, t: now });
      return saved.token;
    }
    const token = randomToken();
    Storage2.setItem(KEY3, { token, t: now });
    return token;
  }
  function checkToken(candidate, now = Date.now()) {
    const saved = Storage2.getItem(KEY3, null);
    if (typeof candidate !== "string" || !isLive(saved, now) || !sameText(candidate, saved.token)) return false;
    Storage2.setItem(KEY3, { token: saved.token, t: now });
    return true;
  }

   
  var glassSource = `function(){"use strict";const c="siri-llm-look",g={theme:"glass"},y={glass:["#eef2f6","#0f131a"],minimal:["#f2f2f7","#000000"]},m=()=>({...g}),d=e=>{const o=e&&typeof e=="object"?e:{},s={};return(o.theme==="glass"||o.theme==="minimal")&&(s.theme=o.theme),s};let t=(()=>{let e=null;try{e=JSON.parse(localStorage.getItem(c))}catch{}return d(e)})();const a=()=>({...m(),...t}),p=()=>{try{Object.keys(t).length?localStorage.setItem(c,JSON.stringify(t)):localStorage.removeItem(c)}catch{}};let n=a();const i=new Set,r=()=>i.forEach(e=>e()),S=()=>{try{return!!matchMedia("(prefers-color-scheme: dark)").matches}catch{return!1}},l=()=>{const e=n.theme==="minimal";document.documentElement.classList.toggle("theme-minimal",e);const[o,s]=y[e?"minimal":"glass"],k=S()?s:o;for(const f of document.querySelectorAll('meta[name="theme-color"]')){const u=String(f.getAttribute?.("media")??"");f.setAttribute("content",u.includes("dark")?s:u.includes("light")?o:k)}},h=()=>{const e=typeof window<"u"&&(window.scrollY||window.pageYOffset)||0;document.documentElement.classList.toggle("scrolled",e>4)},w={look:()=>({...n}),defaults:m,set(e){t={...t,...d(e)},n=a(),p(),l(),r()},reset(){t={},n=a();try{localStorage.removeItem(c)}catch{}l(),r()},subscribe(e){return i.add(e),()=>i.delete(e)}};globalThis.siriGlass=w,l(),h(),typeof window<"u"&&window.addEventListener("scroll",h,{passive:!0});try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{l(),r()})}catch{}}`;
  var clientSource = 'function(we){"use strict";const De="http://www.w3.org/2000/svg",Y=document.getElementById("app"),U=document.getElementById("layer"),K=we.app||"Surge",H={Surge:{name:"\\u6A21\\u5757\\u53C2\\u6570",reset:"\\u6539\\u7528 Surge \\u6A21\\u5757\\u53C2\\u6570\\u91CC\\u586B\\u7684\\u503C"},Loon:{name:"\\u63D2\\u4EF6\\u53C2\\u6570",reset:"\\u6539\\u7528 Loon \\u63D2\\u4EF6\\u53C2\\u6570\\u91CC\\u586B\\u7684\\u503C"},Stash:{name:"\\u8986\\u5199\\u53C2\\u6570",reset:"\\u6539\\u7528 Stash \\u8986\\u5199\\u53C2\\u6570\\u91CC\\u586B\\u7684\\u503C"}}[K]||{name:"\\u9ED8\\u8BA4\\u503C",reset:"\\u6062\\u590D\\u6210\\u9ED8\\u8BA4\\u503C"};let n=null,m={},ee=!1,ye=0;const c={page:"overview",open:{},promptMode:{},testText:"",testResult:null,testBusy:!1,drawText:"",drawResult:null,drawBusy:!1,balanceBusy:!1,sheet:null},Ve=new Set(["value","disabled","selected"]),o=(e,t,...s)=>{const a=document.createElement(e);for(const[l,r]of Object.entries(t||{}))r==null||r===!1||(l==="class"?a.className=r:l.startsWith("on")?a.addEventListener(l.slice(2),r):Ve.has(l)?a[l]=r:a.setAttribute(l,r===!0?"":String(r)));return a.append(...s.flat(1/0).filter(l=>l!=null&&l!==!1)),a},q=(e,t,...s)=>{const a=document.createElementNS(De,e);for(const[l,r]of Object.entries(t))a.setAttribute(l,String(r));return a.append(...s),a},ze={home:[["path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["polyline",{points:"9 22 9 12 15 12 15 22"}]],cpu:[["rect",{x:4,y:4,width:16,height:16,rx:2}],["rect",{x:9,y:9,width:6,height:6}],["path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"}]],text:[["path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}],["polyline",{points:"14 2 14 8 20 8"}],["path",{d:"M16 13H8M16 17H8M10 9H8"}]],toggle:[["rect",{x:1,y:5,width:22,height:14,rx:7}],["circle",{cx:16,cy:12,r:3}]],sliders:[["path",{d:"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}]],message:[["path",{"fill-rule":"evenodd",fill:"currentColor",stroke:"none",d:"M12 3.8c4.97 0 9 3.36 9 7.5 0 4.14-4.03 7.5-9 7.5-1.26 0-2.46-.22-3.55-.61L3.4 20.2l1.68-4.73A6.83 6.83 0 0 1 3 11.3c0-4.14 4.03-7.5 9-7.5Zm-3.4 6.35a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm3.4 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm3.4 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z"}]],pen:[["path",{fill:"currentColor",stroke:"none",d:"M16.6 3.6l3.8 3.8-1.5 1.5-3.8-3.8 1.5-1.5ZM14.1 6.1l3.8 3.8-8.1 8.1-5.2 1.2 1.2-5.2 8.3-7.9ZM11.5 18.7h8a.95.95 0 0 1 0 1.9h-8a.95.95 0 0 1 0-1.9Z"}]],eye:[["path",{"fill-rule":"evenodd",fill:"currentColor",stroke:"none",d:"M2 12C5.5 5.5 18.5 5.5 22 12 18.5 18.5 5.5 18.5 2 12Zm10-3.9a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Zm0 1.8a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z"}]],user:[["circle",{cx:12,cy:7.8,r:4,fill:"currentColor",stroke:"none"}],["path",{fill:"currentColor",stroke:"none",d:"M12 13.4c4.4 0 7.8 1.8 7.8 5.2 0 .9-.7 1.6-1.6 1.6H5.8c-.9 0-1.6-.7-1.6-1.6 0-3.4 3.4-5.2 7.8-5.2Z"}]],model_gemini:[["path",{fill:"currentColor",stroke:"none",d:"M12 .9C12 8.7 8.7 12 .9 12 8.7 12 12 15.3 12 23.1 12 15.3 15.3 12 23.1 12 15.3 12 12 8.7 12 .9Z"}]],model_openai:[["path",{"stroke-width":1.92,d:"M9.15 13.65L9.15 6.81A4.28 4.28 0 0 1 17.53 5.63M9.15 10.35L15.07 6.94A4.28 4.28 0 0 1 20.28 13.61M12 8.71L17.92 12.13A4.28 4.28 0 0 1 14.75 19.98M14.85 10.35L14.85 17.19A4.28 4.28 0 0 1 6.47 18.37M14.85 13.65L8.93 17.06A4.28 4.28 0 0 1 3.72 10.39M12 15.29L6.08 11.87A4.28 4.28 0 0 1 9.25 4.02"}]],model_claude:[["circle",{cx:12,cy:12,r:2.55,fill:"currentColor",stroke:"none"}],["path",{"stroke-width":2.05,d:"M12 10.3L12 1.3M12.82 10.51L16.22 4.39M13.44 11.1L20.9 6.44M13.7 11.91L20.49 11.56M13.53 12.75L21.53 16.65M12.93 13.43L16.79 19.38M12.06 13.7L12.37 22.69M11.2 13.5L7.96 19.59M10.57 12.93L3.19 17.72M10.3 12.06L3.31 12.3M10.5 11.2L2.82 7.12M11.12 10.54L7.57 4.63"}]],model_grok:[["path",{"stroke-width":2.22,d:"M5.36 16.65A8.1 8.1 0 0 1 16.41 5.21M18.64 7.35A8.1 8.1 0 0 1 7.59 18.79"}],["path",{fill:"currentColor",stroke:"none",d:"M2.1 21.9L11.02 11.22 21.9 2.1 12.98 12.78Z"}]],model_deepseek:[["path",{"fill-rule":"evenodd",fill:"currentColor",stroke:"none",d:"M8.47 9.83C10.63 5.27 15.99 3.68 20.32 5.73C23.29 7.21 23.74 10.75 21.92 13.71C19.64 17.36 14.62 18.73 10.29 17.13C7.1 15.88 4.93 13.25 4.13 10.06C2.77 10.97 1.4 11.2 0.6 10.52C1.28 8.69 2.65 7.55 4.13 7.33C3.22 5.73 2.99 4.13 3.56 2.88C5.27 3.56 6.3 5.16 6.41 7.1C6.53 8.69 7.33 9.95 8.47 9.83ZM14.39 16.45C13.48 19.41 11.43 21.01 9.49 21.12C10.4 19.18 11.2 17.59 11.66 15.99ZM9.93 13.68L10.82 14.36L11.78 14.93L12.79 15.36L13.85 15.66L14.93 15.82L16.03 15.83L17.12 15.69L18.19 15.41L19.23 14.98L20.22 14.43L21.16 13.75L22.04 12.95L21.79 12.64L20.81 13.22L19.83 13.68L18.85 14.03L17.88 14.29L16.91 14.46L15.95 14.55L15 14.56L14.05 14.49L13.09 14.34L12.12 14.09L11.16 13.74L10.2 13.29ZM18.73 8.01a1.14 1.14 0 1 0 0 2.28 1.14 1.14 0 0 0 0 -2.28Z"}]],model_generic:[["polyline",{points:"4.2 6.8 10.6 12 4.2 17.2","stroke-width":2.6}],["line",{x1:12.6,y1:17.2,x2:20,y2:17.2,"stroke-width":2.6}]],alert:[["path",{d:"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}],["path",{d:"M12 9v4M12 17h.01"}]],chevron:[["polyline",{points:"9 18 15 12 9 6"}]],bolt:[["polygon",{points:"13 2 3 14 12 14 11 22 21 10 12 10 13 2"}]]},S=(e,t)=>q("svg",{viewBox:"0 0 24 24",width:t||20,height:t||20,fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",class:"ic"},...ze[e].map(([s,a])=>q(s,a))),We=(e,t)=>q("svg",{width:"100%",height:4,class:"meter",role:"img","aria-label":"\\u6210\\u529F\\u7387 "+e+"%"},q("rect",{class:"track",width:"100%",height:4,rx:2}),q("rect",{class:"fill "+t,width:e+"%",height:4,rx:2})),y=async(e,t)=>{try{const s=await fetch("api/"+e,{method:"POST",credentials:"omit",cache:"no-store",headers:{"Content-Type":"application/json","X-Siri-Token":we.token},body:JSON.stringify(t||{})}),a=await s.json().catch(()=>({ok:!1,error:"\\u8FD4\\u56DE\\u7684\\u5185\\u5BB9\\u770B\\u4E0D\\u61C2\\u3002"}));return s.status===401?(St(),{ok:!1,error:a.error||"\\u94FE\\u63A5\\u5DF2\\u8FC7\\u671F\\u3002"}):a}catch{return{ok:!1,error:"\\u8FDE\\u4E0D\\u4E0A "+K+"\\u3002\\u8BF7\\u786E\\u8BA4 "+K+" \\u6B63\\u5728\\u8FD0\\u884C\\u3002"}}},R=e=>n.values[e]??"",d=e=>Object.hasOwn(m,e)?m[e]:R(e),Ke=e=>Object.hasOwn(n.secrets,e),M=(e,t)=>"Custom_"+e+"_"+t,D=e=>e("CustomIds").split(",").filter(Boolean),te=e=>n.formats.find(t=>t.id===e)||n.formats[0],Me=(e,t)=>{const s=t(M(e,"Format"))||"openai";return{id:"custom:"+e,cid:e,custom:!0,label:t(M(e,"Name"))||"\\u672A\\u547D\\u540D\\u670D\\u52A1\\u5546",arg:"Custom_"+e+"_",model:"",format:s,image:s==="openai"||s==="responses"?{model:""}:null}},se=e=>[...n.providers,...D(e).map(t=>Me(t,e))],Ge=e=>({id:e,label:"\\u5DF2\\u5220\\u9664\\u7684\\u670D\\u52A1\\u5546",arg:"Missing_",model:"",missing:!0,image:null}),Ce=(e,t)=>se(e).find(s=>s.id===e(t))||(e(t).startsWith("custom:")?Ge(e(t)):null),oe=()=>Ce(d,"Provider")||n.providers[0],Je=()=>Ce(R,"Provider")||n.providers[0],Xe=()=>se(d).find(e=>e.id===d("ImageProvider"))||null,V=e=>e.arg+"Key",Le=e=>e.arg+"Model",xe=e=>e.relay||e.custom,Se=e=>(e/1e3).toFixed(1)+" \\u79D2",$e=e=>d(e.arg)!=="0",Qe=e=>n.features.find(t=>t.id===e)?.name||e,f=(e,t)=>{(Ke(e)?t==="":t===R(e))?delete m[e]:m[e]=t,x()},B=e=>o("span",{class:"label"},e),O=(...e)=>o("div",{class:"grow"},...e),I=e=>o("p",{class:"foot"},e),P=(...e)=>o("div",{class:"row"},...e),C=e=>o("div",{class:"list"},e.filter(Boolean)),N=(e,t,s)=>P(B(e),o("span",{class:"value "+(s||"")},t)),G=e=>o("div",{class:"row wait"},o("span",{class:"spin"}),e),J=(e,t)=>o("span",{class:"badge "+(t||"")},e),ae=(e,t)=>document.querySelector?.(e)?.getAttribute(t)||"",Pe=(()=>{const e=ae(\'link[rel="icon"][media*="light"]\',"href")||ae(\'link[rel="icon"]\',"href"),t=ae(\'link[rel="icon"][media*="dark"]\',"href")||e;return e?{light:e,dark:t}:null})(),Ye=(e,t)=>o("picture",{class:t},o("source",{media:"(prefers-color-scheme: dark)",srcset:e.dark}),o("img",{src:e.light,alt:""})),et=new Set(["gemini","openai","claude","grok","deepseek"]),tt=[["gemini",/gemini|gemma|imagen|veo|learnlm/i],["claude",/claude|anthropic/i],["grok",/grok|\\bx\\.ai\\b|\\bxai\\b/i],["deepseek",/deepseek/i],["openai",/\\bgpt|chatgpt|openai|\\bo[134](?:[-_]|$)|dall-e/i]],st=(e,t)=>{if(e&&!e.relay&&!e.custom&&!e.missing&&et.has(e.id))return e.id;const s=e?.relay?R("RelayURL"):e?.custom?R(M(e.cid,"URL")):"",a=[t?.model,t?.label,e?.label,s].filter(Boolean).join(" ");for(const[l,r]of tt)if(r.test(a))return l;return"generic"},le=(e,t)=>o("span",{class:"chip"+(t?" "+t:""),"data-icon":e},S(e,22)),ot=(e,t)=>{const s=st(e,t);return o("span",{class:"chip","data-model":s},S("model_"+s,33))},A=(e,t)=>o("button",{type:"button",class:"link",onclick:t},e),k=({text:e,onclick:t,primary:s,danger:a,small:l,disabled:r,busy:i})=>o("button",{type:"button",class:"btn"+(s?" primary":"")+(a?" danger":"")+(l?" small":"")+(i?" iconic":""),disabled:!!(r||i),onclick:t},i?o("span",{class:"spin"}):null,e),j=(...e)=>o("div",{class:"row actions"},...e),L=({title:e,hint:t,action:s},...a)=>o("section",{class:"card"},e?o("div",{class:"card-head"},O(o("h2",{},e),t?o("p",{class:"hint"},t):null),s||null):null,...a),z=(e,t,s,a)=>L({title:e,hint:a},C(t),s?I(s):null),v=({title:e,name:t,placeholder:s,numeric:a,after:l,onedit:r})=>{const i=o("input",{type:"text",value:d(t),placeholder:s,autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",inputmode:a?"numeric":null,enterkeyhint:"done",oninput:()=>{f(t,i.value),r?.(i.value)}});return P(o("span",{class:"label",onclick:()=>i.focus()},e),i,l)},ne=(e,t)=>{const s=V(t),a=n.secrets[s],l=Object.hasOwn(m,s)&&m[s]==="";let r=xe(t)?"\\u6CA1\\u6709\\u53EF\\u4EE5\\u7559\\u7A7A":"\\u5FC5\\u586B";a&&(r="\\u5DF2\\u586B\\u5199"+(a.hint?" "+a.hint:"")),l&&(r="\\u4FDD\\u5B58\\u540E\\u4F1A\\u6E05\\u9664");const i=o("input",{type:"text",class:"secret",value:Object.hasOwn(m,s)?m[s]:"",placeholder:r,autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",oninput:()=>f(s,i.value)});return P(o("span",{class:"label",onclick:()=>i.focus()},e),i)},re=(e,t)=>n.secrets[V(e)]&&!Object.hasOwn(m,V(e))?j(k({text:"\\u6E05\\u9664\\u5BC6\\u94A5",small:!0,danger:!0,onclick:()=>{m[V(e)]="",x(),h(t)}})):null,Z=({title:e,name:t,options:s,fallback:a,after:l,intercept:r})=>{const i=d(t)||a||"",g=s.some(b=>b.value===i)?s:[...s,{value:i,label:i}],p=o("select",{"aria-label":e,onchange:()=>{if(r?.(p.value)){p.value=i;return}f(t,p.value),l()}},g.map(b=>o("option",{value:b.value,selected:b.value===i},b.label)));return o("div",{class:"row chevron"},B(e),o("span",{class:"value"},g.find(b=>b.value===i).label),p)},ce=(e,t,s)=>o("div",{class:"segmented",role:"group"},e.map(a=>o("button",{type:"button","aria-pressed":a.value===t?"true":"false",onclick:()=>s(a.value)},a.label))),F=({title:e,hint:t,value:s,placeholder:a,readonly:l,rows:r,oninput:i})=>o("div",{class:"row block"},e?o("p",{class:"sublabel"},e):null,o("textarea",{value:s,placeholder:a,rows:r,readonly:l?!0:null,spellcheck:"false",autocapitalize:"off",autocorrect:"off","aria-label":e||null,oninput:i}),t?o("p",{class:"hint"},t):null),Re=({ok:e,meta:t,body:s,image:a})=>o("div",{class:"row block result "+(e?"good":"bad")},o("div",{class:"meta"},t),s?o("div",{class:"reply"},s):null,a?o("img",{src:a,alt:"\\u6D4B\\u8BD5\\u753B\\u51FA\\u7684\\u56FE\\u7247"}):null),at=(e,t,s)=>o("button",{type:"button",class:"switch",role:"switch","aria-checked":e?"true":"false","aria-label":t,onclick:()=>s(!e)},o("span",{class:"knob"})),ie=(e,t,s)=>new Promise(a=>{const{confirm:l,danger:r}={confirm:"\\u786E\\u5B9A",danger:!1,...s},i=p=>{g.remove(),a(p)},g=o("div",{class:"mask center",onclick:p=>{p.target===g&&i(!1)}},o("div",{class:"dialog",role:"alertdialog","aria-label":e},o("h3",{},e),o("p",{},t),o("div",{class:"actions"},k({text:"\\u53D6\\u6D88",onclick:()=>i(!1)}),k({text:l,primary:!r,danger:r,onclick:()=>i(!0)}))));U.append(g)}),ue={chat:"message",compose:"pen",vision:"eye",account:"user"},Be=e=>{const t=[e.ok?"\\u6210\\u529F":"\\u5931\\u8D25",e.ms===void 0?"":Se(e.ms),e.label?e.label+" \\xB7 "+e.model:""].filter(Boolean).join(" \\xB7 ");return Re({ok:e.ok,meta:t,body:e.ok?e.reply||"\\uFF08\\u6A21\\u578B\\u6CA1\\u6709\\u8FD4\\u56DE\\u5185\\u5BB9\\uFF09":e.error})},lt=()=>{const{config:e,status:t}=n,s=Je(),a=n.secrets[V(s)],l=s.relay?"\\u672A\\u586B\\u5199\\uFF08\\u4E2D\\u8F6C\\u53EF\\u4EE5\\u4E0D\\u586B\\uFF09":s.custom?"\\u672A\\u586B\\u5199\\uFF08\\u53EF\\u4EE5\\u4E0D\\u586B\\uFF09":"\\u672A\\u586B\\u5199",r=s.missing?[]:[N("\\u5BC6\\u94A5",a?"\\u5DF2\\u586B\\u5199"+(a.hint?" "+a.hint:""):l,a||xe(s)?"":"bad")];return t.balanceSupported&&r.push(P(B("\\u4F59\\u989D"),o("span",{class:"value"},c.balanceBusy?"\\u67E5\\u8BE2\\u4E2D\\u2026\\u2026":t.balance||"\\u67E5\\u4E0D\\u5230"),A("\\u5237\\u65B0",ve))),r.push(N("\\u8BBE\\u7F6E\\u9875\\u8D26\\u53F7\\u540D",t.accountName)),r.push(N("\\u7ED8\\u56FE",e.image?e.image.ok?e.image.label+" \\xB7 "+e.image.model:e.image.error:"\\u672A\\u542F\\u7528",e.image&&!e.image.ok?"bad":"")),t.test&&r.push(N("\\u6700\\u8FD1\\u6D4B\\u8BD5",t.test,t.testOk?"good":"bad")),L({},o("div",{class:"hero"},ot(s,e),O(o("p",{class:"eyebrow"},e.label||"\\u8FD8\\u6CA1\\u9009\\u597D\\u670D\\u52A1\\u5546"),o("p",{class:"big"},e.model||"\\u6CA1\\u6709\\u6A21\\u578B")),J(e.ok?"\\u5DF2\\u5C31\\u7EEA":"\\u672A\\u914D\\u7F6E",e.ok?"good":"bad")),e.ok?null:o("div",{class:"banner bad"},S("alert",18),o("span",{},e.error)),C(r),j(k({text:"\\u6D4B\\u8BD5\\u8FDE\\u63A5",primary:!0,busy:c.testBusy,onclick:Ue}),k({text:"\\u6A21\\u578B\\u8BBE\\u7F6E",onclick:()=>ge("models")})),c.testBusy?G("\\u6B63\\u5728\\u7B49\\u5F85\\u6A21\\u578B\\u56DE\\u7B54\\uFF0C\\u6700\\u591A 50 \\u79D2\\u3002"):c.testResult?Be(c.testResult):null)},X=(e,t,s,a)=>o("div",{class:"tile"},o("p",{class:"k"},e),o("p",{class:"v"},t),a||null,o("p",{class:"s"},s)),nt=()=>{const{stats:e,status:t}=n,s=e.rate;return L({title:"\\u6570\\u636E"},o("div",{class:"stats"},X("\\u6210\\u529F\\u7387",s===null?"\\u2014":s+"%",e.total?"\\u6210\\u529F "+e.ok+" \\u6B21 \\xB7 \\u5931\\u8D25 "+e.fail+" \\u6B21":"\\u8FD8\\u6CA1\\u6709\\u8BF7\\u6C42",s===null?null:We(s,s>=90?"good":s>=60?"warn":"bad")),X("\\u8BF7\\u6C42",String(e.total),"\\u539F\\u6837\\u4EA4\\u7ED9\\u5343\\u95EE "+e.passed+" \\u6B21"),X("\\u4F59\\u989D",t.balance||"\\u2014",t.balanceSupported?"\\u5728\\u4E0A\\u9762\\u53EF\\u4EE5\\u5237\\u65B0":"\\u8FD9\\u5BB6\\u670D\\u52A1\\u5546\\u67E5\\u4E0D\\u4E86"),X("\\u5E73\\u5747\\u8017\\u65F6",e.average||"\\u2014","\\u6700\\u8FD1\\u6210\\u529F\\u7684\\u8BF7\\u6C42")))},rt=()=>L({title:"\\u63A5\\u7BA1\\u72B6\\u6001",action:A("\\u7BA1\\u7406",()=>ge("features"))},C(n.features.map(e=>P(le(ue[e.id],e.enabled?"":"muted"),O(B(e.name)),J(e.enabled?"\\u5DF2\\u5F00\\u542F":"\\u5DF2\\u5173\\u95ED",e.enabled?"good":""))))),ct=e=>{const t=e.pass?"muted":e.ok?"good":"bad",s=Qe(e.feature)+(e.kind==="image"?" \\xB7 \\u7ED8\\u56FE":""),a=e.pass?[e.when,"\\u539F\\u6837\\u4EA4\\u7ED9\\u5343\\u95EE"]:[e.when,e.seconds,e.chars?e.chars+" \\u5B57":"",e.model];return o("div",{class:"row log"},le(ue[e.feature]||"message",t),O(o("p",{class:"l1"},s),o("p",{class:"l2"},a.filter(Boolean).join(" \\xB7 ")),e.error?o("p",{class:"err"},e.error):null),J(e.pass?"\\u653E\\u884C":e.ok?"\\u6210\\u529F":"\\u5931\\u8D25",t))},it=()=>{const e=n.history.slice(0,8);return L({title:"\\u6700\\u8FD1\\u8BF7\\u6C42",hint:e.length?"\\u6700\\u8FD1 "+e.length+" \\u6761":"",action:e.length?A("\\u6E05\\u9664",He):null},e.length?C(e.map(ct)):o("div",{class:"empty"},o("p",{class:"t"},"\\u8FD8\\u6CA1\\u6709\\u8BF7\\u6C42"),o("p",{},"\\u7528 Siri\\u3001\\u5199\\u4F5C\\u5DE5\\u5177\\u6216\\u89C6\\u89C9\\u667A\\u80FD\\u95EE\\u4E00\\u6B21\\uFF0C\\u8FD9\\u91CC\\u5C31\\u4F1A\\u6709\\u8BB0\\u5F55\\u3002")))},Oe="__add__",de="",Ae=(e,t)=>{const s=d(e),a=[...t,...se(d).filter(l=>e!=="ImageProvider"||l.image).map(l=>({value:l.id,label:l.label}))];return s.startsWith("custom:")&&!a.some(l=>l.value===s)&&a.push({value:s,label:"\\uFF08\\u5DF2\\u5220\\u9664\\uFF0C\\u8BF7\\u91CD\\u9009\\uFF09"}),a},Ee=()=>Z({title:"\\u670D\\u52A1\\u5546",name:"Provider",options:[...Ae("Provider",[]),{value:Oe,label:"+ \\u6DFB\\u52A0\\u670D\\u52A1\\u5546\\u2026\\u2026"}],after:E,intercept:e=>e!==Oe?!1:(Et(),!0)}),ut=e=>{const t=e.cid,s=u=>M(t,u),a=te(e.format),l=!!c.open["adv:"+t],r=["Vision","UserAgent","Headers","Body","TokensField"].filter(u=>d(s(u))&&d(s(u))!=="auto").length,i=()=>{c.open["adv:"+t]=!l,h("model")},g=Ee(),p=g.querySelector(".value"),b=[...g.querySelector("select").children].find(u=>u.value===e.id),Q=u=>{p.textContent=u.trim()||"\\u672A\\u547D\\u540D\\u670D\\u52A1\\u5546",b.textContent=u.trim()||"\\u672A\\u547D\\u540D\\u670D\\u52A1\\u5546"},T=[g,v({title:"\\u540D\\u79F0",name:s("Name"),placeholder:"\\u7ED9\\u5B83\\u8D77\\u4E2A\\u540D\\u5B57",onedit:Q}),Z({title:"\\u63A5\\u53E3\\u683C\\u5F0F",name:s("Format"),options:n.formats.map(u=>({value:u.id,label:u.label})),fallback:"openai",after:()=>h("model")}),v({title:"\\u5730\\u5740",name:s("URL"),placeholder:a.urlPlaceholder}),v({title:a.modelTitle,name:s("Model"),placeholder:"\\u5FC5\\u586B",after:e.format==="azure"?null:A("\\u9009\\u62E9",()=>ke("chat"))}),ne("\\u5BC6\\u94A5",e),re(e,"model"),o("div",{class:"row disclosure",role:"button",tabindex:"0","aria-expanded":l?"true":"false",onclick:i,onkeydown:u=>{u.key!=="Enter"&&u.key!==" "||(u.preventDefault(),i())}},B("\\u9AD8\\u7EA7\\u9009\\u9879"),o("span",{class:"value"},r?"\\u5DF2\\u8BBE\\u7F6E "+r+" \\u9879":"\\u9ED8\\u8BA4"),o("span",{class:"chev"},S("chevron",18)))];return l&&(T.push(Z({title:"\\u8BC6\\u56FE\\u80FD\\u529B",name:s("Vision"),options:[{value:"auto",label:"\\u81EA\\u52A8\\uFF08\\u6309\\u80FD\\u8BC6\\u56FE\\u5904\\u7406\\uFF09"},{value:"yes",label:"\\u80FD\\u8BC6\\u56FE"},{value:"no",label:"\\u4E0D\\u80FD\\u8BC6\\u56FE"}],fallback:"auto",after:()=>{}}),v({title:"User-Agent",name:s("UserAgent"),placeholder:n.defaults.userAgent}),F({title:"\\u989D\\u5916\\u8BF7\\u6C42\\u5934",hint:"\\u4E00\\u884C\\u4E00\\u4E2A\\u300C\\u540D\\u79F0: \\u503C\\u300D\\uFF0C\\u503C\\u53EA\\u80FD\\u662F\\u82F1\\u6587\\u3002",value:d(s("Headers")),placeholder:`HTTP-Referer: https://example.com\nX-Title: Siri`,rows:3,oninput:u=>f(s("Headers"),u.target.value)}),F({title:"\\u989D\\u5916\\u8BF7\\u6C42\\u4F53\\u53C2\\u6570",hint:`\\u5199\\u6210 JSON \\u5BF9\\u8C61\\uFF0C\\u4F1A\\u5408\\u5E76\\u8FDB\\u6BCF\\u6B21\\u8BF7\\u6C42\\uFF0C\\u540C\\u540D\\u7684\\u4EE5\\u8FD9\\u91CC\\u4E3A\\u51C6\\u3002\n\\u63A8\\u7406\\u6A21\\u578B\\u60F3\\u5173\\u6389\\u601D\\u8003\\uFF0C\\u4E00\\u822C\\u5728\\u8FD9\\u91CC\\u52A0\\u4E00\\u4E2A\\u53C2\\u6570\\uFF0C\\u5177\\u4F53\\u770B\\u670D\\u52A1\\u5546\\u7684\\u6587\\u6863\\u3002`,value:d(s("Body")),placeholder:\'{"enable_thinking": false}\',rows:3,oninput:u=>f(s("Body"),u.target.value)})),(e.format==="openai"||e.format==="azure")&&T.push(Z({title:"\\u957F\\u5EA6\\u5B57\\u6BB5",name:s("TokensField"),options:[{value:"",label:"\\u9ED8\\u8BA4\\uFF08max_tokens\\uFF09"},{value:"max_tokens",label:"max_tokens"},{value:"max_completion_tokens",label:"max_completion_tokens"}],after:()=>{}}))),T.push(j(k({text:"\\u5220\\u9664\\u8FD9\\u4E2A\\u670D\\u52A1\\u5546",small:!0,danger:!0,onclick:()=>Tt(t)}))),z("\\u5BF9\\u8BDD\\u6A21\\u578B",T,a.note+(l?`\n\\u300C\\u957F\\u5EA6\\u5B57\\u6BB5\\u300D\\u53EA\\u5728\\u8BBE\\u7F6E\\u4E86\\u56DE\\u7B54\\u957F\\u5EA6\\u4E0A\\u9650\\u65F6\\u624D\\u4F1A\\u7528\\u5230\\u3002`:""),de)},dt=()=>{const e=oe();if(e.custom)return ut(e);const t=[Ee()];return e.missing?z("\\u5BF9\\u8BDD\\u6A21\\u578B",t,"\\u8FD9\\u4E2A\\u670D\\u52A1\\u5546\\u5DF2\\u7ECF\\u5220\\u9664\\u4E86\\uFF0C\\u8BF7\\u91CD\\u65B0\\u9009\\u4E00\\u5BB6\\u3002",de):(e.relay&&(t.push(v({title:"\\u5730\\u5740",name:"RelayURL",placeholder:"https://example.com/v1"})),t.push(P(B("\\u63A5\\u53E3\\u683C\\u5F0F"),ce([{value:"openai",label:"OpenAI"},{value:"anthropic",label:"Claude"}],d("RelayFormat")||"openai",s=>{f("RelayFormat",s),h("model")})))),t.push(v({title:"\\u6A21\\u578B",name:Le(e),placeholder:e.model||"\\u5FC5\\u586B",after:A("\\u9009\\u62E9",()=>ke("chat"))})),t.push(ne("\\u5BC6\\u94A5",e),re(e,"model")),z("\\u5BF9\\u8BDD\\u6A21\\u578B",t,e.relay?`\\u81EA\\u5DF1\\u642D\\u7684\\u4E2D\\u8F6C\\u4E0D\\u9700\\u8981\\u5BC6\\u94A5\\u65F6\\uFF0C\\u5BC6\\u94A5\\u53EF\\u4EE5\\u7559\\u7A7A\\u3002\n\\u5730\\u5740\\u5199\\u5230 /v1 \\u4E3A\\u6B62\\uFF0C\\u53EA\\u5199\\u57DF\\u540D\\u4F1A\\u81EA\\u52A8\\u8865\\u4E0A /v1\\u3002`:`\\u5BC6\\u94A5\\u5728\\u670D\\u52A1\\u5546\\u7684\\u5F00\\u53D1\\u8005\\u5E73\\u53F0\\u521B\\u5EFA\\u3002\n\\u7F51\\u9875\\u7248\\u8BA2\\u9605\\u7684\\u767B\\u5F55\\u7528\\u4E0D\\u4E86\\u3002`,de))},pt=()=>L({title:"\\u6D4B\\u8BD5\\u8FDE\\u63A5",hint:"\\u76F4\\u63A5\\u8BD5\\u7528\\u4E0A\\u65B9\\u672A\\u4FDD\\u5B58\\u7684\\u8BBE\\u7F6E\\u3002"},C([F({value:c.testText,placeholder:"\\u95EE\\u70B9\\u4EC0\\u4E48\\uFF0C\\u4E0D\\u586B\\u5C31\\u95EE\\u300C\\u53EA\\u56DE\\u590D\\uFF1Apong\\u300D",rows:2,oninput:e=>c.testText=e.target.value}),j(k({text:"\\u53D1\\u9001\\u6D4B\\u8BD5",primary:!0,busy:c.testBusy,onclick:Ue})),c.testBusy?G("\\u6B63\\u5728\\u7B49\\u5F85\\u6A21\\u578B\\u56DE\\u7B54\\uFF0C\\u6700\\u591A 50 \\u79D2\\u3002"):c.testResult?Be(c.testResult):null]),I("\\u4F1A\\u5E26\\u4E0A Siri \\u5BF9\\u8BDD\\u7684\\u7CFB\\u7EDF\\u63D0\\u793A\\u8BCD\\u3002")),mt=()=>{const e=Xe(),t=oe(),s=[Z({title:"\\u670D\\u52A1\\u5546",name:"ImageProvider",options:Ae("ImageProvider",[{value:"",label:"\\u4E0D\\u753B\\u56FE"}]),after:E})];if(e){if(s.push(v({title:"\\u6A21\\u578B",name:"ImageModel",placeholder:e.image.model||"\\u5FC5\\u586B",after:A("\\u9009\\u62E9",()=>ke("image"))})),e.id!==t.id&&s.push(ne("\\u5BC6\\u94A5",e),re(e,"image")),s.push(F({value:c.drawText,placeholder:"\\u753B\\u4EC0\\u4E48\\uFF0C\\u4E0D\\u586B\\u5C31\\u753B\\u4E00\\u53EA\\u5C0F\\u4F01\\u9E45",rows:2,oninput:l=>c.drawText=l.target.value})),s.push(j(k({text:"\\u753B\\u4E00\\u5F20\\u8BD5\\u8BD5",primary:!0,busy:c.drawBusy,onclick:Ot}))),c.drawBusy)s.push(G("\\u6B63\\u5728\\u7B49\\u5F85\\u753B\\u56FE\\uFF0C\\u6700\\u591A 55 \\u79D2\\u3002"));else if(c.drawResult){const l=c.drawResult,r=[l.ok?"\\u6210\\u529F":"\\u5931\\u8D25",l.ms===void 0?"":Se(l.ms),l.label?l.label+" \\xB7 "+l.model:"",l.ok?l.width+"\\xD7"+l.height+" \\xB7 "+Math.round(l.size/1024)+" KB":""].filter(Boolean).join(" \\xB7 ");s.push(Re({ok:l.ok,meta:r,body:l.ok?"":l.error,image:l.ok?"data:"+l.mime+";base64,"+l.b64:null}))}}const a=e&&e.id===t.id?`\\u548C\\u5BF9\\u8BDD\\u7528\\u7684\\u662F\\u540C\\u4E00\\u628A\\u5BC6\\u94A5\\u3002\n`:"";return z("\\u7ED8\\u56FE",s,e?a+`\\u5BF9\\u8BDD\\u6A21\\u578B\\u9700\\u8981\\u652F\\u6301\\u5DE5\\u5177\\u8C03\\u7528\\uFF0C\\u624D\\u80FD\\u81EA\\u5DF1\\u51B3\\u5B9A\\u8981\\u4E0D\\u8981\\u753B\\u56FE\\u3002\n\\u56FE\\u7247\\u8981\\u5C0F\\u4E8E 9 MB\\u3002`:`\\u9009\\u4E00\\u5BB6\\uFF0C\\u5C31\\u80FD\\u8BA9 Siri \\u753B\\u56FE\\u3002\n\\u753B\\u56FE\\u548C\\u5BF9\\u8BDD\\u7528\\u540C\\u4E00\\u5BB6\\u7684\\u5BC6\\u94A5\\u3002`)},ht={SystemPrompt:{title:"Siri \\u5BF9\\u8BDD\\u63D0\\u793A\\u8BCD",builtin:()=>d("ImageProvider")?n.builtin.draw:n.builtin.plain,notes:"\\u6BCF\\u6B21\\u63D0\\u95EE\\uFF0C\\u624B\\u673A\\u4E0A\\u7684\\u5F53\\u524D\\u65F6\\u95F4\\u4F1A\\u81EA\\u52A8\\u9644\\u5728\\u6700\\u540E\\u3002"},ComposePrompt:{title:"\\u5199\\u4F5C\\u5DE5\\u5177\\u63D0\\u793A\\u8BCD",builtin:()=>n.builtin.compose,notes:`\\u7ED9\\u5199\\u4F5C\\u5DE5\\u5177\\u91CC\\u7684\\u300C\\u64B0\\u5199\\u300D\\u7528\\u3002\n\\u8F93\\u51FA\\u683C\\u5F0F\\u7684\\u8981\\u6C42\\uFF08\\u6B63\\u6587\\u52A0\\u4E09\\u6761\\u4FEE\\u6539\\u5EFA\\u8BAE\\uFF09\\u4F1A\\u81EA\\u52A8\\u9644\\u5728\\u540E\\u9762\\uFF0C\\u4E0D\\u7528\\u5199\\u3002\n\\u6BCF\\u6B21\\u8BF7\\u6C42\\uFF0C\\u624B\\u673A\\u4E0A\\u7684\\u5F53\\u524D\\u65F6\\u95F4\\u4F1A\\u81EA\\u52A8\\u9644\\u5728\\u6700\\u540E\\u3002`},VisionPrompt:{title:"\\u89C6\\u89C9\\u667A\\u80FD\\u63D0\\u793A\\u8BCD",builtin:()=>n.builtin.vision,notes:`\\u7ED9\\u76F8\\u673A\\u8BC6\\u56FE\\u7528\\uFF0C\\u7167\\u7247\\u4F1A\\u8FDE\\u540C\\u63D0\\u793A\\u8BCD\\u4E00\\u8D77\\u4EA4\\u7ED9\\u6A21\\u578B\\u3002\n\\u6BCF\\u6B21\\u8BF7\\u6C42\\uFF0C\\u624B\\u673A\\u4E0A\\u7684\\u5F53\\u524D\\u65F6\\u95F4\\u4F1A\\u81EA\\u52A8\\u9644\\u5728\\u6700\\u540E\\u3002`}},ft=e=>{const t=ht[e],s=t.builtin(),a=c.promptMode[e]||(d(e)?"custom":"builtin"),l=!!c.open[e],r=()=>{c.open[e]=!l,h("prompt:"+e)},i=o("div",{class:"card-head click",role:"button",tabindex:"0","aria-expanded":l?"true":"false",onclick:r,onkeydown:p=>{p.key!=="Enter"&&p.key!==" "||(p.preventDefault(),r())}},O(o("h2",{},t.title),o("p",{class:"hint"},a==="custom"?"\\u81EA\\u5B9A\\u4E49 \\xB7 "+Array.from(d(e)||s).length+" \\u5B57":"\\u4F7F\\u7528\\u5185\\u7F6E")),J(a==="custom"?"\\u81EA\\u5B9A\\u4E49":"\\u5185\\u7F6E",a==="custom"?"accent":""),o("span",{class:"chev"},S("chevron",18))),g=l?[C([P(ce([{value:"builtin",label:"\\u5185\\u7F6E"},{value:"custom",label:"\\u81EA\\u5B9A\\u4E49"}],a,p=>{c.promptMode[e]=p,p==="builtin"&&f(e,""),h("prompt:"+e)})),F(a==="custom"?{value:d(e)||s,rows:12,oninput:p=>f(e,p.target.value)}:{value:s,rows:9,readonly:!0})]),I((a==="custom"?`\\u4E0A\\u9762\\u662F\\u5185\\u7F6E\\u63D0\\u793A\\u8BCD\\uFF0C\\u53EF\\u4EE5\\u76F4\\u63A5\\u5728\\u5B83\\u7684\\u57FA\\u7840\\u4E0A\\u6539\\u3002\n\\u5168\\u90E8\\u5220\\u6389\\u5C31\\u7B49\\u4E8E\\u7528\\u5185\\u7F6E\\u7684\\u3002\n`:`\\u8FD9\\u662F\\u5185\\u7F6E\\u63D0\\u793A\\u8BCD\\u3002\\u60F3\\u81EA\\u5DF1\\u5199\\uFF0C\\u70B9\\u4E0A\\u9762\\u7684\\u300C\\u81EA\\u5B9A\\u4E49\\u300D\\u3002\n`)+t.notes)]:[];return o("section",{class:"card"+(l?" open":"")},i,...g)},gt=()=>o("div",{class:"intro"},o("p",{},"\\u8FD9\\u91CC\\u51B3\\u5B9A\\u54EA\\u4E9B\\u8BF7\\u6C42\\u4EA4\\u7ED9\\u4F60\\u7684\\u6A21\\u578B\\u3002"),o("p",{},"\\u9760\\u8BF7\\u6C42\\u91CC\\u7684 User-Agent \\u8BA4\\u51FA\\u662F\\u54EA\\u4E2A\\u529F\\u80FD\\u53D1\\u7684\\u3002"),o("p",{},"\\u5173\\u6389\\u7684\\u90A3\\u4E00\\u9879\\uFF0C\\u539F\\u6837\\u4EA4\\u7ED9\\u5343\\u95EE\\u3002"),o("p",{},"\\u9ED8\\u8BA4\\u5168\\u90E8\\u6253\\u5F00\\uFF0C\\u6539\\u5B8C\\u8981\\u70B9\\u300C\\u4FDD\\u5B58\\u300D\\u3002")),bt=e=>{const t=$e(e);return o("section",{class:"card"},o("div",{class:"card-head"},le(ue[e.id],t?"":"muted"),O(o("h2",{},e.name),o("p",{class:"hint"},"\\u8BC6\\u522B\\uFF1A"+e.basis)),at(t,e.name,s=>{f(e.arg,s?"1":"0"),h("feature:"+e.id)})),o("div",{class:"explain"},o("p",{class:"summary"},e.summary),o("p",{class:"state"+(t?" active":"")},e.on),o("p",{class:"state"+(t?"":" active")},e.off)))},vt=()=>{const e=[["OFF","\\u5173\\u95ED"],["ERROR","\\u53EA\\u8BB0\\u9519\\u8BEF"],["WARN","\\u8B66\\u544A\\uFF08\\u9ED8\\u8BA4\\uFF09"],["INFO","\\u4FE1\\u606F"],["DEBUG","\\u8C03\\u8BD5"],["ALL","\\u5168\\u90E8"]].map(([s,a])=>({value:s,label:a})),t=[v({title:"\\u6700\\u591A\\u7B49\\u5F85\\uFF08\\u79D2\\uFF09",name:"Timeout",placeholder:String(n.limits.timeout.default),numeric:!0}),v({title:"\\u56DE\\u7B54\\u957F\\u5EA6\\u4E0A\\u9650",name:"MaxTokens",placeholder:"\\u4E0D\\u9650\\u5236",numeric:!0}),v({title:"\\u8BF7\\u6C42\\u7B56\\u7565",name:"Policy",placeholder:"\\u81EA\\u52A8"}),v({title:"\\u8D26\\u53F7\\u540D",name:"AccountText",placeholder:"{model} \\xB7 {balance}"}),Z({title:"\\u65E5\\u5FD7\\u7B49\\u7EA7",name:"LogLevel",options:e,fallback:"WARN",after:()=>{}})];return z("\\u901A\\u7528",t,"\\u6700\\u591A\\u7B49\\u5F85\\uFF1A\\u8981\\u7B49\\u6A21\\u578B\\u5199\\u5B8C\\u624D\\u4F1A\\u663E\\u793A\\uFF0C\\u8303\\u56F4 "+n.limits.timeout.min+" \\u5230 "+n.limits.timeout.max+`\\u3002\n\\u8BF7\\u6C42\\u7B56\\u7565\\uFF1A\\u8FDE\\u4E0D\\u4E0A\\u65F6\\uFF0C\\u586B\\u4F60\\u7684\\u4EE3\\u7406\\u7B56\\u7565\\u7EC4\\u540D\\u79F0\\u3002\n\\u8D26\\u53F7\\u540D\\uFF1A\\u663E\\u793A\\u5728 iOS \\u8BBE\\u7F6E\\u91CC\\u5343\\u95EE\\u7684\\u8D26\\u53F7\\u5904\\u3002\\u53EF\\u4EE5\\u7528 {provider} \\u670D\\u52A1\\u5546\\u3001{model} \\u6A21\\u578B\\u540D\\u3001{balance} \\u4F59\\u989D\\uFF0C\\u7528\\u300C \\xB7 \\u300D\\u9694\\u5F00\\uFF1B\\u67D0\\u4E00\\u6BB5\\u662F\\u7A7A\\u7684\\u5C31\\u4E0D\\u663E\\u793A\\u3002`)},kt=()=>{const e=n.saved.filter(s=>!s.startsWith("Custom")).length,t=D(R).length;return L({title:"\\u7EF4\\u62A4"},C([j(k({text:"\\u6E05\\u9664\\u7EDF\\u8BA1",onclick:He}),k({text:"\\u6062\\u590D\\u4E3A"+H.name,danger:!0,onclick:At}))]),I([e?"\\u9762\\u677F\\u91CC\\u4FDD\\u5B58\\u4E86 "+e+" \\u9879\\u8BBE\\u7F6E\\uFF0C\\u5B83\\u4EEC\\u4F18\\u5148\\u4E8E"+H.name+"\\u3002":"\\u8FD8\\u6CA1\\u6709\\u5728\\u9762\\u677F\\u91CC\\u4FDD\\u5B58\\u8FC7\\u8BBE\\u7F6E\\uFF0C\\u73B0\\u5728\\u7528\\u7684\\u90FD\\u662F"+H.name+"\\u3002",t?"\\u53E6\\u6709 "+t+" \\u4E2A\\u81EA\\u5B9A\\u4E49\\u670D\\u52A1\\u5546\\uFF0C\\u6062\\u590D\\u65F6\\u4F1A\\u4FDD\\u7559\\u3002":""].filter(Boolean).join(`\n`)))},wt=()=>L({title:"\\u5173\\u4E8E"},C([N("\\u7248\\u672C",n.version||"\\u5F00\\u53D1\\u7248"),N("\\u8FD0\\u884C\\u4F4D\\u7F6E","\\u4F60\\u7684\\u624B\\u673A\\uFF08"+K+" \\u672C\\u5730\\uFF09")]),I(`\\u63A5\\u7BA1\\u7684\\u8BF7\\u6C42\\u5728\\u624B\\u673A\\u672C\\u5730\\u5904\\u7406\\uFF0C\\u4E0D\\u4F1A\\u53D1\\u7ED9\\u5343\\u95EE\\u3002\n\\u53EA\\u6709\\u4F60\\u9009\\u7684\\u6A21\\u578B\\u670D\\u52A1\\u5546\\u4F1A\\u6536\\u5230\\u95EE\\u9898\\u3002`)),yt=()=>typeof siriGlass>"u"?null:siriGlass,Mt=()=>{const e=yt();if(!e)return null;const t=e.look().theme==="minimal",s=P(B("\\u4E3B\\u9898"),ce([{value:"glass",label:"\\u9AD8\\u65AF\\u6A21\\u7CCA"},{value:"minimal",label:"\\u7B80\\u7EA6"}],t?"minimal":"glass",a=>{e.set({theme:a}),h("look")}));return L({title:"\\u5916\\u89C2"},C([s]),I(t?`\\u7B80\\u7EA6\\u4E3B\\u9898\\u4F7F\\u7528\\u7EAF\\u8272\\u5206\\u7EC4\\u5361\\u7247\\u5E76\\u5173\\u95ED\\u80CC\\u666F\\u52A8\\u6548\\uFF0C\\u66F4\\u7701\\u7535\\u3002\n\\u4FDD\\u5B58\\u5728\\u5F53\\u524D\\u6D4F\\u89C8\\u5668\\uFF0C\\u6D45\\u8272\\u4E0E\\u6DF1\\u8272\\u8DDF\\u968F\\u7CFB\\u7EDF\\u3002`:`\\u9AD8\\u65AF\\u6A21\\u7CCA\\u4E3B\\u9898\\u4F7F\\u7528\\u534A\\u900F\\u660E\\u78E8\\u7802\\u5361\\u7247\\u4E0E\\u67D4\\u5149\\u52A8\\u6001\\u80CC\\u666F\\u3002\n\\u4FDD\\u5B58\\u5728\\u5F53\\u524D\\u6D4F\\u89C8\\u5668\\uFF0C\\u6D45\\u8272\\u4E0E\\u6DF1\\u8272\\u8DDF\\u968F\\u7CFB\\u7EDF\\u3002`))},pe=[{id:"overview",label:"\\u6982\\u89C8",glyph:"home",cards:["hero","stats","takeover","history"]},{id:"models",label:"\\u6A21\\u578B",glyph:"cpu",cards:["model","test","image"]},{id:"prompts",label:"\\u63D0\\u793A\\u8BCD",glyph:"text",cards:["prompt:SystemPrompt","prompt:ComposePrompt","prompt:VisionPrompt"]},{id:"features",label:"\\u63A5\\u7BA1",glyph:"toggle",cards:["intro","feature:vision","feature:compose","feature:chat","feature:account"]},{id:"settings",label:"\\u8BBE\\u7F6E",glyph:"sliders",cards:["look","general","maintenance","about"]}],Ct={hero:lt,stats:nt,takeover:rt,history:it,model:dt,test:pt,image:mt,intro:gt,look:Mt,general:vt,maintenance:kt,about:wt},_e=e=>e.startsWith("prompt:")?ft(e.slice(7)):e.startsWith("feature:")?bt(n.features.find(t=>t.id===e.slice(8))):Ct[e](),me=()=>Pe?Ye(Pe,"logo"):o("span",{class:"logo"},S("bolt",20)),Lt=()=>{if(!n.config.ok)return{text:"\\u672A\\u914D\\u7F6E",tone:"bad"};const e=n.features.filter(t=>!t.enabled).length;return e===0?{text:"\\u8FD0\\u884C\\u4E2D",tone:"good"}:{text:e===n.features.length?"\\u5DF2\\u5168\\u90E8\\u5173\\u95ED":"\\u90E8\\u5206\\u5DF2\\u5173\\u95ED",tone:"warn"}},Te=()=>{const e=Lt(),t=pe.find(s=>s.id===c.page);return[o("div",{class:"brand"},me(),o("div",{class:"brand-text"},o("p",{class:"app-name"},"Siri \\u5927\\u6A21\\u578B"),o("p",{class:"sub"},n.config.label?n.config.label+" \\xB7 "+n.config.model:"\\u8FD8\\u6CA1\\u9009\\u597D\\u670D\\u52A1\\u5546"))),o("h1",{class:"page-title"},t.label),o("span",{class:"pill "+e.tone},e.text)]},xt=()=>[o("div",{class:"side-brand"},me(),o("span",{},"Siri \\u5927\\u6A21\\u578B")),...pe.map(e=>o("button",{type:"button",class:"tab","aria-current":e.id===c.page?"page":null,onclick:()=>ge(e.id)},o("span",{class:"ico"},S(e.glyph,22)),o("span",{class:"tab-label"},e.label)))],w={},he=new Map;function fe(){w.header=o("header",{class:"appbar"}),w.nav=o("nav",{class:"tabs","aria-label":"\\u9875\\u9762"}),w.page=o("div",{class:"page"}),Y.replaceChildren(o("div",{class:"shell"},w.nav,o("main",{class:"main"},w.header,w.page))),Ie(),E()}function Ie(){w.header.replaceChildren(...Te()),w.nav.replaceChildren(...xt())}function E(){he.clear(),w.page.replaceChildren(...pe.find(e=>e.id===c.page).cards.flatMap(e=>{const t=_e(e);if(!t)return[];const s=o("div",{class:"slot"},t);return he.set(e,s),[s]}))}function h(e){n&&he.get(e)?.replaceChildren(_e(e))}function ge(e){c.page=e,Ie(),E(),typeof window<"u"&&window.scrollTo(0,0)}const Ne=o("span",{class:"count"}),je=o("button",{type:"button",class:"btn primary small",onclick:()=>Pt()},"\\u4FDD\\u5B58"),Ze=o("div",{class:"savebar",role:"region","aria-label":"\\u672A\\u4FDD\\u5B58\\u7684\\u4FEE\\u6539"},Ne,o("button",{type:"button",class:"btn small",onclick:()=>Rt()},"\\u653E\\u5F03"),je),$=o("div",{class:"toast",role:"status"});U.append(Ze,$);function x(){const e=Object.keys(m).length;Ze.classList.toggle("show",e>0&&n!==null),Ne.textContent=e+" \\u9879\\u672A\\u4FDD\\u5B58",je.disabled=ee}function _(e,t){$.textContent=e,$.className="toast show "+(t||""),clearTimeout(ye),ye=setTimeout(()=>{$.className="toast"},t==="bad"?6e3:2200)}function be(e,t){Y.replaceChildren(o("main",{class:"notice"},me(),o("h1",{},e),o("p",{},t)))}function St(){n=null,W(),x(),be("\\u94FE\\u63A5\\u5DF2\\u8FC7\\u671F",`\\u56DE\\u5230 iOS \\u8BBE\\u7F6E\\uFF0C\\u70B9\\u5343\\u95EE\\u7684\\u300C\\u53CD\\u9988\\u4E0E\\u7533\\u8BC9\\u300D\\u3002\n\\u4F1A\\u91CD\\u65B0\\u6253\\u5F00\\u8BBE\\u7F6E\\u9762\\u677F\\u3002`)}async function Pt(){ee=!0,x();const e=await y("save",{set:m});if(ee=!1,!e.ok)return x(),_(e.error,"bad");n=e,m={},c.promptMode={},fe(),x(),_("\\u5DF2\\u4FDD\\u5B58"),ve()}function Rt(){m={},c.promptMode={},E(),x()}function Fe(e){Object.assign(n,{status:e.status,config:e.config,stats:e.stats,history:e.history});for(const t of["hero","stats","takeover","history"])h(t);w.header.replaceChildren(...Te())}async function Bt(){const e=await y("state");e.ok&&n&&Fe(e)}async function ve(){if(!n||!n.status.balanceSupported)return;c.balanceBusy=!0,h("hero");const e=await y("balance");c.balanceBusy=!1,e.ok&&n&&(n.status.balance=e.balance,e.accountName&&(n.status.accountName=e.accountName)),n&&(h("hero"),h("stats"))}async function Ue(){c.testBusy=!0,c.testResult=null,h("hero"),h("test"),c.testResult=await y("test",{values:m,prompt:c.testText}),c.testBusy=!1,h("hero"),h("test"),Bt()}async function Ot(){c.drawBusy=!0,c.drawResult=null,h("image"),c.drawResult=await y("draw",{values:m,prompt:c.drawText}),c.drawBusy=!1,h("image")}async function He(){if(!await ie("\\u6E05\\u9664\\u7EDF\\u8BA1","\\u6E05\\u9664\\u7D2F\\u8BA1\\u6B21\\u6570\\u3001\\u8BF7\\u6C42\\u8BB0\\u5F55\\u3001\\u6700\\u8FD1\\u4E00\\u6B21\\u8BF7\\u6C42\\u548C\\u6D4B\\u8BD5\\u7ED3\\u679C\\uFF1F",{confirm:"\\u6E05\\u9664"}))return;const e=await y("clear-stats");if(!e.ok)return _(e.error,"bad");c.testResult=null,Fe(e),_("\\u5DF2\\u6E05\\u9664")}async function At(){if(!await ie("\\u6062\\u590D\\u4E3A"+H.name,"\\u6E05\\u6389\\u9762\\u677F\\u91CC\\u4FDD\\u5B58\\u7684\\u8BBE\\u7F6E\\uFF0C"+H.reset+`\\uFF1F\n\\u81EA\\u5B9A\\u4E49\\u670D\\u52A1\\u5546\\u4F1A\\u4FDD\\u7559\\u3002`,{confirm:"\\u6062\\u590D",danger:!0}))return;const e=await y("reset");if(!e.ok)return _(e.error,"bad");n=e,m={},c.promptMode={},fe(),x(),_("\\u5DF2\\u6062\\u590D")}function W(){c.sheet=null,U.querySelector(".sheet-mask")?.remove()}function qe(e){const t=o("div",{class:"sheet-body"}),s=o("div",{class:"mask bottom sheet-mask",onclick:a=>{a.target===s&&W()}},o("div",{class:"sheet",role:"dialog","aria-label":e},o("div",{class:"sheet-head"},o("strong",{},e),A("\\u53D6\\u6D88",W)),t));return U.querySelector(".sheet-mask")?.remove(),U.append(s),t}async function ke(e){const t=e==="image"?"ImageModel":Le(oe()),s={target:e,query:"",models:[],hidden:[],showAll:!1};c.sheet=s;const a=o("div",{class:"list boxed"}),l=o("input",{type:"search",class:"search",placeholder:"\\u641C\\u7D22",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",oninput:()=>{s.query=l.value,i()}}),r=qe("\\u9009\\u62E9\\u6A21\\u578B");r.append(G("\\u6B63\\u5728\\u5411\\u670D\\u52A1\\u5546\\u83B7\\u53D6\\u6A21\\u578B\\u5217\\u8868\\u2026\\u2026"));function i(){const p=s.query.trim().toLowerCase(),b=s.showAll?[...s.models,...s.hidden].sort():s.models,Q=b.filter(u=>u.toLowerCase().includes(p)),T=Q.length?Q.slice(0,200).map(u=>o("button",{type:"button",class:"row pick",onclick:()=>{f(t,u),W(),h(e==="image"?"image":"model")}},u)):[o("div",{class:"row wait"},b.length||s.hidden.length?"\\u6CA1\\u6709\\u5339\\u914D\\u7684\\u6A21\\u578B":"\\u670D\\u52A1\\u5546\\u6CA1\\u6709\\u8FD4\\u56DE\\u4EFB\\u4F55\\u6A21\\u578B")];s.hidden.length&&!s.showAll&&T.push(o("button",{type:"button",class:"row link-row",onclick:()=>{s.showAll=!0,i()}},"\\u663E\\u793A\\u53E6\\u5916 "+s.hidden.length+" \\u4E2A\\uFF08\\u5D4C\\u5165\\u3001\\u8BED\\u97F3\\u3001\\u753B\\u56FE\\u7B49\\uFF09")),a.replaceChildren(...T)}const g=await y("models",{values:m,target:e});if(c.sheet===s){if(!g.ok){r.replaceChildren(o("p",{class:"sheet-note bad"},g.error));return}s.models=g.models,s.hidden=g.hidden||[],r.replaceChildren(l,a),i()}}function Et(){c.sheet={target:"templates"};const e=qe("\\u6DFB\\u52A0\\u670D\\u52A1\\u5546");for(const t of["\\u901A\\u7528","\\u5E38\\u7528\\u670D\\u52A1","\\u672C\\u673A"])e.append(o("p",{class:"group-title"},t),o("div",{class:"list boxed"},n.templates.filter(s=>s.group===t).map(s=>o("button",{type:"button",class:"row tpl",onclick:()=>_t(s)},O(o("p",{class:"l1"},s.name),o("p",{class:"l2"},[s.name===te(s.format).label?"":te(s.format).label,s.note||s.url.replace(/^https?:\\/\\//,"")].filter(Boolean).join(" \\xB7 "))),o("span",{class:"chev"},S("chevron",16))))))}function _t(e){const t=D(d);if(W(),t.length>=n.limits.custom)return _("\\u6700\\u591A\\u6DFB\\u52A0 "+n.limits.custom+" \\u4E2A\\u81EA\\u5B9A\\u4E49\\u670D\\u52A1\\u5546\\u3002","bad");let s="";for(;!s||t.includes(s)||D(R).includes(s);)s=(Math.random().toString(36).slice(2)+"000000").slice(0,6);const a=t.map(r=>d(M(r,"Name")));let l=e.name;for(let r=2;a.includes(l);r++)l=e.name+" "+r;f("CustomIds",[...t,s].join(",")),f(M(s,"Name"),l),f(M(s,"Format"),e.format),e.url&&f(M(s,"URL"),e.url),f("Provider","custom:"+s),E()}async function Tt(e){const t=Me(e,d).label;if(await ie("\\u5220\\u9664\\u670D\\u52A1\\u5546","\\u628A\\u300C"+t+`\\u300D\\u4ECE\\u5217\\u8868\\u91CC\\u53BB\\u6389\\uFF1F\n\\u70B9\\u300C\\u4FDD\\u5B58\\u300D\\u540E\\u624D\\u771F\\u7684\\u5220\\u9664\\uFF0C\\u70B9\\u300C\\u653E\\u5F03\\u300D\\u53EF\\u4EE5\\u6062\\u590D\\u3002`,{confirm:"\\u5220\\u9664",danger:!0})){for(const s of n.customFields)delete m[M(e,s)];f("CustomIds",D(d).filter(s=>s!==e).join(",")),d("Provider")==="custom:"+e&&f("Provider",n.providers[0].id),d("ImageProvider")==="custom:"+e&&f("ImageProvider",""),E()}}be("\\u6B63\\u5728\\u8F7D\\u5165","\\u7A0D\\u7B49\\u4E00\\u4E0B\\u2026\\u2026"),(async()=>{const e=await y("state");if(!e.ok){n===null&&Y.querySelector("h1")?.textContent==="\\u6B63\\u5728\\u8F7D\\u5165"&&be("\\u6253\\u4E0D\\u5F00",e.error||"\\u52A0\\u8F7D\\u5931\\u8D25\\u3002");return}n=e,fe(),x(),ve()})()}';

   
  var FAVICON_LIGHT = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAMAAADxPgR5AAADAFBMVEX18+nX5ebn6+fx6NbP19bL2uSzx9OsuM4AAACRqMvJyc+Xtc/s2cySp7SxtbSOmK+01dX38N2qqbDx17PPxbXxx6/Y49bIuKy0ppe02Obup5J0l7LPp5T9/fyumI7PmYuqqczvuamzyOaKmMfwt5SVxdKJiq1yiK235OzzyJbRtpPNx+mQtbXrmI6PipHy5LZ2pKxyd6uweG+vhnV2psmUlZLy1JTNioWuuOV0hZiYxOfOhnfPuufKq6OtioVsdpKVhXWnm67qysj19ev29ex3lsSNisWyxrvRp2yMxrqsl9DJuM3Y0rh2t66Z2Omwk3LT8vP18+qEeqvKl3LwrKL39exwpZ2Su+S/v7/IenL29exoaZO7sZzW5rjoiod5h8KvhlXj2+5VZ5GWeFpadpiSd26uYlvIqcrZ5Ofklnvo7ez//7/09OhShJldlq9xaqWtaWWxq+THl1rQpuLawo3a5ef27e1WXJSRquaY0suqqqq14NbMnNzTsHfZ39na5unysF3tuXXtw31eo5xwn5x9scZ9wLSaWVWTZVODf5maoZTX5+fb6Orgi3b2q3X51XX25pHt7dzo6Ojr7Ojm7Ovj7e5Yj6Jfl5RlbGlye3yWaT+ek3+Sm+Se4OugVlKpfU+74L+q///Tn+DPz9/HwsfV3+Td6urT4+bhfX70qFD/qqrv39/r7ekAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy6ZsgAAAA4HRSTlP+/v7+/v7+/gD+/v7////+/v7+/v///////v///wT///7///////////////////////////////////////////7/kEr///////////////92////0f//BP+n/////////////////07/jwQj///////////WD////wP///8Qpv//////////////EHX/////DyNQrs///////////////wP/ENzEJpP//wMQdwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHrNbSsAABfySURBVHjapZuHe9vIlcAHwGBG6BAIkCAJsReJoqherW5blrvXdb3rtbeXJNuzm+TSe3LJped67+2PvPdmwCYXeb+bzxZtSuSPr783MyITI2vqy/jl3Asv3blDRpcq/8DCRyL/qSqqIpY6+DK2Pvvsu798dwre8MWpUQYZwU0h7SXyHEvtL2WAxi/qEAv/gp9TlD8gc2rqSUB48itnn44gQjz8MkKSUsKj7uN/RuSk6SNAv/TvExP/9DjwxYn/OXuKVEKyoXQpVYiX91Ul38fBc85VR+nrHJD/Am8/DgShz92Rb3qaLsm4OuFBZ6qiq/7AphcY6/oXu65D02fIH98dqFUCp/574gXhGJo2OalNnm5AZUROlQih1NSC6oW73YvU95vd5oLel5m8MPEnU0Mg0M9K/wMarNPFVEaIup8V5vN9+eZdls36zYsX/W90hz5LvpTKKIHAIyCaWJNkkmhk8nQRFRknKjiIsKQudUpoF3jdhas/uXiXjhP7wBdRn6hNDZkooUaQOAod03OqSelHwvulzNI/nQt+twsPV69277IR4v8KzyEo3zmhzBSID5OaEHNkZeafGo9EYYjzfemWDjjMAojm/vDqxavdQaDohPweZSSg2s+lDJoUUGgVgGPySV0/mYiCAi2Ne9XpNi/ehY/Q/eGYhDqo4hdgRiINSFIH1fp2BB2OAObXJrU17RlZgfok9VKVdrsX7y50nYWFiw4dS3bCjGRq6isjUqQKncT/jb1nRhvPrU/OdDLv3AWXubtw96rQLC63Hx2/m5oiX544O6o3TdhSCJiluJ4EBISmqSeyu0q0MMRQpz+6ePXixas/uXp1QQYKXU3B5D8mXgSVjnii5AldaheYiUCWfUyDNOfmcjnXdelYBrrS6Xy1E8J7d+86CxevLnR/JCTLqjQJ1axE/gJseG7ENSYnpYCg0gtU1xljvsLoOM52c1SKq5muOZTR7szPZ9ZmciiS2r37F64q5VK1XCZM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";
  var FAVICON_DARK = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAMAAADxPgR5AAADAFBMVEVkoMWjlmKXmtKTZy+OZVOl8uthlHHu4qQvISBcMSxt06Ka2K/Ir9szclxbtaHomX7a4ugVKjI0ZZtCLUxRc1ZjTIShnqYsKWQ9iGk6k7B5XjLCeG3MjDctLh8oKSU/lcRAM4CCbaPbfoDaw30ZIi4UHComKTMrN0wAAAAwNDcwRlNOR0o0Vm3z59IxSGgXJ0hLV3EpKktRZ4tORTjxx67z9u5KOkjP6O5KR3EZNE0FCSuTts7N2OtIOjVtd5Stx9Pz1bXq6+kaNDVyiKyPqMktVlAwOWRSdpDS1s9MZXYSGkRsV01RWIbRxrGMl67Tp5Gx2Oirt9JOhpONd23SmY1UVU7tuarw2sl0lq7OuatqZ5Cth3SOprSxyOZwZm6xtrDMyOiRx9Trp5IyZHMzZodyZFWKiq5xhZWz1tjvtpVTlq0mRTyzpZQyZ1VnSkxvp7c1do6xeG6vmIpGOmeNlsa24+tSlZCRaWnTtJgYRVPMh3j0x5hKd2xKhXJsqZKOZleSh3dyqMaQiYyvqasAAD5pW2lnWJJ1dG9xeaWqqdLqmYywlHJRSYZXdqNShqdxtsfMuuRXprKTlJP89NZutLGuu+TV49YAAFUWR2UWWGwVGikVHCd2xs+y5c3U9PEVHCgUGyc3c3GNx6rNlHnMyczqraMCAxtpUzaXxeWvxbbNiYTW0rn447gVHCgYISs1WoVplYlxtZOU1q6X1uUZISwkGjgqG0Q2hJGriFBxaaOMdqiQvOIVHSgXJS0ZRjtLKSZRZFJYpomIe4ireTOxiYSomNAZICtcxpJxyJeNWlOWsruoZVQOFB0VHSkYICqORzmR1NqnmK7ZraPNqNjv0pY3h7BIlHdjRzilW0qlamPJqHjkiYL0zcIZISscVFcRZXMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwrlnQAAAA4HRSTlP///////7//////////////xb//////////P///16l///////+/v7+AP7+//7//v7//v////7+//7+///////////+/v/+/v7////////////////////////+///////////+/////////////v///////v///v///v////////////8E/////v///////////v//////A///Etf///5xkf///////////////0aU//////9v/////////6oS//////////+r////////Js7//////////f///////0T//wKANMcAAB06SURBVHjahZuHQ9tYvu+dTDK9bS9337uvSFYsybIkG2OPG+COjcEFMLYxxYDpvYfOkEBIQvqm92wmmWRSZlKm9977zuzs7r/yfudIbiT3vhMSwDj66Ps7v3aODoot+eNZ+Hv06kuvfXGMIHMj/2v4jiDxHyLzs8IfZ8exYx+8dPV1uOCvChCKvK//CrRTr+FLSn+zBBIzZDYhvYDfRBAEmfmu4KakH5HEB6eO4gvfF7jl89O52yWyn2VAFip9JgrknQllQDmcfEvkC5/fV+GzW46eJvJZGUz2b/YVIk8T+raMJPs7SaMzJ7vsjTMTZWVYPrq708/iyVqn8OoXRG5SCKJwaogCa5HyHMqv9odIZ4rYy2Zup6ysbHRm5o2JN8oyZjl29V6Fpwrdgiiwat49yLbKikFfTlEgk85MQNn16dEDPTMzMzdo2cHg9ZcKgX/dcppY54eZWcugiNzMEBm+9OFk8avGMynpRqZmbjz6x+meM9MzU/IdoVdfkF1HIc3faaLAaDlhWWfMukNuQuW3nRml0Zf0qBffVplz5sm3D8zMTDvf7inLuRoQn80An93yEpHn2JlJyro9tpOKyMnKeo58Y2XGzPcI2HNjuq/nDfpAT89MT+7dBFj12YzCfxLr3CLn+hlzPvhbgiCzvp4Vi98/sZc2Gsk7rPSfe2ampqfK6LIzIXpqpozIBRd5NaPwKFEIzLp81pCqrrfeQhozb8wZGQ0nS4ZCJM1KNzgdck5NE3QZfJ6ZJoh8l3gdA2WHyQv0bLxnnIR4a0NX14ZqIjuhSmnkgiM0mr0NOjTqHO0pcx5IjV4ncjA0TgMMFP6qINAylgRZdFdXl6oMf9n127e65FlENJWKQkMFTOmKtJPM3IaqbHrKef369VTPgSlkUfnm8Nsg5yie3fICcT9gWZezZ2r6CWdXF75vPIckvqqKkQdNU5Qya1q4qMWiQsDQ9FTqjPPM9Oh1ABJKlZZRqZTYaOCpii2vE/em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";

   
  var STYLE = `
:root{color-scheme:light dark;--bg:#eef2f6;--appbar-bg:rgba(238,242,246,.72);--tabbar-bg:rgba(244,247,250,.76);--g-o1a:rgba(96,165,250,.52);--g-o1b:rgba(147,197,253,.32);--g-o2a:rgba(251,176,124,.48);--g-o2b:rgba(253,210,168,.28);--g-k1:rgba(110,212,190,.38);--g-k2:rgba(132,182,250,.36);--g-k3:rgba(248,196,152,.32);--mesh:radial-gradient(circle clamp(120px,32vmin,230px) at 82% 22%,var(--g-o1a) 0,var(--g-o1b) 52%,transparent 74%),radial-gradient(circle clamp(130px,35vmin,250px) at 16% 64%,var(--g-o2a) 0,var(--g-o2b) 54%,transparent 76%),radial-gradient(circle 38vmax at 18% 26%,var(--g-k1),transparent 64%),radial-gradient(circle 38vmax at 84% 72%,var(--g-k2),transparent 64%),radial-gradient(circle 36vmax at 52% 46%,var(--g-k3),transparent 62%);--text:#12151a;--muted:#454b55;--faint:#606773;--accent:#0066cc;--accent-top:#1961bc;--accent-bot:#1556a8;--on-accent:#fff;--link:#0056b3;--soft:rgba(0,102,204,.1);--ring:rgba(0,102,204,.24);--good:#065f38;--good-bg:rgba(22,163,74,.13);--bad:#9c1910;--bad-bg:rgba(220,38,38,.1);--warn:#6e3700;--warn-bg:rgba(217,119,6,.15);--good-fill:#248a3d;--warn-fill:#c93400;--bad-fill:#d70015;--a-card:.56;--a-nav:.7;--a-strong:.82;--glass:rgba(255,255,255,var(--a-card));--glass-nav:rgba(250,252,255,var(--a-nav));--glass-strong:rgba(255,255,255,var(--a-strong));--thin:rgba(15,23,42,.045);--field:rgba(255,255,255,.46);--pick:rgba(255,255,255,.84);--btn-bg:rgba(255,255,255,.52);--btn-line:rgba(15,23,42,.1);--btn-pri-line:rgba(12,56,118,.2);--chip-bg:rgba(255,255,255,.5);--chip-fg:#222730;--hi:rgba(255,255,255,.45);--sheen:rgba(255,255,255,.16);--rim-a:rgba(255,255,255,.68);--rim-b:rgba(255,255,255,.28);--rim-c:rgba(15,23,42,.06);--rim-d:rgba(255,255,255,.42);--line:rgba(15,23,42,.08);--line-strong:rgba(15,23,42,.15);--switch-off:rgba(120,126,138,.25);--shadow:0 6px 24px -8px rgba(15,23,42,.08),0 1px 2px rgba(15,23,42,.03);--float:0 12px 32px -8px rgba(15,23,42,.15),0 2px 6px rgba(15,23,42,.05);--overlay:rgba(15,19,26,.32);--toast:rgba(24,27,34,.86);--tab-h:54px;--side-w:228px}
@media (prefers-color-scheme:dark){:root{--bg:#0f131a;--appbar-bg:rgba(15,19,26,.72);--tabbar-bg:rgba(18,22,30,.78);--g-o1a:rgba(45,112,238,.4);--g-o1b:rgba(29,78,216,.24);--g-o2a:rgba(214,114,58,.32);--g-o2b:rgba(168,78,36,.18);--g-k1:rgba(20,148,132,.3);--g-k2:rgba(52,108,212,.28);--g-k3:rgba(168,104,56,.22);--text:#f2f4f8;--muted:#a8b0be;--faint:#8e97a6;--accent:#2f81f7;--accent-top:#1f63c6;--accent-bot:#1b58b2;--on-accent:#fff;--link:#63adff;--soft:rgba(47,129,247,.16);--ring:rgba(47,129,247,.32);--good:#5de38c;--good-bg:rgba(48,209,88,.15);--bad:#ffa89e;--bad-bg:rgba(255,69,58,.15);--warn:#ffdc7a;--warn-bg:rgba(255,159,10,.17);--good-fill:#30d158;--warn-fill:#ff9f0a;--bad-fill:#ff453a;--a-card:.56;--a-nav:.72;--a-strong:.84;--glass:rgba(24,29,39,var(--a-card));--glass-nav:rgba(20,25,34,var(--a-nav));--glass-strong:rgba(28,33,44,var(--a-strong));--thin:rgba(255,255,255,.055);--field:rgba(255,255,255,.065);--pick:rgba(255,255,255,.13);--btn-bg:rgba(255,255,255,.08);--btn-line:rgba(255,255,255,.11);--btn-pri-line:rgba(148,189,255,.18);--chip-bg:rgba(255,255,255,.075);--chip-fg:#d4dae4;--hi:rgba(255,255,255,.1);--sheen:rgba(255,255,255,.04);--rim-a:rgba(255,255,255,.16);--rim-b:rgba(255,255,255,.07);--rim-c:rgba(255,255,255,.04);--rim-d:rgba(255,255,255,.1);--line:rgba(255,255,255,.085);--line-strong:rgba(255,255,255,.16);--switch-off:rgba(255,255,255,.22);--shadow:0 8px 26px -8px rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.25);--float:0 14px 36px -8px rgba(0,0,0,.6),0 3px 10px rgba(0,0,0,.3);--overlay:rgba(0,0,0,.52);--toast:rgba(32,37,48,.88)}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{-webkit-text-size-adjust:100%;background-color:var(--bg);overflow-x:clip}
body{margin:0;min-height:100vh;background-color:var(--bg);color:var(--text);font:15px/1.48 -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC","Helvetica Neue","Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
body::before,body::after{content:"";position:fixed;inset:-14%;z-index:0;pointer-events:none;will-change:transform;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 13%);mask-image:linear-gradient(180deg,transparent 0,#000 13%)}
body::before{background:var(--mesh);animation:ambientA 16s ease-in-out infinite alternate}
body::after{background:radial-gradient(circle 28vmax at 74% 36%,var(--g-o1a),transparent 66%),radial-gradient(circle 30vmax at 24% 62%,var(--g-o2a),transparent 68%),radial-gradient(circle 26vmax at 56% 82%,var(--g-k1),transparent 66%);opacity:.85;animation:ambientB 22s ease-in-out infinite alternate-reverse}
#app,#layer,.notice{position:relative;z-index:1}
@keyframes ambientA{0%{transform:translate3d(-5%,-3%,0) scale(1)}50%{transform:translate3d(4%,3%,0) scale(1.06)}100%{transform:translate3d(-2%,5%,0) scale(1.03)}}
@keyframes ambientB{0%{transform:translate3d(4%,3%,0) scale(1.04)}50%{transform:translate3d(-5%,-2%,0) scale(.97)}100%{transform:translate3d(3%,-4%,0) scale(1.05)}}
h1,h2,h3,p{margin:0}
button,input,select,textarea{color:inherit;font:inherit}
button{cursor:pointer}
a{color:inherit}
.ic{display:block;flex:none}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

.card,.tabs,.savebar,.notice{-webkit-backdrop-filter:blur(28px) saturate(170%);backdrop-filter:blur(28px) saturate(170%)}
.sheet,.dialog{-webkit-backdrop-filter:blur(42px) saturate(175%);backdrop-filter:blur(42px) saturate(175%)}
.card,.notice{background:linear-gradient(180deg,var(--sheen),transparent 42%),var(--glass);box-shadow:var(--shadow)}
.savebar{background:linear-gradient(180deg,var(--sheen),transparent 52%),var(--glass-nav);box-shadow:var(--float)}
.sheet,.dialog{background:linear-gradient(180deg,var(--sheen),transparent 36%),var(--glass-strong);box-shadow:var(--float)}
.card,.sheet,.dialog,.notice{position:relative}
.card::before,.tabs::before,.savebar::before,.sheet::before,.dialog::before,.notice::before{content:"";position:absolute;inset:0;z-index:1;padding:1px;border-radius:inherit;pointer-events:none;background:linear-gradient(155deg,var(--rim-a),var(--rim-b) 40%,var(--rim-c) 72%,var(--rim-d));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.tabs::before{display:none}

.shell{min-height:100vh}
.main{min-width:0;padding-bottom:calc(var(--tab-h) + env(safe-area-inset-bottom) + 84px)}
.appbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top) + 8px) max(16px,env(safe-area-inset-right)) 9px max(16px,env(safe-area-inset-left));background:transparent;box-shadow:none;transition:background-color .2s,box-shadow .2s}
html.scrolled .appbar{background:var(--appbar-bg);-webkit-backdrop-filter:blur(26px) saturate(170%);backdrop-filter:blur(26px) saturate(170%);box-shadow:0 .5px 0 var(--line-strong)}
.brand{display:flex;flex:1;align-items:center;gap:10px;min-width:0}
.brand-text{min-width:0}
.app-name{font-size:15.5px;font-weight:600;letter-spacing:-.01em;line-height:1.25}
.sub{margin-top:1px;overflow:hidden;font-size:12px;line-height:1.3;color:var(--muted);text-overflow:ellipsis;white-space:nowrap}
.page-title{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.logo{display:grid;flex:none;place-items:center;width:32px;height:32px;border-radius:8px;background:var(--accent-top);color:#fff}
picture.logo,img.logo{display:block;flex:none;width:32px;height:32px;padding:0;border-radius:7.5px;background:none;box-shadow:0 .5px 2px rgba(0,0,0,.14);overflow:hidden;object-fit:cover}
picture.logo>img{display:block;width:100%;height:100%;object-fit:cover}
.pill{display:inline-flex;flex:none;align-items:center;gap:6px;height:24px;padding:0 2px;border:0;background:none;color:var(--muted);font-size:12.5px;font-weight:500}
.pill::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.pill.good{color:var(--good)}
.pill.bad{color:var(--bad)}
.pill.warn{color:var(--warn)}
.page{position:relative;max-width:740px;margin:0 auto;padding:10px max(16px,env(safe-area-inset-right)) 0 max(16px,env(safe-area-inset-left))}
.page::before{content:"";position:absolute;inset:8px 0 -24px;z-index:-1;pointer-events:none;background:radial-gradient(circle 170px at 14% 18%,var(--g-o1a),transparent 72%),radial-gradient(circle 190px at 86% 46%,var(--g-o2a),transparent 72%),radial-gradient(circle 180px at 22% 78%,var(--g-k1),transparent 72%),radial-gradient(circle 160px at 78% 92%,var(--g-k2),transparent 72%);filter:blur(22px);opacity:.9}
.slot+.slot{margin-top:12px}

.tabs{position:fixed;right:0;bottom:0;left:0;z-index:6;display:flex;justify-content:center;gap:0;padding:4px max(8px,env(safe-area-inset-right)) calc(3px + env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));border-top:.5px solid var(--line-strong);border-radius:0;background:var(--tabbar-bg);box-shadow:none}
.side-brand{display:none}
.tab{position:relative;display:flex;flex:1;max-width:112px;flex-direction:column;align-items:center;gap:1px;min-width:0;padding:3px 0 2px;border:0;border-radius:0;background:none;color:var(--faint);font-size:10.5px;font-weight:500;transition:color .15s}
.tab .ico{display:grid;place-items:center;width:28px;height:24px}
.tab .ico svg{width:20px;height:20px}
.tab:active{opacity:.68}
.tab[aria-current=page]{background:none;box-shadow:none;color:var(--link);font-weight:600}

.card{overflow:hidden;border-radius:14px}
.card>*+*{border-top:.5px solid var(--line)}
.card-head{display:flex;align-items:center;gap:11px;padding:13px 16px 11px}
.card-head h2{font-size:15px;font-weight:600;letter-spacing:-.008em;line-height:1.3}
.card-head.click{cursor:pointer;-webkit-user-select:none;user-select:none}
.hint{margin-top:2px;font-size:12.5px;line-height:1.42;color:var(--muted);overflow-wrap:anywhere;white-space:pre-line}
.grow{flex:1;min-width:0}
.foot{padding:10px 16px 12px;background:transparent;font-size:12px;line-height:1.52;color:var(--muted);white-space:pre-line}
.chev{display:grid;flex:none;color:var(--faint);transition:transform .2s cubic-bezier(.22,1,.36,1)}
.card.open .chev{transform:rotate(90deg)}

.list>*+*{border-top:.5px solid var(--line)}
.list.boxed{overflow:hidden;border:.5px solid var(--line-strong);border-radius:11px;background:var(--thin)}
.row{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;margin:0;padding:8px 16px}
button.row{border:0;background:none;text-align:left}
.row.block{display:block;padding:11px 16px}
.row.wait{gap:10px;font-size:13.5px;color:var(--muted)}
.row.pick,.row.tpl{min-height:46px;font-size:14.5px;overflow-wrap:anywhere}
.row.pick:active,.row.tpl:active{background:var(--thin)}
.row.tpl .chev{margin-left:auto}
.row.link-row{justify-content:center;font-size:13.5px;font-weight:500;color:var(--link)}
.row.disclosure{cursor:pointer;-webkit-user-select:none;user-select:none}
.row.disclosure[aria-expanded=true] .chev{transform:rotate(90deg)}
.sublabel{margin-bottom:6px;font-size:12.5px;font-weight:500;color:var(--muted)}
.row.block .hint{margin-top:6px}
.group-title{margin:16px 4px 6px;font-size:12px;font-weight:500;color:var(--muted)}
.sheet-body>.group-title:first-child{margin-top:0}
.label{flex:none;font-size:14.5px;font-weight:400}
.row>.label{flex:0 0 6.8em}
.value{flex:1;min-width:0;text-align:right;font-size:14.5px;color:var(--muted);overflow-wrap:anywhere;white-space:pre-line}
.value.good{color:var(--good)}
.value.bad{color:var(--bad)}
.row input[type=text],.search{display:block;flex:1;width:100%;min-width:0;height:44px;padding:0 2px;border:0;border-radius:0;outline:0;background:transparent;color:var(--text);font-size:16px;-webkit-appearance:none;appearance:none}
.row input[type=text]{margin:-6px 0}
.search{margin:0 0 12px;padding:0 12px;border:.5px solid var(--line-strong);border-radius:9px;background:var(--field)}
input.secret{-webkit-text-security:disc}
input::placeholder,textarea::placeholder{color:var(--faint)}
.search:focus,textarea:focus{border-color:var(--accent);box-shadow:0 0 0 2.5px var(--ring)}
textarea{display:block;width:100%;min-height:48px;padding:10px 12px;border:.5px solid var(--line-strong);border-radius:9px;outline:0;resize:vertical;background:var(--field);color:var(--text);font-size:16px;line-height:1.5;-webkit-appearance:none;appearance:none;transition:border-color .15s,box-shadow .15s}
textarea[readonly]{color:var(--muted)}

.row.chevron{position:relative;padding-right:38px}
.row.chevron .value{color:var(--text)}
.row.chevron::after{content:"";position:absolute;top:50%;right:18px;width:7px;height:7px;margin-top:-5px;border-right:1.6px solid var(--faint);border-bottom:1.6px solid var(--faint);transform:rotate(45deg)}
.row.chevron select{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;font-size:16px;-webkit-appearance:none;appearance:none}

.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:44px;padding:0 16px;border:.5px solid var(--btn-line);border-radius:9px;background:var(--btn-bg);color:var(--text);font-size:14.5px;font-weight:500;text-decoration:none;white-space:nowrap;transition:background-color .14s,opacity .14s}
.btn.iconic{padding:0 33px 0 10px}
.btn:active{opacity:.74}
.btn.primary{border-color:var(--btn-pri-line);background:linear-gradient(180deg,var(--accent-top),var(--accent-bot));color:var(--on-accent);font-weight:600}
.btn.danger{color:var(--bad)}
.btn.small{height:32px;padding:0 12px;border-radius:7.5px;font-size:13px}
.btn.small.iconic{padding:0 31px 0 8px}
.btn.small::after,.link::after{content:"";position:absolute;inset:-6px}
.btn:disabled{opacity:.45;cursor:default}
.row.actions{flex-wrap:wrap;gap:10px;padding:11px 16px}
.row.actions .btn{flex:1 1 124px}
.link{position:relative;flex:none;padding:6px 2px 6px 8px;border:0;background:none;color:var(--link);font-size:14px;font-weight:500}
.link:active{opacity:.55}

.badge{display:inline-flex;flex:none;align-items:center;height:21px;padding:0 7px;border:0;border-radius:5.5px;background:var(--thin);color:var(--muted);font-size:11.5px;font-weight:500;white-space:nowrap}
.badge.good{background:var(--good-bg);color:var(--good)}
.badge.bad{background:var(--bad-bg);color:var(--bad)}
.badge.accent{background:var(--soft);color:var(--link)}
.chip{display:grid;flex:none;place-items:center;width:32px;height:32px;border:0;border-radius:8px;background:var(--chip-bg);color:var(--chip-fg)}
.chip svg{width:18px;height:18px}
.chip.muted{background:var(--thin);color:var(--faint);opacity:.65}
.chip.good{background:var(--chip-bg);color:var(--chip-fg)}
.chip.bad{background:var(--bad-bg);color:var(--bad)}

.hero{display:flex;align-items:center;gap:13px;padding:15px 16px}
.hero .chip{width:44px;height:44px;border-radius:10.5px}
.hero .chip svg{width:30px;height:30px}
.eyebrow{font-size:12px;font-weight:500;color:var(--muted)}
.big{margin-top:1px;font-size:18.5px;font-weight:600;letter-spacing:-.015em;line-height:1.25;overflow-wrap:anywhere}
.banner{display:flex;align-items:flex-start;gap:9px;padding:10px 16px;font-size:13.5px}
.banner.bad{background:var(--bad-bg);color:var(--bad)}
.banner .ic{margin-top:1px}

.stats{display:grid;grid-template-columns:1fr 1fr}
.tile{padding:12px 16px;border-bottom:.5px solid var(--line)}
.tile:nth-child(odd){border-right:.5px solid var(--line)}
.tile:nth-last-child(-n+2){border-bottom:0}
.tile .k{font-size:12px;color:var(--muted)}
.tile .v{margin-top:3px;font-size:19.5px;font-weight:600;letter-spacing:-.015em;line-height:1.22;overflow-wrap:anywhere}
.tile .s{margin-top:3px;font-size:11.5px;line-height:1.4;color:var(--muted)}
.meter{display:block;margin-top:7px}
.meter .track{fill:var(--line-strong)}
.meter .fill.good{fill:var(--good-fill)}
.meter .fill.warn{fill:var(--warn-fill)}
.meter .fill.bad{fill:var(--bad-fill)}

.row.log{align-items:flex-start;padding:10px 16px}
.row.log .chip{margin-top:1px}
.l1{font-size:14px;font-weight:500}
.l2{margin-top:1px;font-size:12px;color:var(--muted);overflow-wrap:anywhere}
.err{margin-top:3px;font-size:12px;color:var(--bad);overflow-wrap:anywhere}
.empty{padding:24px 16px;font-size:13.5px;text-align:center;color:var(--muted)}
.empty .t{margin-bottom:3px;font-size:14px;font-weight:500;color:var(--text)}

.intro{padding:2px 4px 0;font-size:12.5px;line-height:1.55;color:var(--muted)}
.intro p{display:inline}
.intro p+p::before{content:" "}
.explain{display:grid;gap:4px;padding:10px 16px 13px}
.explain .summary{font-size:13.5px;color:var(--text)}
.explain .state{font-size:12.5px;line-height:1.48;color:var(--muted)}
.explain .state:not(.active){display:none}
.switch{position:relative;flex:none;width:50px;height:30px;padding:0;border:0;border-radius:999px;background:var(--switch-off);transition:background-color .18s}
.switch::after{content:"";position:absolute;inset:-6px -4px}
.switch[aria-checked=true]{background:#34c759}
@media (prefers-color-scheme:dark){.switch[aria-checked=true]{background:#30d158}}
.knob{position:absolute;top:2px;left:2px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.22);transition:transform .2s cubic-bezier(.22,1,.36,1)}
.switch[aria-checked=true] .knob{transform:translateX(20px)}

.segmented{display:flex;flex:1;padding:2px;border-radius:8.5px;background:var(--thin)}
.segmented button{flex:1;height:29px;border:0;border-radius:7px;background:none;color:var(--muted);font-size:13px;font-weight:500;transition:background-color .15s,color .15s}
.segmented button[aria-pressed=true]{background:var(--pick);box-shadow:0 .5px 2px rgba(0,0,0,.1);color:var(--text);font-weight:600}

.result .meta{margin-bottom:5px;font-size:12px;font-weight:500}
.result.good .meta{color:var(--good)}
.result.bad .meta{color:var(--bad)}
.result .reply{font-size:14px;line-height:1.52;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}
.result.bad .reply{color:var(--bad)}
.result img{display:block;max-width:100%;height:auto;margin-top:10px;border-radius:10px}
.spin{flex:none;width:15px;height:15px;border:1.8px solid var(--line-strong);border-top-color:var(--link);border-radius:50%;animation:spin .75s linear infinite}
.btn.primary .spin{border-color:rgba(255,255,255,.35);border-top-color:#fff}
@keyframes spin{to{transform:rotate(360deg)}}

.savebar{position:fixed;bottom:calc(var(--tab-h) + env(safe-area-inset-bottom) + 10px);left:50%;z-index:8;display:flex;align-items:center;gap:8px;width:calc(100% - 28px);max-width:480px;padding:8px 8px 8px 16px;border-radius:12px;opacity:0;pointer-events:none;transform:translate(-50%,130%);transition:transform .24s cubic-bezier(.22,1,.36,1),opacity .16s}
.savebar.show{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
.savebar .count{flex:1;font-size:13.5px;font-weight:500}
.toast{position:fixed;top:calc(env(safe-area-inset-top) + 12px);left:50%;z-index:30;width:max-content;max-width:calc(100% - 32px);padding:8px 14px;border-radius:10px;background:var(--toast);-webkit-backdrop-filter:blur(22px) saturate(150%);backdrop-filter:blur(22px) saturate(150%);box-shadow:var(--float);color:#fff;font-size:13.5px;font-weight:500;text-align:center;white-space:pre-line;opacity:0;pointer-events:none;transform:translate(-50%,-8px);transition:opacity .16s,transform .2s cubic-bezier(.22,1,.36,1)}
.toast.show{opacity:1;transform:translate(-50%,0)}
.toast.bad{background:rgba(180,35,24,.93)}

.mask{position:fixed;inset:0;z-index:20;display:flex;justify-content:center;background:var(--overlay);animation:dim .18s ease-out}
.mask.bottom{align-items:flex-end}
.mask.center{align-items:center;padding:24px}
.dialog{width:100%;max-width:320px;padding:20px;border-radius:16px;animation:pop .2s cubic-bezier(.22,1,.36,1)}
.dialog h3{font-size:16px;font-weight:600}
.dialog p{margin-top:6px;font-size:13.5px;line-height:1.48;color:var(--muted);white-space:pre-line}
.dialog .actions{display:flex;gap:8px;margin-top:18px}
.dialog .actions .btn{flex:1;height:40px}
.sheet{display:flex;flex-direction:column;width:100%;max-width:540px;max-height:86%;border-radius:18px 18px 0 0;animation:rise .24s cubic-bezier(.22,1,.36,1)}
.sheet-head{position:relative;display:flex;align-items:center;justify-content:space-between;padding:20px 18px 10px}
.sheet-head::before{content:"";position:absolute;top:7px;left:50%;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:var(--faint);opacity:.38}
.sheet-head strong{font-size:16px;font-weight:600}
.sheet-body{padding:0 16px calc(18px + env(safe-area-inset-bottom));overflow:auto;-webkit-overflow-scrolling:touch}
.sheet-note{padding:8px 0;font-size:13.5px;white-space:pre-line}
.sheet-note.bad{color:var(--bad)}
@keyframes dim{from{background-color:transparent}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@keyframes pop{from{opacity:0;transform:scale(.97)}}

.notice{display:block;width:calc(100% - 32px);max-width:390px;margin:calc(env(safe-area-inset-top) + 14vh) auto 24px;padding:32px 24px 26px;border-radius:18px;text-align:center}
.notice .logo,.notice picture.logo,.notice img.logo{width:56px;height:56px;margin:0 auto 16px;border-radius:13px}
.notice .logo svg{width:26px;height:26px}
.notice h1{font-size:19px;font-weight:600;letter-spacing:-.01em}
.notice p{margin-top:8px;font-size:14px;color:var(--muted);white-space:pre-line}
.notice .btn{margin-top:20px}
.notice .foot{padding:0;background:none;margin-top:16px;font-size:12.5px}

@media (min-width:600px){
.mask.bottom{align-items:center;padding:24px}
.sheet{border-radius:16px;animation-name:pop}
.sheet-head{padding-top:16px}
.sheet-head::before{display:none}
.row.actions .btn{flex:0 1 auto;min-width:136px}
.stats{grid-template-columns:repeat(4,1fr)}
.tile,.tile:nth-child(odd),.tile:nth-last-child(-n+2){border-top:0;border-right:.5px solid var(--line);border-bottom:0}
.tile:last-child{border-right:0}
}
@media (min-width:900px){
.shell{display:flex}
.tabs{position:sticky;top:14px;right:auto;bottom:auto;left:auto;flex:none;flex-direction:column;justify-content:flex-start;align-self:flex-start;gap:2px;width:var(--side-w);height:calc(100vh - 28px);margin:14px 0 14px max(14px,env(safe-area-inset-left));padding:16px 10px;border-top:0;border-radius:15px;background:linear-gradient(180deg,var(--sheen),transparent 50%),var(--glass-nav);box-shadow:var(--shadow)}
.tabs::before{display:block}
.side-brand{display:flex;align-items:center;gap:10px;padding:2px 10px 16px;font-size:15px;font-weight:600}
.tab{flex:none;max-width:none;flex-direction:row;gap:10px;padding:8px 12px;border-radius:9px;color:var(--muted);font-size:13.5px}
.tab .ico{width:auto;height:auto}
.tab .ico svg{width:18px;height:18px}
.tab[aria-current=page]{background:var(--pick);box-shadow:0 .5px 2px rgba(0,0,0,.06);color:var(--text)}
.main{flex:1;padding-bottom:48px}
.appbar,html.scrolled .appbar{position:static;max-width:840px;margin:0 auto;padding:30px 32px 8px;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.brand{display:none}
.page-title{position:static;flex:1;width:auto;height:auto;margin:0;overflow:visible;clip:auto;font-size:20px;font-weight:600;letter-spacing:-.015em}
.page{max-width:840px;padding:10px 32px 0}
.savebar{bottom:22px;left:calc(50% + (var(--side-w) + 14px) / 2)}
}
@media (hover:hover) and (pointer:fine){
input,textarea,.row input[type=text],.search{font-size:14px}
.btn:hover{filter:brightness(.98)}
.btn.primary:hover{filter:brightness(1.05)}
.tab:not([aria-current=page]):hover{background:var(--thin)}
.link:hover{text-decoration:underline}
.card-head.click:hover{background:var(--thin)}
.row.pick:hover,.row.tpl:hover,.row.disclosure:hover{background:var(--thin)}
}
html.theme-minimal{--bg:#f2f2f7;--appbar-bg:rgba(242,242,247,.9);--tabbar-bg:rgba(249,249,251,.94);--mesh:none;--text:#1c1c1e;--muted:#545458;--faint:#76767b;--accent:#0066cc;--accent-top:#1a62bd;--accent-bot:#1a62bd;--on-accent:#fff;--link:#005bb8;--soft:rgba(0,102,204,.1);--ring:rgba(0,102,204,.22);--good:#065f38;--good-bg:rgba(22,163,74,.11);--good-fill:#248a3d;--bad:#b42318;--bad-bg:rgba(220,38,38,.1);--bad-fill:#d70015;--warn:#7c4000;--warn-bg:rgba(217,119,6,.13);--warn-fill:#c93400;--glass:#ffffff;--glass-nav:rgba(249,249,251,.94);--glass-strong:#ffffff;--thin:rgba(118,118,128,.08);--field:#f2f2f7;--pick:#ffffff;--chip-bg:rgba(118,118,128,.08);--chip-fg:#2c2c2e;--hi:rgba(255,255,255,0);--sheen:rgba(255,255,255,0);--line:rgba(60,60,67,.12);--line-strong:rgba(60,60,67,.2);--switch-off:rgba(120,120,128,.2);--shadow:none;--float:0 6px 20px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.04);--overlay:rgba(0,0,0,.32);--toast:rgba(28,28,30,.92)}
@media (prefers-color-scheme:dark){html.theme-minimal{--bg:#000000;--appbar-bg:rgba(0,0,0,.88);--tabbar-bg:rgba(22,22,24,.94);--text:#f2f2f7;--muted:#98989f;--faint:#84848c;--accent:#0a84ff;--accent-top:#1f63c6;--accent-bot:#1f63c6;--on-accent:#fff;--link:#47a1ff;--soft:rgba(10,132,255,.16);--ring:rgba(10,132,255,.32);--good:#5de38c;--good-bg:rgba(48,209,88,.15);--good-fill:#30d158;--bad:#ff8a80;--bad-bg:rgba(255,69,58,.17);--bad-fill:#ff453a;--warn:#ffd466;--warn-bg:rgba(255,159,10,.17);--warn-fill:#ff9f0a;--glass:#1c1c1e;--glass-nav:rgba(22,22,24,.94);--glass-strong:#1c1c1e;--thin:rgba(118,118,128,.2);--field:#2c2c2e;--pick:#3a3a3c;--chip-bg:rgba(118,118,128,.2);--chip-fg:#d1d1d6;--hi:rgba(255,255,255,0);--sheen:rgba(255,255,255,0);--line:rgba(84,84,88,.45);--line-strong:rgba(84,84,88,.65);--switch-off:rgba(120,120,128,.36);--shadow:none;--float:0 8px 24px rgba(0,0,0,.55);--overlay:rgba(0,0,0,.55);--toast:rgba(44,44,46,.95)}}
:where(html.theme-minimal) body::before,:where(html.theme-minimal) body::after,:where(html.theme-minimal) .page::before,:where(html.theme-minimal) .card::before,:where(html.theme-minimal) .tabs::before,:where(html.theme-minimal) .savebar::before,:where(html.theme-minimal) .sheet::before,:where(html.theme-minimal) .dialog::before,:where(html.theme-minimal) .notice::before{display:none}
:where(html.theme-minimal) .card,:where(html.theme-minimal) .notice,:where(html.theme-minimal) .sheet,:where(html.theme-minimal) .dialog{-webkit-backdrop-filter:none;backdrop-filter:none}
:where(html.theme-minimal) .card{border:.5px solid var(--line);border-radius:12px;background:var(--glass)}
:where(html.theme-minimal) .notice{border:.5px solid var(--line);border-radius:16px;background:var(--glass)}
:where(html.theme-minimal) .tabs{border:0;border-top:.5px solid var(--line-strong);border-radius:0;background:var(--tabbar-bg);box-shadow:none}
:where(html.theme-minimal) .savebar{border:.5px solid var(--line);border-radius:12px;background:var(--glass-nav)}
:where(html.theme-minimal) .sheet{border-top:.5px solid var(--line);border-radius:16px 16px 0 0;background:var(--glass-strong)}
:where(html.theme-minimal) .dialog{border:.5px solid var(--line);border-radius:14px;background:var(--glass-strong)}
:where(html.theme-minimal) .search,:where(html.theme-minimal) textarea{border-color:transparent;border-radius:9px}
:where(html.theme-minimal) .btn{border-color:transparent;border-radius:9px;background:var(--thin)}
:where(html.theme-minimal) .btn.primary{border-color:transparent;background:var(--accent-top)}
:where(html.theme-minimal) .btn.small{border-radius:7.5px}
@media (min-width:600px){:where(html.theme-minimal) .sheet{border:.5px solid var(--line);border-radius:16px}}
@media (min-width:900px){:where(html.theme-minimal) .tabs{border:.5px solid var(--line);border-radius:14px;background:var(--glass-nav)}:where(html.theme-minimal) .tabs::before{display:none}:where(html.theme-minimal) .tab[aria-current=page]{background:var(--soft);box-shadow:none;color:var(--link)}}
@media (prefers-contrast:more){html.theme-minimal{--line:rgba(60,60,67,.38);--line-strong:rgba(60,60,67,.58)}}
@media (prefers-contrast:more) and (prefers-color-scheme:dark){html.theme-minimal{--line:rgba(255,255,255,.45);--line-strong:rgba(255,255,255,.68)}}
@supports not ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){:root{--a-card:.92;--a-nav:.94;--a-strong:.97}}
@media (prefers-contrast:more){:root{--a-card:.92;--a-nav:.94;--a-strong:.97;--line:rgba(15,23,42,.38);--line-strong:rgba(15,23,42,.55)}}
@media (prefers-contrast:more) and (prefers-color-scheme:dark){:root{--line:rgba(255,255,255,.4);--line-strong:rgba(255,255,255,.6)}}
@media (prefers-reduced-transparency:reduce){:root{--a-card:1;--a-nav:1;--a-strong:1;--tabbar-bg:var(--bg)}.card,.tabs,html.scrolled .appbar,.savebar,.sheet,.dialog,.notice,.toast{-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (forced-colors:active){.card,.tabs,.savebar,.sheet,.dialog,.notice,.btn,.pill,.badge{border:1px solid CanvasText;-webkit-backdrop-filter:none;backdrop-filter:none}.card::before,.tabs::before,.savebar::before,.sheet::before,.dialog::before,.notice::before{display:none}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

   
  var TITLE = "Siri \u5927\u6A21\u578B";
  var escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  function pageHeaders(nonce, { script = false } = {}) {
    const extra = script ? `script-src 'nonce-${nonce}'; connect-src 'self'; ` : "";
    return {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": `default-src 'none'; style-src 'nonce-${nonce}'; img-src data:; ${extra}base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer"
    };
  }
  var shell = ({ nonce, body, script = "" }) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#eef2f6">
<meta name="theme-color" content="#eef2f6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f131a" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${TITLE}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="format-detection" content="telephone=no">
<meta name="referrer" content="no-referrer">
<link rel="icon" type="image/png" media="(prefers-color-scheme: light)" href="${FAVICON_LIGHT}">
<link rel="icon" type="image/png" media="(prefers-color-scheme: dark)" href="${FAVICON_DARK}">
<link rel="apple-touch-icon" href="${FAVICON_LIGHT}">
<title>${TITLE}</title>
<style nonce="${nonce}">${STYLE}</style>
</head>
<body>
${body}
${script}
</body>
</html>
`;
  var LOGO = `<picture class="logo"><source media="(prefers-color-scheme: dark)" srcset="${FAVICON_DARK}"><img src="${FAVICON_LIGHT}" alt=""></picture>`;
  var simplePage = ({ nonce, heading, lines }) => shell({
    nonce,
    body: `<main class="notice">
${LOGO}
<h1>${escapeHtml(heading)}</h1>
<p>${escapeHtml(lines.join("\n"))}</p>
</main>`
  });
  function renderPanelPage({ token, nonce }) {
    if (!/^[0-9a-f]+$/.test(token)) throw new Error("\u4EE4\u724C\u683C\u5F0F\u4E0D\u5BF9");
    return shell({
      nonce,
      body: '<div id="app"></div>\n<div id="layer"></div>',
      script: `<script nonce="${nonce}">(${glassSource})();<\/script>
<script nonce="${nonce}">(${clientSource})(${JSON.stringify({ token, app: APP })});<\/script>`
    });
  }
  var renderNoticePage = ({ heading, lines, nonce }) => simplePage({ nonce, heading, lines });

   
  var TOKEN_HEADER = "x-siri-token";
  var EXPIRED = ["\u56DE\u5230 iOS \u8BBE\u7F6E\uFF0C\u70B9\u5343\u95EE\u7684\u300C\u53CD\u9988\u4E0E\u7533\u8BC9\u300D\u3002", "\u4F1A\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E\u9762\u677F\u3002"];
  var reasonOf = (error) => {
    var _a3;
    return (_a3 = error == null ? void 0 : error.message) != null ? _a3 : String(error);
  };
  function route(url) {
    var _a3, _b;
    const match = /^https:\/\/[^/?#]+(\/[^?#]*)(?:\?([^#]*))?/.exec(url);
    if (!match) return { kind: "missing" };
    const [, path, query = ""] = match;
    if (path === ENTRY_PATH) return { kind: "entry" };
    if (path === PANEL_PATH) return { kind: "page", token: (_b = (_a3 = /(?:^|&)t=([0-9a-f]+)(?:&|$)/.exec(query)) == null ? void 0 : _a3[1]) != null ? _b : "" };
    if (path.startsWith(`${PANEL_PATH}api/`)) return { kind: "api", action: path.slice(PANEL_PATH.length + 4) };
    return { kind: "missing" };
  }
  var respond = (status, headers, body) => ({ response: { status, headers, body } });
  var html = (status, nonce, body, script = false) => respond(status, pageHeaders(nonce, { script }), body);
  var json = (status, data) => respond(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }, JSON.stringify(data));
  var newNonce = () => randomToken(16);
  function entry() {
    const url = `https://${OAUTH_HOST}${PANEL_PATH}?t=${issueToken()}`;
    log.info("\u5DF2\u8DF3\u8F6C\u5230\u8BBE\u7F6E\u9762\u677F");
    return respond(302, { Location: url, "Cache-Control": "no-store" }, "");
  }
  function panel(token) {
    const nonce = newNonce();
    if (!checkToken(token)) {
      log.warn("\u9762\u677F\u94FE\u63A5\u5DF2\u8FC7\u671F\u6216\u4EE4\u724C\u4E0D\u5BF9");
      return html(403, nonce, renderNoticePage({ heading: "\u94FE\u63A5\u5DF2\u8FC7\u671F", lines: EXPIRED, nonce }));
    }
    return html(200, nonce, renderPanelPage({ token, nonce }), true);
  }
  async function api(request, action) {
    if (request.method !== "POST") return json(405, { ok: false, error: "\u53EA\u652F\u6301 POST\u3002" });
    const site = headerOf(request.headers, "sec-fetch-site");
    if (site && site !== "same-origin") return json(403, { ok: false, error: "\u4E0D\u5141\u8BB8\u4ECE\u522B\u7684\u7F51\u9875\u8C03\u7528\u3002" });
    if (!checkToken(headerOf(request.headers, TOKEN_HEADER))) return json(401, { ok: false, error: "\u94FE\u63A5\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u56DE\u5230\u8BBE\u7F6E\u91CC\u91CD\u65B0\u6253\u5F00\u3002" });
    try {
      return json(200, await handleApi(action, request.body));
    } catch (error) {
      if (error instanceof ApiError) return json(error.status, { ok: false, error: error.message });
      throw error;
    }
  }
  async function run() {
    var _a3, _b;
    let target = { kind: "missing" };
    try {
      setLogLevel(loadArgs().LogLevel);
      const request = (_a3 = globalThis.$request) != null ? _a3 : {};
      target = route((_b = request.url) != null ? _b : "");
      log.debug(`\u8BBE\u7F6E\u9762\u677F\u8BF7\u6C42\uFF1A${request.method} ${target.kind}`);
      if (target.kind === "entry") return complete(entry());
      if (target.kind === "page") return complete(panel(target.token));
      if (target.kind === "api") return complete(await api(request, target.action));
      complete(respond(404, { "Content-Type": "text/plain; charset=utf-8" }, "Not Found"));
    } catch (error) {
      log.error(reasonOf(error));
      const message = `\u9762\u677F\u51FA\u9519\u4E86\uFF1A${reasonOf(error)}`;
      const nonce = newNonce();
      complete(target.kind === "api" ? json(500, { ok: false, error: message }) : html(500, nonce, renderNoticePage({ heading: "\u51FA\u9519\u4E86", lines: [message], nonce })));
    }
  }

   
  run();
})();
