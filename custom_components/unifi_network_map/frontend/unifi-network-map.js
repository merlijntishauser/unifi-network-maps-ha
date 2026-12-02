// src/card/core/entity-suggestion.ts
var INTEGRATION_DOMAIN = "unifi_network_map";
var CARD_TYPE = "custom:unifi-network-map";
function getEntitySuggestion(hass, entityId) {
  const entity = hass?.entities?.[entityId];
  if (!entity || entity.platform !== INTEGRATION_DOMAIN) {
    return null;
  }
  const entryId = entity.config_entry_id;
  if (!entryId) {
    return null;
  }
  return {
    config: {
      type: CARD_TYPE,
      entry_id: entryId
    }
  };
}

// src/card/shared/constants.ts
var DOMAIN = "unifi_network_map";
var MIN_PAN_MOVEMENT_THRESHOLD = 6;
var ZOOM_INCREMENT = 0.1;
var MIN_ZOOM_SCALE = 0.5;
var MAX_ZOOM_SCALE = 5;
var TOOLTIP_OFFSET_PX = 12;

// node_modules/dompurify/dist/purify.es.mjs
function _OverloadYield(e, d) {
  this.v = e, this.k = d;
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e, n, i, u, a = [], f = true, o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = false;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true) ;
    } catch (r2) {
      o = true, n = r2;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function AsyncGenerator(e) {
  var t, n;
  function resume(t2, n2) {
    try {
      var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
      Promise.resolve(u ? o.v : o).then(function(n3) {
        if (u) {
          var i = "return" === t2 && o.k ? t2 : "next";
          if (!o.k || n3.done) return resume(i, n3);
          n3 = e[i](n3).value;
        }
        settle(!!r.done, n3);
      }, function(e2) {
        resume("throw", e2);
      });
    } catch (e2) {
      settle(2, e2);
    }
  }
  function settle(e2, r) {
    2 === e2 ? t.reject(r) : t.resolve({
      value: r,
      done: e2
    }), (t = t.next) ? resume(t.key, t.arg) : n = null;
  }
  this._invoke = function(e2, r) {
    return new Promise(function(o, u) {
      var i = {
        key: e2,
        arg: r,
        resolve: o,
        reject: u,
        next: null
      };
      n ? n = n.next = i : (t = n = i, resume(e2, r));
    });
  }, "function" != typeof e.return && (this.return = void 0);
}
AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
  return this;
}, AsyncGenerator.prototype.next = function(e) {
  return this._invoke("next", e);
}, AsyncGenerator.prototype.throw = function(e) {
  return this._invoke("throw", e);
}, AsyncGenerator.prototype.return = function(e) {
  return this._invoke("return", e);
};
var entries = Object.entries;
var objectKeys = Object.keys;
var setPrototypeOf = Object.setPrototypeOf;
var isFrozen = Object.isFrozen;
var getPrototypeOf = Object.getPrototypeOf;
var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
var freeze = Object.freeze;
var seal = Object.seal;
var create = Object.create;
var _ref = typeof Reflect !== "undefined" && Reflect;
var apply = _ref.apply;
var construct = _ref.construct;
if (!freeze) freeze = function freeze2(x) {
  return x;
};
if (!seal) seal = function seal2(x) {
  return x;
};
if (!apply) apply = function apply2(func, thisArg) {
  for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
  return func.apply(thisArg, args);
};
if (!construct) construct = function construct2(Func) {
  for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
  return new Func(...args);
};
var arrayForEach = unapply(Array.prototype.forEach);
var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
var arrayPop = unapply(Array.prototype.pop);
var arrayPush = unapply(Array.prototype.push);
var arraySlice = unapply(Array.prototype.slice);
var arraySplice = unapply(Array.prototype.splice);
var arrayIsArray = Array.isArray;
var setCreate = unconstruct(Set);
var setAdd = unapply(Set.prototype.add);
var setHas = unapply(Set.prototype.has);
var setDelete = unapply(Set.prototype.delete);
var mapCreate = unconstruct(Map);
var mapGet = unapply(Map.prototype.get);
var mapSet = unapply(Map.prototype.set);
var stringToLowerCase = unapply(String.prototype.toLowerCase);
var stringToString = unapply(String.prototype.toString);
var stringMatch = unapply(String.prototype.match);
var stringReplace = unapply(String.prototype.replace);
var stringIndexOf = unapply(String.prototype.indexOf);
var stringTrim = unapply(String.prototype.trim);
var numberToString = unapply(Number.prototype.toString);
var booleanToString = unapply(Boolean.prototype.toString);
var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
var objectToString = unapply(Object.prototype.toString);
var regExpTestRaw = RegExp.prototype.test;
var regExpTest = function regExpTest2(regExp, value) {
  if (regExp instanceof RegExp) regExp.lastIndex = 0;
  return apply(regExpTestRaw, regExp, [value]);
};
var typeErrorCreate = unconstruct(TypeError);
function unapply(func) {
  return function(thisArg) {
    for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
    return apply(func, thisArg, args);
  };
}
function unconstruct(Func) {
  return function() {
    for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) args[_key4] = arguments[_key4];
    return construct(Func, args);
  };
}
function addToSet(set, array) {
  let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
  if (setPrototypeOf) setPrototypeOf(set, null);
  if (!arrayIsArray(array)) return set;
  let l = array.length;
  while (l--) {
    let element = array[l];
    if (typeof element === "string") {
      const lcElement = transformCaseFunc(element);
      if (lcElement !== element) {
        if (!isFrozen(array)) array[l] = lcElement;
        element = lcElement;
      }
    }
    set[element] = true;
  }
  return set;
}
function cleanArray(array) {
  for (let index = 0; index < array.length; index++) if (!objectHasOwnProperty(array, index)) array[index] = null;
  return array;
}
function clone(object) {
  const newObject = create(null);
  for (const _ref2 of entries(object)) {
    var _ref3 = _slicedToArray(_ref2, 2);
    const property = _ref3[0];
    const value = _ref3[1];
    if (objectHasOwnProperty(object, property)) {
      if (arrayIsArray(value)) newObject[property] = cleanArray(value);
      else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
      else newObject[property] = value;
    }
  }
  return newObject;
}
function cloneSet(set) {
  const newSet = create(null);
  const keys = objectKeys(set);
  let l = keys.length;
  while (l--) newSet[keys[l]] = set[keys[l]];
  return newSet;
}
function stringifyValue(value) {
  switch (typeof value) {
    case "string":
      return value;
    case "number":
      return numberToString(value);
    case "boolean":
      return booleanToString(value);
    case "bigint":
      return bigintToString ? bigintToString(value) : "0";
    case "symbol":
      return symbolToString ? symbolToString(value) : "Symbol()";
    case "undefined":
      return objectToString(value);
    case "function":
    case "object": {
      if (value === null) return objectToString(value);
      const valueAsRecord = value;
      const valueToString = lookupGetter(valueAsRecord, "toString");
      if (typeof valueToString === "function") {
        const stringified = valueToString(valueAsRecord);
        return typeof stringified === "string" ? stringified : objectToString(stringified);
      }
      return objectToString(value);
    }
    default:
      return objectToString(value);
  }
}
function lookupGetter(object, prop) {
  while (object !== null) {
    const desc = getOwnPropertyDescriptor(object, prop);
    if (desc) {
      if (desc.get) return unapply(desc.get);
      if (typeof desc.value === "function") return unapply(desc.value);
    }
    object = getPrototypeOf(object);
  }
  function fallbackValue() {
    return null;
  }
  return fallbackValue;
}
function lookupAccessor(object, prop) {
  while (object !== null) {
    const desc = getOwnPropertyDescriptor(object, prop);
    if (desc) return desc.get ? unapply(desc.get) : null;
    object = getPrototypeOf(object);
  }
  return null;
}
function isRegex(value) {
  if (!value) return false;
  try {
    regExpTest(value, "");
    return true;
  } catch (_unused) {
    return false;
  }
}
var html$1 = freeze([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]);
var svg$1 = freeze([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]);
var svgFilters = freeze([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]);
var svgDisallowed = freeze([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]);
var mathMl$1 = freeze([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]);
var mathMlDisallowed = freeze([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]);
var text = freeze(["#text"]);
var html = freeze([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]);
var svg = freeze([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]);
var mathMl = freeze([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]);
var xml = freeze([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]);
var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
var NUL = seal(/\u0000/g);
var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
var DOCTYPE_NAME = seal(/^html$/i);
var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
var SELF_CLOSING_TAG = seal(/\/>/i);
var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
var NODE_TYPE = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
};
var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
]));
var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
var VOID_ELEMENTS = freeze(addToSet({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]));
var getGlobal = function getGlobal2() {
  return typeof window === "undefined" ? null : window;
};
var _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
  if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
  let suffix = null;
  const ATTR_NAME = "data-tt-policy-suffix";
  if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
  const policyName = "dompurify" + (suffix ? "#" + suffix : "");
  try {
    return trustedTypes.createPolicy(policyName, {
      createHTML(html2) {
        return html2;
      },
      createScriptURL(scriptUrl) {
        return scriptUrl;
      }
    });
  } catch (_) {
    console.warn("TrustedTypes policy " + policyName + " could not be created.");
    return null;
  }
};
var _createHooksMap = function _createHooksMap2() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
};
var _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options) {
  return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
};
var _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
  const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
  return value && typeof value === "object" ? clone(value) : fallback;
};
function createDOMPurify() {
  let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
  const DOMPurify = (root) => createDOMPurify(root);
  DOMPurify.version = "3.5.0";
  DOMPurify.removed = [];
  if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
    DOMPurify.isSupported = false;
    return DOMPurify;
  }
  let document2 = window2.document;
  const originalDocument = document2;
  const currentScript = originalDocument.currentScript;
  const HTMLTemplateElement = window2.HTMLTemplateElement, Node = window2.Node, Element2 = window2.Element, NodeFilter = window2.NodeFilter, DOMParser2 = window2.DOMParser, trustedTypes = window2.trustedTypes;
  const ElementPrototype = Element2.prototype;
  const cloneNode = lookupGetter(ElementPrototype, "cloneNode");
  const remove = lookupGetter(ElementPrototype, "remove");
  const removeChild = lookupGetter(ElementPrototype, "removeChild");
  const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
  const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
  const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
  const getParentNode = lookupGetter(ElementPrototype, "parentNode");
  const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
  const getAttributes = lookupGetter(ElementPrototype, "attributes");
  const getNodeType3 = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
  const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
  const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
  const _readNodeType = function _readNodeType2(node) {
    return getNodeType3 ? getNodeType3(node) : node.nodeType;
  };
  const _readNodeName = function _readNodeName2(node) {
    return getNodeName ? getNodeName(node) : node.nodeName;
  };
  const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
  const _readNamespaceURI = function _readNamespaceURI2(element) {
    return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
  };
  const _readAttributes = function _readAttributes2(node) {
    return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
  };
  if (typeof HTMLTemplateElement === "function") {
    const template = document2.createElement("template");
    if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
  }
  let trustedTypesPolicy;
  let emptyHTML = "";
  let defaultTrustedTypesPolicy;
  let defaultTrustedTypesPolicyResolved = false;
  let IN_TRUSTED_TYPES_POLICY = 0;
  const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
    if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  };
  const _createTrustedHTML = function _createTrustedHTML2(html2) {
    _assertNotInTrustedTypesPolicy();
    IN_TRUSTED_TYPES_POLICY++;
    try {
      return trustedTypesPolicy.createHTML(html2);
    } finally {
      IN_TRUSTED_TYPES_POLICY--;
    }
  };
  const _signOutput = function _signOutput2(html2) {
    return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
  };
  const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
    _assertNotInTrustedTypesPolicy();
    IN_TRUSTED_TYPES_POLICY++;
    try {
      return trustedTypesPolicy.createScriptURL(scriptUrl);
    } finally {
      IN_TRUSTED_TYPES_POLICY--;
    }
  };
  const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
    if (!defaultTrustedTypesPolicyResolved) {
      defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
      defaultTrustedTypesPolicyResolved = true;
    }
    return defaultTrustedTypesPolicy;
  };
  const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
  const importNode = originalDocument.importNode;
  let hooks = _createHooksMap();
  DOMPurify.isSupported = typeof entries === "function" && typeof getParentNode === "function" && implementation && implementation.createHTMLDocument !== void 0;
  const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
  let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
  let ALLOWED_TAGS = null;
  const DEFAULT_ALLOWED_TAGS = addToSet({}, [
    ...html$1,
    ...svg$1,
    ...svgFilters,
    ...mathMl$1,
    ...text
  ]);
  let ALLOWED_ATTR = null;
  const DEFAULT_ALLOWED_ATTR = addToSet({}, [
    ...html,
    ...svg,
    ...mathMl,
    ...xml
  ]);
  let CUSTOM_ELEMENT_HANDLING = null;
  let FORBID_TAGS = null;
  let FORBID_ATTR = null;
  const EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
    tagCheck: {
      writable: true,
      configurable: false,
      enumerable: true,
      value: null
    },
    attributeCheck: {
      writable: true,
      configurable: false,
      enumerable: true,
      value: null
    }
  }));
  let ALLOW_ARIA_ATTR = true;
  let ALLOW_DATA_ATTR = true;
  let ALLOW_UNKNOWN_PROTOCOLS = false;
  let ALLOW_SELF_CLOSE_IN_ATTR = true;
  let SAFE_FOR_TEMPLATES = false;
  let SAFE_FOR_XML = true;
  let WHOLE_DOCUMENT = false;
  let SET_CONFIG = false;
  let SET_CONFIG_ALLOWED_TAGS = null;
  let SET_CONFIG_ALLOWED_ATTR = null;
  let FORCE_BODY = false;
  let RETURN_DOM = false;
  let RETURN_DOM_FRAGMENT = false;
  let RETURN_TRUSTED_TYPE = false;
  let SANITIZE_DOM = true;
  let SANITIZE_NAMED_PROPS = false;
  const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
  let KEEP_CONTENT = true;
  let IN_PLACE = false;
  let IN_PLACE_VISITED = null;
  let IN_PLACE_RETURNS = null;
  let USE_PROFILES = false;
  let FORBID_CONTENTS = null;
  const DEFAULT_FORBID_CONTENTS = addToSet({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let DATA_URI_TAGS = null;
  const DEFAULT_DATA_URI_TAGS = addToSet({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let URI_SAFE_ATTRIBUTES = null;
  const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]);
  const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
  const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
  let NAMESPACE = HTML_NAMESPACE;
  let IS_EMPTY_INPUT = false;
  let ALLOWED_NAMESPACES = null;
  const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
    MATHML_NAMESPACE,
    SVG_NAMESPACE,
    HTML_NAMESPACE
  ], stringToString);
  const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let MATHML_TEXT_INTEGRATION_POINTS = null;
  const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
  let HTML_INTEGRATION_POINTS = null;
  const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
  const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let PARSER_MEDIA_TYPE = null;
  const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
  const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
  let transformCaseFunc = null;
  let CONFIG = null;
  let ACTIVE_CONFIG = null;
  const formElement = document2.createElement("form");
  const isRegexOrFunction = function isRegexOrFunction2(testValue) {
    return testValue instanceof RegExp || testValue instanceof Function;
  };
  const _parseConfig = function _parseConfig2() {
    let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!cfg || typeof cfg !== "object") cfg = {};
    cfg = clone(cfg);
    PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
    transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
    ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
    ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
    ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
    URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
      transform: transformCaseFunc,
      base: DEFAULT_URI_SAFE_ATTRIBUTES
    });
    DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
      transform: transformCaseFunc,
      base: DEFAULT_DATA_URI_TAGS
    });
    FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
    FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
    FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
    USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
    ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
    ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
    ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
    ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
    SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
    SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
    WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
    RETURN_DOM = cfg.RETURN_DOM || false;
    RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
    RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
    FORCE_BODY = cfg.FORCE_BODY || false;
    SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
    SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
    KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
    IN_PLACE = cfg.IN_PLACE || false;
    IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
    NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
    MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
    HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
    const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
    CUSTOM_ELEMENT_HANDLING = create(null);
    if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
    if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
    if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
    seal(CUSTOM_ELEMENT_HANDLING);
    if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
    if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
    if (USE_PROFILES) {
      if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
      ALLOWED_TAGS = addToSet({}, text);
      ALLOWED_ATTR = create(null);
      if (USE_PROFILES.html === true) {
        addToSet(ALLOWED_TAGS, html$1);
        addToSet(ALLOWED_ATTR, html);
      }
      if (USE_PROFILES.svg === true) {
        addToSet(ALLOWED_TAGS, svg$1);
        addToSet(ALLOWED_ATTR, svg);
        addToSet(ALLOWED_ATTR, xml);
      }
      if (USE_PROFILES.svgFilters === true) {
        addToSet(ALLOWED_TAGS, svgFilters);
        addToSet(ALLOWED_ATTR, svg);
        addToSet(ALLOWED_ATTR, xml);
      }
      if (USE_PROFILES.mathMl === true) {
        addToSet(ALLOWED_TAGS, mathMl$1);
        addToSet(ALLOWED_ATTR, mathMl);
        addToSet(ALLOWED_ATTR, xml);
      }
    }
    EXTRA_ELEMENT_HANDLING.tagCheck = null;
    EXTRA_ELEMENT_HANDLING.attributeCheck = null;
    if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
      if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
      else if (arrayIsArray(cfg.ADD_TAGS)) {
        if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
        addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
      }
    }
    if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
      if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
      else if (arrayIsArray(cfg.ADD_ATTR)) {
        if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
        addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
      }
    }
    if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
      if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
      addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
    }
    if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
    if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
      "html",
      "head",
      "body"
    ]);
    if (ALLOWED_TAGS.table) {
      ALLOWED_TAGS.tbody = true;
      delete FORBID_TAGS.tbody;
    }
    if (cfg.TRUSTED_TYPES_POLICY) {
      if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const previousTrustedTypesPolicy = trustedTypesPolicy;
      trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
      try {
        emptyHTML = _createTrustedHTML("");
      } catch (error) {
        trustedTypesPolicy = previousTrustedTypesPolicy;
        throw error;
      }
    } else if (cfg.TRUSTED_TYPES_POLICY === null) {
      trustedTypesPolicy = void 0;
      emptyHTML = "";
    } else {
      if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
      if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
    }
    CONFIG = freeze(cfg);
  };
  const ALL_SVG_TAGS = addToSet({}, [
    ...svg$1,
    ...svgFilters,
    ...svgDisallowed
  ]);
  const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
  const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
    if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
    return Boolean(ALL_SVG_TAGS[tagName]);
  };
  const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
    if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
    return Boolean(ALL_MATHML_TAGS[tagName]);
  };
  const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
    if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
    return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
  };
  const _checkValidNamespace = function _checkValidNamespace2(element) {
    const elementNamespace = _readNamespaceURI(element);
    const tagName = stringToLowerCase(_readNodeName(element));
    const parentNode = getParentNode(element);
    let parentNamespace = NAMESPACE;
    let parentTagName = "template";
    if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
      parentNamespace = _readNamespaceURI(parentNode);
      parentTagName = stringToLowerCase(_readNodeName(parentNode));
    }
    if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
    if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
    if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
    if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
    return PARSER_MEDIA_TYPE === "application/xhtml+xml";
  };
  const _forceRemove = function _forceRemove2(node) {
    arrayPush(DOMPurify.removed, { element: node });
    _unmarkVisited(node);
    try {
      getParentNode(node).removeChild(node);
    } catch (_) {
      remove(node);
      if (!getParentNode(node)) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  };
  const _stripAttributeNode = function _stripAttributeNode2(element, attribute, name) {
    try {
      removeAttributeNode(element, attribute);
    } catch (_) {
      try {
        element.removeAttribute(name);
      } catch (_2) {
      }
    }
  };
  const _neutralizeRoot = function _neutralizeRoot2(root) {
    _neutralizeSubtree(root);
    const childNodes = getChildNodes(root);
    if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
      try {
        removeChild(root, child);
      } catch (_) {
      }
    });
    if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
  };
  const _removeAttribute = function _removeAttribute2(name, element, attr) {
    if (!attr) try {
      attr = element.getAttributeNode(name);
    } catch (_) {
      attr = null;
    }
    arrayPush(DOMPurify.removed, {
      attribute: attr || null,
      from: element
    });
    if (attr) _stripAttributeNode(element, attr, name);
    else try {
      element.removeAttribute(name);
    } catch (_) {
    }
    if (name === "is") {
      if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
        _forceRemove(element);
      } catch (_) {
      }
      else try {
        element.setAttribute(name, "");
      } catch (_) {
      }
    }
  };
  const _stripAttributes = function _stripAttributes2(element, keepAllowed) {
    const attributes = getAttributes(element);
    if (!attributes) return;
    for (let i = attributes.length - 1; i >= 0; --i) {
      const attribute = attributes[i];
      const name = attribute && attribute.name;
      if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)])) _stripAttributeNode(element, attribute, name);
    }
  };
  const _walkTree = function _walkTree2(root, visit) {
    let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    const stack = [root];
    while (stack.length > 0) {
      const node = stack.pop();
      if (visit(node) === false) continue;
      if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
        const shadowRoot = getShadowRoot(node);
        if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
      }
      const childNodes = getChildNodes(node);
      if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
    }
  };
  const _neutralizeSubtree = function _neutralizeSubtree2(root) {
    _walkTree(root, (node) => {
      if (_readNodeType(node) === NODE_TYPE.element) _stripAttributes(node, true);
    });
  };
  const _collectLiveNodes = function _collectLiveNodes2(root) {
    const nodes = [];
    _walkTree(root, (node) => {
      nodes.push(node);
    }, true);
    return nodes;
  };
  const _neutralizeEscapedElements = function _neutralizeEscapedElements2(root, before) {
    const reachable = setCreate();
    arrayForEach(_collectLiveNodes(root), (node) => {
      if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
    });
    arrayForEach(before, (node) => {
      if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) _stripAttributes(node, true);
    });
  };
  const _neutralizeDiscarded = function _neutralizeDiscarded2(root, before) {
    let rootRemoved = false;
    arrayForEach(DOMPurify.removed, (entry) => {
      if (entry.element) {
        rootRemoved = rootRemoved || entry.element === root;
        _neutralizeSubtree(entry.element);
      }
    });
    _neutralizeEscapedElements(root, before);
    return rootRemoved;
  };
  const _failClosed = function _failClosed2(root, before) {
    _neutralizeRoot(root);
    _neutralizeDiscarded(root, before);
  };
  const MAX_UNVISITED_ROUNDS = 8;
  const _sanitizeUnvisitedNodes = function _sanitizeUnvisitedNodes2(root, before) {
    const visited = IN_PLACE_VISITED;
    let original = null;
    const getOriginal = () => {
      if (!original) {
        original = setCreate();
        arrayForEach(before, (beforeNode) => {
          setAdd(original, beforeNode);
        });
      }
      return original;
    };
    for (let round = 0; ; round++) {
      const live = _collectLiveNodes(root);
      const containers = [root];
      let pending = false;
      arrayForEach(live, (node) => {
        if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
        else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
      });
      if (!pending) return;
      if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
      arrayForEach(containers, (container, index) => {
        _sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
      });
    }
  };
  const _sanitizeUnvisitedIn = function _sanitizeUnvisitedIn2(container, inShadow, root, original) {
    const iterator = _createNodeIterator(container);
    let node;
    while (node = iterator.nextNode()) {
      if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
      if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
      _sanitizeNode(node, root);
    }
  };
  const _markVisited = function _markVisited2(node) {
    if (!IN_PLACE_VISITED) return;
    setAdd(IN_PLACE_VISITED, node);
    const returns = mapGet(IN_PLACE_RETURNS, node);
    if (returns === void 0) return;
    if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
    mapSet(IN_PLACE_RETURNS, node, returns + 1);
  };
  const _unmarkVisited = function _unmarkVisited2(node) {
    if (!IN_PLACE_VISITED) return;
    setDelete(IN_PLACE_VISITED, node);
    if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
  };
  const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
    if (!SAFE_FOR_XML) return false;
    if (lcName === "patchsrc") return true;
    return lcName === "for" && lcTag !== "label" && lcTag !== "output";
  };
  const _neutralizePatchLinkage = function _neutralizePatchLinkage2(root) {
    if (!SAFE_FOR_XML) return;
    _walkTree(root, (node) => {
      const nodeType = _readNodeType(node);
      if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
        try {
          remove(node);
        } catch (_) {
        }
        return false;
      }
      if (nodeType === NODE_TYPE.element) {
        const element = node;
        const lcTag = transformCaseFunc(_readNodeName(node));
        try {
          if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
          if (element.hasAttribute && element.hasAttribute("for") && _isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
        } catch (_) {
        }
      }
      return true;
    });
  };
  const _initDocument = function _initDocument2(dirty) {
    let doc = null;
    let leadingWhitespace = null;
    if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
    else {
      const matches = stringMatch(dirty, LEADING_WHITESPACE);
      leadingWhitespace = matches && matches[0];
    }
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
    const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
    if (NAMESPACE === HTML_NAMESPACE) try {
      doc = new DOMParser2().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
    } catch (_) {
    }
    if (!doc || !doc.documentElement) {
      doc = implementation.createDocument(NAMESPACE, "template", null);
      try {
        doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
      } catch (_) {
      }
    }
    const body = doc.body || doc.documentElement;
    if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
    if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
    return WHOLE_DOCUMENT ? doc.documentElement : body;
  };
  const _createNodeIterator = function _createNodeIterator2(root) {
    let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
    return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
  };
  const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
    value = stringReplace(value, MUSTACHE_EXPR$1, " ");
    value = stringReplace(value, ERB_EXPR$1, " ");
    value = stringReplace(value, TMPLIT_EXPR$1, " ");
    return value;
  };
  const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
    var _node$querySelectorAl;
    _scrubOwnCharacterData(node);
    const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
    if (templates) arrayForEach(templates, (tmpl) => {
      if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
    });
  };
  const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
  const TABLE_CONTENT = addToSet({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]);
  const _fosterTableContent = function _fosterTableContent2(root) {
    var _root$querySelectorAl;
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
    const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
    if (!structures || structures.length === 0) return;
    arrayForEach(structures, (structure) => {
      arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
        const nodeType = _readNodeType(child);
        if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
        let table = structure;
        while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
        const tableParent = table && table !== root ? getParentNode(table) : null;
        if (tableParent) try {
          tableParent.insertBefore(child, table);
        } catch (_) {
        }
      });
    });
  };
  const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
    _fosterTableContent(node);
    node.normalize();
    const walker = _createNodeIterator(node, true);
    let previousText = null;
    let currentNode = walker.nextNode();
    while (currentNode) {
      let data = currentNode.data;
      if (regExpTest(NUL, data)) {
        data = stringReplace(data, NUL, "");
        currentNode.data = data;
      }
      if (regExpTest(TMPL_MARKER, data)) {
        data = _stripTemplateExpressions(data);
        currentNode.data = data;
      }
      if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
        if (previousText) {
          const tail = previousText.data;
          const boundary = tail[tail.length - 1] + data[0];
          if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
        }
        previousText = currentNode;
      }
      currentNode = walker.nextNode();
    }
  };
  const _isClobbered = function _isClobbered2(element) {
    const realTagName = getNodeName ? getNodeName(element) : null;
    if (typeof realTagName !== "string") return false;
    if (transformCaseFunc(realTagName) !== "form") return false;
    return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType3(element) || element.childNodes !== getChildNodes(element);
  };
  const _nodeTypeOf = function _nodeTypeOf2(value) {
    if (!getNodeType3 || typeof value !== "object" || value === null) return null;
    try {
      const nodeType = getNodeType3(value);
      return typeof nodeType === "number" ? nodeType : null;
    } catch (_) {
      return null;
    }
  };
  const _isDocumentFragment = function _isDocumentFragment2(value) {
    return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
  };
  const _isNode = function _isNode2(value) {
    return _nodeTypeOf(value) !== null;
  };
  function _executeHooks(hooks2, currentNode, data) {
    if (hooks2.length === 0) return;
    arrayForEach(hooks2, (hook) => {
      hook.call(DOMPurify, currentNode, data, CONFIG);
    });
  }
  const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
    const isVoid = Boolean(VOID_ELEMENTS[tagName]);
    const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
    if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
    if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
    if (isVoid) return currentNode.hasChildNodes();
    if (_isNode(currentNode.firstElementChild)) return true;
    return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
  };
  const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType) {
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
    if (nodeType === NODE_TYPE.processingInstruction) return true;
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
    return false;
  };
  const _matchesNameCheck = function _matchesNameCheck2(check, name) {
    if (check instanceof RegExp) return regExpTest(check, name);
    if (check instanceof Function) {
      for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
      return Boolean(check(name, ...args));
    }
    return false;
  };
  const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
    if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
    if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
      const parentNode = getParentNode(currentNode);
      const childNodes = getChildNodes(currentNode);
      if (childNodes && parentNode) {
        const childCount = childNodes.length;
        for (let i = childCount - 1; i >= 0; --i) {
          const hoisted = currentNode === root ? cloneNode(childNodes[i], true) : childNodes[i];
          parentNode.insertBefore(hoisted, getNextSibling(currentNode));
        }
      }
    }
    _forceRemove(currentNode);
    return true;
  };
  const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set, defaultSet, setConfigSet) {
    if (hookList.length === 0) return set;
    return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
  };
  const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
    if (currentNode === root || getParentNode(currentNode) !== null) return false;
    if (IN_PLACE) _neutralizeSubtree(currentNode);
    _unmarkVisited(currentNode);
    return true;
  };
  const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
    _markVisited(currentNode);
    _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
    if (_handleHookDetachedNode(currentNode, root)) return true;
    if (_isClobbered(currentNode)) {
      _forceRemove(currentNode);
      return true;
    }
    const tagName = transformCaseFunc(_readNodeName(currentNode));
    const nodeType = _readNodeType(currentNode);
    ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
    _executeHooks(hooks.uponSanitizeElement, currentNode, {
      tagName,
      allowedTags: ALLOWED_TAGS
    });
    if (_handleHookDetachedNode(currentNode, root)) return true;
    if (_isUnsafeNode(currentNode, tagName, nodeType)) {
      _forceRemove(currentNode);
      return true;
    }
    if ((FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
    if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
      _forceRemove(currentNode);
      return true;
    }
    if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
      _forceRemove(currentNode);
      return true;
    }
    if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
      const text2 = currentNode.textContent;
      const content = _stripTemplateExpressions(text2);
      if (text2 !== content) {
        arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
        currentNode.textContent = content;
      }
    }
    _executeHooks(hooks.afterSanitizeElements, currentNode, null);
    return _handleHookDetachedNode(currentNode, root);
  };
  const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
    if (FORBID_ATTR[lcName]) return false;
    if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
    if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
    const nameIsPermitted = ALLOWED_ATTR[lcName] || EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag);
    if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
    if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
    if (!nameIsPermitted) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
    if (URI_SAFE_ATTRIBUTES[lcName]) return true;
    const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
    if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
    if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
    if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
    return !value;
  };
  const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]);
  const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
    return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
  };
  const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
    if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
      case "TrustedHTML":
        return _createTrustedHTML(value);
      case "TrustedScriptURL":
        return _createTrustedScriptURL(value);
    }
    return value;
  };
  const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
    try {
      if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
      else currentNode.setAttribute(name, value);
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return false;
      }
      return true;
    } catch (_) {
      _removeAttribute(name, currentNode);
      return false;
    }
  };
  const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
    if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
    return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
  };
  const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
    _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
    if (_handleHookDetachedNode(currentNode, root)) return;
    const attributes = _readAttributes(currentNode);
    if (!attributes || _isClobbered(currentNode)) return;
    ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
    const hookEvent = {
      attrName: "",
      attrValue: "",
      keepAttr: true,
      allowedAttributes: ALLOWED_ATTR,
      forceKeepAttr: void 0
    };
    let l = attributes.length;
    const lcTag = transformCaseFunc(_readNodeName(currentNode));
    while (l--) {
      const attr = attributes[l];
      if (!attr) continue;
      const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
      const lcName = transformCaseFunc(name);
      const initValue = attrValue;
      let value = name === "value" ? initValue : stringTrim(initValue);
      let recreatedNamedProp = false;
      hookEvent.attrName = lcName;
      hookEvent.attrValue = value;
      hookEvent.keepAttr = true;
      hookEvent.forceKeepAttr = void 0;
      _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
      value = hookEvent.attrValue;
      if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
        _removeAttribute(name, currentNode, attr);
        value = SANITIZE_NAMED_PROPS_PREFIX + value;
        recreatedNamedProp = true;
      }
      if (_isUnsafeAttributeValue(name, value)) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      if (hookEvent.forceKeepAttr) continue;
      if (!hookEvent.keepAttr) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
      if (!_isValidAttribute(lcTag, lcName, value)) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
      if (value !== initValue) {
        if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
      }
    }
    _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
    _handleHookDetachedNode(currentNode, root);
  };
  const _sanitizeNode = function _sanitizeNode2(node, root) {
    _sanitizeElements(node, root);
    _sanitizeAttributes(node, root);
    if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
  };
  const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
    let shadowNode = null;
    const shadowIterator = _createNodeIterator(fragment);
    _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
    while (shadowNode = shadowIterator.nextNode()) {
      _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
      _sanitizeNode(shadowNode, fragment);
      if (_readNodeType(shadowNode) === NODE_TYPE.element) {
        const innerSr = getShadowRoot(shadowNode);
        if (_isDocumentFragment(innerSr)) {
          _sanitizeAttachedShadowRoots(innerSr);
          _sanitizeShadowDOM2(innerSr);
        }
      }
    }
    if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
    _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
  };
  const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
    const stack = [{
      node: root,
      shadow: null
    }];
    while (stack.length > 0) {
      const item = stack.pop();
      if (item.shadow) {
        _sanitizeShadowDOM2(item.shadow);
        continue;
      }
      const node = item.node;
      const isElement = _readNodeType(node) === NODE_TYPE.element;
      const childNodes = getChildNodes(node);
      if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
        node: childNodes[i],
        shadow: null
      });
      if (isElement) {
        const rootName = getNodeName ? getNodeName(node) : null;
        if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
          const content = node.content;
          if (_isDocumentFragment(content)) stack.push({
            node: content,
            shadow: null
          });
        }
      }
      if (isElement) {
        const sr = getShadowRoot(node);
        if (_isDocumentFragment(sr)) stack.push({
          node: null,
          shadow: sr
        }, {
          node: sr,
          shadow: null
        });
      }
    }
  };
  const _sanitize = function _sanitize2(dirty) {
    let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    let body = null;
    let importedNode = null;
    let currentNode = null;
    let returnNode = null;
    IS_EMPTY_INPUT = !dirty;
    if (IS_EMPTY_INPUT) dirty = "<!-->";
    if (typeof dirty !== "string" && !_isNode(dirty)) {
      dirty = stringifyValue(dirty);
      if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
    }
    if (!DOMPurify.isSupported) return dirty;
    if (SET_CONFIG) {
      ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
      ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
    } else _parseConfig(cfg);
    ACTIVE_CONFIG = CONFIG;
    DOMPurify.removed = [];
    const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
    let inPlaceNodes = [];
    const outerVisited = IN_PLACE_VISITED;
    const outerReturns = IN_PLACE_RETURNS;
    if (inPlace) {
      _neutralizePatchLinkage(dirty);
      inPlaceNodes = _collectLiveNodes(dirty);
      const nn = _readNodeName(dirty);
      if (typeof nn === "string") {
        const tagName = transformCaseFunc(nn);
        if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
          _failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
        }
      }
      if (_isClobbered(dirty)) {
        _failClosed(dirty, inPlaceNodes);
        throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
      }
      IN_PLACE_VISITED = setCreate();
      IN_PLACE_RETURNS = mapCreate();
    } else if (_isNode(dirty)) {
      body = _initDocument("<!---->");
      importedNode = body.ownerDocument.importNode(dirty, true);
      if (importedNode.nodeType === NODE_TYPE.element && importedNode.nodeName === "BODY") body = importedNode;
      else if (importedNode.nodeName === "HTML") body = importedNode;
      else body.appendChild(importedNode);
      _sanitizeAttachedShadowRoots(body);
    } else {
      if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
      body = _initDocument(dirty);
      if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
    }
    if (body && FORCE_BODY) _forceRemove(body.firstChild);
    const walkRoot = inPlace ? dirty : body;
    try {
      if (inPlace) _sanitizeAttachedShadowRoots(dirty);
      const nodeIterator = _createNodeIterator(walkRoot);
      while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
      if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
    } catch (error) {
      if (inPlace) _failClosed(dirty, inPlaceNodes);
      throw error;
    } finally {
      IN_PLACE_VISITED = outerVisited;
      IN_PLACE_RETURNS = outerReturns;
    }
    if (inPlace) {
      if (_neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
      if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
      return dirty;
    }
    if (RETURN_DOM) {
      if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
      if (RETURN_DOM_FRAGMENT) {
        returnNode = createDocumentFragment.call(body.ownerDocument);
        while (body.firstChild) returnNode.appendChild(body.firstChild);
      } else returnNode = body;
      if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
      return returnNode;
    }
    if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
    let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
    if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
    return _signOutput(serializedHTML);
  };
  DOMPurify.sanitize = function(dirty) {
    let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const outerConfig = ACTIVE_CONFIG;
    const outerTags = ALLOWED_TAGS;
    const outerAttr = ALLOWED_ATTR;
    const outerRemoved = DOMPurify.removed;
    ACTIVE_CONFIG = null;
    try {
      return _sanitize(dirty, cfg);
    } finally {
      ACTIVE_CONFIG = outerConfig;
      if (outerConfig) {
        if (!SET_CONFIG) _parseConfig(outerConfig);
        ALLOWED_TAGS = outerTags;
        ALLOWED_ATTR = outerAttr;
        DOMPurify.removed = outerRemoved;
      }
    }
  };
  DOMPurify.setConfig = function() {
    let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _parseConfig(cfg);
    SET_CONFIG = true;
    SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
    SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
  };
  DOMPurify.clearConfig = function() {
    CONFIG = null;
    SET_CONFIG = false;
    SET_CONFIG_ALLOWED_TAGS = null;
    SET_CONFIG_ALLOWED_ATTR = null;
    trustedTypesPolicy = defaultTrustedTypesPolicy;
    emptyHTML = "";
  };
  DOMPurify.isValidAttribute = function(tag, attr, value) {
    if (!CONFIG) _parseConfig({});
    const lcTag = transformCaseFunc(tag);
    const lcName = transformCaseFunc(attr);
    if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
    return _isValidAttribute(lcTag, lcName, value);
  };
  DOMPurify.addHook = function(entryPoint, hookFunction) {
    if (typeof hookFunction !== "function") return;
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    arrayPush(hooks[entryPoint], hookFunction);
  };
  DOMPurify.removeHook = function(entryPoint, hookFunction) {
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    if (hookFunction !== void 0) {
      const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
      return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
    }
    return arrayPop(hooks[entryPoint]);
  };
  DOMPurify.removeHooks = function(entryPoint) {
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    hooks[entryPoint] = [];
  };
  DOMPurify.removeAllHooks = function() {
    hooks = _createHooksMap();
  };
  return DOMPurify;
}
var purify_default = createDOMPurify();

// src/card/data/sanitize.ts
function escapeHtml(text2) {
  return text2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
var DOMPURIFY_CONFIG = {
  USE_PROFILES: { html: true, svg: true, svgFilters: true },
  ADD_TAGS: ["svg", "path", "circle", "line", "polyline", "polygon", "rect", "g", "use", "defs"],
  ADD_ATTR: [
    // Data attributes
    "data-node-id",
    "data-action",
    "data-tab",
    "data-edge",
    "data-edge-left",
    "data-edge-right",
    "data-entity-id",
    "data-copy-value",
    "data-context-action",
    "data-context-node",
    "data-mac",
    "data-ip",
    "data-modal-overlay",
    "data-modal-entity-id",
    "data-filter-type",
    // SVG attributes
    "viewBox",
    "fill",
    "stroke",
    "stroke-width",
    "stroke-linecap",
    "stroke-linejoin",
    "d",
    "cx",
    "cy",
    "r",
    "x",
    "y",
    "width",
    "height",
    "focusable"
  ]
};
function sanitizeHtml(markup) {
  return purify_default.sanitize(markup, DOMPURIFY_CONFIG);
}
function sanitizeSvg(svg3) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svg3, "image/svg+xml");
  const svgElement = doc.querySelector("svg");
  if (!svgElement) {
    return "";
  }
  const dangerousElements = svgElement.querySelectorAll("script, foreignObject");
  dangerousElements.forEach((el) => el.remove());
  const allElements = svgElement.querySelectorAll("*");
  const eventAttrs = /^on[a-z]+$/i;
  allElements.forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      if (eventAttrs.test(attr.name)) {
        el.removeAttribute(attr.name);
      }
      if (attr.value.toLowerCase().includes("javascript:")) {
        el.removeAttribute(attr.name);
      }
    });
  });
  return svgElement.outerHTML;
}

// src/card/data/svg.ts
function annotateEdges(svg3, edges) {
  const edgesByKey = buildEdgeLookup(edges);
  const paths = svg3.querySelectorAll("path[data-edge-left][data-edge-right]");
  paths.forEach((path) => {
    const left = path.getAttribute("data-edge-left");
    const right = path.getAttribute("data-edge-right");
    if (!left || !right) return;
    const edge = edgesByKey.get(edgeKey(left, right));
    if (!edge) return;
    path.setAttribute("data-edge", "true");
    ensureEdgeHitbox(path, edge);
  });
  annotateEdgeLabels(svg3);
}
function annotateEdgeLabels(svg3) {
  const edgeLabels = svg3.querySelectorAll(".edgeLabel");
  edgeLabels.forEach((label) => annotateElementWithEdge(label, svg3));
  annotatePoeIcons(svg3);
}
function annotateElementWithEdge(element, svg3) {
  if (element.hasAttribute("data-edge-left")) return;
  const edgePath = findNearestEdgePath(element, svg3);
  if (edgePath) {
    const left = edgePath.getAttribute("data-edge-left");
    const right = edgePath.getAttribute("data-edge-right");
    if (left && right) {
      element.setAttribute("data-edge-left", left);
      element.setAttribute("data-edge-right", right);
    }
  }
}
function annotatePoeIcons(svg3) {
  const textElements = svg3.querySelectorAll("text");
  for (const text2 of textElements) {
    if (!isPoeLabel(text2.textContent)) {
      continue;
    }
    annotateElementWithEdge(text2, svg3);
    annotatePoeParent(text2);
  }
  const useElements = svg3.querySelectorAll('use[href*="poe-bolt"]');
  for (const el of useElements) {
    annotateElementWithEdge(el, svg3);
    annotatePoeParent(el);
  }
}
function isPoeLabel(text2) {
  const content = text2?.trim() ?? "";
  if (!content) {
    return false;
  }
  return content === "\u26A1" || content === "\u26A1\uFE0F" || content.toLowerCase() === "poe";
}
function annotatePoeParent(text2) {
  const parentGroup = text2.closest("g");
  if (!parentGroup || parentGroup.hasAttribute("data-edge-left")) {
    return;
  }
  const left = text2.getAttribute("data-edge-left");
  const right = text2.getAttribute("data-edge-right");
  if (left && right) {
    parentGroup.setAttribute("data-edge-left", left);
    parentGroup.setAttribute("data-edge-right", right);
  }
}
function findNearestEdgePath(label, svg3) {
  return findEdgePathInGroup(label) ?? findEdgePathByLabelText(label, svg3) ?? findEdgePathByPosition(label, svg3);
}
function getLabelPosition(element) {
  let current = element;
  while (current && current.tagName !== "svg") {
    const transform = current.getAttribute("transform");
    if (transform) {
      const translateMatch = transform.match(/translate\s*\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/);
      if (translateMatch) {
        return { x: parseFloat(translateMatch[1]), y: parseFloat(translateMatch[2]) };
      }
    }
    current = current.parentElement;
  }
  const x = element.getAttribute("x");
  const y = element.getAttribute("y");
  if (x && y) {
    return { x: parseFloat(x), y: parseFloat(y) };
  }
  try {
    const svgEl = element;
    if (typeof svgEl.getBBox === "function") {
      const bbox = svgEl.getBBox();
      return { x: bbox.x + bbox.width / 2, y: bbox.y + bbox.height / 2 };
    }
  } catch {
  }
  return null;
}
function findClosestEdgeByPosition(svg3, pos) {
  const paths = svg3.querySelectorAll("path[data-edge-left][data-edge-right]");
  let closest = null;
  let minDist = Infinity;
  for (const path of paths) {
    const pathEl = path;
    try {
      const length = pathEl.getTotalLength();
      for (const ratio of [0.25, 0.5, 0.75]) {
        const point = pathEl.getPointAtLength(length * ratio);
        const dist = Math.hypot(point.x - pos.x, point.y - pos.y);
        if (dist < minDist) {
          minDist = dist;
          closest = path;
        }
      }
    } catch {
    }
  }
  return minDist < 150 ? closest : null;
}
function findEdgePathInGroup(label) {
  const parentGroup = label.closest("g");
  if (!parentGroup) {
    return null;
  }
  const siblingPath = parentGroup.querySelector("path[data-edge-left][data-edge-right]");
  if (siblingPath) {
    return siblingPath;
  }
  const grandparent = parentGroup.parentElement;
  if (!grandparent) {
    return null;
  }
  return grandparent.querySelector("path[data-edge-left][data-edge-right]");
}
function findEdgePathByLabelText(label, svg3) {
  const labelText = label.textContent?.trim() ?? "";
  if (!labelText) {
    return null;
  }
  const paths = svg3.querySelectorAll("path[data-edge-left][data-edge-right]");
  for (const path of paths) {
    const left = path.getAttribute("data-edge-left") ?? "";
    const right = path.getAttribute("data-edge-right") ?? "";
    if (labelText.includes(left) || labelText.includes(right)) {
      return path;
    }
  }
  return null;
}
function findEdgePathByPosition(label, svg3) {
  const labelTransform = getLabelPosition(label);
  if (!labelTransform) {
    return null;
  }
  return findClosestEdgeByPosition(svg3, labelTransform);
}
function findEdgeFromTarget(target, edges) {
  if (!target) return null;
  const edgePath = target.closest("path[data-edge], path[data-edge-hitbox]");
  if (!edgePath) return null;
  const left = edgePath.getAttribute("data-edge-left");
  const right = edgePath.getAttribute("data-edge-right");
  if (!left || !right) return null;
  const lookup = buildEdgeLookup(edges);
  return lookup.get(edgeKey(left, right)) ?? null;
}
function renderEdgeTooltip(edge, getIcon, localize) {
  const connectionType = edge.wireless ? localize("edge_tooltip.wireless") : localize("edge_tooltip.wired");
  const icon = edge.wireless ? getIcon("edge-wireless") : getIcon("edge-wired");
  const rows = [];
  rows.push(
    `<div class="tooltip-edge__title">${escapeHtml(edge.left)} \u2194 ${escapeHtml(edge.right)}</div>`
  );
  rows.push(
    `<div class="tooltip-edge__row"><span class="tooltip-edge__icon">${icon}</span><span class="tooltip-edge__label">${connectionType}</span></div>`
  );
  if (edge.label) {
    rows.push(
      `<div class="tooltip-edge__row"><span class="tooltip-edge__icon">${getIcon("edge-port")}</span><span class="tooltip-edge__label">${escapeHtml(edge.label)}</span></div>`
    );
  }
  if (edge.poe) {
    rows.push(
      `<div class="tooltip-edge__row"><span class="tooltip-edge__icon">${getIcon("edge-poe")}</span><span class="tooltip-edge__label">${localize("edge_tooltip.poe")}</span></div>`
    );
  }
  if (edge.speed) {
    rows.push(
      `<div class="tooltip-edge__row"><span class="tooltip-edge__icon">${getIcon("edge-speed")}</span><span class="tooltip-edge__label">${formatSpeed(edge.speed, localize)}</span></div>`
    );
  }
  if (edge.channel) {
    rows.push(
      `<div class="tooltip-edge__row"><span class="tooltip-edge__icon">${getIcon("edge-channel")}</span><span class="tooltip-edge__label">${formatChannel(edge.channel, localize)}</span></div>`
    );
  }
  return rows.join("");
}
function buildEdgeLookup(edges) {
  const map = /* @__PURE__ */ new Map();
  edges.forEach((edge) => {
    map.set(edgeKey(edge.left, edge.right), edge);
  });
  return map;
}
function edgeKey(left, right) {
  return [left.trim(), right.trim()].sort().join("|");
}
function ensureEdgeHitbox(path, edge) {
  const next = path.nextElementSibling;
  if (next?.getAttribute("data-edge-hitbox") === "true") {
    return;
  }
  const hitbox = path.cloneNode(false);
  hitbox.setAttribute("data-edge-hitbox", "true");
  hitbox.setAttribute("data-edge-left", edge.left);
  hitbox.setAttribute("data-edge-right", edge.right);
  hitbox.setAttribute("stroke", "transparent");
  hitbox.setAttribute("fill", "none");
  path.after(hitbox);
}
function formatSpeed(speedMbps, localize) {
  if (speedMbps >= 1e3) {
    const gbps = (speedMbps / 1e3).toFixed(1).replace(/\.0$/, "");
    return localize("edge_tooltip.speed_gbps", { speed: gbps });
  }
  return localize("edge_tooltip.speed_mbps", { speed: speedMbps });
}
function formatChannel(channel, localize) {
  const band = channelBand(channel, localize);
  const suffix = band ? ` (${band})` : "";
  return localize("edge_tooltip.channel", { channel, suffix });
}
function channelBand(channel, localize) {
  if (channel >= 1 && channel <= 14) {
    return localize("edge_tooltip.band_24");
  }
  if (channel >= 36 && channel <= 177) {
    return localize("edge_tooltip.band_5");
  }
  if (channel >= 1) {
    return localize("edge_tooltip.band_6");
  }
  return null;
}

// src/card/interaction/node.ts
function resolveNodeId(event) {
  const path = event.composedPath().filter((item) => item instanceof Element);
  for (const item of path) {
    const nodeId = item.getAttribute("data-node-id");
    if (nodeId) {
      return nodeId.trim();
    }
  }
  for (const item of path) {
    const aria = item.getAttribute("aria-label");
    if (aria) {
      return aria.trim();
    }
    if (item.tagName.toLowerCase() === "text" && item.textContent) {
      return item.textContent.trim();
    }
    if (item.tagName.toLowerCase() === "title" && item.textContent) {
      return item.textContent.trim();
    }
  }
  const fallback = document.elementFromPoint(event.clientX, event.clientY);
  return inferNodeName(fallback);
}
function inferNodeName(target) {
  if (!target) {
    return null;
  }
  const resolvers = [
    resolveFromDataNodeId,
    resolveFromAriaLabel,
    resolveFromText,
    resolveFromGroupTitle,
    resolveFromGroupText,
    resolveFromElementId
  ];
  for (const resolver of resolvers) {
    const value = resolver(target);
    if (value) {
      return value;
    }
  }
  return null;
}
function findNodeElement(svg3, nodeName) {
  return findByDataNodeId(svg3, nodeName) ?? findByAriaLabel(svg3, nodeName) ?? findByTextContent(svg3, nodeName) ?? findByTitleElement(svg3, nodeName);
}
function highlightSelectedNode(svg3, selectedNode) {
  clearNodeSelection(svg3);
  if (!selectedNode) {
    return;
  }
  const element = findNodeElement(svg3, selectedNode);
  if (element) {
    markNodeSelected(element);
  }
}
function clearNodeSelection(svg3) {
  svg3.querySelectorAll("[data-selected]").forEach((el) => {
    el.removeAttribute("data-selected");
  });
  svg3.querySelectorAll(".node--selected").forEach((el) => {
    el.classList.remove("node--selected");
  });
}
function markNodeSelected(element) {
  if (element.tagName.toLowerCase() === "g") {
    element.setAttribute("data-selected", "true");
  } else {
    element.classList.add("node--selected");
  }
}
function removeSvgTitles(svg3) {
  svg3.querySelectorAll("title").forEach((el) => el.remove());
}
function findByDataNodeId(svg3, nodeName) {
  const el = svg3.querySelector(`[data-node-id="${CSS.escape(nodeName)}"]`);
  return el ? el.closest("g") ?? el : null;
}
function findByAriaLabel(svg3, nodeName) {
  const el = svg3.querySelector(`[aria-label="${CSS.escape(nodeName)}"]`);
  return el ? el.closest("g") ?? el : null;
}
function findByTextContent(svg3, nodeName) {
  for (const textEl of svg3.querySelectorAll("text")) {
    if (textEl.textContent?.trim() === nodeName) {
      return textEl.closest("g") ?? textEl;
    }
  }
  return null;
}
function findByTitleElement(svg3, nodeName) {
  for (const titleEl of svg3.querySelectorAll("title")) {
    if (titleEl.textContent?.trim() === nodeName) {
      return titleEl.closest("g");
    }
  }
  return null;
}
function resolveFromDataNodeId(target) {
  const node = target.closest("[data-node-id]");
  return node?.getAttribute("data-node-id")?.trim() ?? null;
}
function resolveFromAriaLabel(target) {
  const labelled = target.closest("[aria-label]");
  return labelled?.getAttribute("aria-label")?.trim() ?? null;
}
function resolveFromText(target) {
  const textNode = target.closest("text");
  return textNode?.textContent?.trim() ?? null;
}
function resolveFromGroupTitle(target) {
  const group = target.closest("g");
  const title = group?.querySelector("title");
  return title?.textContent?.trim() ?? null;
}
function resolveFromGroupText(target) {
  const group = target.closest("g");
  const groupText = group?.querySelector("text");
  return groupText?.textContent?.trim() ?? null;
}
function resolveFromElementId(target) {
  const idHolder = target.closest("[id]");
  return idHolder?.getAttribute("id")?.trim() ?? null;
}

// src/card/ui/icons.ts
var EMOJI_ICONS = {
  network: "\u{1F4E1}",
  hint: "\u{1F4A1}",
  "node-gateway": "\u{1F310}",
  "node-switch": "\u{1F500}",
  "node-ap": "\u{1F4F6}",
  "node-client": "\u{1F4BB}",
  "node-other": "\u{1F4E6}",
  "node-camera": "\u{1F4F7}",
  "node-tv": "\u{1F4FA}",
  "node-phone": "\u{1F4F1}",
  "node-printer": "\u{1F5A8}\uFE0F",
  "node-nas": "\u{1F4BE}",
  "node-speaker": "\u{1F50A}",
  "node-game_console": "\u{1F3AE}",
  "node-iot": "\u{1F50C}",
  "node-client_cluster": "\u{1F465}",
  "action-details": "\u{1F4CA}",
  "action-copy": "\u{1F4CB}",
  "action-ports": "\u{1F50C}",
  "menu-details": "\u{1F4CA}",
  "menu-copy": "\u{1F4CB}",
  "menu-copy-ip": "\u{1F4C4}",
  "menu-restart": "\u{1F504}",
  "menu-ports": "\u{1F50C}",
  "edge-wired": "\u{1F517}",
  "edge-wireless": "\u{1F4F6}",
  "edge-port": "\u{1F50C}",
  "edge-poe": "\u26A1",
  "edge-speed": "\u{1F680}",
  "edge-channel": "\u{1F4E1}",
  "domain-device_tracker": "\u{1F4CD}",
  "domain-switch": "\u{1F518}",
  "domain-sensor": "\u{1F4CA}",
  "domain-binary_sensor": "\u26A1",
  "domain-light": "\u{1F4A1}",
  "domain-button": "\u{1F532}",
  "domain-update": "\u{1F504}",
  "domain-image": "\u{1F5BC}\uFE0F",
  "domain-default": "\u{1F4E6}"
};
var HERO_SVGS = {
  network: svg2(
    ["M2.5 8.5a13 13 0 0119 0", "M5.5 11.5a9 9 0 0113 0", "M8.5 14.5a5 5 0 017 0"],
    [{ cx: 12, cy: 18, r: 1 }]
  ),
  hint: svg2([
    "M12 3a6 6 0 00-3.6 10.8c.4.3.6.8.6 1.3V17a1 1 0 001 1h4a1 1 0 001-1v-1.9c0-.5.2-1 .6-1.3A6 6 0 0012 3z",
    "M9 20h6"
  ]),
  "node-gateway": svg2(
    ["M3 12h18", "M12 3c-2.8 0-5 4-5 9s2.2 9 5 9 5-4 5-9-2.2-9-5-9z"],
    [{ cx: 12, cy: 12, r: 9 }]
  ),
  "node-switch": svg2(["M7 7h10l-3-3m3 3-3 3", "M17 17H7l3-3m-3 3 3 3"]),
  "node-ap": svg2(
    ["M4 9a11 11 0 0116 0", "M7 12a7 7 0 0110 0", "M10 15a3 3 0 014 0"],
    [{ cx: 12, cy: 18, r: 1 }]
  ),
  "node-client": svg2(["M4 6h16v9H4z", "M10 19h4", "M12 15v4"]),
  "node-other": svg2(["M12 3 4 7 12 11 20 7 12 3z", "M4 7v10l8 4 8-4V7", "M12 11v10"]),
  "node-camera": svg2(
    ["M3 9a2 2 0 012-2h1l1-2h10l1 2h1a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"],
    [{ cx: 12, cy: 13, r: 3 }]
  ),
  "node-tv": svg2(["M4 7h16v10H4z", "M9 21l3-4 3 4"]),
  "node-phone": svg2([
    "M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1z",
    "M11 18h2"
  ]),
  "node-printer": svg2([
    "M6 9V2h12v7",
    "M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2",
    "M6 14h12v8H6z"
  ]),
  "node-nas": svg2(["M4 5h16v14H4z", "M4 9h16", "M4 13h16", "M7 11h1", "M7 15h1"]),
  "node-speaker": svg2(
    ["M6 5h12v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5z", "M6 5a2 2 0 012-2h8a2 2 0 012 2"],
    [{ cx: 12, cy: 14, r: 3 }]
  ),
  "node-game_console": svg2([
    "M6 11h4m-2-2v4",
    "M15 13h.01",
    "M18 11h.01",
    "M4 8h16a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4a2 2 0 012-2z"
  ]),
  "node-iot": svg2(
    [
      "M12 2v6",
      "M12 22v-6",
      "M4.93 4.93l4.24 4.24",
      "M14.83 14.83l4.24 4.24",
      "M2 12h6",
      "M16 12h6",
      "M4.93 19.07l4.24-4.24",
      "M14.83 9.17l4.24-4.24"
    ],
    [{ cx: 12, cy: 12, r: 2 }]
  ),
  "node-client_cluster": svg2(
    ["M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2", "M22 21v-2a4 4 0 00-3-3.87"],
    [
      { cx: 9, cy: 7, r: 4 },
      { cx: 19, cy: 7, r: 3 }
    ]
  ),
  "action-details": svg2(["M4 4h16v16H4z", "M8 16v-4", "M12 16v-7", "M16 16v-2"]),
  "action-copy": svg2(["M8 4h8v3H8z", "M6 7h12v13H6z"]),
  "action-ports": svg2([
    "M5 5h4v4H5z",
    "M15 5h4v4h-4z",
    "M5 15h4v4H5z",
    "M15 15h4v4h-4z",
    "M9 7h6",
    "M9 17h6",
    "M7 9v6",
    "M17 9v6"
  ]),
  "menu-details": svg2(["M4 4h16v16H4z", "M8 16v-4", "M12 16v-7", "M16 16v-2"]),
  "menu-copy": svg2(["M8 4h8v3H8z", "M6 7h12v13H6z"]),
  "menu-copy-ip": svg2(["M4 10h16", "M4 14h16", "M8 6h8", "M8 18h8"]),
  "menu-restart": svg2(["M3 12a9 9 0 0115-6l2-2v6h-6l2-2a6 6 0 10 1 8"]),
  "menu-ports": svg2([
    "M5 5h4v4H5z",
    "M15 5h4v4h-4z",
    "M5 15h4v4H5z",
    "M15 15h4v4h-4z",
    "M9 7h6",
    "M9 17h6",
    "M7 9v6",
    "M17 9v6"
  ]),
  "edge-wired": svg2(["M8 12a3 3 0 013-3h2", "M16 12a3 3 0 01-3 3h-2", "M10 12h4"]),
  "edge-wireless": svg2(
    ["M4 9a11 11 0 0116 0", "M7 12a7 7 0 0110 0", "M10 15a3 3 0 014 0"],
    [{ cx: 12, cy: 18, r: 1 }]
  ),
  "edge-port": svg2(["M9 7v4", "M15 7v4", "M7 11h10", "M12 11v7", "M9 18h6"]),
  "edge-poe": svg2(["M13 2L6 14h5l-1 8 7-12h-5l1-8z"]),
  "edge-speed": svg2(["M4 14l6-6 4 4 6-6", "M16 6h4v4"]),
  "edge-channel": svg2(["M4 18v-2", "M8 18v-4", "M12 18v-6", "M16 18v-8", "M20 18v-10"]),
  "domain-device_tracker": svg2(
    ["M12 21c4-5 6-8 6-11a6 6 0 10-12 0c0 3 2 6 6 11z"],
    [{ cx: 12, cy: 10, r: 2 }]
  ),
  "domain-switch": svg2(["M5 12h14", "M8 12a3 3 0 100-6", "M16 12a3 3 0 110 6"]),
  "domain-sensor": svg2(["M4 16h4v-4H4z", "M10 16h4V8h-4z", "M16 16h4v-7h-4z"]),
  "domain-binary_sensor": svg2(["M13 2L6 14h5l-1 8 7-12h-5l1-8z"]),
  "domain-light": svg2([
    "M12 3a6 6 0 00-3.6 10.8c.4.3.6.8.6 1.3V17a1 1 0 001 1h4a1 1 0 001-1v-1.9c0-.5.2-1 .6-1.3A6 6 0 0012 3z",
    "M9 20h6"
  ]),
  "domain-button": svg2(["M6 6h12v12H6z"], [{ cx: 12, cy: 12, r: 2 }]),
  "domain-update": svg2(["M3 12a9 9 0 0115-6l2-2v6h-6l2-2a6 6 0 10 1 8"]),
  "domain-image": svg2(["M4 6h16v12H4z", "M8 14l3-3 3 3 3-4 3 4"], [{ cx: 9, cy: 10, r: 1.5 }]),
  "domain-default": svg2(["M12 3 4 7 12 11 20 7 12 3z", "M4 7v10l8 4 8-4V7", "M12 11v10"])
};
function iconMarkup(name, theme) {
  const isUnifi = theme === "unifi" || theme === "unifi-dark";
  if (!isUnifi) {
    return `<span class="unifi-icon unifi-icon--emoji" aria-hidden="true">${EMOJI_ICONS[name]}</span>`;
  }
  return `<span class="unifi-icon unifi-icon--hero" aria-hidden="true">${HERO_SVGS[name]}</span>`;
}
var NODE_TYPE_ICONS = {
  gateway: "node-gateway",
  switch: "node-switch",
  ap: "node-ap",
  client: "node-client",
  camera: "node-camera",
  tv: "node-tv",
  phone: "node-phone",
  printer: "node-printer",
  nas: "node-nas",
  speaker: "node-speaker",
  game_console: "node-game_console",
  iot: "node-iot",
  client_cluster: "node-client_cluster"
};
function nodeTypeIcon(nodeType, theme) {
  return iconMarkup(NODE_TYPE_ICONS[nodeType] ?? "node-other", theme);
}
function domainIcon(domain, theme) {
  const nameMap = {
    device_tracker: "domain-device_tracker",
    switch: "domain-switch",
    sensor: "domain-sensor",
    binary_sensor: "domain-binary_sensor",
    light: "domain-light",
    button: "domain-button",
    update: "domain-update",
    image: "domain-image"
  };
  return iconMarkup(nameMap[domain] ?? "domain-default", theme);
}
function svg2(paths, circles = []) {
  const pathMarkup = paths.map((d) => `<path d="${d}"></path>`).join("");
  const circleMarkup = circles.map((circle) => `<circle cx="${circle.cx}" cy="${circle.cy}" r="${circle.r}"></circle>`).join("");
  return `<svg viewBox="0 0 24 24" width="16" height="16" style="width:16px;height:16px;display:inline-block;vertical-align:middle;" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${pathMarkup}${circleMarkup}</svg>`;
}

// src/card/shared/entity-state.ts
var SIMPLE_STATES = ["on", "off", "home", "not_home", "unavailable", "unknown"];
var ISO_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T/;
var MAC_ADDRESS_PATTERN = /^([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}$/;
var NUMERIC_PATTERN = /^-?\d+(\.\d+)?$/;
function formatEntityState(params) {
  const state = params.state ?? "unavailable";
  const lowerState = state.toLowerCase();
  if (SIMPLE_STATES.includes(lowerState)) {
    return { display: capitalizeFirst(state), normalized: lowerState };
  }
  const sensorResult = formatSensorState(state, params.domain, params.entityId);
  if (sensorResult) return sensorResult;
  const domainResult = formatDomainSpecificState(state, params.domain);
  if (domainResult) return domainResult;
  return formatFallbackState(state);
}
function formatSensorState(state, domain, entityId) {
  if (domain !== "sensor" && domain !== "binary_sensor") return null;
  if (ISO_TIMESTAMP_PATTERN.test(state)) {
    return { display: formatRelativeTime(state), normalized: "default" };
  }
  if (MAC_ADDRESS_PATTERN.test(state)) {
    return { display: state.substring(0, 8) + "\u2026", normalized: "default" };
  }
  if (NUMERIC_PATTERN.test(state)) {
    return formatNumericState(state, entityId);
  }
  return null;
}
function formatNumericState(state, entityId) {
  const num = parseFloat(state);
  const unit = inferUnitFromEntityId(entityId);
  if (Math.abs(num) >= 1e6) {
    return { display: formatLargeNumber(num) + unit, normalized: "default" };
  }
  const formatted = Number.isInteger(num) ? num.toString() : num.toFixed(1);
  return { display: formatted + unit, normalized: "default" };
}
var UNIT_PATTERNS = [
  { patterns: ["utilization", "percent", "_pct"], unit: "%" },
  { patterns: ["temperature", "_temp"], unit: "\xB0C" },
  { patterns: ["_power"], unit: " W", exclude: ["power_mode"] },
  { patterns: ["_voltage"], unit: " V" },
  { patterns: ["_current"], unit: " A", exclude: ["current_"] },
  { patterns: ["_speed", "bandwidth"], unit: " Mbps" },
  { patterns: ["_bytes", "_data"], unit: " B" },
  { patterns: ["uptime"], unit: " s" }
];
function inferUnitFromEntityId(entityId) {
  const objectId = entityId.split(".")[1] ?? entityId;
  const lower = objectId.toLowerCase();
  for (const { patterns, unit, exclude } of UNIT_PATTERNS) {
    const matches = patterns.some((p) => lower.includes(p));
    const excluded = exclude?.some((e) => lower.includes(e)) ?? false;
    if (matches && !excluded) {
      return unit;
    }
  }
  return "";
}
function formatDomainSpecificState(state, domain) {
  if (domain === "button") {
    return { display: "\u2014", normalized: "default" };
  }
  if (domain === "update") {
    if (state === "off") return { display: "Up to date", normalized: "off" };
    if (state === "on") return { display: "Update", normalized: "on" };
  }
  return null;
}
function formatFallbackState(state) {
  if (state.length > 12) {
    return { display: state.substring(0, 10) + "\u2026", normalized: "default" };
  }
  return { display: capitalizeFirst(state), normalized: state.toLowerCase() };
}
function capitalizeFirst(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
function formatRelativeTime(iso) {
  try {
    const date = new Date(iso);
    const now = /* @__PURE__ */ new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 6e4);
    const diffHours = Math.floor(diffMs / 36e5);
    const diffDays = Math.floor(diffMs / 864e5);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  } catch {
    return "\u2014";
  }
}
function formatLargeNumber(num) {
  if (Math.abs(num) >= 1e9) {
    return (num / 1e9).toFixed(1) + "B";
  }
  if (Math.abs(num) >= 1e6) {
    return (num / 1e6).toFixed(1) + "M";
  }
  if (Math.abs(num) >= 1e3) {
    return (num / 1e3).toFixed(1) + "K";
  }
  return num.toString();
}

// src/card/shared/node-utils.ts
function getNodeType(payload, nodeId) {
  return payload?.node_types?.[nodeId] ?? "unknown";
}
function nodeMacFromId(payload, nodeId) {
  if (!payload?.node_types?.[nodeId]) return null;
  return nodeId;
}
function getNodeModel(payload, nodeId) {
  const details = payload?.device_details?.[nodeId];
  if (!details) return null;
  return details.model_name ?? details.model ?? null;
}
function getNodeEntityId(payload, nodeId) {
  return payload?.node_entities?.[nodeId] ?? payload?.client_entities?.[nodeId] ?? payload?.device_entities?.[nodeId] ?? null;
}
function getNodeIpFromPayload(payload, nodeName) {
  const direct = getDirectNodeIp(payload, nodeName);
  if (direct) {
    return direct;
  }
  return getRelatedNodeIp(payload, nodeName);
}
function getDirectNodeIp(payload, nodeName) {
  return payload?.client_ips?.[nodeName] ?? payload?.device_ips?.[nodeName] ?? null;
}
function getRelatedNodeIp(payload, nodeName) {
  const related = payload?.related_entities?.[nodeName];
  if (!related) {
    return null;
  }
  return related.find((entity) => entity.ip)?.ip ?? null;
}

// src/card/ui/entity-modal.ts
function renderEntityModal(context) {
  const data = buildEntityModalData(context);
  return renderEntityModalMarkup(data, context);
}
function renderEntityItem(entity, theme, displayNodeName) {
  const domainIconMarkup = domainIcon(entity.domain, theme);
  const displayName = getCompactDisplayName(entity, displayNodeName);
  const safeDisplayName = escapeHtml(displayName);
  const safeEntityId = escapeHtml(entity.entity_id);
  const compactEntityId = getCompactEntityId(entity.entity_id);
  const formattedState = formatEntityState({
    state: entity.state,
    domain: entity.domain ?? "",
    entityId: entity.entity_id
  });
  const stateClass = getStateBadgeClass(formattedState.normalized);
  return `
    <div class="entity-modal__entity-item" data-modal-entity-id="${safeEntityId}">
      <span class="entity-modal__domain-icon">${domainIconMarkup}</span>
      <div class="entity-modal__entity-info">
        <span class="entity-modal__entity-name" title="${safeDisplayName}">${safeDisplayName}</span>
        <span class="entity-modal__entity-id" title="${safeEntityId}">${escapeHtml(compactEntityId)}</span>
      </div>
      <div class="entity-modal__entity-state">
        <span class="entity-modal__state-badge ${stateClass}">${escapeHtml(formattedState.display)}</span>
        <span class="entity-modal__arrow">\u203A</span>
      </div>
    </div>
  `;
}
function getCompactDisplayName(entity, nodeName) {
  const fullName = entity.friendly_name ?? entity.entity_id;
  const lowerName = fullName.toLowerCase();
  const lowerNodeName = nodeName.toLowerCase();
  if (lowerName.startsWith(lowerNodeName + " ")) {
    const stripped = fullName.substring(nodeName.length + 1).trim();
    if (stripped.length > 0) {
      return capitalizeFirst(stripped);
    }
  }
  const normalizedNode = nodeName.replace(/[\s_-]+/g, " ").toLowerCase();
  const normalizedFull = fullName.replace(/[\s_-]+/g, " ").toLowerCase();
  if (normalizedFull.startsWith(normalizedNode + " ")) {
    const prefixLen = normalizedNode.length + 1;
    const stripped = fullName.replace(/[\s_-]+/g, " ").substring(prefixLen).trim();
    if (stripped.length > 0) {
      return capitalizeFirst(stripped);
    }
  }
  return fullName;
}
function getCompactEntityId(entityId) {
  const parts = entityId.split(".");
  if (parts.length !== 2) return entityId;
  const domain = parts[0];
  const objectId = parts[1];
  const domainAbbr = {
    sensor: "sensor",
    binary_sensor: "binary",
    device_tracker: "tracker",
    switch: "switch",
    button: "button",
    update: "update",
    number: "number",
    select: "select"
  };
  const abbr = domainAbbr[domain] ?? domain;
  return `${abbr}.${objectId}`;
}
function getStateBadgeClass(state) {
  if (state === "home" || state === "on" || state === "connected") {
    return "entity-modal__state-badge--on";
  }
  if (state === "not_home" || state === "off" || state === "disconnected") {
    return "entity-modal__state-badge--off";
  }
  return "entity-modal__state-badge--default";
}
function lookupNodeIdentity(context) {
  const nodeId = context.nodeId;
  return {
    displayName: context.payload?.node_names?.[nodeId] ?? nodeId,
    mac: nodeMacFromId(context.payload, nodeId) ?? void 0,
    // node ids are MACs
    model: getNodeModel(context.payload, nodeId) ?? void 0
  };
}
function lookupNodeState(context) {
  const nodeId = context.nodeId;
  return {
    nodeType: getNodeType(context.payload, nodeId),
    status: context.payload?.node_status?.[nodeId],
    relatedEntities: context.payload?.related_entities?.[nodeId] ?? []
  };
}
function buildEntityModalData(context) {
  const { displayName, mac, model } = lookupNodeIdentity(context);
  const { nodeType, status, relatedEntities } = lookupNodeState(context);
  return {
    safeName: escapeHtml(displayName),
    nodeType,
    status,
    relatedEntities,
    typeIcon: context.getNodeTypeIcon(nodeType),
    infoRows: buildEntityInfoRows({ mac, model, status, nodeType, relatedEntities, context }),
    entityItems: relatedEntities.map((entity) => renderEntityItem(entity, context.theme, displayName)).join(""),
    theme: context.theme
  };
}
function renderEntityModalMarkup(data, context) {
  return `
    <div class="entity-modal-overlay" data-modal-overlay data-theme="${escapeHtml(data.theme)}">
      <div class="entity-modal">
        <div class="entity-modal__header">
          <div class="entity-modal__title">
            <span>${data.typeIcon}</span>
            <span>${data.safeName}</span>
          </div>
          <button type="button" class="entity-modal__close" data-action="close-modal">&times;</button>
        </div>
        <div class="entity-modal__body">
          <div class="entity-modal__section">
            <div class="entity-modal__section-title">${context.localize("entity_modal.device_info")}</div>
            <div class="entity-modal__info-grid">
              ${data.infoRows.join("")}
            </div>
          </div>
          ${renderRelatedEntitiesSection(data.relatedEntities, data.entityItems, context)}
        </div>
      </div>
    </div>
  `;
}
function buildEntityInfoRows(input) {
  const { mac, model, status, nodeType, relatedEntities, context } = input;
  const infoRows = [];
  pushIf(infoRows, renderModelRow(model, context));
  pushIf(infoRows, renderMacRow(mac, context));
  pushIf(infoRows, renderIpRow(relatedEntities, context));
  pushIf(infoRows, renderStatusRow(status, context));
  pushIf(infoRows, renderLastChangedRow(status, context));
  infoRows.push(renderDeviceTypeRow(nodeType, context));
  return infoRows;
}
function renderModelRow(model, context) {
  if (!model) {
    return null;
  }
  return `
    <div class="entity-modal__info-row">
      <span class="entity-modal__info-label">${context.localize("entity_modal.model")}</span>
      <span class="entity-modal__info-value">${escapeHtml(model)}</span>
    </div>
  `;
}
function renderMacRow(mac, context) {
  if (!mac) {
    return null;
  }
  return `
    <div class="entity-modal__info-row">
      <span class="entity-modal__info-label">${context.localize("entity_modal.mac")}</span>
      <span class="entity-modal__info-value">${escapeHtml(mac)}</span>
    </div>
  `;
}
function renderIpRow(relatedEntities, context) {
  const ipEntity = relatedEntities.find((entity) => entity.ip);
  if (!ipEntity?.ip) {
    return null;
  }
  return `
    <div class="entity-modal__info-row">
      <span class="entity-modal__info-label">${context.localize("entity_modal.ip")}</span>
      <span class="entity-modal__info-value">${escapeHtml(ipEntity.ip)}</span>
    </div>
  `;
}
function renderStatusRow(status, context) {
  if (!status?.state) {
    return null;
  }
  return `
    <div class="entity-modal__info-row">
      <span class="entity-modal__info-label">${context.localize("entity_modal.status")}</span>
      <span class="entity-modal__info-value">${getStatusLabel(status.state, context)}</span>
    </div>
  `;
}
function renderLastChangedRow(status, context) {
  if (!status?.last_changed) {
    return null;
  }
  return `
    <div class="entity-modal__info-row">
      <span class="entity-modal__info-label">${context.localize("entity_modal.last_changed")}</span>
      <span class="entity-modal__info-value">${context.formatLastChanged(status.last_changed)}</span>
    </div>
  `;
}
function renderDeviceTypeRow(nodeType, context) {
  return `
    <div class="entity-modal__info-row">
      <span class="entity-modal__info-label">${context.localize("entity_modal.device_type")}</span>
      <span class="entity-modal__info-value">${escapeHtml(nodeType)}</span>
    </div>
  `;
}
function getStatusLabel(state, context) {
  if (state === "online") {
    return context.localize("entity_modal.status_online");
  }
  if (state === "offline") {
    return context.localize("entity_modal.status_offline");
  }
  return context.localize("entity_modal.status_unknown");
}
function renderRelatedEntitiesSection(relatedEntities, entityItems, context) {
  if (!relatedEntities.length) {
    return `
      <div class="entity-modal__section">
        <div class="entity-modal__section-title">${context.localize("entity_modal.related_entities")}</div>
        <div class="panel-empty__text">${context.localize("entity_modal.no_entities")}</div>
      </div>
    `;
  }
  return `
    <div class="entity-modal__section">
      <div class="entity-modal__section-title">${context.localize("entity_modal.related_entities_count", { count: relatedEntities.length })}</div>
      <div class="entity-modal__entity-list">
        ${entityItems}
      </div>
    </div>
  `;
}
function pushIf(items, value) {
  if (value) {
    items.push(value);
  }
}

// src/card/shared/overlay.ts
function bindEscapeToClose(onClose) {
  const handleKeydown = (event) => {
    if (event.key === "Escape") {
      onClose();
    }
  };
  document.addEventListener("keydown", handleKeydown);
  return () => document.removeEventListener("keydown", handleKeydown);
}

// src/card/interaction/entity-modal-state.ts
function createEntityModalController() {
  return {};
}
function openEntityModal(params) {
  closeEntityModal(params.controller);
  const modalHtml = renderEntityModal({
    nodeId: params.nodeId,
    payload: params.payload,
    theme: params.theme,
    getNodeTypeIcon: params.getNodeTypeIcon,
    formatLastChanged: params.formatLastChanged,
    localize: params.localize
  });
  const container = document.createElement("div");
  container.innerHTML = modalHtml;
  const overlay = container.firstElementChild;
  if (!overlay) {
    return;
  }
  document.body.appendChild(overlay);
  params.controller.overlay = overlay;
  params.controller.unbindEscape = bindEscapeToClose(() => closeEntityModal(params.controller));
  wireEntityModalEvents(overlay, () => closeEntityModal(params.controller), params.onEntityDetails);
}
function closeEntityModal(controller) {
  controller.unbindEscape?.();
  controller.unbindEscape = void 0;
  if (controller.overlay) {
    controller.overlay.remove();
    controller.overlay = void 0;
  }
}
function wireEntityModalEvents(overlay, onClose, onEntityDetails) {
  overlay.addEventListener("click", (event) => {
    const target = event.target;
    if (target.hasAttribute("data-modal-overlay")) {
      onClose();
      return;
    }
    const closeButton = target.closest('[data-action="close-modal"]');
    if (closeButton) {
      onClose();
      return;
    }
    const entityItem = target.closest("[data-modal-entity-id]");
    if (entityItem) {
      event.preventDefault();
      event.stopPropagation();
      const entityId = entityItem.getAttribute("data-modal-entity-id");
      if (entityId) {
        onEntityDetails(entityId);
      }
    }
  });
}

// src/card/shared/port-label.ts
var PORT_LABEL_SEPARATOR = " <-> ";
function extractPortInfo(label, isLeft) {
  if (!label) return null;
  const parts = label.split(PORT_LABEL_SEPARATOR);
  if (parts.length === 2) {
    const side = isLeft ? parts[0] : parts[1];
    const portMatch2 = side.match(/Port\s*\d+/i);
    return portMatch2 ? portMatch2[0] : null;
  }
  if (label.match(/^Port\s*\d+$/i)) {
    return label;
  }
  const portMatch = label.match(/Port\s*\d+/i);
  return portMatch ? portMatch[0] : label;
}
function extractPortNumber(label, isLeft) {
  if (!label) return null;
  const parts = label.split(PORT_LABEL_SEPARATOR);
  let side = label;
  if (parts.length === 2) {
    side = isLeft ? parts[0] : parts[1];
  }
  const match = side.match(/Port\s*(\d+)/i);
  return match ? parseInt(match[1], 10) : null;
}
function portSortNumber(portInfo) {
  if (!portInfo) return 999;
  const match = portInfo.match(/\d+/);
  return match ? parseInt(match[0], 10) : 999;
}

// src/card/ui/port-modal.ts
function createPortModalController() {
  return { overlay: null, state: null };
}
function openPortModal(params) {
  const { controller, nodeId, payload, theme, getNodeTypeIcon, localize, onClose, onDeviceClick } = params;
  if (!payload) return;
  const nodeType = payload.node_types?.[nodeId] ?? "unknown";
  const ports = extractPortsForDevice(nodeId, payload);
  if (ports.length === 0) {
    return;
  }
  controller.state = { nodeId, nodeType, ports };
  const overlay = document.createElement("div");
  overlay.className = "port-modal-overlay";
  overlay.dataset.theme = theme;
  overlay.innerHTML = renderPortModal(controller.state, payload, theme, getNodeTypeIcon, localize);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closePortModal(controller);
      onClose();
    }
  });
  const closeBtn = overlay.querySelector(".port-modal__close");
  closeBtn?.addEventListener("click", () => {
    closePortModal(controller);
    onClose();
  });
  const deviceLinks = overlay.querySelectorAll("[data-device-name]");
  deviceLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const deviceName = link.dataset.deviceName;
      if (deviceName) {
        closePortModal(controller);
        onDeviceClick(deviceName);
      }
    });
  });
  document.body.appendChild(overlay);
  controller.overlay = overlay;
  controller.unbindEscape = bindEscapeToClose(() => {
    closePortModal(controller);
    onClose();
  });
}
function closePortModal(controller) {
  controller.unbindEscape?.();
  controller.unbindEscape = void 0;
  if (controller.overlay) {
    controller.overlay.remove();
    controller.overlay = null;
  }
  controller.state = null;
}
function buildConnectionMap(nodeId, payload) {
  const edges = payload.edges ?? [];
  const nodeTypes = payload.node_types ?? {};
  const connectedEdges = edges.filter((e) => e.left === nodeId || e.right === nodeId);
  const connectionMap = /* @__PURE__ */ new Map();
  for (const edge of connectedEdges) {
    const isLeft = edge.left === nodeId;
    const connectedDevice = isLeft ? edge.right : edge.left;
    const connectedDeviceType = nodeTypes[connectedDevice] ?? "unknown";
    const portNum = extractPortNumber(edge.label, isLeft);
    if (portNum !== null) {
      connectionMap.set(portNum, {
        device: connectedDevice,
        type: connectedDeviceType,
        poe: edge.poe ?? false,
        speed: edge.speed ?? null
      });
    }
  }
  return connectionMap;
}
function extractPortsForDevice(nodeId, payload) {
  const devicePorts = payload.device_ports?.[nodeId] ?? [];
  const connectionMap = buildConnectionMap(nodeId, payload);
  if (devicePorts.length > 0) {
    return devicePorts.map((dp) => {
      const connection = connectionMap.get(dp.port);
      return {
        port: dp.port,
        connectedDevice: connection?.device ?? null,
        connectedDeviceType: connection?.type ?? null,
        poe: dp.poe_enabled,
        poeActive: dp.poe_active,
        poePower: dp.poe_power,
        speed: connection?.speed ?? dp.speed
      };
    });
  }
  return Array.from(connectionMap.entries()).map(([portNum, conn]) => ({
    port: portNum,
    connectedDevice: conn.device,
    connectedDeviceType: conn.type,
    poe: conn.poe,
    poeActive: conn.poe,
    poePower: null,
    speed: conn.speed
  })).sort((a, b) => a.port - b.port);
}
function renderPortModal(state, payload, theme, getNodeTypeIcon, localize) {
  const { nodeId, nodeType, ports } = state;
  const displayName = payload?.node_names?.[nodeId] ?? nodeId;
  const nodeIcon = getNodeTypeIcon(nodeType);
  const portRows = ports.map((port) => renderPortRow(port, payload, getNodeTypeIcon, localize)).join("");
  return `
    <div class="port-modal">
      <div class="port-modal__header">
        <div class="port-modal__title">
          <span class="port-modal__icon">${nodeIcon}</span>
          <span>${escapeHtml(displayName)}</span>
        </div>
        <button type="button" class="port-modal__close">&times;</button>
      </div>
      <div class="port-modal__subtitle">${localize("port_modal.title")}</div>
      <div class="port-modal__body">
        <div class="port-list">
          ${portRows || `<div class="port-modal__empty">${localize("port_modal.no_ports")}</div>`}
        </div>
      </div>
    </div>
  `;
}
function resolveConnectedDeviceName(device, payload) {
  return payload?.node_names?.[device] ?? device;
}
function renderPoeBadge(port, localize) {
  if (port.poeActive && port.poePower !== null && port.poePower > 0) {
    return `<span class="badge badge--poe">${formatPower(port.poePower)}</span>`;
  }
  if (port.poe) {
    return `<span class="badge badge--poe-inactive">${localize("panel.badge.poe")}</span>`;
  }
  return "";
}
function renderPortRow(port, payload, getNodeTypeIcon, localize) {
  const deviceIcon = port.connectedDeviceType ? getNodeTypeIcon(port.connectedDeviceType) : "";
  const isConnected = port.connectedDevice !== null;
  const deviceName = isConnected ? resolveConnectedDeviceName(port.connectedDevice, payload) : "";
  const poeBadge = renderPoeBadge(port, localize);
  return `
    <div class="port-row ${isConnected ? "port-row--connected" : "port-row--empty"}">
      <span class="port-row__number">${localize("port_modal.port", { port: port.port })}</span>
      <div class="port-row__device">
        ${isConnected ? `
              <span class="port-row__device-icon">${deviceIcon}</span>
              <a href="#" class="port-row__device-name" data-device-name="${escapeHtml(port.connectedDevice)}">${escapeHtml(deviceName)}</a>
            ` : `<span class="port-row__empty">${localize("port_modal.empty")}</span>`}
      </div>
      <span class="port-row__badges">
        ${poeBadge}
        ${port.speed ? `<span class="badge badge--speed">${formatSpeed2(port.speed)}</span>` : ""}
      </span>
    </div>
  `;
}
function formatSpeed2(speed) {
  if (speed >= 1e3) {
    return `${speed / 1e3}G`;
  }
  return `${speed}M`;
}
function formatPower(watts) {
  if (watts < 1) {
    return `${(watts * 1e3).toFixed(0)}mW`;
  }
  return `${watts.toFixed(1)}W`;
}

// src/card/interaction/filter-state.ts
var CLIENT_SUBTYPES = [
  "client",
  "camera",
  "tv",
  "phone",
  "printer",
  "nas",
  "speaker",
  "game_console",
  "iot",
  "client_cluster"
];
function createFilterState() {
  return {
    gateway: true,
    switch: true,
    ap: true,
    client: true,
    other: true
  };
}
function toggleFilter(state, type) {
  return {
    ...state,
    [type]: !state[type]
  };
}
function enableFilter(state, type) {
  if (state[type]) {
    return state;
  }
  return {
    ...state,
    [type]: true
  };
}
function normalizeDeviceType(type) {
  if (type === "gateway" || type === "switch" || type === "ap") {
    return type;
  }
  if (CLIENT_SUBTYPES.includes(type)) {
    return "client";
  }
  return "other";
}

// src/card/ui/panel.ts
function renderPanelContent(context, helpers) {
  if (!context.selectedNode) {
    return renderMapOverview(context, helpers);
  }
  return renderNodePanel(context, context.selectedNode, helpers);
}
function renderMapOverview(context, helpers) {
  if (!context.payload) {
    return `
      <div class="panel-empty">
        <div class="panel-empty__icon">${helpers.getIcon("network")}</div>
        <div class="panel-empty__text">${helpers.localize("panel.loading")}</div>
      </div>
    `;
  }
  const nodeTypes = context.payload.node_types ?? {};
  const nodes = onlyVisible(Object.keys(nodeTypes), context.visibleNodes);
  const nodeStatus = visibleStatus(context.payload.node_status ?? {}, context.visibleNodes);
  const deviceCounts = countDevicesByType(nodes, nodeTypes);
  const statusCounts = countNodeStatus(nodeStatus);
  return `
    <div class="panel-header">
      <div class="panel-header__title">${helpers.localize("panel.overview")}</div>
    </div>
    ${renderNodeCount(nodes.length, helpers)}
    ${renderOverviewStatusSection(statusCounts, helpers)}
    ${renderOverviewDeviceBreakdown(deviceCounts, helpers)}
    <div class="panel-hint">
      <span class="panel-hint__icon">${helpers.getIcon("hint")}</span>
      ${helpers.localize("panel.hint")}
    </div>
  `;
}
function renderNodePanel(context, name, helpers) {
  const safeName = helpers.escapeHtml(getDisplayName(context.payload, name));
  if (!context.payload) {
    return `
      <div class="panel-header">
        <button type="button" class="panel-header__back" data-action="back">\u2190</button>
        <div class="panel-header__title">${safeName}</div>
      </div>
      <div class="panel-empty">
        <div class="panel-empty__text">${helpers.localize("panel.no_data")}</div>
      </div>
    `;
  }
  const nodeType = context.payload.node_types?.[name] ?? "unknown";
  const typeIcon = helpers.getNodeTypeIcon(nodeType);
  const status = context.payload.node_status?.[name];
  const statusBadge = status ? helpers.getStatusBadgeHtml(status.state) : "";
  return `
    <div class="panel-header">
      <button type="button" class="panel-header__back" data-action="back">\u2190</button>
      <div class="panel-header__info">
        <div class="panel-header__title-row">
          <span class="panel-header__title">${safeName}</span>
          ${statusBadge}
        </div>
        <div class="panel-header__badge">${typeIcon} ${helpers.escapeHtml(nodeType)}</div>
      </div>
    </div>
    <div class="panel-tabs">
      <button type="button" class="panel-tab ${context.activeTab === "overview" ? "panel-tab--active" : ""}" data-tab="overview">${helpers.localize("panel.tabs.overview")}</button>
      <button type="button" class="panel-tab ${context.activeTab === "stats" ? "panel-tab--active" : ""}" data-tab="stats">${helpers.localize("panel.tabs.stats")}</button>
      <button type="button" class="panel-tab ${context.activeTab === "actions" ? "panel-tab--active" : ""}" data-tab="actions">${helpers.localize("panel.tabs.actions")}</button>
    </div>
    <div class="panel-tab-content">
      ${renderTabContent(context, name, helpers)}
    </div>
  `;
}
function renderTabContent(context, name, helpers) {
  switch (context.activeTab) {
    case "overview":
      return renderOverviewTab(context, name, helpers);
    case "stats":
      return renderStatsTab(context, name, helpers);
    case "actions":
      return renderActionsTab(context, name, helpers);
    default:
      return "";
  }
}
function renderOverviewTab(context, name, helpers) {
  const edges = context.payload?.edges ?? [];
  const neighbors = edges.filter((edge) => edge.left === name || edge.right === name).map((edge) => {
    const isLeft = edge.left === name;
    const neighborName = isLeft ? edge.right : edge.left;
    const portInfo = extractPortInfo(edge.label, isLeft);
    return {
      name: neighborName,
      label: portInfo,
      portNumber: portSortNumber(portInfo),
      wireless: edge.wireless,
      poe: edge.poe
    };
  });
  const uniqueNeighbors = Array.from(
    new Map(neighbors.map((n) => [n.name, n])).values()
  );
  const sortedNeighbors = sortNeighborsByPort(uniqueNeighbors);
  const nodeNames = context.payload?.node_names ?? {};
  const neighborList = sortedNeighbors.length ? sortedNeighbors.map((n) => renderNeighborItem(n, nodeNames, helpers)).join("") : `<div class="panel-empty__text">${helpers.localize("panel.no_connections")}</div>`;
  const relatedEntitiesSection = renderRelatedEntitiesSection2(context, name, helpers);
  const vlanSection = renderVlanSection(context, name, helpers);
  const vpnSection = renderVpnTunnelsSection(context, name, helpers);
  return `
    ${vlanSection}
    ${vpnSection}
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.connected_devices")}</div>
      <div class="neighbor-list neighbor-list--compact">${neighborList}</div>
    </div>
    ${relatedEntitiesSection}
  `;
}
function sortNeighborsByPort(neighbors) {
  return [...neighbors].sort((a, b) => {
    if (a.wireless && !b.wireless) return 1;
    if (!a.wireless && b.wireless) return -1;
    return (a.portNumber ?? 999) - (b.portNumber ?? 999);
  });
}
function renderNeighborItem(n, nodeNames, helpers) {
  const badges = [];
  if (n.label) badges.push(`<span class="badge badge--port">${helpers.escapeHtml(n.label)}</span>`);
  if (n.poe)
    badges.push(`<span class="badge badge--poe">${helpers.localize("panel.badge.poe")}</span>`);
  if (n.wireless)
    badges.push(
      `<span class="badge badge--wireless">${helpers.localize("panel.badge.wifi")}</span>`
    );
  const displayName = nodeNames[n.name] ?? n.name;
  const safeDisplayName = helpers.escapeHtml(displayName);
  const safeId = helpers.escapeHtml(n.name);
  return `
    <div class="neighbor-item neighbor-item--compact">
      <a href="#" class="neighbor-item__name neighbor-item__name--link" data-navigate-device="${safeId}">${safeDisplayName}</a>
      <span class="neighbor-item__badges">${badges.join("")}</span>
    </div>
  `;
}
function renderVlanSection(context, name, helpers) {
  const vlanInfo = getNodeVlanInfo(name, context.payload);
  if (!vlanInfo) {
    return "";
  }
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.network")}</div>
      <div class="stats-list">
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.vlan")}</span>
          <span class="stats-row__value">${helpers.escapeHtml(vlanInfo.name)}</span>
        </div>
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.vlan_id")}</span>
          <span class="stats-row__value">${vlanInfo.id}</span>
        </div>
      </div>
    </div>
  `;
}
function renderVpnTunnelsSection(context, name, helpers) {
  const nodeType = context.payload?.node_types?.[name];
  if (nodeType !== "gateway") return "";
  const tunnels = getNodeVpnTunnels(name, context.payload);
  if (tunnels.length === 0) return "";
  const tunnelRows = tunnels.map((t) => {
    const statusClass = t.up ? "badge--online" : "badge--offline";
    const statusLabel = t.up ? helpers.localize("panel.vpn.status_up") : helpers.localize("panel.vpn.status_down");
    const safeName = helpers.escapeHtml(t.name);
    const safeType = helpers.escapeHtml(t.vpn_type);
    const subnets = t.remote_subnets.map((s) => helpers.escapeHtml(s)).join(", ");
    const ifnameRow = t.ifname ? `<div class="stats-row"><span class="stats-row__label">${helpers.localize("panel.vpn.interface")}</span><span class="stats-row__value"><code>${helpers.escapeHtml(t.ifname)}</code></span></div>` : "";
    const subnetsRow = subnets ? `<div class="stats-row"><span class="stats-row__label">${helpers.localize("panel.vpn.remote_subnets")}</span><span class="stats-row__value">${subnets}</span></div>` : "";
    return `
        <div class="vpn-tunnel">
          <div class="stats-row">
            <span class="stats-row__label">${safeName}</span>
            <span class="badge ${statusClass}">${statusLabel}</span>
          </div>
          <div class="stats-row">
            <span class="stats-row__label">${helpers.localize("panel.vpn.type")}</span>
            <span class="stats-row__value">${safeType}</span>
          </div>
          ${ifnameRow}
          ${subnetsRow}
        </div>
      `;
  }).join("");
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.vpn_tunnels")}</div>
      <div class="stats-list">${tunnelRows}</div>
    </div>
  `;
}
function getNodeVpnTunnels(name, payload) {
  if (!payload?.vpn_tunnels) return [];
  const mac = name.toLowerCase();
  return payload.vpn_tunnels.filter((t) => !t.gateway_mac || t.gateway_mac.toLowerCase() === mac);
}
function renderRelatedEntitiesSection2(context, name, helpers) {
  const relatedEntities = context.payload?.related_entities?.[name] ?? [];
  if (relatedEntities.length === 0) {
    return "";
  }
  const entityItems = relatedEntities.map((entity) => {
    const icon = helpers.getDomainIcon(entity.domain);
    const displayName = entity.friendly_name ?? entity.entity_id;
    const stateClass = getEntityStateClass(entity.state);
    const stateLabel = normalizeStateLabel(
      entity.state,
      entity.domain,
      entity.entity_id,
      helpers.localize
    );
    const safeDisplayName = helpers.escapeHtml(displayName);
    const safeEntityId = helpers.escapeHtml(entity.entity_id);
    return `
        <div class="entity-item" data-entity-id="${safeEntityId}">
          <span class="entity-item__icon">${icon}</span>
          <div class="entity-item__info">
            <span class="entity-item__name" title="${safeDisplayName}">${safeDisplayName}</span>
            <span class="entity-item__id" title="${safeEntityId}">${safeEntityId}</span>
          </div>
          <span class="entity-item__state ${stateClass}" title="${helpers.escapeHtml(entity.state ?? "")}">${helpers.escapeHtml(stateLabel)}</span>
        </div>
      `;
  }).join("");
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.entities")}</div>
      <div class="entity-list">${entityItems}</div>
    </div>
  `;
}
function normalizeStateLabel(state, domain, entityId, localize) {
  if (!state) return localize("panel.status.unknown");
  const trackerLabel = formatDeviceTrackerState(state, domain, localize);
  if (trackerLabel) return trackerLabel;
  return formatEntityState({ state, domain, entityId }).display;
}
function formatDeviceTrackerState(state, domain, localize) {
  if (domain !== "device_tracker") return null;
  const lower = state.toLowerCase();
  if (lower === "home" || lower === "connected") return localize("panel.status.online");
  if (lower === "not_home" || lower === "disconnected") return localize("panel.status.offline");
  return null;
}
function getEntityStateClass(state) {
  if (!state) return "entity-item__state--unknown";
  const onStates = ["on", "home", "connected", "online", "true"];
  const offStates = ["off", "not_home", "disconnected", "offline", "false", "unavailable"];
  if (onStates.includes(state.toLowerCase())) return "entity-item__state--on";
  if (offStates.includes(state.toLowerCase())) return "entity-item__state--off";
  return "entity-item__state--neutral";
}
function renderStatsTab(context, name, helpers) {
  const data = getStatsTabData(context, name);
  return `
    ${renderStatsLiveStatus(data.status, helpers)}
    ${renderStatsConnectionSection(data.nodeEdges, data.nodeType, data.apWirelessClients, helpers)}
    ${renderStatsWirelessSection(data.wirelessConnection, helpers)}
    ${renderStatsNetworkInfo(data.vlanInfo, helpers)}
    ${renderStatsDeviceInfo(data.mac, data.ip, data.model, helpers)}
  `;
}
function renderStatsLiveStatus(status, helpers) {
  if (!status) {
    return "";
  }
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.status.live")}</div>
      <div class="stats-list">
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.status.status")}</span>
          <span class="stats-row__value">${helpers.getStatusBadgeHtml(status.state)}</span>
        </div>
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.status.last_changed")}</span>
          <span class="stats-row__value">${helpers.formatLastChanged(status.last_changed)}</span>
        </div>
      </div>
    </div>
  `;
}
function renderStatsConnectionSection(nodeEdges, nodeType, apWirelessClients, helpers) {
  const wiredCount = nodeEdges.filter((e) => !e.wireless).length;
  const poeCount = nodeEdges.filter((e) => e.poe).length;
  const poeRow = poeCount > 0 ? `<div class="stats-row"><span class="stats-row__label">${helpers.localize("panel.stats.connection_poe")}</span><span class="stats-row__value">${poeCount}</span></div>` : "";
  const isAp = nodeType === "ap" || nodeType === "access_point";
  const wirelessClientsRow = isAp && apWirelessClients !== void 0 ? `<div class="stats-row"><span class="stats-row__label">${helpers.localize("panel.stats.wireless_clients")}</span><span class="stats-row__value">${apWirelessClients}</span></div>` : "";
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.stats.connection")}</div>
      <div class="stats-list">
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.stats.total_connections")}</span>
          <span class="stats-row__value">${nodeEdges.length}</span>
        </div>
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.stats.wired")}</span>
          <span class="stats-row__value">${wiredCount}</span>
        </div>
        ${poeRow}
        ${wirelessClientsRow}
      </div>
    </div>
  `;
}
var SIGNAL_QUALITIES = ["excellent", "good", "fair", "poor"];
function renderStatsWirelessSection(connection, helpers) {
  if (!connection) {
    return "";
  }
  const rows = [
    renderStatsRow("panel.stats.signal", formatSignal(connection, helpers), helpers),
    renderStatsRow("panel.stats.noise", withUnit(connection.noise_dbm, " dBm"), helpers),
    renderStatsRow("panel.stats.tx_rate", withUnit(connection.tx_rate_mbps, " Mbps"), helpers),
    renderStatsRow("panel.stats.rx_rate", withUnit(connection.rx_rate_mbps, " Mbps"), helpers),
    renderStatsRow("panel.stats.satisfaction", withUnit(connection.satisfaction, "%"), helpers)
  ].join("");
  if (!rows) {
    return "";
  }
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.stats.wireless_signal")}</div>
      <div class="stats-list">${rows}</div>
    </div>
  `;
}
function renderStatsRow(labelKey, valueHtml, helpers) {
  if (valueHtml === null) {
    return "";
  }
  return `<div class="stats-row"><span class="stats-row__label">${helpers.localize(labelKey)}</span><span class="stats-row__value">${valueHtml}</span></div>`;
}
function withUnit(value, unit) {
  return value === null || value === void 0 ? null : `${value}${unit}`;
}
function formatSignal(connection, helpers) {
  const signal = withUnit(connection.signal_dbm, " dBm");
  if (signal === null) {
    return null;
  }
  const quality = SIGNAL_QUALITIES.find((value) => value === connection.quality);
  if (!quality) {
    return signal;
  }
  const label = helpers.escapeHtml(helpers.localize(`panel.stats.signal_quality.${quality}`));
  return `${signal} <span class="signal-quality signal-quality--${quality}">${label}</span>`;
}
function findWirelessConnection(nodeEdges, nodeType) {
  if (!nodeType || !isClientType(nodeType)) {
    return void 0;
  }
  return nodeEdges.find((edge) => edge.wireless && edge.connection)?.connection ?? void 0;
}
function renderStatsNetworkInfo(vlanInfo, helpers) {
  if (!vlanInfo) {
    return "";
  }
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.network_info")}</div>
      <div class="stats-list">
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.network")}</span>
          <span class="stats-row__value">${helpers.escapeHtml(vlanInfo.name)}</span>
        </div>
        <div class="stats-row">
          <span class="stats-row__label">${helpers.localize("panel.vlan_id")}</span>
          <span class="stats-row__value">${vlanInfo.id}</span>
        </div>
      </div>
    </div>
  `;
}
function renderStatsDeviceInfo(mac, ip, model, helpers) {
  if (!mac && !ip && !model) {
    return "";
  }
  const modelRow = model ? `
      <div class="info-row">
        <span class="info-row__label">${helpers.localize("panel.stats.model")}</span>
        <span class="info-row__value">${helpers.escapeHtml(model)}</span>
      </div>
    ` : "";
  const macRow = mac ? `
      <div class="info-row">
        <span class="info-row__label">${helpers.localize("panel.stats.mac")}</span>
        <code class="info-row__value">${helpers.escapeHtml(mac)}</code>
      </div>
    ` : "";
  const ipRow = ip ? `
      <div class="info-row">
        <span class="info-row__label">${helpers.localize("panel.stats.ip")}</span>
        <code class="info-row__value">${helpers.escapeHtml(ip)}</code>
      </div>
    ` : "";
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.device_info")}</div>
      ${modelRow}
      ${macRow}
      ${ipRow}
    </div>
  `;
}
function renderActionsTab(context, name, helpers) {
  const data = getActionsTabData(context, name, helpers);
  const actionItems = buildActionItems(data, helpers);
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.actions.title")}</div>
      <div class="actions-list">
        ${actionItems.join("")}
      </div>
    </div>
    ${renderEntityIdSection(data, helpers)}
  `;
}
function getStatsTabData(context, name) {
  const edges = context.payload?.edges ?? [];
  const nodeEdges = edges.filter((edge) => edge.left === name || edge.right === name);
  const nodeType = getNodeType(context.payload, name);
  return {
    nodeEdges,
    wirelessConnection: findWirelessConnection(nodeEdges, nodeType),
    mac: nodeMacFromId(context.payload, name),
    // node ids are MACs
    ip: getNodeIpFromPayload(context.payload, name),
    model: getNodeModel(context.payload, name),
    status: context.payload?.node_status?.[name],
    vlanInfo: getNodeVlanInfo(name, context.payload),
    nodeType,
    apWirelessClients: context.payload?.ap_client_counts?.[name]
  };
}
function getActionsTabData(context, name, helpers) {
  const entityId = getNodeEntityId(context.payload, name);
  const mac = nodeMacFromId(context.payload, name);
  const ip = getNodeIpFromPayload(context.payload, name);
  const nodeType = getNodeType(context.payload, name);
  return {
    entityId,
    hasPortInfo: nodeType === "switch" || nodeType === "gateway",
    safeEntityId: entityId ? helpers.escapeHtml(entityId) : "",
    safeMac: mac ? helpers.escapeHtml(mac) : "",
    safeIp: ip ? helpers.escapeHtml(ip) : "",
    safeName: helpers.escapeHtml(name)
    // name is a MAC, used as node identifier
  };
}
function buildActionItems(data, helpers) {
  const items = [];
  pushIf2(items, renderEntityAction(data, helpers));
  pushIf2(items, renderPortsAction(data, helpers));
  pushIf2(items, renderCopyAction("copy_mac", data.safeMac, helpers));
  pushIf2(items, renderCopyAction("copy_ip", data.safeIp, helpers));
  return items;
}
function renderEntityAction(data, helpers) {
  if (!data.entityId) {
    return `<div class="panel-empty__text">${helpers.localize("panel.actions.no_entity")}</div>`;
  }
  return `
    <button type="button" class="action-button" data-entity-id="${data.safeEntityId}">
      <span class="action-button__icon">${helpers.getIcon("action-details")}</span>
      <span class="action-button__text">${helpers.localize("panel.actions.view_entity")}</span>
    </button>
  `;
}
function renderPortsAction(data, helpers) {
  if (!data.hasPortInfo) {
    return null;
  }
  return `
    <button type="button" class="action-button" data-action="view-ports" data-node-name="${data.safeName}">
      <span class="action-button__icon">${helpers.getIcon("action-ports")}</span>
      <span class="action-button__text">${helpers.localize("panel.actions.view_ports")}</span>
    </button>
  `;
}
function renderCopyAction(labelKey, value, helpers) {
  if (!value) {
    return null;
  }
  return `
    <button type="button" class="action-button" data-action="copy" data-copy-value="${value}">
      <span class="action-button__icon">${helpers.getIcon("action-copy")}</span>
      <span class="action-button__text">${helpers.localize(`panel.actions.${labelKey}`)}</span>
    </button>
  `;
}
function renderEntityIdSection(data, helpers) {
  if (!data.entityId) {
    return "";
  }
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.actions.entity")}</div>
      <code class="entity-id">${data.safeEntityId}</code>
    </div>
  `;
}
function pushIf2(items, value) {
  if (value) {
    items.push(value);
  }
}
function getDisplayName(payload, nodeId) {
  return payload?.node_names?.[nodeId] ?? nodeId;
}
function renderNodeCount(nodeCount, helpers) {
  return `
    <div class="panel-stats-compact">
      <span class="panel-stats-compact__value">${nodeCount}</span>
      <span class="panel-stats-compact__label">${helpers.localize("panel.overview.total_nodes")}</span>
    </div>
  `;
}
function renderOverviewStatusSection(counts, helpers) {
  if (!counts.hasStatus) {
    return "";
  }
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.status.live")}</div>
      <div class="device-list">
        <div class="device-row"><span class="status-dot status-dot--online"></span><span class="device-row__label">${helpers.localize("panel.status.online")}</span><span class="device-row__count">${counts.online}</span></div>
        <div class="device-row"><span class="status-dot status-dot--offline"></span><span class="device-row__label">${helpers.localize("panel.status.offline")}</span><span class="device-row__count">${counts.offline}</span></div>
      </div>
    </div>
  `;
}
function renderOverviewDeviceBreakdown(counts, helpers) {
  const items = [
    {
      key: "gateways",
      icon: helpers.getIcon("node-gateway"),
      label: helpers.localize("panel.device_type.gateways")
    },
    {
      key: "switches",
      icon: helpers.getIcon("node-switch"),
      label: helpers.localize("panel.device_type.switches")
    },
    {
      key: "aps",
      icon: helpers.getIcon("node-ap"),
      label: helpers.localize("panel.device_type.access_points")
    },
    {
      key: "clients",
      icon: helpers.getIcon("node-client"),
      label: helpers.localize("panel.device_type.clients")
    },
    {
      key: "other",
      icon: helpers.getIcon("node-other"),
      label: helpers.localize("panel.device_type.other")
    }
  ];
  const rows = items.filter((item) => counts[item.key] > 0).map(
    (item) => `<div class="device-row"><span class="device-row__icon">${item.icon}</span><span class="device-row__label">${item.label}</span><span class="device-row__count">${counts[item.key]}</span></div>`
  ).join("");
  return `
    <div class="panel-section">
      <div class="panel-section__title">${helpers.localize("panel.device_breakdown")}</div>
      <div class="device-list">${rows}</div>
    </div>
  `;
}
function isClientType(type) {
  return CLIENT_SUBTYPES.includes(type);
}
function onlyVisible(nodes, visibleNodes) {
  return visibleNodes ? nodes.filter((node) => visibleNodes.has(node)) : nodes;
}
function visibleStatus(nodeStatus, visibleNodes) {
  if (!visibleNodes) {
    return nodeStatus;
  }
  return Object.fromEntries(Object.entries(nodeStatus).filter(([node]) => visibleNodes.has(node)));
}
function countDevicesByType(nodes, nodeTypes) {
  return {
    gateways: nodes.filter((n) => nodeTypes[n] === "gateway").length,
    switches: nodes.filter((n) => nodeTypes[n] === "switch").length,
    aps: nodes.filter((n) => nodeTypes[n] === "ap").length,
    clients: nodes.filter((n) => isClientType(nodeTypes[n])).length,
    other: nodes.filter(
      (n) => !["gateway", "switch", "ap"].includes(nodeTypes[n]) && !isClientType(nodeTypes[n])
    ).length
  };
}
function countNodeStatus(nodeStatus) {
  const values = Object.values(nodeStatus);
  return {
    online: values.filter((s) => s.state === "online").length,
    offline: values.filter((s) => s.state === "offline").length,
    hasStatus: values.length > 0
  };
}
function getNodeVlanInfo(name, payload) {
  if (!payload?.node_vlans || !payload?.vlan_info) {
    return null;
  }
  const vlanId = payload.node_vlans[name];
  if (vlanId === null || vlanId === void 0) {
    return null;
  }
  return payload.vlan_info[vlanId] ?? null;
}

// src/card/ui/context-menu.ts
function renderContextMenu(options) {
  const data = buildContextMenuData(options);
  const items = buildContextMenuItems(data, options);
  const subtitle = data.model ? escapeHtml(data.model) : escapeHtml(data.nodeType);
  return `
    <div class="context-menu" data-theme="${escapeHtml(options.theme)}" data-context-node="${data.safeName}">
      <div class="context-menu__header">
        <div class="context-menu__title">${data.typeIcon} ${data.safeName}</div>
        <div class="context-menu__type">${subtitle}</div>
      </div>
      ${items.join("")}
    </div>
  `;
}
function parseContextMenuAction(target) {
  const actionButton = target.closest("[data-context-action]");
  if (!actionButton || actionButton.disabled) {
    return null;
  }
  const action = actionButton.getAttribute("data-context-action") ?? "unknown";
  const mac = actionButton.getAttribute("data-mac");
  const ip = actionButton.getAttribute("data-ip");
  return {
    action: isContextMenuAction(action) ? action : "unknown",
    mac,
    ip
  };
}
function isContextMenuAction(action) {
  return action === "details" || action === "copy-mac" || action === "copy-ip" || action === "restart" || action === "view-ports";
}
function buildContextMenuData(options) {
  const nodeId = options.nodeId;
  const displayName = options.payload?.node_names?.[nodeId] ?? nodeId;
  const nodeType = getNodeType2(options.payload, nodeId);
  const mac = getNodeMac(options.payload, nodeId);
  const entityId = getNodeEntityId2(options.payload, nodeId);
  const ip = getNodeIp(options.payload, nodeId);
  const model = getNodeModel2(options.payload, nodeId);
  return {
    safeName: escapeHtml(displayName),
    nodeType,
    typeIcon: options.getNodeTypeIcon(nodeType),
    mac,
    ip,
    model,
    entityId,
    isDevice: normalizeDeviceType(nodeType) !== "client",
    hasPortInfo: nodeType === "switch" || nodeType === "gateway"
  };
}
function buildContextMenuItems(data, options) {
  const items = [];
  pushIf3(items, renderDetailsItem(data, options));
  pushIf3(items, renderCopyMacItem(data, options));
  pushIf3(items, renderCopyIpItem(data, options));
  pushIf3(items, renderPortsItem(data, options));
  if (items.length > 0) {
    items.push('<div class="context-menu__divider"></div>');
  }
  pushIf3(items, renderRestartItem(data, options));
  return items;
}
function renderDetailsItem(data, options) {
  if (!data.entityId) {
    return null;
  }
  return `
    <button type="button" class="context-menu__item" data-context-action="details">
      <span class="context-menu__icon">${options.getIcon("menu-details")}</span>
      <span>${options.localize("context_menu.view_details")}</span>
    </button>
  `;
}
function renderCopyMacItem(data, options) {
  if (!data.mac) {
    return null;
  }
  return `
    <button type="button" class="context-menu__item" data-context-action="copy-mac" data-mac="${escapeHtml(data.mac)}">
      <span class="context-menu__icon">${options.getIcon("menu-copy")}</span>
      <span>${options.localize("context_menu.copy_mac")}</span>
    </button>
  `;
}
function renderCopyIpItem(data, options) {
  if (!data.ip) {
    return null;
  }
  return `
    <button type="button" class="context-menu__item" data-context-action="copy-ip" data-ip="${escapeHtml(data.ip)}">
      <span class="context-menu__icon">${options.getIcon("menu-copy-ip")}</span>
      <span>${options.localize("context_menu.copy_ip")}</span>
    </button>
  `;
}
function renderPortsItem(data, options) {
  if (!data.hasPortInfo) {
    return null;
  }
  return `
    <button type="button" class="context-menu__item" data-context-action="view-ports">
      <span class="context-menu__icon">${options.getIcon("menu-ports")}</span>
      <span>${options.localize("context_menu.view_ports")}</span>
    </button>
  `;
}
function renderRestartItem(data, options) {
  if (!data.isDevice) {
    return null;
  }
  return `
    <button type="button" class="context-menu__item" data-context-action="restart" ${!data.entityId ? "disabled" : ""}>
      <span class="context-menu__icon">${options.getIcon("menu-restart")}</span>
      <span>${options.localize("context_menu.restart")}</span>
    </button>
  `;
}
function pushIf3(items, value) {
  if (value) {
    items.push(value);
  }
}
function getNodeType2(payload, nodeId) {
  return payload?.node_types?.[nodeId] ?? "unknown";
}
function getNodeMac(payload, nodeId) {
  if (!payload?.node_types?.[nodeId]) return null;
  return nodeId;
}
function getNodeEntityId2(payload, nodeId) {
  return payload?.node_entities?.[nodeId] ?? payload?.client_entities?.[nodeId] ?? payload?.device_entities?.[nodeId] ?? null;
}
function getNodeIp(payload, nodeId) {
  return getNodeIpFromPayload(payload, nodeId);
}
function getNodeModel2(payload, nodeId) {
  const details = payload?.device_details?.[nodeId];
  if (!details) return null;
  return details.model_name ?? details.model ?? null;
}

// src/card/data/auth.ts
var MISSING_AUTH_ERROR = "Missing auth token";
async function fetchWithAuth(url, token, signal, parseResponse, hassFetch) {
  if (!token) {
    return { error: MISSING_AUTH_ERROR };
  }
  try {
    const response = await sendAuthenticated(url, token, signal, hassFetch);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return { data: await parseResponse(response) };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return { aborted: true };
    }
    const message = err instanceof Error ? err.message : String(err);
    return { error: message };
  }
}
function sendAuthenticated(url, token, signal, hassFetch) {
  if (hassFetch) {
    return hassFetch(url, { signal });
  }
  return fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    signal
  });
}

// src/card/shared/feedback.ts
var TOAST_STYLES = {
  success: "rgba(34, 197, 94, 0.9)",
  info: "rgba(59, 130, 246, 0.9)",
  error: "rgba(239, 68, 68, 0.9)"
};
function showToast(message, variant) {
  const feedback = document.createElement("div");
  feedback.textContent = message;
  feedback.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: ${TOAST_STYLES[variant]};
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 1002;
    animation: fadeInOut 2s ease forwards;
  `;
  document.body.appendChild(feedback);
  setTimeout(() => feedback.remove(), 2e3);
}

// src/card/data/data.ts
async function loadSvg(fetchWithAuth2, url, signal) {
  return fetchWithAuth2(url, signal, async (response) => {
    const svg3 = await response.text();
    const background = response.headers.get("X-Theme-Background");
    return { svg: svg3, background };
  });
}
async function loadPayload(fetchWithAuth2, url, signal) {
  return fetchWithAuth2(url, signal, (response) => response.json());
}

// src/card/data/websocket.ts
async function subscribeMapUpdates(hass, entryId, onUpdate) {
  if (!hass.connection?.subscribeMessage) {
    return { subscribed: false, reason: "WebSocket not available" };
  }
  try {
    const unsubscribe = await hass.connection.subscribeMessage(
      (msg) => onUpdate(msg.payload),
      { type: "unifi_network_map/subscribe", entry_id: entryId },
      { resubscribe: true }
    );
    return { subscribed: true, unsubscribe };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Subscription failed";
    return { subscribed: false, reason };
  }
}

// src/card/core/state.ts
function normalizeConfig(config) {
  if (config.entry_id) {
    const theme = config.theme ?? "unifi";
    const svgTheme = config.svg_theme ?? "unifi";
    const iconSet = config.icon_set ?? "modern";
    const queryParams = `?theme=${theme}&svg_theme=${svgTheme}&icon_set=${iconSet}`;
    return {
      ...config,
      entry_id: config.entry_id,
      theme,
      svg_theme: svgTheme,
      icon_set: iconSet,
      svg_url: `/api/${DOMAIN}/${config.entry_id}/svg${queryParams}`,
      data_url: `/api/${DOMAIN}/${config.entry_id}/payload`,
      card_height: config.card_height
    };
  }
  return config;
}
function startPolling(currentId, intervalMs, onTick) {
  if (currentId !== void 0) {
    window.clearInterval(currentId);
  }
  return window.setInterval(onTick, intervalMs);
}
function stopPolling(currentId) {
  if (currentId !== void 0) {
    window.clearInterval(currentId);
  }
  return void 0;
}

// src/card/shared/locales/da.ts
var da = {
  "card.controls.reset": "Nulstil",
  "card.controls.reset_view": "Nulstil visning",
  "card.controls.zoom_in": "Zoom ind",
  "card.controls.zoom_out": "Zoom ud",
  "card.error.load_payload": "Kunne ikke indl\xE6se data ({error})",
  "card.error.load_svg": "Kunne ikke indl\xE6se SVG ({error})",
  "card.error.missing_auth": "Manglende godkendelsestoken",
  "card.error.missing_config": "Manglende konfiguration",
  "card.error.missing_entry": "V\xE6lg en UniFi Network Map-instans i kortindstillingerne.",
  "card.error.retry": "Pr\xF8v igen",
  "card.error.unknown": "Ukendt fejl",
  "card.filter.hide": "Skjul {label}",
  "card.filter.show": "Vis {label}",
  "card.loading.aria": "Indl\xE6ser",
  "card.loading.map": "Indl\xE6ser kort...",
  "card.loading.refresh": "Opdaterer data...",
  "card.preview.alt": "UniFi Network Map forh\xE5ndsvisning",
  "card.time.days_ago": "{count}d siden",
  "card.time.hours_ago": "{count}t siden",
  "card.time.just_now": "Lige nu",
  "card.time.minutes_ago": "{count}m siden",
  "card.time.unknown": "Ukendt",
  "context_menu.copy_ip": "Kopier IP-adresse",
  "context_menu.copy_mac": "Kopier MAC-adresse",
  "context_menu.restart": "Genstart enhed",
  "context_menu.view_details": "Vis detaljer",
  "context_menu.view_ports": "Vis porte",
  "editor.card_height": "Korth\xF8jde (valgfrit)",
  "editor.entry_id": "UniFi Network Map-instans",
  "editor.no_entries": "Ingen UniFi Network Map-integrationer fundet. Tilf\xF8j venligst en f\xF8rst.",
  "editor.theme": "Tema",
  "editor.theme.dark": "M\xF8rk",
  "editor.theme.light": "Lys",
  "editor.theme.unifi": "UniFi (standard)",
  "editor.theme.unifi_dark": "UniFi M\xF8rk",
  "editor.ssid_filter": "Vis kun Wi-Fi-netv\xE6rk (valgfrit)",
  "editor.ssid_filter.helper": "SSID-navne adskilt af kommaer, f.eks. MitIoTWiFi. Viser tr\xE5dl\xF8se klienter p\xE5 disse netv\xE6rk. Lad feltet v\xE6re tomt for at vise hele sitet.",
  "editor.vlan_filter": "Vis kun VLAN'er (valgfrit)",
  "editor.vlan_filter.helper": "VLAN-id'er adskilt af kommaer, f.eks. 20, 30. Viser kablede og tr\xE5dl\xF8se klienter p\xE5 disse VLAN'er. Lad feltet v\xE6re tomt for at vise hele sitet.",
  "editor.svg_theme": "Kortfarver",
  "editor.svg_theme.unifi": "UniFi (standard)",
  "editor.svg_theme.unifi_dark": "UniFi M\xF8rk",
  "editor.svg_theme.minimal": "Minimal",
  "editor.svg_theme.minimal_dark": "Minimal M\xF8rk",
  "editor.svg_theme.classic": "Klassisk",
  "editor.svg_theme.classic_dark": "Klassisk M\xF8rk",
  "editor.icon_set": "Ikonstil",
  "editor.icon_set.modern": "Moderne (standard)",
  "editor.icon_set.isometric": "Isometrisk",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Kanal {channel}{suffix}",
  "edge_tooltip.poe": "PoE-drevet",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Kablet",
  "edge_tooltip.wireless": "Tr\xE5dl\xF8s",
  "entity_modal.device_info": "Enhedsoplysninger",
  "entity_modal.device_type": "Enhedstype",
  "entity_modal.ip": "IP-adresse",
  "entity_modal.last_changed": "Sidst \xE6ndret",
  "entity_modal.mac": "MAC-adresse",
  "entity_modal.model": "Model",
  "entity_modal.no_entities": "Ingen Home Assistant-entiteter fundet for denne enhed",
  "entity_modal.related_entities": "Relaterede entiteter",
  "entity_modal.related_entities_count": "Relaterede entiteter ({count})",
  "entity_modal.status": "Status",
  "entity_modal.status_offline": "Offline",
  "entity_modal.status_online": "Online",
  "entity_modal.status_unknown": "Ukendt",
  "panel.actions.copy_ip": "Kopier IP-adresse",
  "panel.actions.copy_mac": "Kopier MAC-adresse",
  "panel.actions.entity": "Entitet",
  "panel.actions.no_entity": "Ingen Home Assistant-entitet tilknyttet",
  "panel.actions.title": "Hurtige handlinger",
  "panel.actions.view_entity": "Vis entitetsdetaljer",
  "panel.actions.view_ports": "Vis portoversigt",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Tilsluttede enheder",
  "panel.device_breakdown": "Enhedsoversigt",
  "panel.device_info": "Enhedsoplysninger",
  "panel.device_type.access_points": "Adgangspunkter",
  "panel.device_type.clients": "Klienter",
  "panel.device_type.gateways": "Gateways",
  "panel.device_type.other": "Andet",
  "panel.device_type.switches": "Switches",
  "panel.entities": "Home Assistant-entiteter",
  "panel.hint": "Klik p\xE5 en node i kortet for at se detaljer",
  "panel.loading": "Indl\xE6ser netv\xE6rksdata...",
  "panel.network": "Netv\xE6rk",
  "panel.network_info": "Netv\xE6rksoplysninger",
  "panel.no_connections": "Ingen forbindelser",
  "panel.no_data": "Ingen data tilg\xE6ngelig",
  "panel.overview": "Netv\xE6rksoversigt",
  "panel.overview.connections": "Forbindelser",
  "panel.overview.total_nodes": "Noder i alt",
  "panel.stats.connection": "Forbindelsesstatistik",
  "panel.stats.connection_poe": "PoE-drevet",
  "panel.stats.ip": "IP-adresse",
  "panel.stats.mac": "MAC-adresse",
  "panel.stats.model": "Model",
  "panel.stats.noise": "St\xF8j",
  "panel.stats.rx_rate": "Modtagehastighed",
  "panel.stats.satisfaction": "Tilfredshed",
  "panel.stats.signal": "Signal",
  "panel.stats.signal_quality.excellent": "Fremragende",
  "panel.stats.signal_quality.fair": "Rimelig",
  "panel.stats.signal_quality.good": "God",
  "panel.stats.signal_quality.poor": "D\xE5rlig",
  "panel.stats.total_connections": "Forbindelser i alt",
  "panel.stats.tx_rate": "Sendehastighed",
  "panel.stats.wired": "Kablet",
  "panel.stats.wireless": "Tr\xE5dl\xF8s",
  "panel.stats.wireless_clients": "Tr\xE5dl\xF8se klienter",
  "panel.stats.wireless_signal": "Tr\xE5dl\xF8st signal",
  "panel.status.last_changed": "Sidst \xE6ndret",
  "panel.status.live": "Live status",
  "panel.status.offline": "Offline",
  "panel.status.online": "Online",
  "panel.status.status": "Status",
  "panel.status.unknown": "Ukendt",
  "panel.tabs.actions": "Handlinger",
  "panel.tabs.overview": "Oversigt",
  "panel.tabs.stats": "Statistik",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN-ID",
  "panel.vpn.interface": "Gr\xE6nseflade",
  "panel.vpn.remote_subnets": "Eksterne subnet",
  "panel.vpn.status_down": "Inaktiv",
  "panel.vpn.status_up": "Aktiv",
  "panel.vpn.type": "Type",
  "panel.vpn_tunnels": "VPN-tunneler",
  "port_modal.empty": "Tom",
  "port_modal.no_ports": "Ingen portoplysninger tilg\xE6ngelige",
  "port_modal.port": "Port {port}",
  "port_modal.title": "Portoversigt",
  "toast.copied": "Kopieret!",
  "toast.copy_ip": "IP-adresse kopieret!",
  "toast.copy_mac": "MAC-adresse kopieret!",
  "toast.no_entity": "Ingen entitet fundet for denne enhed",
  "toast.restart_sent": "Genstartskommando sendt"
};

// src/card/shared/locales/de.ts
var de = {
  "card.controls.reset": "Zur\xFCcksetzen",
  "card.controls.reset_view": "Ansicht zur\xFCcksetzen",
  "card.controls.zoom_in": "Vergr\xF6\xDFern",
  "card.controls.zoom_out": "Verkleinern",
  "card.error.load_payload": "Daten konnten nicht geladen werden ({error})",
  "card.error.load_svg": "SVG konnte nicht geladen werden ({error})",
  "card.error.missing_auth": "Authentifizierungstoken fehlt",
  "card.error.missing_config": "Konfiguration fehlt",
  "card.error.missing_entry": "W\xE4hle in den Karteneinstellungen eine UniFi Network Map-Instanz aus.",
  "card.error.retry": "Erneut versuchen",
  "card.error.unknown": "Unbekannter Fehler",
  "card.filter.hide": "{label} ausblenden",
  "card.filter.show": "{label} anzeigen",
  "card.loading.aria": "Laden",
  "card.loading.map": "Karte wird geladen...",
  "card.loading.refresh": "Daten werden aktualisiert...",
  "card.preview.alt": "UniFi Network Map Vorschau",
  "card.time.days_ago": "vor {count}d",
  "card.time.hours_ago": "vor {count}h",
  "card.time.just_now": "Gerade eben",
  "card.time.minutes_ago": "vor {count}m",
  "card.time.unknown": "Unbekannt",
  "context_menu.copy_ip": "IP-Adresse kopieren",
  "context_menu.copy_mac": "MAC-Adresse kopieren",
  "context_menu.restart": "Ger\xE4t neu starten",
  "context_menu.view_details": "Details anzeigen",
  "context_menu.view_ports": "Ports anzeigen",
  "editor.card_height": "Kartenh\xF6he (optional)",
  "editor.entry_id": "UniFi Network Map-Instanz",
  "editor.no_entries": "Keine UniFi Network Map-Integrationen gefunden. Bitte zuerst eine hinzuf\xFCgen.",
  "editor.theme": "Thema",
  "editor.theme.dark": "Dunkel",
  "editor.theme.light": "Hell",
  "editor.theme.unifi": "UniFi (Standard)",
  "editor.theme.unifi_dark": "UniFi Dunkel",
  "editor.ssid_filter": "Nur WLAN-Netze anzeigen (optional)",
  "editor.ssid_filter.helper": "SSID-Namen durch Kommas getrennt, z. B. MeinIoTWLAN. Zeigt WLAN-Clients in diesen Netzen. Leer lassen, um den ganzen Standort anzuzeigen.",
  "editor.vlan_filter": "Nur VLANs anzeigen (optional)",
  "editor.vlan_filter.helper": "VLAN-IDs durch Kommas getrennt, z. B. 20, 30. Zeigt kabelgebundene und WLAN-Clients in diesen VLANs. Leer lassen, um den ganzen Standort anzuzeigen.",
  "editor.svg_theme": "Kartenfarben",
  "editor.svg_theme.unifi": "UniFi (Standard)",
  "editor.svg_theme.unifi_dark": "UniFi Dunkel",
  "editor.svg_theme.minimal": "Minimal",
  "editor.svg_theme.minimal_dark": "Minimal Dunkel",
  "editor.svg_theme.classic": "Klassisch",
  "editor.svg_theme.classic_dark": "Klassisch Dunkel",
  "editor.icon_set": "Symbol-Stil",
  "editor.icon_set.modern": "Modern (Standard)",
  "editor.icon_set.isometric": "Isometrisch",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Kanal {channel}{suffix}",
  "edge_tooltip.poe": "Per PoE versorgt",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Kabelgebunden",
  "edge_tooltip.wireless": "Drahtlos",
  "entity_modal.device_info": "Ger\xE4teinformationen",
  "entity_modal.device_type": "Ger\xE4tetyp",
  "entity_modal.ip": "IP-Adresse",
  "entity_modal.last_changed": "Zuletzt ge\xE4ndert",
  "entity_modal.mac": "MAC-Adresse",
  "entity_modal.model": "Modell",
  "entity_modal.no_entities": "Keine Home-Assistant-Entit\xE4ten f\xFCr dieses Ger\xE4t gefunden",
  "entity_modal.related_entities": "Zugeh\xF6rige Entit\xE4ten",
  "entity_modal.related_entities_count": "Zugeh\xF6rige Entit\xE4ten ({count})",
  "entity_modal.status": "Status",
  "entity_modal.status_offline": "Offline",
  "entity_modal.status_online": "Online",
  "entity_modal.status_unknown": "Unbekannt",
  "panel.actions.copy_ip": "IP-Adresse kopieren",
  "panel.actions.copy_mac": "MAC-Adresse kopieren",
  "panel.actions.entity": "Entit\xE4t",
  "panel.actions.no_entity": "Keine Home-Assistant-Entit\xE4t verkn\xFCpft",
  "panel.actions.title": "Schnellaktionen",
  "panel.actions.view_entity": "Entit\xE4tsdetails anzeigen",
  "panel.actions.view_ports": "Port\xFCbersicht anzeigen",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Verbundene Ger\xE4te",
  "panel.device_breakdown": "Ger\xE4te\xFCbersicht",
  "panel.device_info": "Ger\xE4teinfo",
  "panel.device_type.access_points": "Access Points",
  "panel.device_type.clients": "Clients",
  "panel.device_type.gateways": "Gateways",
  "panel.device_type.other": "Andere",
  "panel.device_type.switches": "Switches",
  "panel.entities": "Home-Assistant-Entit\xE4ten",
  "panel.hint": "Klicke auf einen Knoten in der Karte, um Details zu sehen",
  "panel.loading": "Netzwerkdaten werden geladen...",
  "panel.network": "Netzwerk",
  "panel.network_info": "Netzwerkinfo",
  "panel.no_connections": "Keine Verbindungen",
  "panel.no_data": "Keine Daten verf\xFCgbar",
  "panel.overview": "Netzwerk\xFCbersicht",
  "panel.overview.connections": "Verbindungen",
  "panel.overview.total_nodes": "Gesamte Knoten",
  "panel.stats.connection": "Verbindungsstatistiken",
  "panel.stats.connection_poe": "Per PoE versorgt",
  "panel.stats.ip": "IP-Adresse",
  "panel.stats.mac": "MAC-Adresse",
  "panel.stats.model": "Modell",
  "panel.stats.noise": "Rauschen",
  "panel.stats.rx_rate": "Empfangsrate",
  "panel.stats.satisfaction": "Zufriedenheit",
  "panel.stats.signal": "Signal",
  "panel.stats.signal_quality.excellent": "Ausgezeichnet",
  "panel.stats.signal_quality.fair": "M\xE4\xDFig",
  "panel.stats.signal_quality.good": "Gut",
  "panel.stats.signal_quality.poor": "Schlecht",
  "panel.stats.total_connections": "Gesamtverbindungen",
  "panel.stats.tx_rate": "Senderate",
  "panel.stats.wired": "Kabelgebunden",
  "panel.stats.wireless": "Drahtlos",
  "panel.stats.wireless_clients": "WLAN-Clients",
  "panel.stats.wireless_signal": "WLAN-Signal",
  "panel.status.last_changed": "Zuletzt ge\xE4ndert",
  "panel.status.live": "Live-Status",
  "panel.status.offline": "Offline",
  "panel.status.online": "Online",
  "panel.status.status": "Status",
  "panel.status.unknown": "Unbekannt",
  "panel.tabs.actions": "Aktionen",
  "panel.tabs.overview": "\xDCbersicht",
  "panel.tabs.stats": "Statistiken",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN-ID",
  "panel.vpn.interface": "Schnittstelle",
  "panel.vpn.remote_subnets": "Entfernte Subnetze",
  "panel.vpn.status_down": "Inaktiv",
  "panel.vpn.status_up": "Aktiv",
  "panel.vpn.type": "Typ",
  "panel.vpn_tunnels": "VPN-Tunnel",
  "port_modal.empty": "Leer",
  "port_modal.no_ports": "Keine Portinformationen verf\xFCgbar",
  "port_modal.port": "Port {port}",
  "port_modal.title": "Port\xFCbersicht",
  "toast.copied": "Kopiert!",
  "toast.copy_ip": "IP-Adresse kopiert!",
  "toast.copy_mac": "MAC-Adresse kopiert!",
  "toast.no_entity": "Keine Entit\xE4t f\xFCr dieses Ger\xE4t gefunden",
  "toast.restart_sent": "Neustartbefehl gesendet"
};

// src/card/shared/locales/en.ts
var en = {
  "card.controls.reset": "Reset",
  "card.controls.reset_view": "Reset view",
  "card.controls.zoom_in": "Zoom in",
  "card.controls.zoom_out": "Zoom out",
  "card.error.load_payload": "Failed to load payload ({error})",
  "card.error.load_svg": "Failed to load SVG ({error})",
  "card.error.missing_auth": "Missing auth token",
  "card.error.missing_config": "Missing configuration",
  "card.error.missing_entry": "Select a UniFi Network Map instance in the card settings.",
  "card.error.retry": "Retry",
  "card.error.unknown": "Unknown error",
  "card.filter.hide": "Hide {label}",
  "card.filter.show": "Show {label}",
  "card.loading.aria": "Loading",
  "card.loading.map": "Loading map...",
  "card.loading.refresh": "Refreshing data...",
  "card.preview.alt": "UniFi Network Map preview",
  "card.time.days_ago": "{count}d ago",
  "card.time.hours_ago": "{count}h ago",
  "card.time.just_now": "Just now",
  "card.time.minutes_ago": "{count}m ago",
  "card.time.unknown": "Unknown",
  "context_menu.copy_ip": "Copy IP Address",
  "context_menu.copy_mac": "Copy MAC Address",
  "context_menu.restart": "Restart Device",
  "context_menu.view_details": "View Details",
  "context_menu.view_ports": "View Ports",
  "editor.card_height": "Card height (optional)",
  "editor.entry_id": "UniFi Network Map Instance",
  "editor.icon_set": "Icon Style",
  "editor.icon_set.isometric": "Isometric",
  "editor.icon_set.modern": "Modern (default)",
  "editor.no_entries": "No UniFi Network Map integrations found. Please add one first.",
  "editor.ssid_filter": "Only show Wi-Fi networks (optional)",
  "editor.ssid_filter.helper": "Comma-separated SSID names, e.g. MyIoTWiFi. Shows wireless clients on these networks. Leave empty to show the whole site.",
  "editor.svg_theme": "Map Colors",
  "editor.svg_theme.classic": "Classic",
  "editor.svg_theme.classic_dark": "Classic Dark",
  "editor.svg_theme.minimal": "Minimal",
  "editor.svg_theme.minimal_dark": "Minimal Dark",
  "editor.svg_theme.unifi": "UniFi (default)",
  "editor.svg_theme.unifi_dark": "UniFi Dark",
  "editor.theme": "Theme",
  "editor.theme.dark": "Dark",
  "editor.theme.light": "Light",
  "editor.theme.unifi": "UniFi (default)",
  "editor.theme.unifi_dark": "UniFi Dark",
  "editor.vlan_filter": "Only show VLANs (optional)",
  "editor.vlan_filter.helper": "Comma-separated VLAN IDs, e.g. 20, 30. Shows wired and wireless clients on these VLANs. Leave empty to show the whole site.",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Channel {channel}{suffix}",
  "edge_tooltip.poe": "PoE Powered",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Wired",
  "edge_tooltip.wireless": "Wireless",
  "entity_modal.device_info": "Device Information",
  "entity_modal.device_type": "Device Type",
  "entity_modal.ip": "IP Address",
  "entity_modal.last_changed": "Last Changed",
  "entity_modal.mac": "MAC Address",
  "entity_modal.model": "Model",
  "entity_modal.no_entities": "No Home Assistant entities found for this device",
  "entity_modal.related_entities": "Related Entities",
  "entity_modal.related_entities_count": "Related Entities ({count})",
  "entity_modal.status": "Status",
  "entity_modal.status_offline": "Offline",
  "entity_modal.status_online": "Online",
  "entity_modal.status_unknown": "Unknown",
  "panel.actions.copy_ip": "Copy IP Address",
  "panel.actions.copy_mac": "Copy MAC Address",
  "panel.actions.entity": "Entity",
  "panel.actions.no_entity": "No Home Assistant entity linked",
  "panel.actions.title": "Quick Actions",
  "panel.actions.view_entity": "View Entity Details",
  "panel.actions.view_ports": "View Port Overview",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Connected Devices",
  "panel.device_breakdown": "Device Breakdown",
  "panel.device_info": "Device Info",
  "panel.device_type.access_points": "Access Points",
  "panel.device_type.clients": "Clients",
  "panel.device_type.gateways": "Gateways",
  "panel.device_type.other": "Other",
  "panel.device_type.switches": "Switches",
  "panel.entities": "Home Assistant Entities",
  "panel.hint": "Click a node in the map to see details",
  "panel.loading": "Loading network data...",
  "panel.network": "Network",
  "panel.network_info": "Network Info",
  "panel.no_connections": "No connections",
  "panel.no_data": "No data available",
  "panel.overview": "Network Overview",
  "panel.overview.connections": "Connections",
  "panel.overview.total_nodes": "Total Nodes",
  "panel.stats.connection": "Connection Stats",
  "panel.stats.connection_poe": "PoE Powered",
  "panel.stats.ip": "IP Address",
  "panel.stats.mac": "MAC Address",
  "panel.stats.model": "Model",
  "panel.stats.noise": "Noise",
  "panel.stats.rx_rate": "RX Rate",
  "panel.stats.satisfaction": "Satisfaction",
  "panel.stats.signal": "Signal",
  "panel.stats.signal_quality.excellent": "Excellent",
  "panel.stats.signal_quality.fair": "Fair",
  "panel.stats.signal_quality.good": "Good",
  "panel.stats.signal_quality.poor": "Poor",
  "panel.stats.total_connections": "Total Connections",
  "panel.stats.tx_rate": "TX Rate",
  "panel.stats.wired": "Wired",
  "panel.stats.wireless": "Wireless",
  "panel.stats.wireless_clients": "Wireless Clients",
  "panel.stats.wireless_signal": "Wireless Signal",
  "panel.status.last_changed": "Last Changed",
  "panel.status.live": "Live Status",
  "panel.status.offline": "Offline",
  "panel.status.online": "Online",
  "panel.status.status": "Status",
  "panel.status.unknown": "Unknown",
  "panel.tabs.actions": "Actions",
  "panel.tabs.overview": "Overview",
  "panel.tabs.stats": "Stats",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN ID",
  "panel.vpn_tunnels": "VPN Tunnels",
  "panel.vpn.type": "Type",
  "panel.vpn.status_up": "Up",
  "panel.vpn.status_down": "Down",
  "panel.vpn.remote_subnets": "Remote Subnets",
  "panel.vpn.interface": "Interface",
  "port_modal.empty": "Empty",
  "port_modal.no_ports": "No port information available",
  "port_modal.port": "Port {port}",
  "port_modal.title": "Port Overview",
  "toast.copied": "Copied!",
  "toast.copy_ip": "IP address copied!",
  "toast.copy_mac": "MAC address copied!",
  "toast.no_entity": "No entity found for this device",
  "toast.restart_sent": "Restart command sent"
};

// src/card/shared/locales/es.ts
var es = {
  "card.controls.reset": "Restablecer",
  "card.controls.reset_view": "Restablecer vista",
  "card.controls.zoom_in": "Acercar",
  "card.controls.zoom_out": "Alejar",
  "card.error.load_payload": "Error al cargar datos ({error})",
  "card.error.load_svg": "Error al cargar SVG ({error})",
  "card.error.missing_auth": "Falta el token de autenticaci\xF3n",
  "card.error.missing_config": "Falta configuraci\xF3n",
  "card.error.missing_entry": "Selecciona una instancia de UniFi Network Map en la configuraci\xF3n de la tarjeta.",
  "card.error.retry": "Reintentar",
  "card.error.unknown": "Error desconocido",
  "card.filter.hide": "Ocultar {label}",
  "card.filter.show": "Mostrar {label}",
  "card.loading.aria": "Cargando",
  "card.loading.map": "Cargando mapa...",
  "card.loading.refresh": "Actualizando datos...",
  "card.preview.alt": "Vista previa de UniFi Network Map",
  "card.time.days_ago": "hace {count}d",
  "card.time.hours_ago": "hace {count}h",
  "card.time.just_now": "Justo ahora",
  "card.time.minutes_ago": "hace {count}m",
  "card.time.unknown": "Desconocido",
  "context_menu.copy_ip": "Copiar direcci\xF3n IP",
  "context_menu.copy_mac": "Copiar direcci\xF3n MAC",
  "context_menu.restart": "Reiniciar dispositivo",
  "context_menu.view_details": "Ver detalles",
  "context_menu.view_ports": "Ver puertos",
  "editor.card_height": "Altura de la tarjeta (opcional)",
  "editor.entry_id": "Instancia de UniFi Network Map",
  "editor.no_entries": "No se encontraron integraciones de UniFi Network Map. A\xF1ade una primero.",
  "editor.theme": "Tema",
  "editor.theme.dark": "Oscuro",
  "editor.theme.light": "Claro",
  "editor.theme.unifi": "UniFi (predeterminado)",
  "editor.theme.unifi_dark": "UniFi oscuro",
  "editor.ssid_filter": "Mostrar solo redes Wi-Fi (opcional)",
  "editor.ssid_filter.helper": "Nombres de SSID separados por comas, p. ej. MiWiFiIoT. Muestra los clientes inal\xE1mbricos de estas redes. D\xE9jalo vac\xEDo para mostrar todo el sitio.",
  "editor.vlan_filter": "Mostrar solo VLAN (opcional)",
  "editor.vlan_filter.helper": "ID de VLAN separados por comas, p. ej. 20, 30. Muestra los clientes cableados e inal\xE1mbricos de estas VLAN. D\xE9jalo vac\xEDo para mostrar todo el sitio.",
  "editor.svg_theme": "Colores del mapa",
  "editor.svg_theme.unifi": "UniFi (predeterminado)",
  "editor.svg_theme.unifi_dark": "UniFi oscuro",
  "editor.svg_theme.minimal": "M\xEDnimo",
  "editor.svg_theme.minimal_dark": "M\xEDnimo oscuro",
  "editor.svg_theme.classic": "Cl\xE1sico",
  "editor.svg_theme.classic_dark": "Cl\xE1sico oscuro",
  "editor.icon_set": "Estilo de iconos",
  "editor.icon_set.modern": "Moderno (predeterminado)",
  "editor.icon_set.isometric": "Isom\xE9trico",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Canal {channel}{suffix}",
  "edge_tooltip.poe": "Alimentado por PoE",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Cableado",
  "edge_tooltip.wireless": "Inal\xE1mbrico",
  "entity_modal.device_info": "Informaci\xF3n del dispositivo",
  "entity_modal.device_type": "Tipo de dispositivo",
  "entity_modal.ip": "Direcci\xF3n IP",
  "entity_modal.last_changed": "\xDAltimo cambio",
  "entity_modal.mac": "Direcci\xF3n MAC",
  "entity_modal.model": "Modelo",
  "entity_modal.no_entities": "No se encontraron entidades de Home Assistant para este dispositivo",
  "entity_modal.related_entities": "Entidades relacionadas",
  "entity_modal.related_entities_count": "Entidades relacionadas ({count})",
  "entity_modal.status": "Estado",
  "entity_modal.status_offline": "Desconectado",
  "entity_modal.status_online": "En l\xEDnea",
  "entity_modal.status_unknown": "Desconocido",
  "panel.actions.copy_ip": "Copiar direcci\xF3n IP",
  "panel.actions.copy_mac": "Copiar direcci\xF3n MAC",
  "panel.actions.entity": "Entidad",
  "panel.actions.no_entity": "No hay entidad de Home Assistant vinculada",
  "panel.actions.title": "Acciones r\xE1pidas",
  "panel.actions.view_entity": "Ver detalles de la entidad",
  "panel.actions.view_ports": "Ver resumen de puertos",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Dispositivos conectados",
  "panel.device_breakdown": "Desglose de dispositivos",
  "panel.device_info": "Informaci\xF3n del dispositivo",
  "panel.device_type.access_points": "Puntos de acceso",
  "panel.device_type.clients": "Clientes",
  "panel.device_type.gateways": "Puertas de enlace",
  "panel.device_type.other": "Otros",
  "panel.device_type.switches": "Switches",
  "panel.entities": "Entidades de Home Assistant",
  "panel.hint": "Haz clic en un nodo del mapa para ver detalles",
  "panel.loading": "Cargando datos de red...",
  "panel.network": "Red",
  "panel.network_info": "Informaci\xF3n de red",
  "panel.no_connections": "Sin conexiones",
  "panel.no_data": "No hay datos disponibles",
  "panel.overview": "Resumen de red",
  "panel.overview.connections": "Conexiones",
  "panel.overview.total_nodes": "Nodos totales",
  "panel.stats.connection": "Estad\xEDsticas de conexi\xF3n",
  "panel.stats.connection_poe": "Alimentado por PoE",
  "panel.stats.ip": "Direcci\xF3n IP",
  "panel.stats.mac": "Direcci\xF3n MAC",
  "panel.stats.model": "Modelo",
  "panel.stats.noise": "Ruido",
  "panel.stats.rx_rate": "Velocidad RX",
  "panel.stats.satisfaction": "Satisfacci\xF3n",
  "panel.stats.signal": "Se\xF1al",
  "panel.stats.signal_quality.excellent": "Excelente",
  "panel.stats.signal_quality.fair": "Regular",
  "panel.stats.signal_quality.good": "Buena",
  "panel.stats.signal_quality.poor": "Mala",
  "panel.stats.total_connections": "Conexiones totales",
  "panel.stats.tx_rate": "Velocidad TX",
  "panel.stats.wired": "Cableado",
  "panel.stats.wireless": "Inal\xE1mbrico",
  "panel.stats.wireless_clients": "Clientes inal\xE1mbricos",
  "panel.stats.wireless_signal": "Se\xF1al inal\xE1mbrica",
  "panel.status.last_changed": "\xDAltimo cambio",
  "panel.status.live": "Estado en tiempo real",
  "panel.status.offline": "Desconectado",
  "panel.status.online": "En l\xEDnea",
  "panel.status.status": "Estado",
  "panel.status.unknown": "Desconocido",
  "panel.tabs.actions": "Acciones",
  "panel.tabs.overview": "Resumen",
  "panel.tabs.stats": "Estad\xEDsticas",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "ID de VLAN",
  "panel.vpn.interface": "Interfaz",
  "panel.vpn.remote_subnets": "Subredes remotas",
  "panel.vpn.status_down": "Inactivo",
  "panel.vpn.status_up": "Activo",
  "panel.vpn.type": "Tipo",
  "panel.vpn_tunnels": "T\xFAneles VPN",
  "port_modal.empty": "Vac\xEDo",
  "port_modal.no_ports": "No hay informaci\xF3n de puertos disponible",
  "port_modal.port": "Puerto {port}",
  "port_modal.title": "Resumen de puertos",
  "toast.copied": "\xA1Copiado!",
  "toast.copy_ip": "\xA1Direcci\xF3n IP copiada!",
  "toast.copy_mac": "\xA1Direcci\xF3n MAC copiada!",
  "toast.no_entity": "No se encontr\xF3 una entidad para este dispositivo",
  "toast.restart_sent": "Comando de reinicio enviado"
};

// src/card/shared/locales/fi.ts
var fi = {
  "card.controls.reset": "Nollaa",
  "card.controls.reset_view": "Nollaa n\xE4kym\xE4",
  "card.controls.zoom_in": "L\xE4henn\xE4",
  "card.controls.zoom_out": "Loitonna",
  "card.error.load_payload": "Kuorman lataus ep\xE4onnistui ({error})",
  "card.error.load_svg": "SVG:n lataus ep\xE4onnistui ({error})",
  "card.error.missing_auth": "Todennustunnus puuttuu",
  "card.error.missing_config": "M\xE4\xE4ritykset puuttuvat",
  "card.error.missing_entry": "Valitse UniFi-verkkokarttainstanssi kortin asetuksista.",
  "card.error.retry": "Yrit\xE4 uudelleen",
  "card.error.unknown": "Tuntematon virhe",
  "card.filter.hide": "Piilota {label}",
  "card.filter.show": "N\xE4yt\xE4 {label}",
  "card.loading.aria": "Ladataan",
  "card.loading.map": "Ladataan karttaa...",
  "card.loading.refresh": "P\xE4ivitet\xE4\xE4n tietoja...",
  "card.preview.alt": "UniFi-verkkokartan esikatselu",
  "card.time.days_ago": "{count} pv sitten",
  "card.time.hours_ago": "{count} t sitten",
  "card.time.just_now": "Juuri nyt",
  "card.time.minutes_ago": "{count} min sitten",
  "card.time.unknown": "Tuntematon",
  "context_menu.copy_ip": "Kopioi IP-osoite",
  "context_menu.copy_mac": "Kopioi MAC-osoite",
  "context_menu.restart": "K\xE4ynnist\xE4 laite uudelleen",
  "context_menu.view_details": "N\xE4yt\xE4 tiedot",
  "context_menu.view_ports": "N\xE4yt\xE4 portit",
  "editor.card_height": "Kortin korkeus (valinnainen)",
  "editor.entry_id": "UniFi-verkkokarttainstanssi",
  "editor.no_entries": "UniFi-verkkokarttaintegraatioita ei l\xF6ytynyt. Lis\xE4\xE4 ensin sellainen.",
  "editor.theme": "Teema",
  "editor.theme.dark": "Tumma",
  "editor.theme.light": "Vaalea",
  "editor.theme.unifi": "UniFi (oletus)",
  "editor.theme.unifi_dark": "UniFi tumma",
  "editor.ssid_filter": "N\xE4yt\xE4 vain Wi-Fi-verkot (valinnainen)",
  "editor.ssid_filter.helper": "SSID-nimet pilkuilla erotettuina, esim. OmaIoTWiFi. N\xE4ytt\xE4\xE4 n\xE4iden verkkojen langattomat asiakkaat. J\xE4t\xE4 tyhj\xE4ksi n\xE4ytt\xE4\xE4ksesi koko sijainnin.",
  "editor.vlan_filter": "N\xE4yt\xE4 vain VLANit (valinnainen)",
  "editor.vlan_filter.helper": "VLAN-tunnukset pilkuilla erotettuina, esim. 20, 30. N\xE4ytt\xE4\xE4 n\xE4iden VLANien langalliset ja langattomat asiakkaat. J\xE4t\xE4 tyhj\xE4ksi n\xE4ytt\xE4\xE4ksesi koko sijainnin.",
  "editor.svg_theme": "Kartan v\xE4rit",
  "editor.svg_theme.unifi": "UniFi (oletus)",
  "editor.svg_theme.unifi_dark": "UniFi tumma",
  "editor.svg_theme.minimal": "Minimalistinen",
  "editor.svg_theme.minimal_dark": "Minimalistinen tumma",
  "editor.svg_theme.classic": "Klassinen",
  "editor.svg_theme.classic_dark": "Klassinen tumma",
  "editor.icon_set": "Kuvaketyyli",
  "editor.icon_set.modern": "Moderni (oletus)",
  "editor.icon_set.isometric": "Isometrinen",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Kanava {channel}{suffix}",
  "edge_tooltip.poe": "PoE-sy\xF6tetty",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Langallinen",
  "edge_tooltip.wireless": "Langaton",
  "entity_modal.device_info": "Laitteen tiedot",
  "entity_modal.device_type": "Laitetyyppi",
  "entity_modal.ip": "IP-osoite",
  "entity_modal.last_changed": "Viimeksi muuttunut",
  "entity_modal.mac": "MAC-osoite",
  "entity_modal.model": "Malli",
  "entity_modal.no_entities": "T\xE4lle laitteelle ei l\xF6ytynyt Home Assistant -entiteettej\xE4",
  "entity_modal.related_entities": "Liittyv\xE4t entiteetit",
  "entity_modal.related_entities_count": "Liittyv\xE4t entiteetit ({count})",
  "entity_modal.status": "Tila",
  "entity_modal.status_offline": "Offline",
  "entity_modal.status_online": "Online",
  "entity_modal.status_unknown": "Tuntematon",
  "panel.actions.copy_ip": "Kopioi IP-osoite",
  "panel.actions.copy_mac": "Kopioi MAC-osoite",
  "panel.actions.entity": "Entiteetti",
  "panel.actions.no_entity": "Ei linkitetty\xE4 Home Assistant -entiteetti\xE4",
  "panel.actions.title": "Pikatoiminnot",
  "panel.actions.view_entity": "N\xE4yt\xE4 entiteetin tiedot",
  "panel.actions.view_ports": "N\xE4yt\xE4 porttikatsaus",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Yhdistetyt laitteet",
  "panel.device_breakdown": "Laitteiden erittely",
  "panel.device_info": "Laitteen tiedot",
  "panel.device_type.access_points": "Tukiasemat",
  "panel.device_type.clients": "Asiakkaat",
  "panel.device_type.gateways": "Yhdysk\xE4yt\xE4v\xE4t",
  "panel.device_type.other": "Muut",
  "panel.device_type.switches": "Kytkimet",
  "panel.entities": "Home Assistant -entiteetit",
  "panel.hint": "Napsauta solmua kartalla n\xE4hd\xE4ksesi tiedot",
  "panel.loading": "Ladataan verkkotietoja...",
  "panel.network": "Verkko",
  "panel.network_info": "Verkkotiedot",
  "panel.no_connections": "Ei yhteyksi\xE4",
  "panel.no_data": "Tietoja ei saatavilla",
  "panel.overview": "Verkon yleiskatsaus",
  "panel.overview.connections": "Yhteydet",
  "panel.overview.total_nodes": "Solmut yhteens\xE4",
  "panel.stats.connection": "Yhteystilastot",
  "panel.stats.connection_poe": "PoE-sy\xF6tetty",
  "panel.stats.ip": "IP-osoite",
  "panel.stats.mac": "MAC-osoite",
  "panel.stats.model": "Malli",
  "panel.stats.noise": "Kohina",
  "panel.stats.rx_rate": "Vastaanottonopeus",
  "panel.stats.satisfaction": "Tyytyv\xE4isyys",
  "panel.stats.signal": "Signaali",
  "panel.stats.signal_quality.excellent": "Erinomainen",
  "panel.stats.signal_quality.fair": "Kohtalainen",
  "panel.stats.signal_quality.good": "Hyv\xE4",
  "panel.stats.signal_quality.poor": "Heikko",
  "panel.stats.total_connections": "Yhteyksi\xE4 yhteens\xE4",
  "panel.stats.tx_rate": "L\xE4hetysnopeus",
  "panel.stats.wired": "Langallinen",
  "panel.stats.wireless": "Langaton",
  "panel.stats.wireless_clients": "Langattomat asiakkaat",
  "panel.stats.wireless_signal": "Langaton signaali",
  "panel.status.last_changed": "Viimeksi muuttunut",
  "panel.status.live": "Reaaliaikainen tila",
  "panel.status.offline": "Offline",
  "panel.status.online": "Online",
  "panel.status.status": "Tila",
  "panel.status.unknown": "Tuntematon",
  "panel.tabs.actions": "Toiminnot",
  "panel.tabs.overview": "Yleiskatsaus",
  "panel.tabs.stats": "Tilastot",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN ID",
  "panel.vpn.interface": "Liit\xE4nt\xE4",
  "panel.vpn.remote_subnets": "Et\xE4aliverkot",
  "panel.vpn.status_down": "Ei toiminnassa",
  "panel.vpn.status_up": "Toiminnassa",
  "panel.vpn.type": "Tyyppi",
  "panel.vpn_tunnels": "VPN-tunnelit",
  "port_modal.empty": "Tyhj\xE4",
  "port_modal.no_ports": "Porttitietoja ei saatavilla",
  "port_modal.port": "Portti {port}",
  "port_modal.title": "Porttikatsaus",
  "toast.copied": "Kopioitu!",
  "toast.copy_ip": "IP-osoite kopioitu!",
  "toast.copy_mac": "MAC-osoite kopioitu!",
  "toast.no_entity": "T\xE4lle laitteelle ei l\xF6ytynyt entiteetti\xE4",
  "toast.restart_sent": "Uudelleenk\xE4ynnistyskomento l\xE4hetetty"
};

// src/card/shared/locales/fr.ts
var fr = {
  "card.controls.reset": "R\xE9initialiser",
  "card.controls.reset_view": "R\xE9initialiser la vue",
  "card.controls.zoom_in": "Zoom avant",
  "card.controls.zoom_out": "Zoom arri\xE8re",
  "card.error.load_payload": "\xC9chec du chargement des donn\xE9es ({error})",
  "card.error.load_svg": "\xC9chec du chargement du SVG ({error})",
  "card.error.missing_auth": "Jeton d\u2019authentification manquant",
  "card.error.missing_config": "Configuration manquante",
  "card.error.missing_entry": "S\xE9lectionnez une instance UniFi Network Map dans les param\xE8tres de la carte.",
  "card.error.retry": "R\xE9essayer",
  "card.error.unknown": "Erreur inconnue",
  "card.filter.hide": "Masquer {label}",
  "card.filter.show": "Afficher {label}",
  "card.loading.aria": "Chargement",
  "card.loading.map": "Chargement de la carte...",
  "card.loading.refresh": "Actualisation des donn\xE9es...",
  "card.preview.alt": "Aper\xE7u de UniFi Network Map",
  "card.time.days_ago": "il y a {count}j",
  "card.time.hours_ago": "il y a {count}h",
  "card.time.just_now": "\xC0 l\u2019instant",
  "card.time.minutes_ago": "il y a {count}m",
  "card.time.unknown": "Inconnu",
  "context_menu.copy_ip": "Copier l\u2019adresse IP",
  "context_menu.copy_mac": "Copier l\u2019adresse MAC",
  "context_menu.restart": "Red\xE9marrer l\u2019appareil",
  "context_menu.view_details": "Voir les d\xE9tails",
  "context_menu.view_ports": "Voir les ports",
  "editor.card_height": "Hauteur de la carte (optionnel)",
  "editor.entry_id": "Instance UniFi Network Map",
  "editor.no_entries": "Aucune int\xE9gration UniFi Network Map trouv\xE9e. Ajoutez-en une d\u2019abord.",
  "editor.theme": "Th\xE8me",
  "editor.theme.dark": "Sombre",
  "editor.theme.light": "Clair",
  "editor.theme.unifi": "UniFi (par d\xE9faut)",
  "editor.theme.unifi_dark": "UniFi sombre",
  "editor.ssid_filter": "Afficher seulement ces r\xE9seaux Wi-Fi (facultatif)",
  "editor.ssid_filter.helper": "Noms de SSID s\xE9par\xE9s par des virgules, p. ex. MonWiFiIoT. Affiche les clients sans fil de ces r\xE9seaux. Laissez vide pour afficher tout le site.",
  "editor.vlan_filter": "Afficher seulement ces VLAN (facultatif)",
  "editor.vlan_filter.helper": "ID de VLAN s\xE9par\xE9s par des virgules, p. ex. 20, 30. Affiche les clients filaires et sans fil de ces VLAN. Laissez vide pour afficher tout le site.",
  "editor.svg_theme": "Couleurs de la carte",
  "editor.svg_theme.unifi": "UniFi (par d\xE9faut)",
  "editor.svg_theme.unifi_dark": "UniFi sombre",
  "editor.svg_theme.minimal": "Minimal",
  "editor.svg_theme.minimal_dark": "Minimal sombre",
  "editor.svg_theme.classic": "Classique",
  "editor.svg_theme.classic_dark": "Classique sombre",
  "editor.icon_set": "Style d'ic\xF4nes",
  "editor.icon_set.modern": "Moderne (par d\xE9faut)",
  "editor.icon_set.isometric": "Isom\xE9trique",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Canal {channel}{suffix}",
  "edge_tooltip.poe": "Aliment\xE9 par PoE",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Filaire",
  "edge_tooltip.wireless": "Sans fil",
  "entity_modal.device_info": "Informations sur l\u2019appareil",
  "entity_modal.device_type": "Type d\u2019appareil",
  "entity_modal.ip": "Adresse IP",
  "entity_modal.last_changed": "Dernier changement",
  "entity_modal.mac": "Adresse MAC",
  "entity_modal.model": "Mod\xE8le",
  "entity_modal.no_entities": "Aucune entit\xE9 Home Assistant trouv\xE9e pour cet appareil",
  "entity_modal.related_entities": "Entit\xE9s associ\xE9es",
  "entity_modal.related_entities_count": "Entit\xE9s associ\xE9es ({count})",
  "entity_modal.status": "Statut",
  "entity_modal.status_offline": "Hors ligne",
  "entity_modal.status_online": "En ligne",
  "entity_modal.status_unknown": "Inconnu",
  "panel.actions.copy_ip": "Copier l\u2019adresse IP",
  "panel.actions.copy_mac": "Copier l\u2019adresse MAC",
  "panel.actions.entity": "Entit\xE9",
  "panel.actions.no_entity": "Aucune entit\xE9 Home Assistant li\xE9e",
  "panel.actions.title": "Actions rapides",
  "panel.actions.view_entity": "Voir les d\xE9tails de l\u2019entit\xE9",
  "panel.actions.view_ports": "Voir l\u2019aper\xE7u des ports",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Appareils connect\xE9s",
  "panel.device_breakdown": "R\xE9partition des appareils",
  "panel.device_info": "Infos appareil",
  "panel.device_type.access_points": "Points d\u2019acc\xE8s",
  "panel.device_type.clients": "Clients",
  "panel.device_type.gateways": "Passerelles",
  "panel.device_type.other": "Autres",
  "panel.device_type.switches": "Commutateurs",
  "panel.entities": "Entit\xE9s Home Assistant",
  "panel.hint": "Cliquez sur un n\u0153ud de la carte pour voir les d\xE9tails",
  "panel.loading": "Chargement des donn\xE9es r\xE9seau...",
  "panel.network": "R\xE9seau",
  "panel.network_info": "Infos r\xE9seau",
  "panel.no_connections": "Aucune connexion",
  "panel.no_data": "Aucune donn\xE9e disponible",
  "panel.overview": "Vue d\u2019ensemble du r\xE9seau",
  "panel.overview.connections": "Connexions",
  "panel.overview.total_nodes": "Nombre total de n\u0153uds",
  "panel.stats.connection": "Statistiques de connexion",
  "panel.stats.connection_poe": "Aliment\xE9 par PoE",
  "panel.stats.ip": "Adresse IP",
  "panel.stats.mac": "Adresse MAC",
  "panel.stats.model": "Mod\xE8le",
  "panel.stats.noise": "Bruit",
  "panel.stats.rx_rate": "D\xE9bit RX",
  "panel.stats.satisfaction": "Satisfaction",
  "panel.stats.signal": "Signal",
  "panel.stats.signal_quality.excellent": "Excellent",
  "panel.stats.signal_quality.fair": "Moyen",
  "panel.stats.signal_quality.good": "Bon",
  "panel.stats.signal_quality.poor": "Faible",
  "panel.stats.total_connections": "Connexions totales",
  "panel.stats.tx_rate": "D\xE9bit TX",
  "panel.stats.wired": "Filaire",
  "panel.stats.wireless": "Sans fil",
  "panel.stats.wireless_clients": "Clients sans fil",
  "panel.stats.wireless_signal": "Signal sans fil",
  "panel.status.last_changed": "Dernier changement",
  "panel.status.live": "\xC9tat en direct",
  "panel.status.offline": "Hors ligne",
  "panel.status.online": "En ligne",
  "panel.status.status": "Statut",
  "panel.status.unknown": "Inconnu",
  "panel.tabs.actions": "Actions",
  "panel.tabs.overview": "Vue d\u2019ensemble",
  "panel.tabs.stats": "Statistiques",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "ID VLAN",
  "panel.vpn.interface": "Interface",
  "panel.vpn.remote_subnets": "Sous-r\xE9seaux distants",
  "panel.vpn.status_down": "Inactif",
  "panel.vpn.status_up": "Actif",
  "panel.vpn.type": "Type",
  "panel.vpn_tunnels": "Tunnels VPN",
  "port_modal.empty": "Vide",
  "port_modal.no_ports": "Aucune information de port disponible",
  "port_modal.port": "Port {port}",
  "port_modal.title": "Aper\xE7u des ports",
  "toast.copied": "Copi\xE9\xA0!",
  "toast.copy_ip": "Adresse IP copi\xE9e\xA0!",
  "toast.copy_mac": "Adresse MAC copi\xE9e\xA0!",
  "toast.no_entity": "Aucune entit\xE9 trouv\xE9e pour cet appareil",
  "toast.restart_sent": "Commande de red\xE9marrage envoy\xE9e"
};

// src/card/shared/locales/is.ts
var is = {
  "card.controls.reset": "Endurstilla",
  "card.controls.reset_view": "Endurstilla s\xFDn",
  "card.controls.zoom_in": "\xDEysja inn",
  "card.controls.zoom_out": "\xDEysja \xFAt",
  "card.error.load_payload": "Ekki t\xF3kst a\xF0 hla\xF0a g\xF6gnum ({error})",
  "card.error.load_svg": "Ekki t\xF3kst a\xF0 hla\xF0a SVG ({error})",
  "card.error.missing_auth": "Au\xF0kenningarlykil vantar",
  "card.error.missing_config": "Stillingar vantar",
  "card.error.missing_entry": "Veldu UniFi Network Map tilvik \xED spjaldstillingunum.",
  "card.error.retry": "Reyna aftur",
  "card.error.unknown": "\xD3\xFEekkt villa",
  "card.filter.hide": "Fela {label}",
  "card.filter.show": "S\xFDna {label}",
  "card.loading.aria": "Hle\xF0ur",
  "card.loading.map": "Hle\xF0ur kort...",
  "card.loading.refresh": "Uppf\xE6ri g\xF6gn...",
  "card.preview.alt": "UniFi Network Map forsko\xF0un",
  "card.time.days_ago": "{count}d s\xED\xF0an",
  "card.time.hours_ago": "{count}klst s\xED\xF0an",
  "card.time.just_now": "R\xE9tt \xED \xFEessu",
  "card.time.minutes_ago": "{count}m\xEDn s\xED\xF0an",
  "card.time.unknown": "\xD3\xFEekkt",
  "context_menu.copy_ip": "Afrita IP-t\xF6lu",
  "context_menu.copy_mac": "Afrita MAC-vistfang",
  "context_menu.restart": "Endurr\xE6sa t\xE6ki",
  "context_menu.view_details": "Sko\xF0a n\xE1nar",
  "context_menu.view_ports": "Sko\xF0a g\xE1ttir",
  "editor.card_height": "H\xE6\xF0 spjalds (valfrj\xE1lst)",
  "editor.entry_id": "UniFi Network Map tilvik",
  "editor.no_entries": "Engar UniFi Network Map sam\xFE\xE6ttingar fundust. B\xE6ttu einni vi\xF0 fyrst.",
  "editor.theme": "\xDEema",
  "editor.theme.dark": "D\xF6kkt",
  "editor.theme.light": "Lj\xF3st",
  "editor.theme.unifi": "UniFi (sj\xE1lfgefi\xF0)",
  "editor.theme.unifi_dark": "UniFi D\xF6kkt",
  "editor.ssid_filter": "S\xFDna a\xF0eins Wi-Fi-net (valfrj\xE1lst)",
  "editor.ssid_filter.helper": "SSID-heiti a\xF0skilin me\xF0 kommum, t.d. MittIoTWiFi. S\xFDnir \xFEr\xE1\xF0lausa bi\xF0lara \xE1 \xFEessum netum. Skildu eftir autt til a\xF0 s\xFDna allan sta\xF0inn.",
  "editor.vlan_filter": "S\xFDna a\xF0eins VLAN (valfrj\xE1lst)",
  "editor.vlan_filter.helper": "VLAN-au\xF0kenni a\xF0skilin me\xF0 kommum, t.d. 20, 30. S\xFDnir tengda og \xFEr\xE1\xF0lausa bi\xF0lara \xE1 \xFEessum VLAN. Skildu eftir autt til a\xF0 s\xFDna allan sta\xF0inn.",
  "editor.svg_theme": "Kortalitiur",
  "editor.svg_theme.unifi": "UniFi (sj\xE1lfgefi\xF0)",
  "editor.svg_theme.unifi_dark": "UniFi D\xF6kkt",
  "editor.svg_theme.minimal": "Einfalt",
  "editor.svg_theme.minimal_dark": "Einfalt D\xF6kkt",
  "editor.svg_theme.classic": "Klass\xEDskt",
  "editor.svg_theme.classic_dark": "Klass\xEDskt D\xF6kkt",
  "editor.icon_set": "T\xE1knmyndast\xEDll",
  "editor.icon_set.modern": "N\xFAt\xEDmalegt (sj\xE1lfgefi\xF0)",
  "editor.icon_set.isometric": "\xCDs\xF3metr\xEDsk",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "R\xE1s {channel}{suffix}",
  "edge_tooltip.poe": "PoE-kn\xFAi\xF0",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Sn\xFArutengt",
  "edge_tooltip.wireless": "\xDEr\xE1\xF0laust",
  "entity_modal.device_info": "T\xE6kjauppl\xFDsingar",
  "entity_modal.device_type": "T\xE6kjager\xF0",
  "entity_modal.ip": "IP-tala",
  "entity_modal.last_changed": "S\xED\xF0ast breytt",
  "entity_modal.mac": "MAC-vistfang",
  "entity_modal.model": "Ger\xF0",
  "entity_modal.no_entities": "Engar Home Assistant einingar fundust fyrir \xFEetta t\xE6ki",
  "entity_modal.related_entities": "Tengdar einingar",
  "entity_modal.related_entities_count": "Tengdar einingar ({count})",
  "entity_modal.status": "Sta\xF0a",
  "entity_modal.status_offline": "\xD3tengt",
  "entity_modal.status_online": "Tengt",
  "entity_modal.status_unknown": "\xD3\xFEekkt",
  "panel.actions.copy_ip": "Afrita IP-t\xF6lu",
  "panel.actions.copy_mac": "Afrita MAC-vistfang",
  "panel.actions.entity": "Eining",
  "panel.actions.no_entity": "Engin Home Assistant eining tengd",
  "panel.actions.title": "Fl\xFDtia\xF0ger\xF0ir",
  "panel.actions.view_entity": "Sko\xF0a einingu n\xE1nar",
  "panel.actions.view_ports": "Sko\xF0a g\xE1ttayfirlit",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Tengd t\xE6ki",
  "panel.device_breakdown": "T\xE6kjasundurli\xF0un",
  "panel.device_info": "T\xE6kjauppl\xFDsingar",
  "panel.device_type.access_points": "A\xF0gangssta\xF0ir",
  "panel.device_type.clients": "Bi\xF0larar",
  "panel.device_type.gateways": "G\xE1ttir",
  "panel.device_type.other": "Anna\xF0",
  "panel.device_type.switches": "Rofar",
  "panel.entities": "Home Assistant einingar",
  "panel.hint": "Smelltu \xE1 hn\xFAt \xE1 kortinu til a\xF0 sj\xE1 n\xE1nar",
  "panel.loading": "Hle\xF0 netg\xF6gnum...",
  "panel.network": "Netkerfi",
  "panel.network_info": "Netkerfisuppl\xFDsingar",
  "panel.no_connections": "Engar tengingar",
  "panel.no_data": "Engin g\xF6gn tilt\xE6k",
  "panel.overview": "Netkerfisyfirlit",
  "panel.overview.connections": "Tengingar",
  "panel.overview.total_nodes": "Heildarfj\xF6ldi hn\xFAta",
  "panel.stats.connection": "Tengingat\xF6lfr\xE6\xF0i",
  "panel.stats.connection_poe": "PoE-kn\xFAi\xF0",
  "panel.stats.ip": "IP-tala",
  "panel.stats.mac": "MAC-vistfang",
  "panel.stats.model": "Ger\xF0",
  "panel.stats.noise": "Su\xF0",
  "panel.stats.rx_rate": "M\xF3tt\xF6kuhra\xF0i",
  "panel.stats.satisfaction": "\xC1n\xE6gja",
  "panel.stats.signal": "Merki",
  "panel.stats.signal_quality.excellent": "Fr\xE1b\xE6rt",
  "panel.stats.signal_quality.fair": "S\xE6milegt",
  "panel.stats.signal_quality.good": "Gott",
  "panel.stats.signal_quality.poor": "L\xE9legt",
  "panel.stats.total_connections": "Heildarfj\xF6ldi tenginga",
  "panel.stats.tx_rate": "Sendingarhra\xF0i",
  "panel.stats.wired": "Sn\xFArutengt",
  "panel.stats.wireless": "\xDEr\xE1\xF0laust",
  "panel.stats.wireless_clients": "\xDEr\xE1\xF0lausir bi\xF0larar",
  "panel.stats.wireless_signal": "\xDEr\xE1\xF0laust merki",
  "panel.status.last_changed": "S\xED\xF0ast breytt",
  "panel.status.live": "Raunt\xEDmasta\xF0a",
  "panel.status.offline": "\xD3tengt",
  "panel.status.online": "Tengt",
  "panel.status.status": "Sta\xF0a",
  "panel.status.unknown": "\xD3\xFEekkt",
  "panel.tabs.actions": "A\xF0ger\xF0ir",
  "panel.tabs.overview": "Yfirlit",
  "panel.tabs.stats": "T\xF6lfr\xE6\xF0i",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN-au\xF0kenni",
  "panel.vpn.interface": "Vi\xF0m\xF3t",
  "panel.vpn.remote_subnets": "Fjarl\xE6g undirnet",
  "panel.vpn.status_down": "\xD3virk",
  "panel.vpn.status_up": "Virk",
  "panel.vpn.type": "Tegund",
  "panel.vpn_tunnels": "VPN-g\xF6ng",
  "port_modal.empty": "T\xF3m",
  "port_modal.no_ports": "Engar g\xE1ttauppl\xFDsingar tilt\xE6kar",
  "port_modal.port": "G\xE1tt {port}",
  "port_modal.title": "G\xE1ttayfirlit",
  "toast.copied": "Afrita\xF0!",
  "toast.copy_ip": "IP-tala afritu\xF0!",
  "toast.copy_mac": "MAC-vistfang afrita\xF0!",
  "toast.no_entity": "Engin eining fannst fyrir \xFEetta t\xE6ki",
  "toast.restart_sent": "Endurr\xE6singarskipun send"
};

// src/card/shared/locales/nb.ts
var nb = {
  "card.controls.reset": "Tilbakestill",
  "card.controls.reset_view": "Tilbakestill visning",
  "card.controls.zoom_in": "Zoom inn",
  "card.controls.zoom_out": "Zoom ut",
  "card.error.load_payload": "Kunne ikke laste inn data ({error})",
  "card.error.load_svg": "Kunne ikke laste inn SVG ({error})",
  "card.error.missing_auth": "Autentiseringstoken mangler",
  "card.error.missing_config": "Konfigurasjon mangler",
  "card.error.missing_entry": "Velg en UniFi Network Map-instans i kortinnstillingene.",
  "card.error.retry": "Prove igjen",
  "card.error.unknown": "Ukjent feil",
  "card.filter.hide": "Skjul {label}",
  "card.filter.show": "Vis {label}",
  "card.loading.aria": "Laster",
  "card.loading.map": "Laster kart...",
  "card.loading.refresh": "Oppdaterer data...",
  "card.preview.alt": "UniFi Network Map forhandsvisning",
  "card.time.days_ago": "{count}d siden",
  "card.time.hours_ago": "{count}t siden",
  "card.time.just_now": "Akkurat na",
  "card.time.minutes_ago": "{count}m siden",
  "card.time.unknown": "Ukjent",
  "context_menu.copy_ip": "Kopier IP-adresse",
  "context_menu.copy_mac": "Kopier MAC-adresse",
  "context_menu.restart": "Start enhet pa nytt",
  "context_menu.view_details": "Vis detaljer",
  "context_menu.view_ports": "Vis porter",
  "editor.card_height": "Korthoyde (valgfritt)",
  "editor.entry_id": "UniFi Network Map-instans",
  "editor.no_entries": "Ingen UniFi Network Map-integrasjoner funnet. Legg til en forst.",
  "editor.theme": "Tema",
  "editor.theme.dark": "Mork",
  "editor.theme.light": "Lys",
  "editor.theme.unifi": "UniFi (standard)",
  "editor.theme.unifi_dark": "UniFi Mork",
  "editor.ssid_filter": "Vis bare Wi-Fi-nettverk (valgfritt)",
  "editor.ssid_filter.helper": "SSID-navn skilt med komma, f.eks. MittIoTWiFi. Viser tr\xE5dl\xF8se klienter p\xE5 disse nettverkene. La feltet st\xE5 tomt for \xE5 vise hele omr\xE5det.",
  "editor.vlan_filter": "Vis bare VLAN (valgfritt)",
  "editor.vlan_filter.helper": "VLAN-ID-er skilt med komma, f.eks. 20, 30. Viser kablede og tr\xE5dl\xF8se klienter p\xE5 disse VLAN-ene. La feltet st\xE5 tomt for \xE5 vise hele omr\xE5det.",
  "editor.svg_theme": "Kartfarger",
  "editor.svg_theme.unifi": "UniFi (standard)",
  "editor.svg_theme.unifi_dark": "UniFi Mork",
  "editor.svg_theme.minimal": "Minimal",
  "editor.svg_theme.minimal_dark": "Minimal Mork",
  "editor.svg_theme.classic": "Klassisk",
  "editor.svg_theme.classic_dark": "Klassisk Mork",
  "editor.icon_set": "Ikonstil",
  "editor.icon_set.modern": "Moderne (standard)",
  "editor.icon_set.isometric": "Isometrisk",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Kanal {channel}{suffix}",
  "edge_tooltip.poe": "PoE-drevet",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Kablet",
  "edge_tooltip.wireless": "Tradlost",
  "entity_modal.device_info": "Enhetsinformasjon",
  "entity_modal.device_type": "Enhetstype",
  "entity_modal.ip": "IP-adresse",
  "entity_modal.last_changed": "Sist endret",
  "entity_modal.mac": "MAC-adresse",
  "entity_modal.model": "Modell",
  "entity_modal.no_entities": "Ingen Home Assistant-entiteter funnet for denne enheten",
  "entity_modal.related_entities": "Relaterte entiteter",
  "entity_modal.related_entities_count": "Relaterte entiteter ({count})",
  "entity_modal.status": "Status",
  "entity_modal.status_offline": "Frakoblet",
  "entity_modal.status_online": "Tilkoblet",
  "entity_modal.status_unknown": "Ukjent",
  "panel.actions.copy_ip": "Kopier IP-adresse",
  "panel.actions.copy_mac": "Kopier MAC-adresse",
  "panel.actions.entity": "Entitet",
  "panel.actions.no_entity": "Ingen Home Assistant-entitet tilknyttet",
  "panel.actions.title": "Hurtighandlinger",
  "panel.actions.view_entity": "Vis entitetsdetaljer",
  "panel.actions.view_ports": "Vis portoversikt",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Tilkoblede enheter",
  "panel.device_breakdown": "Enhetsoversikt",
  "panel.device_info": "Enhetsinformasjon",
  "panel.device_type.access_points": "Aksesspunkter",
  "panel.device_type.clients": "Klienter",
  "panel.device_type.gateways": "Gatewayer",
  "panel.device_type.other": "Annet",
  "panel.device_type.switches": "Svitsjer",
  "panel.entities": "Home Assistant-entiteter",
  "panel.hint": "Klikk pa en node i kartet for a se detaljer",
  "panel.loading": "Laster nettverksdata...",
  "panel.network": "Nettverk",
  "panel.network_info": "Nettverksinformasjon",
  "panel.no_connections": "Ingen tilkoblinger",
  "panel.no_data": "Ingen data tilgjengelig",
  "panel.overview": "Nettverksoversikt",
  "panel.overview.connections": "Tilkoblinger",
  "panel.overview.total_nodes": "Totalt antall noder",
  "panel.stats.connection": "Tilkoblingsstatistikk",
  "panel.stats.connection_poe": "PoE-drevet",
  "panel.stats.ip": "IP-adresse",
  "panel.stats.mac": "MAC-adresse",
  "panel.stats.model": "Modell",
  "panel.stats.noise": "St\xF8y",
  "panel.stats.rx_rate": "Mottakshastighet",
  "panel.stats.satisfaction": "Tilfredshet",
  "panel.stats.signal": "Signal",
  "panel.stats.signal_quality.excellent": "Utmerket",
  "panel.stats.signal_quality.fair": "Middels",
  "panel.stats.signal_quality.good": "God",
  "panel.stats.signal_quality.poor": "D\xE5rlig",
  "panel.stats.total_connections": "Totalt antall tilkoblinger",
  "panel.stats.tx_rate": "Sendehastighet",
  "panel.stats.wired": "Kablet",
  "panel.stats.wireless": "Tradlost",
  "panel.stats.wireless_clients": "Tradlose klienter",
  "panel.stats.wireless_signal": "Tr\xE5dl\xF8st signal",
  "panel.status.last_changed": "Sist endret",
  "panel.status.live": "Sanntidsstatus",
  "panel.status.offline": "Frakoblet",
  "panel.status.online": "Tilkoblet",
  "panel.status.status": "Status",
  "panel.status.unknown": "Ukjent",
  "panel.tabs.actions": "Handlinger",
  "panel.tabs.overview": "Oversikt",
  "panel.tabs.stats": "Statistikk",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN-ID",
  "panel.vpn.interface": "Grensesnitt",
  "panel.vpn.remote_subnets": "Eksterne subnett",
  "panel.vpn.status_down": "Inaktiv",
  "panel.vpn.status_up": "Aktiv",
  "panel.vpn.type": "Type",
  "panel.vpn_tunnels": "VPN-tunneler",
  "port_modal.empty": "Tom",
  "port_modal.no_ports": "Ingen portinformasjon tilgjengelig",
  "port_modal.port": "Port {port}",
  "port_modal.title": "Portoversikt",
  "toast.copied": "Kopiert!",
  "toast.copy_ip": "IP-adresse kopiert!",
  "toast.copy_mac": "MAC-adresse kopiert!",
  "toast.no_entity": "Ingen entitet funnet for denne enheten",
  "toast.restart_sent": "Omstartskommando sendt"
};

// src/card/shared/locales/nl.ts
var nl = {
  "card.controls.reset": "Reset",
  "card.controls.reset_view": "Weergave resetten",
  "card.controls.zoom_in": "Inzoomen",
  "card.controls.zoom_out": "Uitzoomen",
  "card.error.load_payload": "Laden van gegevens mislukt ({error})",
  "card.error.load_svg": "Laden van SVG mislukt ({error})",
  "card.error.missing_auth": "Authenticatietoken ontbreekt",
  "card.error.missing_config": "Configuratie ontbreekt",
  "card.error.missing_entry": "Selecteer een UniFi Network Map-instantie in de kaartinstellingen.",
  "card.error.retry": "Opnieuw proberen",
  "card.error.unknown": "Onbekende fout",
  "card.filter.hide": "{label} verbergen",
  "card.filter.show": "{label} tonen",
  "card.loading.aria": "Laden",
  "card.loading.map": "Kaart laden...",
  "card.loading.refresh": "Gegevens verversen...",
  "card.preview.alt": "UniFi Network Map voorbeeld",
  "card.time.days_ago": "{count}d geleden",
  "card.time.hours_ago": "{count}u geleden",
  "card.time.just_now": "Zojuist",
  "card.time.minutes_ago": "{count}m geleden",
  "card.time.unknown": "Onbekend",
  "context_menu.copy_ip": "IP-adres kopi\xEBren",
  "context_menu.copy_mac": "MAC-adres kopi\xEBren",
  "context_menu.restart": "Apparaat herstarten",
  "context_menu.view_details": "Details bekijken",
  "context_menu.view_ports": "Poorten bekijken",
  "editor.card_height": "Kaarthoogte (optioneel)",
  "editor.entry_id": "UniFi Network Map-instantie",
  "editor.icon_set": "Pictogramstijl",
  "editor.icon_set.isometric": "Isometrisch",
  "editor.icon_set.modern": "Modern (standaard)",
  "editor.no_entries": "Geen UniFi Network Map-integraties gevonden. Voeg er eerst \xE9\xE9n toe.",
  "editor.ssid_filter": "Alleen wifi-netwerken tonen (optioneel)",
  "editor.ssid_filter.helper": "SSID-namen gescheiden door komma's, bijv. MijnIoTWiFi. Toont draadloze clients op deze netwerken. Laat leeg om de hele site te tonen.",
  "editor.svg_theme": "Kaartkleuren",
  "editor.svg_theme.classic": "Klassiek",
  "editor.svg_theme.classic_dark": "Klassiek Donker",
  "editor.svg_theme.minimal": "Minimaal",
  "editor.svg_theme.minimal_dark": "Minimaal Donker",
  "editor.svg_theme.unifi": "UniFi (standaard)",
  "editor.svg_theme.unifi_dark": "UniFi Donker",
  "editor.theme": "Thema",
  "editor.theme.dark": "Donker",
  "editor.theme.light": "Licht",
  "editor.theme.unifi": "UniFi (standaard)",
  "editor.theme.unifi_dark": "UniFi Donker",
  "editor.vlan_filter": "Alleen VLAN's tonen (optioneel)",
  "editor.vlan_filter.helper": "VLAN-ID's gescheiden door komma's, bijv. 20, 30. Toont bekabelde en draadloze clients op deze VLAN's. Laat leeg om de hele site te tonen.",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Kanaal {channel}{suffix}",
  "edge_tooltip.poe": "PoE-gevoed",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Bekabeld",
  "edge_tooltip.wireless": "Draadloos",
  "entity_modal.device_info": "Apparaatinformatie",
  "entity_modal.device_type": "Apparaattype",
  "entity_modal.ip": "IP-adres",
  "entity_modal.last_changed": "Laatst gewijzigd",
  "entity_modal.mac": "MAC-adres",
  "entity_modal.model": "Model",
  "entity_modal.no_entities": "Geen Home Assistant-entiteiten gevonden voor dit apparaat",
  "entity_modal.related_entities": "Gerelateerde entiteiten",
  "entity_modal.related_entities_count": "Gerelateerde entiteiten ({count})",
  "entity_modal.status": "Status",
  "entity_modal.status_offline": "Offline",
  "entity_modal.status_online": "Online",
  "entity_modal.status_unknown": "Onbekend",
  "panel.actions.copy_ip": "IP-adres kopi\xEBren",
  "panel.actions.copy_mac": "MAC-adres kopi\xEBren",
  "panel.actions.entity": "Entiteit",
  "panel.actions.no_entity": "Geen Home Assistant-entiteit gekoppeld",
  "panel.actions.title": "Snelle acties",
  "panel.actions.view_entity": "Entiteitsdetails bekijken",
  "panel.actions.view_ports": "Poortoverzicht bekijken",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Verbonden apparaten",
  "panel.device_breakdown": "Apparaatoverzicht",
  "panel.device_info": "Apparaatinformatie",
  "panel.device_type.access_points": "Access points",
  "panel.device_type.clients": "Clients",
  "panel.device_type.gateways": "Gateways",
  "panel.device_type.other": "Overig",
  "panel.device_type.switches": "Switches",
  "panel.entities": "Home Assistant-entiteiten",
  "panel.hint": "Klik op een node in de kaart om details te zien",
  "panel.loading": "Netwerkgegevens laden...",
  "panel.network": "Netwerk",
  "panel.network_info": "Netwerkinformatie",
  "panel.no_connections": "Geen verbindingen",
  "panel.no_data": "Geen gegevens beschikbaar",
  "panel.overview": "Netwerkoverzicht",
  "panel.overview.connections": "Verbindingen",
  "panel.overview.total_nodes": "Totaal nodes",
  "panel.stats.connection": "Verbindingsstatistieken",
  "panel.stats.connection_poe": "PoE-gevoed",
  "panel.stats.ip": "IP-adres",
  "panel.stats.mac": "MAC-adres",
  "panel.stats.model": "Model",
  "panel.stats.noise": "Ruis",
  "panel.stats.rx_rate": "Ontvangstsnelheid",
  "panel.stats.satisfaction": "Tevredenheid",
  "panel.stats.signal": "Signaal",
  "panel.stats.signal_quality.excellent": "Uitstekend",
  "panel.stats.signal_quality.fair": "Redelijk",
  "panel.stats.signal_quality.good": "Goed",
  "panel.stats.signal_quality.poor": "Slecht",
  "panel.stats.total_connections": "Totaal verbindingen",
  "panel.stats.tx_rate": "Verzendsnelheid",
  "panel.stats.wired": "Bekabeld",
  "panel.stats.wireless": "Draadloos",
  "panel.stats.wireless_clients": "Draadloze clients",
  "panel.stats.wireless_signal": "Draadloos signaal",
  "panel.status.last_changed": "Laatst gewijzigd",
  "panel.status.live": "Live status",
  "panel.status.offline": "Offline",
  "panel.status.online": "Online",
  "panel.status.status": "Status",
  "panel.status.unknown": "Onbekend",
  "panel.tabs.actions": "Acties",
  "panel.tabs.overview": "Overzicht",
  "panel.tabs.stats": "Statistieken",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN-ID",
  "panel.vpn.interface": "Interface",
  "panel.vpn.remote_subnets": "Externe subnetten",
  "panel.vpn.status_down": "Inactief",
  "panel.vpn.status_up": "Actief",
  "panel.vpn.type": "Type",
  "panel.vpn_tunnels": "VPN-tunnels",
  "port_modal.empty": "Leeg",
  "port_modal.no_ports": "Geen poortinformatie beschikbaar",
  "port_modal.port": "Poort {port}",
  "port_modal.title": "Poortoverzicht",
  "toast.copied": "Gekopieerd!",
  "toast.copy_ip": "IP-adres gekopieerd!",
  "toast.copy_mac": "MAC-adres gekopieerd!",
  "toast.no_entity": "Geen entiteit gevonden voor dit apparaat",
  "toast.restart_sent": "Herstartcommando verzonden"
};

// src/card/shared/locales/sv.ts
var sv = {
  "card.controls.reset": "\xC5terst\xE4ll",
  "card.controls.reset_view": "\xC5terst\xE4ll vy",
  "card.controls.zoom_in": "Zooma in",
  "card.controls.zoom_out": "Zooma ut",
  "card.error.load_payload": "Kunde inte ladda payload ({error})",
  "card.error.load_svg": "Kunde inte ladda SVG ({error})",
  "card.error.missing_auth": "Autentiseringstoken saknas",
  "card.error.missing_config": "Konfiguration saknas",
  "card.error.missing_entry": "V\xE4lj en UniFi Network Map-instans i kortinst\xE4llningarna.",
  "card.error.retry": "F\xF6rs\xF6k igen",
  "card.error.unknown": "Ok\xE4nt fel",
  "card.filter.hide": "D\xF6lj {label}",
  "card.filter.show": "Visa {label}",
  "card.loading.aria": "Laddar",
  "card.loading.map": "Laddar karta...",
  "card.loading.refresh": "Uppdaterar data...",
  "card.preview.alt": "F\xF6rhandsgranskning av UniFi Network Map",
  "card.time.days_ago": "{count}d sedan",
  "card.time.hours_ago": "{count}t sedan",
  "card.time.just_now": "Just nu",
  "card.time.minutes_ago": "{count}m sedan",
  "card.time.unknown": "Ok\xE4nt",
  "context_menu.copy_ip": "Kopiera IP-adress",
  "context_menu.copy_mac": "Kopiera MAC-adress",
  "context_menu.restart": "Starta om enhet",
  "context_menu.view_details": "Visa detaljer",
  "context_menu.view_ports": "Visa portar",
  "editor.card_height": "Korth\xF6jd (valfritt)",
  "editor.entry_id": "UniFi Network Map-instans",
  "editor.no_entries": "Inga UniFi Network Map-integrationer hittades. L\xE4gg till en f\xF6rst.",
  "editor.theme": "Tema",
  "editor.theme.dark": "M\xF6rkt",
  "editor.theme.light": "Ljust",
  "editor.theme.unifi": "UniFi (standard)",
  "editor.theme.unifi_dark": "UniFi M\xF6rkt",
  "editor.ssid_filter": "Visa bara Wi-Fi-n\xE4tverk (valfritt)",
  "editor.ssid_filter.helper": "SSID-namn separerade med kommatecken, t.ex. MittIoTWiFi. Visar tr\xE5dl\xF6sa klienter i dessa n\xE4tverk. L\xE4mna tomt f\xF6r att visa hela platsen.",
  "editor.vlan_filter": "Visa bara VLAN (valfritt)",
  "editor.vlan_filter.helper": "VLAN-ID:n separerade med kommatecken, t.ex. 20, 30. Visar tr\xE5dbundna och tr\xE5dl\xF6sa klienter i dessa VLAN. L\xE4mna tomt f\xF6r att visa hela platsen.",
  "editor.svg_theme": "Kartf\xE4rger",
  "editor.svg_theme.unifi": "UniFi (standard)",
  "editor.svg_theme.unifi_dark": "UniFi M\xF6rkt",
  "editor.svg_theme.minimal": "Minimal",
  "editor.svg_theme.minimal_dark": "Minimal M\xF6rkt",
  "editor.svg_theme.classic": "Klassisk",
  "editor.svg_theme.classic_dark": "Klassisk M\xF6rkt",
  "editor.icon_set": "Ikonstil",
  "editor.icon_set.modern": "Modern (standard)",
  "editor.icon_set.isometric": "Isometrisk",
  "edge_tooltip.band_24": "2.4GHz",
  "edge_tooltip.band_5": "5GHz",
  "edge_tooltip.band_6": "6GHz",
  "edge_tooltip.channel": "Kanal {channel}{suffix}",
  "edge_tooltip.poe": "PoE-driven",
  "edge_tooltip.speed_gbps": "{speed} Gbps",
  "edge_tooltip.speed_mbps": "{speed} Mbps",
  "edge_tooltip.wired": "Tr\xE5dbunden",
  "edge_tooltip.wireless": "Tr\xE5dl\xF6s",
  "entity_modal.device_info": "Enhetsinformation",
  "entity_modal.device_type": "Enhetstyp",
  "entity_modal.ip": "IP-adress",
  "entity_modal.last_changed": "Senast \xE4ndrad",
  "entity_modal.mac": "MAC-adress",
  "entity_modal.model": "Modell",
  "entity_modal.no_entities": "Inga Home Assistant-entiteter hittades f\xF6r denna enhet",
  "entity_modal.related_entities": "Relaterade entiteter",
  "entity_modal.related_entities_count": "Relaterade entiteter ({count})",
  "entity_modal.status": "Status",
  "entity_modal.status_offline": "Offline",
  "entity_modal.status_online": "Online",
  "entity_modal.status_unknown": "Ok\xE4nd",
  "panel.actions.copy_ip": "Kopiera IP-adress",
  "panel.actions.copy_mac": "Kopiera MAC-adress",
  "panel.actions.entity": "Entitet",
  "panel.actions.no_entity": "Ingen Home Assistant-entitet l\xE4nkad",
  "panel.actions.title": "Snabb\xE5tg\xE4rder",
  "panel.actions.view_entity": "Visa entitetsdetaljer",
  "panel.actions.view_ports": "Visa port\xF6versikt",
  "panel.badge.poe": "PoE",
  "panel.badge.wifi": "WiFi",
  "panel.connected_devices": "Anslutna enheter",
  "panel.device_breakdown": "Enhetsf\xF6rdelning",
  "panel.device_info": "Enhetsinformation",
  "panel.device_type.access_points": "Accesspunkter",
  "panel.device_type.clients": "Klienter",
  "panel.device_type.gateways": "Gateways",
  "panel.device_type.other": "\xD6vriga",
  "panel.device_type.switches": "Switchar",
  "panel.entities": "Home Assistant-entiteter",
  "panel.hint": "Klicka p\xE5 en nod i kartan f\xF6r att se detaljer",
  "panel.loading": "Laddar n\xE4tverksdata...",
  "panel.network": "N\xE4tverk",
  "panel.network_info": "N\xE4tverksinformation",
  "panel.no_connections": "Inga anslutningar",
  "panel.no_data": "Ingen data tillg\xE4nglig",
  "panel.overview": "N\xE4tverks\xF6versikt",
  "panel.overview.connections": "Anslutningar",
  "panel.overview.total_nodes": "Totalt antal noder",
  "panel.stats.connection": "Anslutningsstatistik",
  "panel.stats.connection_poe": "PoE-driven",
  "panel.stats.ip": "IP-adress",
  "panel.stats.mac": "MAC-adress",
  "panel.stats.model": "Modell",
  "panel.stats.noise": "Brus",
  "panel.stats.rx_rate": "Mottagningshastighet",
  "panel.stats.satisfaction": "N\xF6jdhet",
  "panel.stats.signal": "Signal",
  "panel.stats.signal_quality.excellent": "Utm\xE4rkt",
  "panel.stats.signal_quality.fair": "Godtagbar",
  "panel.stats.signal_quality.good": "Bra",
  "panel.stats.signal_quality.poor": "D\xE5lig",
  "panel.stats.total_connections": "Totalt antal anslutningar",
  "panel.stats.tx_rate": "S\xE4ndningshastighet",
  "panel.stats.wired": "Tr\xE5dbunden",
  "panel.stats.wireless": "Tr\xE5dl\xF6s",
  "panel.stats.wireless_clients": "Tr\xE5dl\xF6sa klienter",
  "panel.stats.wireless_signal": "Tr\xE5dl\xF6s signal",
  "panel.status.last_changed": "Senast \xE4ndrad",
  "panel.status.live": "Livestatus",
  "panel.status.offline": "Offline",
  "panel.status.online": "Online",
  "panel.status.status": "Status",
  "panel.status.unknown": "Ok\xE4nd",
  "panel.tabs.actions": "\xC5tg\xE4rder",
  "panel.tabs.overview": "\xD6versikt",
  "panel.tabs.stats": "Statistik",
  "panel.vlan": "VLAN",
  "panel.vlan_id": "VLAN-ID",
  "panel.vpn.interface": "Gr\xE4nssnitt",
  "panel.vpn.remote_subnets": "Fj\xE4rrsubn\xE4t",
  "panel.vpn.status_down": "Inaktiv",
  "panel.vpn.status_up": "Aktiv",
  "panel.vpn.type": "Typ",
  "panel.vpn_tunnels": "VPN-tunnlar",
  "port_modal.empty": "Tom",
  "port_modal.no_ports": "Ingen portinformation tillg\xE4nglig",
  "port_modal.port": "Port {port}",
  "port_modal.title": "Port\xF6versikt",
  "toast.copied": "Kopierat!",
  "toast.copy_ip": "IP-adress kopierad!",
  "toast.copy_mac": "MAC-adress kopierad!",
  "toast.no_entity": "Ingen entitet hittades f\xF6r denna enhet",
  "toast.restart_sent": "Omstartskommando skickat"
};

// src/card/shared/localize.ts
var TRANSLATIONS = {
  da,
  de,
  en,
  es,
  fi,
  fr,
  is,
  nb,
  nl,
  sv
};
function normalizeLanguage(language) {
  if (!language) return void 0;
  const base = language.toLowerCase().split("-")[0];
  return base in TRANSLATIONS ? base : void 0;
}
function formatTemplate(template, replacements) {
  if (!replacements) return template;
  let result = template;
  for (const [key, value] of Object.entries(replacements)) {
    const token = `{${key}}`;
    result = result.split(token).join(String(value));
  }
  return result;
}
function createLocalize(hass) {
  const language = normalizeLanguage(hass?.locale?.language) || normalizeLanguage(hass?.language) || normalizeLanguage(navigator.language) || "en";
  return (key, replacements) => {
    const dict = TRANSLATIONS[language] ?? TRANSLATIONS.en;
    const template = dict[key] ?? TRANSLATIONS.en[key] ?? key;
    return formatTemplate(template, replacements);
  };
}

// src/card/interaction/context-menu-state.ts
function createContextMenuController() {
  return {};
}
function openContextMenu(params) {
  const container = document.createElement("div");
  container.innerHTML = params.renderMenu(params.menu.nodeId);
  const menuEl = container.firstElementChild;
  if (!menuEl) {
    return;
  }
  document.body.appendChild(menuEl);
  params.controller.menu = params.menu;
  params.controller.element = menuEl;
  positionContextMenu(menuEl, params.menu.x, params.menu.y);
  wireContextMenuEvents(
    menuEl,
    () => closeContextMenu(params.controller),
    (action, mac, ip) => params.onAction(action, params.menu.nodeId, mac, ip)
  );
}
function closeContextMenu(controller) {
  if (controller.element) {
    controller.element._cleanup?.();
    controller.element.remove();
  }
  controller.element = void 0;
  controller.menu = void 0;
}
function positionContextMenu(menu, x, y) {
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
  requestAnimationFrame(() => {
    const rect = menu.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let adjustedX = x;
    let adjustedY = y;
    if (rect.right > viewportWidth) {
      adjustedX = viewportWidth - rect.width - 8;
    }
    if (rect.bottom > viewportHeight) {
      adjustedY = viewportHeight - rect.height - 8;
    }
    if (adjustedX < 8) {
      adjustedX = 8;
    }
    if (adjustedY < 8) {
      adjustedY = 8;
    }
    menu.style.left = `${adjustedX}px`;
    menu.style.top = `${adjustedY}px`;
  });
}
function wireContextMenuEvents(menu, onClose, onAction) {
  const handleClick = (event) => {
    const target = event.target;
    const result = parseContextMenuAction(target);
    if (!result) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    onAction(result.action, result.mac, result.ip);
  };
  const handleClickOutside = (event) => {
    if (!menu.contains(event.target)) {
      onClose();
    }
  };
  menu.addEventListener("click", handleClick);
  document.addEventListener("click", handleClickOutside);
  const unbindEscape = bindEscapeToClose(onClose);
  menu._cleanup = () => {
    menu.removeEventListener("click", handleClick);
    document.removeEventListener("click", handleClickOutside);
    unbindEscape();
  };
}

// src/card/interaction/selection.ts
function createSelectionState() {
  return {};
}
function selectNode(state, nodeName) {
  state.selectedNode = nodeName;
}
function clearSelectedNode(state) {
  state.selectedNode = void 0;
}
function setHoveredNode(state, nodeName) {
  state.hoveredNode = nodeName ?? void 0;
}
function setHoveredEdge(state, edge) {
  state.hoveredEdge = edge ?? void 0;
}

// src/card/ui/filter-bar.ts
function countDeviceTypes(nodeTypes) {
  const counts = {
    gateway: 0,
    switch: 0,
    ap: 0,
    client: 0,
    other: 0
  };
  for (const type of Object.values(nodeTypes)) {
    if (type === "gateway" || type === "switch" || type === "ap") {
      counts[type]++;
    } else if (CLIENT_SUBTYPES.includes(type)) {
      counts.client++;
    } else {
      counts.other++;
    }
  }
  return counts;
}

// src/card/interaction/network-filter.ts
function parseNetworkFilter(config) {
  const vlans = new Set(parseVlanIds(config.vlan_filter));
  const ssids = new Set(parseSsids(config.ssid_filter));
  return vlans.size > 0 || ssids.size > 0 ? { vlans, ssids } : null;
}
function parseVlanIds(value) {
  return toList(value).map(toVlanId).filter((id) => id !== null);
}
function parseSsids(value) {
  return toList(value).filter((item) => typeof item === "string" && item.trim() !== "").map((item) => item.trim());
}
function networkVisibleNodes(payload, filter) {
  const nodeTypes = payload.node_types ?? {};
  const gateways = Object.keys(nodeTypes).filter((id) => nodeTypes[id] === "gateway");
  const matches = matchingClients(payload, filter);
  if (gateways.length === 0) {
    return /* @__PURE__ */ new Set([...infrastructureNodes(nodeTypes), ...matches]);
  }
  const parents = parentsTowardGateways(payload.edges ?? [], nodeTypes, gateways);
  const visible = new Set(gateways);
  for (const client of matches) {
    addPathToGateway(client, parents, visible);
  }
  return visible;
}
function toList(value) {
  if (value === void 0 || value === null) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
}
function toVlanId(value) {
  const id = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  return typeof id === "number" && Number.isInteger(id) && id >= 1 && id <= 4094 ? id : null;
}
function isClient(type) {
  return type !== void 0 && normalizeDeviceType(type) === "client";
}
function infrastructureNodes(nodeTypes) {
  return Object.keys(nodeTypes).filter((id) => !isClient(nodeTypes[id]));
}
function matchingClients(payload, filter) {
  const nodeTypes = payload.node_types ?? {};
  const vlans = payload.node_vlans ?? {};
  const ssids = payload.node_ssids ?? {};
  return Object.keys(nodeTypes).filter((id) => {
    if (!isClient(nodeTypes[id])) {
      return false;
    }
    const vlan = vlans[id];
    const ssid = ssids[id];
    return vlan != null && filter.vlans.has(vlan) || ssid != null && filter.ssids.has(ssid);
  });
}
function parentsTowardGateways(edges, nodeTypes, gateways) {
  const neighbors = buildNeighbors(edges);
  const parents = /* @__PURE__ */ new Map();
  const seen = new Set(gateways);
  const queue = [...gateways];
  while (queue.length > 0) {
    const node = queue.shift();
    if (isClient(nodeTypes[node])) {
      continue;
    }
    for (const next of neighbors.get(node) ?? []) {
      if (!seen.has(next)) {
        seen.add(next);
        parents.set(next, node);
        queue.push(next);
      }
    }
  }
  return parents;
}
function buildNeighbors(edges) {
  const neighbors = /* @__PURE__ */ new Map();
  const link = (from, to) => {
    const list = neighbors.get(from);
    if (list) {
      list.push(to);
    } else {
      neighbors.set(from, [to]);
    }
  };
  for (const edge of edges) {
    link(edge.left, edge.right);
    link(edge.right, edge.left);
  }
  return neighbors;
}
function addPathToGateway(node, parents, visible) {
  let current = node;
  while (current !== void 0 && !visible.has(current)) {
    visible.add(current);
    current = parents.get(current);
  }
}

// src/card/interaction/viewport.ts
var BASE_VIEWBOXES = /* @__PURE__ */ new WeakMap();
function bindViewportInteractions(params) {
  const { viewport, svg: svg3, state, options, handlers, callbacks, bindings } = params;
  viewport.onwheel = (event) => onWheel(event, svg3, state, options, callbacks);
  viewport.onpointerdown = (event) => onPointerDown(event, state, bindings.controls);
  viewport.onpointermove = (event) => onPointerMove(event, svg3, state, options, handlers, callbacks, bindings.tooltip);
  viewport.onpointerup = (event) => onPointerUp(event, state);
  viewport.onpointercancel = (event) => onPointerUp(event, state);
  viewport.onpointerleave = () => {
    callbacks.onHoverEdge(null);
    callbacks.onHoverNode(null);
    hideTooltip(bindings.tooltip);
  };
  viewport.onclick = (event) => onClick(event, state, handlers, callbacks, bindings.tooltip);
  viewport.oncontextmenu = (event) => onContextMenu(event, state, handlers, callbacks);
}
function applyTransform(svg3, transform, isPanning) {
  svg3.style.cursor = isPanning ? "grabbing" : "grab";
  svg3.style.transform = "none";
  const baseViewBox = getBaseViewBox(svg3);
  if (!baseViewBox) {
    return;
  }
  const viewportSize = getViewportSize(svg3);
  const viewBox = computeViewBox(transform, baseViewBox, viewportSize);
  setViewBox(svg3, viewBox);
}
function applyZoom(svg3, delta, state, options, callbacks) {
  const nextScale = Math.min(
    options.maxZoomScale,
    Math.max(options.minZoomScale, state.viewTransform.scale + delta)
  );
  state.viewTransform.scale = Number(nextScale.toFixed(2));
  callbacks.onUpdateTransform(state.viewTransform);
  applyTransform(svg3, state.viewTransform, state.isPanning);
}
function resetView(svg3, state, callbacks) {
  state.viewTransform = { x: 0, y: 0, scale: 1 };
  callbacks.onUpdateTransform(state.viewTransform);
  applyTransform(svg3, state.viewTransform, state.isPanning);
}
function onWheel(event, svg3, state, options, callbacks) {
  event.preventDefault();
  const delta = event.deltaY > 0 ? -options.zoomIncrement : options.zoomIncrement;
  applyZoom(svg3, delta, state, options, callbacks);
}
function onPointerDown(event, state, controls) {
  if (isControlTarget(event.target, controls)) {
    return;
  }
  state.activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  event.currentTarget.setPointerCapture(event.pointerId);
  if (state.activePointers.size === 2) {
    const [p1, p2] = Array.from(state.activePointers.values());
    state.pinchStartDistance = getDistance(p1, p2);
    state.pinchStartScale = state.viewTransform.scale;
    state.isPanning = false;
    state.panStart = null;
  } else if (state.activePointers.size === 1) {
    state.isPanning = true;
    state.panMoved = false;
    state.panStart = {
      x: event.clientX - state.viewTransform.x,
      y: event.clientY - state.viewTransform.y
    };
  }
}
function onPointerMove(event, svg3, state, options, handlers, callbacks, tooltip) {
  updateActivePointer(state, event);
  if (handlePinchZoom(svg3, state, options, callbacks)) {
    return;
  }
  if (handlePan(svg3, state, event, options, callbacks)) {
    return;
  }
  handleHover(event, options, handlers, callbacks, tooltip);
}
function updateActivePointer(state, event) {
  if (state.activePointers.has(event.pointerId)) {
    state.activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }
}
function handlePinchZoom(svg3, state, options, callbacks) {
  if (state.activePointers.size !== 2 || state.pinchStartDistance === null || state.pinchStartScale === null) {
    return false;
  }
  const [p1, p2] = Array.from(state.activePointers.values());
  const currentDistance = getDistance(p1, p2);
  const scaleFactor = currentDistance / state.pinchStartDistance;
  const newScale = Math.min(
    options.maxZoomScale,
    Math.max(options.minZoomScale, state.pinchStartScale * scaleFactor)
  );
  state.viewTransform.scale = Number(newScale.toFixed(2));
  state.panMoved = true;
  callbacks.onUpdateTransform(state.viewTransform);
  applyTransform(svg3, state.viewTransform, state.isPanning);
  return true;
}
function handlePan(svg3, state, event, options, callbacks) {
  if (!state.isPanning || !state.panStart) {
    return false;
  }
  const nextX = event.clientX - state.panStart.x;
  const nextY = event.clientY - state.panStart.y;
  if (Math.abs(nextX - state.viewTransform.x) > options.minPanMovementThreshold || Math.abs(nextY - state.viewTransform.y) > options.minPanMovementThreshold) {
    state.panMoved = true;
  }
  state.viewTransform.x = nextX;
  state.viewTransform.y = nextY;
  callbacks.onUpdateTransform(state.viewTransform);
  applyTransform(svg3, state.viewTransform, state.isPanning);
  return true;
}
function handleHover(event, options, handlers, callbacks, tooltip) {
  const edge = handlers.findEdge(event.target);
  if (edge) {
    showEdgeTooltip(edge, event, options, handlers, callbacks, tooltip);
    return;
  }
  callbacks.onHoverEdge(null);
  const label = handlers.resolveNodeId(event);
  if (!label) {
    callbacks.onHoverNode(null);
    hideTooltip(tooltip);
    return;
  }
  showNodeTooltip(label, event, options, handlers, callbacks, tooltip);
}
function showEdgeTooltip(edge, event, options, handlers, callbacks, tooltip) {
  callbacks.onHoverEdge(edge);
  callbacks.onHoverNode(null);
  tooltip.hidden = false;
  tooltip.classList.add("unifi-network-map__tooltip--edge");
  tooltip.innerHTML = handlers.renderEdgeTooltip(edge);
  tooltip.style.transform = "none";
  positionTooltip(tooltip, event, options.tooltipOffsetPx);
}
function showNodeTooltip(nodeId, event, options, handlers, callbacks, tooltip) {
  callbacks.onHoverNode(nodeId);
  tooltip.hidden = false;
  tooltip.classList.remove("unifi-network-map__tooltip--edge");
  tooltip.textContent = handlers.resolveNodeName(nodeId);
  tooltip.style.transform = "none";
  positionTooltip(tooltip, event, options.tooltipOffsetPx);
}
function onPointerUp(event, state) {
  state.activePointers.delete(event.pointerId);
  if (state.activePointers.size < 2) {
    state.pinchStartDistance = null;
    state.pinchStartScale = null;
  }
  if (state.activePointers.size === 0) {
    state.isPanning = false;
    state.panStart = null;
  }
}
function onClick(event, state, handlers, callbacks, tooltip) {
  if (isControlTarget(event.target, null)) {
    return;
  }
  if (state.panMoved) {
    return;
  }
  const label = resolveNodeAtEvent(event, handlers);
  if (!label) {
    return;
  }
  callbacks.onNodeSelected(label);
  hideTooltip(tooltip);
}
function resolveNodeAtEvent(event, handlers) {
  const resolved = handlers.resolveNodeId(event);
  if (resolved) {
    return resolved;
  }
  const viewport = event.currentTarget || event.target?.closest(".unifi-network-map__viewport");
  const svg3 = viewport?.querySelector("svg");
  return svg3 ? findNodeAtPoint(svg3, event.clientX, event.clientY) : null;
}
function onContextMenu(event, state, handlers, callbacks) {
  const nodeName = resolveNodeAtEvent(event, handlers);
  if (!nodeName) {
    return;
  }
  event.preventDefault();
  callbacks.onOpenContextMenu(event.clientX, event.clientY, nodeName);
}
function findNodeAtPoint(svg3, clientX, clientY) {
  const nodes = svg3.querySelectorAll("[data-node-id]");
  for (const node of nodes) {
    const rect = node.getBoundingClientRect();
    if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
      return node.getAttribute("data-node-id");
    }
  }
  return null;
}
function hideTooltip(tooltip) {
  tooltip.hidden = true;
  tooltip.classList.remove("unifi-network-map__tooltip--edge");
}
function positionTooltip(tooltip, event, offset) {
  const viewport = event.currentTarget ?? tooltip.closest(".unifi-network-map__viewport");
  const viewportRect = viewport?.getBoundingClientRect();
  if (!viewportRect) {
    tooltip.style.left = `${event.clientX + offset}px`;
    tooltip.style.top = `${event.clientY + offset}px`;
    return;
  }
  const cursorX = event.clientX - viewportRect.left;
  const cursorY = event.clientY - viewportRect.top;
  let left = cursorX + offset;
  let top = cursorY + offset;
  const tooltipRect = tooltip.getBoundingClientRect();
  const tooltipWidth = tooltipRect.width || 150;
  const tooltipHeight = tooltipRect.height || 40;
  if (left + tooltipWidth > viewportRect.width) {
    left = cursorX - tooltipWidth - offset;
  }
  if (top + tooltipHeight > viewportRect.height) {
    top = cursorY - tooltipHeight - offset;
  }
  if (left < 0) {
    left = offset;
  }
  if (top < 0) {
    top = offset;
  }
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}
function isControlTarget(target, controls) {
  if (target?.closest(".filter-bar") || target?.closest(".filter-bar-container")) {
    return true;
  }
  if (!controls) {
    return Boolean(target?.closest(".unifi-network-map__controls"));
  }
  return controls.contains(target) || Boolean(target?.closest(".unifi-network-map__controls"));
}
function getDistance(p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  return Math.sqrt(dx * dx + dy * dy);
}
function getBaseViewBox(svg3) {
  const cached = BASE_VIEWBOXES.get(svg3);
  if (cached) return cached;
  const fromAttribute = parseViewBox(svg3.getAttribute("viewBox"));
  const base = fromAttribute ?? buildFallbackViewBox(svg3);
  if (!base) return null;
  BASE_VIEWBOXES.set(svg3, base);
  if (!fromAttribute) {
    setViewBox(svg3, base);
  }
  return base;
}
function parseViewBox(value) {
  if (!value) return null;
  const parts = value.trim().split(/[\s,]+/).map(Number);
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part))) {
    return null;
  }
  return { x: parts[0], y: parts[1], width: parts[2], height: parts[3] };
}
function buildFallbackViewBox(svg3) {
  return viewBoxFromSizeAttributes(svg3) ?? viewBoxFromBoundingBox(svg3) ?? viewBoxFromRect(svg3);
}
function viewBoxFromSizeAttributes(svg3) {
  const width = readNumericAttribute(svg3, "width");
  const height = readNumericAttribute(svg3, "height");
  if (!width || !height) return null;
  return { x: 0, y: 0, width, height };
}
function readNumericAttribute(svg3, name) {
  const value = svg3.getAttribute(name);
  if (!value) return null;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}
function viewBoxFromBoundingBox(svg3) {
  try {
    const bbox = svg3.getBBox();
    if (!bbox.width || !bbox.height) return null;
    return { x: bbox.x, y: bbox.y, width: bbox.width, height: bbox.height };
  } catch {
    return null;
  }
}
function viewBoxFromRect(svg3) {
  const rect = svg3.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  return { x: 0, y: 0, width: rect.width, height: rect.height };
}
function getViewportSize(svg3) {
  const rect = svg3.getBoundingClientRect();
  return { width: rect.width, height: rect.height };
}
function computeViewBox(transform, base, viewportSize) {
  const scale = transform.scale || 1;
  const width = base.width / scale;
  const height = base.height / scale;
  const xOffset = panOffset(transform.x, base.width, viewportSize.width, scale);
  const yOffset = panOffset(transform.y, base.height, viewportSize.height, scale);
  return { x: base.x - xOffset, y: base.y - yOffset, width, height };
}
function panOffset(panPx, baseSize, viewportSize, scale) {
  if (!viewportSize || !scale) return 0;
  return panPx * baseSize / (viewportSize * scale);
}
function setViewBox(svg3, viewBox) {
  const values = [viewBox.x, viewBox.y, viewBox.width, viewBox.height].map(
    (value) => Number(value.toFixed(2))
  );
  svg3.setAttribute("viewBox", values.join(" "));
}
function createDefaultViewportState() {
  return {
    viewTransform: { x: 0, y: 0, scale: 1 },
    isPanning: false,
    panStart: null,
    panMoved: false,
    activePointers: /* @__PURE__ */ new Map(),
    pinchStartDistance: null,
    pinchStartScale: null
  };
}
function createDefaultViewportHandlers(edges, getIcon, localize, nodeNames) {
  return {
    resolveNodeId: (event) => resolveNodeId(event),
    resolveNodeName: (id) => nodeNames?.[id] ?? id,
    findEdge: (target) => edges ? findEdgeFromTarget(target, edges) : null,
    renderEdgeTooltip: (edge) => renderEdgeTooltip(edge, getIcon, localize)
  };
}

// src/card/ui/styles.ts
var OVERLAY_STYLES = `
  /* Entity Modal Styles (appended to document.body) */
  .entity-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    backdrop-filter: blur(4px);
  }
  .entity-modal {
    background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
    border-radius: 16px;
    width: 90%;
    max-width: 480px;
    max-height: 85vh;
    overflow: hidden;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(148, 163, 184, 0.2);
  }
  .entity-modal__header {
    padding: 20px 24px;
    background: rgba(148, 163, 184, 0.1);
    border-bottom: 1px solid rgba(148, 163, 184, 0.2);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .entity-modal__title {
    font-size: 18px;
    font-weight: 600;
    color: #f8fafc;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .entity-modal__close {
    background: transparent;
    border: none;
    color: #94a3b8;
    font-size: 24px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: all 0.2s;
  }
  .entity-modal__close:hover {
    background: rgba(148, 163, 184, 0.2);
    color: #f8fafc;
  }
  .entity-modal__body {
    padding: 20px 24px;
    overflow-x: hidden;
    overflow-y: auto;
    max-height: calc(85vh - 80px);
  }
  .entity-modal__section {
    margin-bottom: 20px;
  }
  .entity-modal__section:last-child {
    margin-bottom: 0;
  }
  .entity-modal__section-title {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #64748b;
    margin-bottom: 12px;
  }
  .entity-modal__info-grid {
    display: grid;
    gap: 8px;
  }
  .entity-modal__info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 14px;
    background: rgba(30, 41, 59, 0.5);
    border-radius: 8px;
    border: 1px solid rgba(148, 163, 184, 0.1);
  }
  .entity-modal__info-label {
    color: #94a3b8;
    font-size: 13px;
  }
  .entity-modal__info-value {
    color: #f8fafc;
    font-size: 13px;
    font-weight: 500;
    font-family: monospace;
  }
  .entity-modal__entity-list {
    display: grid;
    gap: 8px;
    padding-bottom: 28px;
  }
  .entity-modal__entity-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 14px;
    background: rgba(30, 41, 59, 0.5);
    border-radius: 10px;
    border: 1px solid rgba(148, 163, 184, 0.1);
    cursor: pointer;
    transition: all 0.2s;
    overflow: hidden;
    max-width: 100%;
  }
  .entity-modal__entity-item:hover {
    background: rgba(59, 130, 246, 0.15);
    border-color: rgba(59, 130, 246, 0.3);
  }
  .entity-modal__entity-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    flex: 1;
    overflow: hidden;
  }
  .entity-modal__entity-name {
    color: #f8fafc;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .entity-modal__entity-id {
    color: #64748b;
    font-size: 11px;
    font-family: monospace;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .entity-modal__entity-state {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .entity-modal__state-badge {
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 500;
    max-width: 100px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .entity-modal__state-badge--home,
  .entity-modal__state-badge--on {
    background: rgba(34, 197, 94, 0.2);
    color: #4ade80;
  }
  .entity-modal__state-badge--not_home,
  .entity-modal__state-badge--off {
    background: rgba(239, 68, 68, 0.2);
    color: #f87171;
  }
  .entity-modal__state-badge--default {
    background: rgba(148, 163, 184, 0.2);
    color: #94a3b8;
  }
  .entity-modal__domain-icon {
    font-size: 20px;
    flex-shrink: 0;
    margin-right: 12px;
  }
  .entity-modal__arrow {
    color: #64748b;
    margin-left: 8px;
  }
  .panel-empty__text {
    color: #64748b;
    font-size: 13px;
  }

  /* Light theme modal */
  .entity-modal-overlay[data-theme="light"] .entity-modal {
    background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
  }
  .entity-modal-overlay[data-theme="light"] .entity-modal__header {
    background: rgba(148, 163, 184, 0.15);
    border-bottom-color: rgba(148, 163, 184, 0.3);
  }
  .entity-modal-overlay[data-theme="light"] .entity-modal__title { color: #0f172a; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__close { color: #64748b; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__close:hover { background: rgba(15, 23, 42, 0.1); color: #0f172a; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__section-title { color: #475569; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__info-row { background: rgba(15, 23, 42, 0.04); }
  .entity-modal-overlay[data-theme="light"] .entity-modal__info-label { color: #64748b; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__info-value { color: #0f172a; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__entity-item { background: rgba(15, 23, 42, 0.04); }
  .entity-modal-overlay[data-theme="light"] .entity-modal__entity-item:hover { background: rgba(59, 130, 246, 0.1); }
  .entity-modal-overlay[data-theme="light"] .entity-modal__entity-name { color: #0f172a; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__entity-id { color: #64748b; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__state-badge--home,
  .entity-modal-overlay[data-theme="light"] .entity-modal__state-badge--on { background: rgba(34, 197, 94, 0.15); color: #16a34a; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__state-badge--not_home,
  .entity-modal-overlay[data-theme="light"] .entity-modal__state-badge--off { background: rgba(239, 68, 68, 0.15); color: #dc2626; }
  .entity-modal-overlay[data-theme="light"] .entity-modal__state-badge--default { background: rgba(107, 114, 128, 0.15); color: #6b7280; }

  /* Context Menu (appended to document.body) */
  .context-menu {
    position: fixed;
    z-index: 1001;
    background: rgba(15, 23, 42, 0.98);
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 12px;
    padding: 6px;
    min-width: 180px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(12px);
  }
  .context-menu__header {
    padding: 8px 12px;
    border-bottom: 1px solid rgba(148, 163, 184, 0.1);
    margin-bottom: 4px;
  }
  .context-menu__title {
    font-size: 12px;
    font-weight: 600;
    color: #f1f5f9;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 200px;
  }
  .context-menu__type {
    font-size: 10px;
    color: #64748b;
    margin-top: 2px;
    text-transform: capitalize;
  }
  .context-menu__item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 12px;
    background: transparent;
    border: none;
    border-radius: 8px;
    color: #e2e8f0;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.15s ease;
    text-align: left;
  }
  .context-menu__item:hover {
    background: rgba(59, 130, 246, 0.15);
    color: #60a5fa;
  }
  .context-menu__item:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .context-menu__item:disabled:hover {
    background: transparent;
    color: #e2e8f0;
  }
  .context-menu__icon {
    font-size: 14px;
    width: 20px;
    text-align: center;
  }
  .context-menu__divider {
    height: 1px;
    background: rgba(148, 163, 184, 0.1);
    margin: 4px 0;
  }
  .context-menu__item--danger:hover {
    background: rgba(239, 68, 68, 0.15);
    color: #f87171;
  }

  /* Light theme context menu */
  .context-menu[data-theme="light"] {
    background: rgba(255, 255, 255, 0.98);
    border-color: rgba(148, 163, 184, 0.3);
  }
  .context-menu[data-theme="light"] .context-menu__title { color: #0f172a; }
  .context-menu[data-theme="light"] .context-menu__type { color: #64748b; }
  .context-menu[data-theme="light"] .context-menu__item { color: #0f172a; }
  .context-menu[data-theme="light"] .context-menu__item:hover { background: rgba(59, 130, 246, 0.1); color: #1d4ed8; }
  .context-menu[data-theme="light"] .context-menu__item--danger:hover { background: rgba(239, 68, 68, 0.1); color: #dc2626; }
  .context-menu[data-theme="light"] .context-menu__divider { background: rgba(148, 163, 184, 0.2); }

  /* UniFi theme entity modal (global) */
  .entity-modal-overlay[data-theme="unifi"] .entity-modal { background: #ffffff; border: 1px solid #e5e7eb; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__header { background: #f9fafb; border-bottom: 1px solid #e5e7eb; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__title { color: #1a1a1a; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__close { color: #6b7280; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__close:hover { background: #f3f4f6; color: #1a1a1a; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__section-title { color: #6b7280; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__info-row { background: #f9fafb; border: 1px solid #e5e7eb; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__info-label { color: #6b7280; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__info-value { color: #1a1a1a; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__entity-item { background: #f9fafb; border: 1px solid #e5e7eb; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__entity-item:hover { background: #f3f4f6; border-color: #006fff; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__entity-name { color: #1a1a1a; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__entity-id { color: #6b7280; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__state-badge--home,
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__state-badge--on { background: rgba(0, 168, 107, 0.1); color: #00a86b; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__state-badge--not_home,
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__state-badge--off { background: rgba(239, 68, 68, 0.1); color: #dc2626; }
  .entity-modal-overlay[data-theme="unifi"] .entity-modal__state-badge--default { background: #f3f4f6; color: #6b7280; }

  /* UniFi theme context menu (global) */
  .context-menu[data-theme="unifi"] { background: #ffffff; border: 1px solid #e5e7eb; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }
  .context-menu[data-theme="unifi"] .context-menu__header { border-bottom: 1px solid #e5e7eb; }
  .context-menu[data-theme="unifi"] .context-menu__title { color: #1a1a1a; }
  .context-menu[data-theme="unifi"] .context-menu__type { color: #6b7280; }
  .context-menu[data-theme="unifi"] .context-menu__item { color: #374151; }
  .context-menu[data-theme="unifi"] .context-menu__item:hover { background: rgba(0, 111, 255, 0.1); color: #006fff; }
  .context-menu[data-theme="unifi"] .context-menu__item--danger:hover { background: rgba(239, 68, 68, 0.1); color: #dc2626; }
  .context-menu[data-theme="unifi"] .context-menu__divider { background: #e5e7eb; }

  /* UniFi Dark theme entity modal (global) */
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal { background: #1a1a1a; border: 1px solid #2a2a2a; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__header { background: #151515; border-bottom: 1px solid #2a2a2a; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__title { color: #ffffff; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__close { color: #9ca3af; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__close:hover { background: #252525; color: #ffffff; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__section-title { color: #9ca3af; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__info-row { background: #151515; border: 1px solid #2a2a2a; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__info-label { color: #9ca3af; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__info-value { color: #e5e5e5; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__entity-item { background: #151515; border: 1px solid #2a2a2a; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__entity-item:hover { background: #1f1f1f; border-color: #006fff; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__entity-name { color: #e5e5e5; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__entity-id { color: #9ca3af; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__state-badge--home,
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__state-badge--on { background: rgba(0, 168, 107, 0.15); color: #00d68f; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__state-badge--not_home,
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__state-badge--off { background: rgba(239, 68, 68, 0.15); color: #f87171; }
  .entity-modal-overlay[data-theme="unifi-dark"] .entity-modal__state-badge--default { background: #1f1f1f; color: #9ca3af; }

  /* UniFi Dark theme context menu (global) */
  .context-menu[data-theme="unifi-dark"] { background: #1a1a1a; border: 1px solid #2a2a2a; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3); }
  .context-menu[data-theme="unifi-dark"] .context-menu__header { border-bottom: 1px solid #2a2a2a; }
  .context-menu[data-theme="unifi-dark"] .context-menu__title { color: #ffffff; }
  .context-menu[data-theme="unifi-dark"] .context-menu__type { color: #9ca3af; }
  .context-menu[data-theme="unifi-dark"] .context-menu__item { color: #e5e5e5; }
  .context-menu[data-theme="unifi-dark"] .context-menu__item:hover { background: rgba(0, 111, 255, 0.15); color: #3b9eff; }
  .context-menu[data-theme="unifi-dark"] .context-menu__item--danger:hover { background: rgba(239, 68, 68, 0.15); color: #f87171; }
  .context-menu[data-theme="unifi-dark"] .context-menu__divider { background: #2a2a2a; }
`;
var CARD_STYLES = `
  unifi-network-map { display: block; }
  unifi-network-map ha-card { display: flex; flex-direction: column; box-sizing: border-box; container-type: inline-size; }
  .unifi-network-map__layout { display: grid; grid-template-columns: minmax(0, 2.5fr) minmax(280px, 1fr); gap: 12px; padding: 12px; flex: 1; min-height: 0; height: 100%; }
  .unifi-network-map__viewport { position: relative; overflow: hidden; min-height: 300px; background: linear-gradient(135deg, #0b1016 0%, #111827 100%); border-radius: 12px; touch-action: none; contain: strict; isolation: isolate; height: 100%; }
  .unifi-network-map__viewport > svg { width: 100%; height: 100%; display: block; position: absolute; top: 0; left: 0; z-index: 0; }
  .unifi-network-map__viewport > svg, .unifi-network-map__viewport > svg * { pointer-events: bounding-box !important; }
  .unifi-icon { display: inline-flex; align-items: center; justify-content: center; line-height: 1; }
  .unifi-icon svg { width: 1em; height: 1em; stroke: currentColor; fill: none; }
  .unifi-network-map__controls { position: absolute; top: 8px; right: 8px; display: flex; gap: 6px; z-index: 3; }
  .unifi-network-map__controls button { background: rgba(15, 23, 42, 0.9); color: #e5e7eb; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 6px 10px; font-size: 12px; cursor: pointer; backdrop-filter: blur(8px); transition: all 0.15s ease; }
  .unifi-network-map__controls button:hover { background: rgba(59, 130, 246, 0.3); border-color: rgba(59, 130, 246, 0.5); }
  .unifi-network-map__viewport > svg text, .unifi-network-map__viewport > svg g { cursor: pointer; }
  .unifi-network-map__viewport > svg path[data-edge] { cursor: pointer; transition: stroke-width 0.15s ease, filter 0.15s ease; pointer-events: stroke; }
  .unifi-network-map__viewport > svg path[data-edge-hitbox] { stroke: transparent; stroke-width: 14; fill: none; pointer-events: stroke; }
  .unifi-network-map__viewport > svg path[data-edge]:hover { stroke-width: 4; filter: drop-shadow(0 0 4px currentColor); }

  /* Filter Bar */
  .filter-bar-container {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    z-index: 10;
    pointer-events: none;
  }
  .filter-bar {
    position: relative;
    bottom: 8px;
    z-index: 10;
    display: flex;
    gap: 4px;
    padding: 6px 8px;
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    backdrop-filter: blur(8px);
    pointer-events: auto;
  }
  .filter-button {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 6px;
    color: #e5e7eb;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s ease;
    pointer-events: auto;
  }
  .filter-button:hover {
    background: rgba(59, 130, 246, 0.2);
    border-color: rgba(59, 130, 246, 0.4);
  }
  .filter-button--active {
    background: rgba(59, 130, 246, 0.25);
    border-color: rgba(59, 130, 246, 0.5);
  }
  .filter-button--inactive {
    opacity: 0.5;
  }
  .filter-button--inactive:hover {
    opacity: 0.8;
  }
  .filter-button__icon {
    font-size: 14px;
    line-height: 1;
  }
  .filter-button__count {
    font-weight: 600;
    min-width: 16px;
    text-align: center;
  }

  /* Filtered nodes and edges */
  .unifi-network-map__viewport > svg .node--filtered,
  .unifi-network-map__viewport > svg .edge--filtered {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
  }
  .unifi-network-map__panel { padding: 0; background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%); color: #e5e7eb; border-radius: 12px; font-size: 13px; overflow: hidden; display: flex; flex-direction: column; contain: strict; min-height: 0; height: 100%; }
  .unifi-network-map__tooltip { position: absolute; z-index: 2; background: rgba(15, 23, 42, 0.95); color: #fff; padding: 8px 12px; border-radius: 8px; font-size: 12px; pointer-events: none; border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(8px); max-width: 280px; }
  .unifi-network-map__tooltip--edge { display: flex; flex-direction: column; gap: 4px; }
  .tooltip-edge__title { font-weight: 600; color: #f1f5f9; margin-bottom: 2px; }
  .tooltip-edge__row { display: flex; align-items: center; gap: 6px; color: #94a3b8; }
  .tooltip-edge__icon { font-size: 14px; width: 18px; text-align: center; }
  .tooltip-edge__label { color: #cbd5e1; }

  /* Panel Header */
  .panel-header { display: flex; align-items: center; gap: 12px; padding: 16px; background: rgba(0,0,0,0.2); border-bottom: 1px solid rgba(255,255,255,0.05); }
  .panel-header__back { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: #94a3b8; padding: 6px 10px; cursor: pointer; font-size: 14px; transition: all 0.15s ease; }
  .panel-header__back:hover { background: rgba(59, 130, 246, 0.2); color: #60a5fa; }
  .panel-header__info { flex: 1; min-width: 0; }
  .panel-header__title { font-weight: 600; font-size: 15px; color: #f1f5f9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .panel-header__badge { display: inline-flex; align-items: center; gap: 4px; margin-top: 4px; padding: 2px 8px; background: rgba(59, 130, 246, 0.15); color: #60a5fa; border-radius: 12px; font-size: 11px; text-transform: capitalize; }
  .panel-header__title-row { display: flex; align-items: center; gap: 8px; }

  /* Tabs */
  .panel-tabs { display: flex; padding: 0 16px; background: rgba(0,0,0,0.1); border-bottom: 1px solid rgba(255,255,255,0.05); }
  .panel-tab { flex: 1; padding: 10px 8px; background: none; border: none; border-bottom: 2px solid transparent; color: #64748b; font-size: 12px; font-weight: 500; cursor: pointer; transition: all 0.15s ease; }
  .panel-tab:hover { color: #94a3b8; }
  .panel-tab--active { color: #60a5fa; border-bottom-color: #3b82f6; }
  .panel-tab-content { flex: 1; overflow-y: auto; padding: 16px; min-height: 0; }

  /* Sections */
  .panel-section { margin-bottom: 16px; padding: 0 16px; }
  .panel-section__title { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; margin-bottom: 8px; }

  /* Stats Compact */
  .panel-stats-compact { display: flex; align-items: baseline; gap: 6px; padding: 8px 16px; }
  .panel-stats-compact__value { font-size: 18px; font-weight: 700; color: #60a5fa; }
  .panel-stats-compact__label { font-size: 12px; color: #94a3b8; }

  /* Stats List */
  .stats-list { display: flex; flex-direction: column; gap: 2px; }
  .stats-row { display: flex; justify-content: space-between; padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 6px; }
  .stats-row__label { color: #94a3b8; }
  .stats-row__value { font-weight: 600; color: #e2e8f0; }

  /* Device List */
  .device-list { display: flex; flex-direction: column; gap: 4px; }
  .device-row { display: flex; align-items: center; gap: 8px; padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 8px; }
  .device-row__icon { font-size: 14px; }
  .device-row__label { flex: 1; color: #cbd5e1; }
  .device-row__count { font-weight: 600; color: #60a5fa; background: rgba(59, 130, 246, 0.15); padding: 2px 8px; border-radius: 10px; font-size: 12px; }

  /* Neighbor List */
  .neighbor-list { display: flex; flex-direction: column; gap: 6px; }
  .neighbor-list--compact { gap: 4px; }
  .neighbor-item { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; background: rgba(255,255,255,0.03); border-radius: 8px; transition: background 0.15s ease; }
  .neighbor-item--compact { flex-direction: row; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; }
  .neighbor-item:hover { background: rgba(255,255,255,0.06); }
  .neighbor-item__name { color: #e2e8f0; font-size: 13px; font-weight: 500; word-break: break-word; }
  .neighbor-item--compact .neighbor-item__name { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .neighbor-item__badges { display: flex; flex-wrap: wrap; gap: 4px; }
  .neighbor-item--compact .neighbor-item__badges { flex-shrink: 0; flex-wrap: nowrap; }
  .neighbor-item__name--link { text-decoration: none; cursor: pointer; transition: color 0.15s ease; }
  .neighbor-item__name--link:hover { color: #60a5fa; text-decoration: underline; }

  /* Entity List */
  .entity-list { display: flex; flex-direction: column; gap: 6px; }
  .entity-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: rgba(255,255,255,0.03); border-radius: 8px; transition: background 0.15s ease; cursor: pointer; }
  .entity-item:hover { background: rgba(255,255,255,0.06); }
  .entity-item__icon { font-size: 16px; flex-shrink: 0; }
  .entity-item__info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .entity-item__name { color: #e2e8f0; font-size: 13px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .entity-item__id { color: #64748b; font-size: 10px; font-family: ui-monospace, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .entity-item__state { font-size: 11px; font-weight: 500; padding: 2px 8px; border-radius: 10px; flex-shrink: 0; max-width: 90px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .entity-item__state--on { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
  .entity-item__state--off { background: rgba(107, 114, 128, 0.2); color: #9ca3af; }
  .entity-item__state--neutral { background: rgba(59, 130, 246, 0.15); color: #60a5fa; }
  .entity-item__state--unknown { background: rgba(107, 114, 128, 0.15); color: #6b7280; }

  /* Badges */
  .badge { padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 500; }
  .badge--wireless { background: rgba(168, 85, 247, 0.2); color: #c084fc; }
  .badge--poe { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
  .badge--poe-inactive { background: rgba(148, 163, 184, 0.15); color: #64748b; }
  .badge--port { background: rgba(255,255,255,0.1); color: #94a3b8; }

  /* Status Indicators */
  .status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .status-dot--online { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.5); animation: status-pulse 2s ease-in-out infinite; }
  .status-dot--offline { background: #ef4444; }
  .status-dot--unknown { background: #6b7280; }
  @keyframes status-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }

  /* Status Badges */
  .status-badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; }
  .status-badge--online { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
  .status-badge--offline { background: rgba(239, 68, 68, 0.2); color: #f87171; }
  .status-badge--unknown { background: rgba(107, 114, 128, 0.2); color: #9ca3af; }
  .signal-quality { display: inline-flex; margin-left: 6px; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; }
  .signal-quality--excellent { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
  .signal-quality--good { background: rgba(132, 204, 22, 0.2); color: #a3e635; }
  .signal-quality--fair { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
  .signal-quality--poor { background: rgba(239, 68, 68, 0.2); color: #f87171; }
  ha-card:is([data-theme="light"], [data-theme="unifi"]) .signal-quality--excellent { background: rgba(34, 197, 94, 0.15); color: #16a34a; }
  ha-card:is([data-theme="light"], [data-theme="unifi"]) .signal-quality--good { background: rgba(132, 204, 22, 0.15); color: #4d7c0f; }
  ha-card:is([data-theme="light"], [data-theme="unifi"]) .signal-quality--fair { background: rgba(245, 158, 11, 0.15); color: #b45309; }
  ha-card:is([data-theme="light"], [data-theme="unifi"]) .signal-quality--poor { background: rgba(239, 68, 68, 0.15); color: #dc2626; }

  /* Status Layer */
  .unifi-network-map__status-layer { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }

  /* Loading + Error */
  .unifi-network-map__loading,
  .unifi-network-map__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 32px 16px;
    text-align: center;
    color: #e2e8f0;
  }
  .unifi-network-map__loading-text,
  .unifi-network-map__error-text {
    font-size: 13px;
    color: #cbd5e1;
  }
  .unifi-network-map__spinner {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    border: 3px solid rgba(148, 163, 184, 0.3);
    border-top-color: #60a5fa;
    animation: unifi-spin 0.8s linear infinite;
  }
  .unifi-network-map__retry {
    background: rgba(59, 130, 246, 0.2);
    border: 1px solid rgba(59, 130, 246, 0.4);
    color: #e2e8f0;
    border-radius: 8px;
    padding: 8px 14px;
    font-size: 12px;
    cursor: pointer;
  }
  .unifi-network-map__retry:hover {
    background: rgba(59, 130, 246, 0.35);
  }
  .unifi-network-map__loading-overlay {
    position: absolute;
    top: 12px;
    left: 12px;
    right: 12px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    color: #cbd5e1;
    z-index: 2;
    pointer-events: none;
    font-size: 12px;
  }
  @keyframes unifi-spin {
    to { transform: rotate(360deg); }
  }

  /* Preview */
  .unifi-network-map__preview {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px;
    gap: 12px;
    min-height: 200px;
  }
  .unifi-network-map__preview img {
    max-width: 100%;
    max-height: 200px;
    border-radius: 8px;
    opacity: 0.9;
  }
  .unifi-network-map__preview-text {
    font-size: 12px;
    color: #94a3b8;
    text-align: center;
  }

  /* Info Row */
  .info-row { display: flex; flex-direction: column; gap: 4px; padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px; margin-bottom: 8px; }
  .info-row:last-child { margin-bottom: 0; }
  .info-row__label { font-size: 11px; color: #64748b; }
  .info-row__value { font-family: ui-monospace, monospace; font-size: 12px; color: #60a5fa; word-break: break-all; }

  /* Actions */
  .actions-list { display: flex; flex-direction: column; gap: 8px; }
  .action-button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: #e2e8f0; font-size: 13px; cursor: pointer; transition: all 0.15s ease; text-align: left; }
  .action-button:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.15); }
  .action-button--primary { background: rgba(59, 130, 246, 0.15); border-color: rgba(59, 130, 246, 0.3); }
  .action-button--primary:hover { background: rgba(59, 130, 246, 0.25); border-color: rgba(59, 130, 246, 0.4); }
  .action-button__icon { font-size: 16px; }
  .action-button__text { flex: 1; }

  /* Entity ID */
  .entity-id { display: block; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 6px; font-family: ui-monospace, monospace; font-size: 11px; color: #60a5fa; word-break: break-all; }

  /* Empty State */
  .panel-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px 16px; text-align: center; }
  .panel-empty__icon { font-size: 32px; margin-bottom: 12px; opacity: 0.5; }
  .panel-empty__text { color: #64748b; font-size: 13px; }

  /* Hint */
  .panel-hint { display: flex; align-items: center; gap: 8px; padding: 12px; margin: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; color: #94a3b8; font-size: 12px; }
  .panel-hint__icon { font-size: 14px; }

  /* Selected node highlight */
  .unifi-network-map__viewport > svg [data-selected="true"],
  .unifi-network-map__viewport > svg .node--selected {
    filter: none;
  }
  .unifi-network-map__viewport > svg [data-selected="true"] > *,
  .unifi-network-map__viewport > svg .node--selected > * {
    stroke: #3b82f6 !important;
    stroke-width: 2.5px;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .unifi-network-map__viewport > svg [data-selected="true"] text,
  .unifi-network-map__viewport > svg .node--selected text {
    stroke: none !important;
    fill: #3b82f6 !important;
  }

  /* Light theme overrides */
  ha-card[data-theme="light"] .unifi-network-map__controls button { background: rgba(226, 232, 240, 0.9); color: #0f172a; border-color: rgba(148, 163, 184, 0.5); }
  ha-card[data-theme="light"] .unifi-network-map__retry { background: #3b82f6; border-color: #3b82f6; color: #ffffff; }
  ha-card[data-theme="light"] .unifi-network-map__retry:hover { background: #2563eb; }
  ha-card[data-theme="light"] .unifi-network-map__error-text { color: #0f172a; }
  ha-card[data-theme="light"] .unifi-network-map__panel { background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%); color: #0f172a; }
  ha-card[data-theme="light"] .panel-header { background: rgba(148, 163, 184, 0.15); border-bottom-color: rgba(148, 163, 184, 0.3); }
  ha-card[data-theme="light"] .panel-header__title { color: #0f172a; }
  ha-card[data-theme="light"] .panel-header__badge { background: rgba(59, 130, 246, 0.15); color: #1d4ed8; }
  ha-card[data-theme="light"] .panel-tab { color: #64748b; }
  ha-card[data-theme="light"] .panel-tab--active { color: #1d4ed8; border-bottom-color: #3b82f6; }
  ha-card[data-theme="light"] .panel-section__title { color: #475569; }
  ha-card[data-theme="light"] .panel-stats-compact__label { color: #64748b; }
  ha-card[data-theme="light"] .device-row { background: rgba(15, 23, 42, 0.04); }
  ha-card[data-theme="light"] .device-row__label { color: #0f172a; }
  ha-card[data-theme="light"] .device-row__count { color: #1d4ed8; }
  ha-card[data-theme="light"] .neighbor-item { background: rgba(15, 23, 42, 0.04); }
  ha-card[data-theme="light"] .neighbor-item__name { color: #0f172a; }
  ha-card[data-theme="light"] .neighbor-item__name--link:hover { color: #1d4ed8; }
  ha-card[data-theme="light"] .entity-item { background: rgba(15, 23, 42, 0.04); }
  ha-card[data-theme="light"] .entity-item__name { color: #0f172a; }
  ha-card[data-theme="light"] .entity-item__id { color: #64748b; }
  ha-card[data-theme="light"] .entity-item__state--on { background: rgba(34, 197, 94, 0.15); color: #16a34a; }
  ha-card[data-theme="light"] .entity-item__state--neutral { background: rgba(59, 130, 246, 0.1); color: #1d4ed8; }
  ha-card[data-theme="light"] .stats-row { background: rgba(15, 23, 42, 0.04); }
  ha-card[data-theme="light"] .stats-row__label { color: #64748b; }
  ha-card[data-theme="light"] .stats-row__value { color: #0f172a; }
  ha-card[data-theme="light"] .info-row { background: rgba(15, 23, 42, 0.04); }
  ha-card[data-theme="light"] .info-row__label { color: #64748b; }
  ha-card[data-theme="light"] .info-row__value { color: #1d4ed8; }
  ha-card[data-theme="light"] .action-button { background: rgba(15, 23, 42, 0.04); border-color: rgba(148, 163, 184, 0.5); color: #0f172a; }
  ha-card[data-theme="light"] .action-button--primary { background: rgba(59, 130, 246, 0.15); border-color: rgba(59, 130, 246, 0.3); }
  ha-card[data-theme="light"] .entity-id { background: rgba(15, 23, 42, 0.06); color: #1d4ed8; }
  ha-card[data-theme="light"] .panel-empty__text { color: #64748b; }
  ha-card[data-theme="light"] .panel-hint { background: rgba(59, 130, 246, 0.08); color: #475569; }
  ha-card[data-theme="light"] .unifi-network-map__tooltip { background: rgba(15, 23, 42, 0.9); }
  ha-card[data-theme="light"] .filter-bar { background: rgba(241, 245, 249, 0.95); border-color: rgba(148, 163, 184, 0.4); }
  ha-card[data-theme="light"] .filter-button { background: rgba(15, 23, 42, 0.05); border-color: rgba(148, 163, 184, 0.3); color: #0f172a; }
  ha-card[data-theme="light"] .filter-button:hover { background: rgba(59, 130, 246, 0.15); border-color: rgba(59, 130, 246, 0.4); }
  ha-card[data-theme="light"] .filter-button--active { background: rgba(59, 130, 246, 0.2); border-color: rgba(59, 130, 246, 0.5); }
  ha-card[data-theme="light"] .status-badge--online { background: rgba(34, 197, 94, 0.15); color: #16a34a; }
  ha-card[data-theme="light"] .status-badge--offline { background: rgba(239, 68, 68, 0.15); color: #dc2626; }
  ha-card[data-theme="light"] .status-badge--unknown { background: rgba(107, 114, 128, 0.15); color: #6b7280; }

  /* Measured against the card, not the window: a desktop dashboard column is
     far narrower than the viewport (#315). */
  @container (max-width: 800px) {
    .unifi-network-map__layout { grid-template-columns: 1fr; }
  }

  /* UniFi theme - matches official UniFi Network application style */
  ha-card[data-theme="unifi"] { background: #f7f8fa; }
  ha-card[data-theme="unifi"] .unifi-network-map__viewport { background: #ffffff; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05); }
  ha-card[data-theme="unifi"] .unifi-network-map__controls button { background: #ffffff; color: #374151; border: 1px solid #e5e7eb; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); }
  ha-card[data-theme="unifi"] .unifi-network-map__controls button:hover { background: #f3f4f6; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi"] .unifi-network-map__retry { background: #006fff; border-color: #006fff; color: #ffffff; }
  ha-card[data-theme="unifi"] .unifi-network-map__retry:hover { background: #0058cc; }
  ha-card[data-theme="unifi"] .unifi-network-map__error-text { color: #374151; }
  ha-card[data-theme="unifi"] .unifi-network-map__panel { background: #ffffff; color: #1a1a1a; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05); }
  ha-card[data-theme="unifi"] .panel-header { background: #f9fafb; border-bottom: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .panel-header__title { color: #1a1a1a; }
  ha-card[data-theme="unifi"] .panel-header__back { background: #ffffff; border-color: #e5e7eb; color: #6b7280; }
  ha-card[data-theme="unifi"] .panel-header__back:hover { background: #f3f4f6; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi"] .panel-header__badge { background: rgba(0, 111, 255, 0.1); color: #006fff; }
  ha-card[data-theme="unifi"] .panel-tabs { background: #f9fafb; border-bottom: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .panel-tab { color: #6b7280; }
  ha-card[data-theme="unifi"] .panel-tab:hover { color: #374151; }
  ha-card[data-theme="unifi"] .panel-tab--active { color: #006fff; border-bottom-color: #006fff; }
  ha-card[data-theme="unifi"] .panel-section__title { color: #6b7280; }
  ha-card[data-theme="unifi"] .panel-stats-compact__value { color: #006fff; }
  ha-card[data-theme="unifi"] .panel-stats-compact__label { color: #6b7280; }
  ha-card[data-theme="unifi"] .stats-row { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; }
  ha-card[data-theme="unifi"] .stats-row__label { color: #6b7280; }
  ha-card[data-theme="unifi"] .stats-row__value { color: #1a1a1a; }
  ha-card[data-theme="unifi"] .device-row { background: #f9fafb; border: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .device-row__label { color: #1a1a1a; }
  ha-card[data-theme="unifi"] .device-row__count { color: #006fff; background: rgba(0, 111, 255, 0.1); }
  ha-card[data-theme="unifi"] .neighbor-item { background: #f9fafb; border: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .neighbor-item:hover { background: #f3f4f6; border-color: #006fff; }
  ha-card[data-theme="unifi"] .neighbor-item__name { color: #1a1a1a; }
  ha-card[data-theme="unifi"] .neighbor-item__name--link:hover { color: #006fff; }
  ha-card[data-theme="unifi"] .entity-item { background: #f9fafb; border: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .entity-item:hover { background: #f3f4f6; border-color: #006fff; }
  ha-card[data-theme="unifi"] .entity-item__name { color: #1a1a1a; }
  ha-card[data-theme="unifi"] .entity-item__id { color: #6b7280; }
  ha-card[data-theme="unifi"] .entity-item__state--on { background: rgba(0, 168, 107, 0.1); color: #00a86b; }
  ha-card[data-theme="unifi"] .entity-item__state--neutral { background: rgba(0, 111, 255, 0.1); color: #006fff; }
  ha-card[data-theme="unifi"] .info-row { background: #f9fafb; border: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .info-row__label { color: #6b7280; }
  ha-card[data-theme="unifi"] .info-row__value { color: #006fff; }
  ha-card[data-theme="unifi"] .action-button { background: #ffffff; border: 1px solid #e5e7eb; color: #374151; }
  ha-card[data-theme="unifi"] .action-button:hover { background: #f3f4f6; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi"] .action-button--primary { background: #006fff; border-color: #006fff; color: #ffffff; }
  ha-card[data-theme="unifi"] .action-button--primary:hover { background: #0058cc; }
  ha-card[data-theme="unifi"] .entity-id { background: #f3f4f6; color: #006fff; border: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .panel-empty__text { color: #6b7280; }
  ha-card[data-theme="unifi"] .panel-hint { background: rgba(0, 111, 255, 0.05); color: #374151; border: 1px solid rgba(0, 111, 255, 0.2); }
  ha-card[data-theme="unifi"] .unifi-network-map__tooltip { background: #1a1a1a; border: none; }
  ha-card[data-theme="unifi"] .status-badge--online { background: rgba(0, 168, 107, 0.1); color: #00a86b; }
  ha-card[data-theme="unifi"] .status-badge--offline { background: rgba(239, 68, 68, 0.1); color: #dc2626; }
  ha-card[data-theme="unifi"] .status-badge--unknown { background: rgba(107, 114, 128, 0.1); color: #6b7280; }
  ha-card[data-theme="unifi"] .status-dot--online { background: #00a86b; box-shadow: 0 0 6px rgba(0, 168, 107, 0.5); }
  ha-card[data-theme="unifi"] .badge--wireless { background: rgba(168, 85, 247, 0.1); color: #9333ea; }
  ha-card[data-theme="unifi"] .badge--poe { background: rgba(0, 168, 107, 0.1); color: #00a86b; }
  ha-card[data-theme="unifi"] .badge--poe-inactive { background: #f3f4f6; color: #9ca3af; }
  ha-card[data-theme="unifi"] .badge--port { background: #f3f4f6; color: #6b7280; border: 1px solid #e5e7eb; }
  ha-card[data-theme="unifi"] .unifi-network-map__viewport > svg [data-selected="true"] > *,
  ha-card[data-theme="unifi"] .unifi-network-map__viewport > svg .node--selected > * { stroke: #006fff !important; }
  ha-card[data-theme="unifi"] .unifi-network-map__viewport > svg [data-selected="true"] text,
  ha-card[data-theme="unifi"] .unifi-network-map__viewport > svg .node--selected text { stroke: none !important; fill: #006fff !important; }
  ha-card[data-theme="unifi"] .filter-bar { background: #ffffff; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05); }
  ha-card[data-theme="unifi"] .filter-button { background: #f9fafb; border: 1px solid #e5e7eb; color: #374151; }
  ha-card[data-theme="unifi"] .filter-button:hover { background: #f3f4f6; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi"] .filter-button--active { background: rgba(0, 111, 255, 0.1); border-color: #006fff; color: #006fff; }

  /* UniFi Dark theme - dark mode version of UniFi style */
  ha-card[data-theme="unifi-dark"] { background: #0d0d0d; }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__viewport { background: #1a1a1a; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__controls button { background: #1a1a1a; color: #e5e5e5; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__controls button:hover { background: #252525; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__panel { background: #1a1a1a; color: #e5e5e5; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .panel-header { background: #151515; border-bottom: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .panel-header__title { color: #ffffff; }
  ha-card[data-theme="unifi-dark"] .panel-header__back { background: #1a1a1a; border-color: #2a2a2a; color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .panel-header__back:hover { background: #252525; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi-dark"] .panel-header__badge { background: rgba(0, 111, 255, 0.15); color: #3b9eff; }
  ha-card[data-theme="unifi-dark"] .panel-tabs { background: #151515; border-bottom: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .panel-tab { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .panel-tab:hover { color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .panel-tab--active { color: #3b9eff; border-bottom-color: #006fff; }
  ha-card[data-theme="unifi-dark"] .panel-section__title { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .panel-stats-compact__value { color: #3b9eff; }
  ha-card[data-theme="unifi-dark"] .panel-stats-compact__label { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .stats-row { background: #151515; border: 1px solid #2a2a2a; border-radius: 8px; }
  ha-card[data-theme="unifi-dark"] .stats-row__label { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .stats-row__value { color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .device-row { background: #151515; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .device-row__label { color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .device-row__count { color: #3b9eff; background: rgba(0, 111, 255, 0.15); }
  ha-card[data-theme="unifi-dark"] .neighbor-item { background: #151515; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .neighbor-item:hover { background: #1f1f1f; border-color: #006fff; }
  ha-card[data-theme="unifi-dark"] .neighbor-item__name { color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .neighbor-item__name--link:hover { color: #3b9eff; }
  ha-card[data-theme="unifi-dark"] .entity-item { background: #151515; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .entity-item:hover { background: #1f1f1f; border-color: #006fff; }
  ha-card[data-theme="unifi-dark"] .entity-item__name { color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .entity-item__id { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .entity-item__state--on { background: rgba(0, 168, 107, 0.15); color: #00d68f; }
  ha-card[data-theme="unifi-dark"] .entity-item__state--neutral { background: rgba(0, 111, 255, 0.15); color: #3b9eff; }
  ha-card[data-theme="unifi-dark"] .info-row { background: #151515; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .info-row__label { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .info-row__value { color: #3b9eff; }
  ha-card[data-theme="unifi-dark"] .action-button { background: #1a1a1a; border: 1px solid #2a2a2a; color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .action-button:hover { background: #252525; border-color: #006fff; color: #006fff; }
  ha-card[data-theme="unifi-dark"] .action-button--primary { background: #006fff; border-color: #006fff; color: #ffffff; }
  ha-card[data-theme="unifi-dark"] .action-button--primary:hover { background: #0058cc; }
  ha-card[data-theme="unifi-dark"] .entity-id { background: #151515; color: #3b9eff; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .panel-empty__text { color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .panel-hint { background: rgba(0, 111, 255, 0.1); color: #e5e5e5; border: 1px solid rgba(0, 111, 255, 0.2); }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__tooltip { background: #0d0d0d; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .status-badge--online { background: rgba(0, 168, 107, 0.15); color: #00d68f; }
  ha-card[data-theme="unifi-dark"] .status-badge--offline { background: rgba(239, 68, 68, 0.15); color: #f87171; }
  ha-card[data-theme="unifi-dark"] .status-badge--unknown { background: rgba(156, 163, 175, 0.15); color: #9ca3af; }
  ha-card[data-theme="unifi-dark"] .status-dot--online { background: #00d68f; box-shadow: 0 0 6px rgba(0, 214, 143, 0.5); }
  ha-card[data-theme="unifi-dark"] .badge--wireless { background: rgba(168, 85, 247, 0.15); color: #c084fc; }
  ha-card[data-theme="unifi-dark"] .badge--poe { background: rgba(0, 168, 107, 0.15); color: #00d68f; }
  ha-card[data-theme="unifi-dark"] .badge--poe-inactive { background: #1f1f1f; color: #6b7280; }
  ha-card[data-theme="unifi-dark"] .badge--port { background: #1f1f1f; color: #9ca3af; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__viewport > svg [data-selected="true"] > *,
  ha-card[data-theme="unifi-dark"] .unifi-network-map__viewport > svg .node--selected > * { stroke: #006fff !important; }
  ha-card[data-theme="unifi-dark"] .unifi-network-map__viewport > svg [data-selected="true"] text,
  ha-card[data-theme="unifi-dark"] .unifi-network-map__viewport > svg .node--selected text { stroke: none !important; fill: #3b9eff !important; }
  ha-card[data-theme="unifi-dark"] .filter-bar { background: #1a1a1a; border: 1px solid #2a2a2a; }
  ha-card[data-theme="unifi-dark"] .filter-button { background: #151515; border: 1px solid #2a2a2a; color: #e5e5e5; }
  ha-card[data-theme="unifi-dark"] .filter-button:hover { background: #252525; border-color: #006fff; color: #3b9eff; }
  ha-card[data-theme="unifi-dark"] .filter-button--active { background: rgba(0, 111, 255, 0.15); border-color: #006fff; color: #3b9eff; }
`;
var GLOBAL_STYLES = `
  .unifi-icon { display: inline-flex; align-items: center; justify-content: center; line-height: 1; }
  .unifi-icon svg { width: 1em; height: 1em; stroke: currentColor; fill: none; }

${OVERLAY_STYLES}

  /* Toast feedback animation */
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
    15% { opacity: 1; transform: translateX(-50%) translateY(0); }
    85% { opacity: 1; transform: translateX(-50%) translateY(0); }
    100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
  }

  /* Port Modal Styles */
  .port-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    backdrop-filter: blur(4px);
  }
  .port-modal {
    background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
    border-radius: 16px;
    width: 90%;
    max-width: 520px;
    max-height: 85vh;
    overflow: hidden;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(148, 163, 184, 0.2);
  }
  .port-modal__header {
    padding: 20px 24px;
    background: rgba(148, 163, 184, 0.1);
    border-bottom: 1px solid rgba(148, 163, 184, 0.2);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .port-modal__title {
    font-size: 18px;
    font-weight: 600;
    color: #f8fafc;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .port-modal__icon { font-size: 20px; }
  .port-modal__close {
    background: transparent;
    border: none;
    color: #94a3b8;
    font-size: 24px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: all 0.2s;
  }
  .port-modal__close:hover {
    background: rgba(148, 163, 184, 0.2);
    color: #f8fafc;
  }
  .port-modal__subtitle {
    padding: 12px 24px;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #64748b;
    background: rgba(0, 0, 0, 0.2);
  }
  .port-modal__body {
    padding: 16px 24px;
    overflow-y: auto;
    max-height: calc(85vh - 140px);
  }
  .port-list { display: flex; flex-direction: column; gap: 8px; }
  .port-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    background: rgba(30, 41, 59, 0.5);
    border-radius: 10px;
    border: 1px solid rgba(148, 163, 184, 0.1);
  }
  .port-row--connected { }
  .port-row--empty { opacity: 0.5; }
  .port-row__number {
    font-weight: 600;
    font-size: 13px;
    color: #94a3b8;
    min-width: 60px;
  }
  .port-row__device {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .port-row__device-icon { font-size: 16px; flex-shrink: 0; }
  .port-row__device-name {
    color: #60a5fa;
    text-decoration: none;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .port-row__device-name:hover { text-decoration: underline; }
  .port-row__empty { color: #64748b; font-size: 13px; }
  .port-row__badges { display: flex; gap: 4px; flex-shrink: 0; }
  .port-modal__empty {
    text-align: center;
    color: #64748b;
    padding: 24px;
  }

  /* Port Modal - Light theme */
  .port-modal-overlay[data-theme="light"] .port-modal {
    background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
  }
  .port-modal-overlay[data-theme="light"] .port-modal__header {
    background: rgba(148, 163, 184, 0.15);
    border-bottom-color: rgba(148, 163, 184, 0.3);
  }
  .port-modal-overlay[data-theme="light"] .port-modal__title { color: #0f172a; }
  .port-modal-overlay[data-theme="light"] .port-modal__close { color: #64748b; }
  .port-modal-overlay[data-theme="light"] .port-modal__close:hover { background: rgba(15, 23, 42, 0.1); color: #0f172a; }
  .port-modal-overlay[data-theme="light"] .port-modal__subtitle { color: #475569; }
  .port-modal-overlay[data-theme="light"] .port-row { background: rgba(15, 23, 42, 0.04); }
  .port-modal-overlay[data-theme="light"] .port-row__number { color: #64748b; }
  .port-modal-overlay[data-theme="light"] .port-row__device-name { color: #1d4ed8; }
  .port-modal-overlay[data-theme="light"] .port-row__empty { color: #64748b; }

  /* Port Modal - UniFi theme */
  .port-modal-overlay[data-theme="unifi"] .port-modal { background: #ffffff; border: 1px solid #e5e7eb; }
  .port-modal-overlay[data-theme="unifi"] .port-modal__header { background: #f9fafb; border-bottom: 1px solid #e5e7eb; }
  .port-modal-overlay[data-theme="unifi"] .port-modal__title { color: #1a1a1a; }
  .port-modal-overlay[data-theme="unifi"] .port-modal__close { color: #6b7280; }
  .port-modal-overlay[data-theme="unifi"] .port-modal__close:hover { background: #f3f4f6; color: #1a1a1a; }
  .port-modal-overlay[data-theme="unifi"] .port-modal__subtitle { color: #6b7280; background: #f9fafb; }
  .port-modal-overlay[data-theme="unifi"] .port-row { background: #f9fafb; border: 1px solid #e5e7eb; }
  .port-modal-overlay[data-theme="unifi"] .port-row__number { color: #6b7280; }
  .port-modal-overlay[data-theme="unifi"] .port-row__device-name { color: #006fff; }
  .port-modal-overlay[data-theme="unifi"] .port-row__empty { color: #6b7280; }

  /* Port Modal - UniFi Dark theme */
  .port-modal-overlay[data-theme="unifi-dark"] .port-modal { background: #1a1a1a; border: 1px solid #2a2a2a; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-modal__header { background: #151515; border-bottom: 1px solid #2a2a2a; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-modal__title { color: #ffffff; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-modal__close { color: #9ca3af; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-modal__close:hover { background: #252525; color: #ffffff; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-modal__subtitle { color: #9ca3af; background: #151515; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-row { background: #151515; border: 1px solid #2a2a2a; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-row__number { color: #9ca3af; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-row__device-name { color: #3b9eff; }
  .port-modal-overlay[data-theme="unifi-dark"] .port-row__empty { color: #9ca3af; }
`;

// src/card/ui/vlan-colors.ts
var VLAN_PALETTE = {
  dark: [
    "#60a5fa",
    // Blue
    "#4ade80",
    // Green
    "#fbbf24",
    // Amber
    "#f87171",
    // Red
    "#a78bfa",
    // Violet
    "#f472b6",
    // Pink
    "#22d3ee",
    // Cyan
    "#a3e635",
    // Lime
    "#fb923c",
    // Orange
    "#818cf8"
    // Indigo
  ],
  light: [
    "#2563eb",
    // Blue
    "#16a34a",
    // Green
    "#d97706",
    // Amber
    "#dc2626",
    // Red
    "#7c3aed",
    // Violet
    "#db2777",
    // Pink
    "#0891b2",
    // Cyan
    "#65a30d",
    // Lime
    "#ea580c",
    // Orange
    "#4f46e5"
    // Indigo
  ]
};
function isLightTheme(theme) {
  return theme === "light" || theme === "unifi";
}
function assignVlanColors(vlanInfo, theme) {
  if (!vlanInfo) {
    return {};
  }
  const palette = isLightTheme(theme) ? VLAN_PALETTE.light : VLAN_PALETTE.dark;
  const vlanIds = Object.keys(vlanInfo).map(Number).sort((a, b) => a - b);
  const colorMap = {};
  for (let i = 0; i < vlanIds.length; i++) {
    const vlanId = vlanIds[i];
    colorMap[vlanId] = palette[i % palette.length];
  }
  return colorMap;
}
function generateVlanStyles(nodeVlans, colorMap) {
  if (!nodeVlans || Object.keys(colorMap).length === 0) {
    return "";
  }
  const rules = [];
  for (const [nodeName, vlanId] of Object.entries(nodeVlans)) {
    if (vlanId === null || !(vlanId in colorMap)) {
      continue;
    }
    const color = colorMap[vlanId];
    const escapedName = CSS.escape(nodeName);
    rules.push(`
      .unifi-network-map__viewport svg [data-node-id="${escapedName}"] > rect,
      .unifi-network-map__viewport svg [data-node-id="${escapedName}"] > circle,
      .unifi-network-map__viewport svg [data-node-id="${escapedName}"] > polygon,
      .unifi-network-map__viewport svg [data-node-id="${escapedName}"] > ellipse,
      .unifi-network-map__viewport svg [data-node-id="${escapedName}"] > path:not([data-edge]) {
        stroke: ${color};
        stroke-width: 2px;
      }
    `);
  }
  return rules.join("\n");
}

// src/card/core/unifi-network-map-card.ts
function normalizeCardHeight(value) {
  if (value === void 0 || value === null) return null;
  const raw = typeof value === "number" ? `${value}` : value.trim();
  if (!raw) return null;
  if (/^\d+(\.\d+)?$/.test(raw)) {
    return `${raw}px`;
  }
  return raw;
}
function parseCardHeightPx(value) {
  if (value === void 0 || value === null) return null;
  if (typeof value === "number") return value;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/^(\d+(?:\.\d+)?)px$/);
  if (match) {
    return Number.parseFloat(match[1]);
  }
  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    return Number.parseFloat(trimmed);
  }
  return null;
}
var UnifiNetworkMapCard = class extends HTMLElement {
  constructor() {
    super(...arguments);
    this._loading = false;
    this._dataLoading = false;
    this._localize = createLocalize();
    this._showLoadingOverlay = false;
    this._viewportState = createDefaultViewportState();
    this._selection = createSelectionState();
    this._activeTab = "overview";
    this._entityModal = createEntityModalController();
    this._contextMenu = createContextMenuController();
    this._portModal = createPortModalController();
    this._filterState = createFilterState();
    this._wsSubscribed = false;
    this._wsSubscriptionVersion = 0;
    this._svgRequestId = 0;
    this._payloadRequestId = 0;
  }
  static getLayoutOptions() {
    return { grid_columns: 4, grid_rows: 3, grid_min_columns: 2, grid_min_rows: 2 };
  }
  getCardSize() {
    const heightPx = parseCardHeightPx(this._config?.card_height);
    if (heightPx) {
      return Math.max(1, Math.ceil(heightPx / 50));
    }
    return 4;
  }
  static getConfigElement() {
    return document.createElement("unifi-network-map-editor");
  }
  static getStubConfig() {
    return { entry_id: "", theme: "unifi" };
  }
  setConfig(config) {
    const prevEntryId = this._config?.entry_id;
    this._config = normalizeConfig(config);
    const nextEntryId = this._config?.entry_id;
    const entryChanged = prevEntryId !== nextEntryId;
    if (entryChanged) {
      this._stopWebSocketSubscription();
      this._stopStatusPolling();
      this._payload = void 0;
      this._lastDataUrl = void 0;
      this._svgContent = void 0;
      this._lastSvgUrl = void 0;
      this._error = void 0;
      this._selection = createSelectionState();
      this._filterState = createFilterState();
      this._activeTab = "overview";
      if (this.isConnected) {
        void this._startWebSocketSubscription();
      }
    }
    this._render();
  }
  set hass(hass) {
    const hadHass = this._hass !== void 0;
    const prevToken = this._hass?.auth?.data?.access_token;
    const newToken = hass?.auth?.data?.access_token;
    this._hass = hass;
    this._localize = createLocalize(hass);
    if (!hadHass || prevToken !== newToken) {
      this._render();
    }
  }
  connectedCallback() {
    this._render();
    this._startWebSocketSubscription();
  }
  disconnectedCallback() {
    this._stopWebSocketSubscription();
    this._stopStatusPolling();
    this._clearLoadingOverlay();
    this._removeEntityModal();
    this._removeContextMenu();
    this._removePortModal();
  }
  _startStatusPolling() {
    if (this._wsSubscribed) {
      return;
    }
    this._statusPollInterval = startPolling(this._statusPollInterval, 3e4, () => {
      this._refreshPayload();
    });
  }
  _stopStatusPolling() {
    this._statusPollInterval = stopPolling(this._statusPollInterval);
  }
  async _startWebSocketSubscription() {
    if (!this._config?.entry_id || !this._hass) {
      this._startStatusPolling();
      return;
    }
    const entryId = this._config.entry_id;
    const subscriptionVersion = ++this._wsSubscriptionVersion;
    const result = await subscribeMapUpdates(this._hass, entryId, (payload) => {
      this._payload = payload;
      this._lastDataUrl = this._config?.data_url;
      this._applyPayloadUpdate();
    });
    if (subscriptionVersion !== this._wsSubscriptionVersion || entryId !== this._config?.entry_id) {
      if (result.subscribed) {
        result.unsubscribe();
      }
      return;
    }
    if (result.subscribed) {
      this._wsSubscribed = true;
      this._wsUnsubscribe = result.unsubscribe;
      this._stopStatusPolling();
    } else {
      this._wsSubscribed = false;
      this._startStatusPolling();
    }
  }
  _stopWebSocketSubscription() {
    this._wsSubscriptionVersion += 1;
    if (this._wsUnsubscribe) {
      this._wsUnsubscribe();
      this._wsUnsubscribe = void 0;
    }
    this._wsSubscribed = false;
  }
  _refreshPayload() {
    this._lastDataUrl = void 0;
    this._loadPayload();
  }
  _getAuthToken() {
    return this._hass?.auth?.data?.access_token;
  }
  async _fetchWithAuth(url, signal, parseResponse) {
    const hassFetch = this._hass?.fetchWithAuth?.bind(this._hass);
    return fetchWithAuth(url, this._getAuthToken(), signal, parseResponse, hassFetch);
  }
  _render() {
    const theme = this._config?.theme ?? "dark";
    const svgTheme = this._config?.svg_theme ?? "unifi";
    if (!this._config) {
      this._renderMissingConfig(theme, svgTheme);
      return;
    }
    if (!this._config.svg_url) {
      this._renderPreviewCard(theme, svgTheme);
      return;
    }
    const token = this._getAuthToken();
    this._clearMissingAuthError(token);
    this._setCardBody(this._renderBody(), theme, svgTheme);
    if (!this._canFinishRender(token)) {
      return;
    }
    this._finalizeRender();
  }
  _setCardBody(body, theme, svgTheme) {
    const card = document.createElement("ha-card");
    card.dataset.theme = theme;
    card.dataset.svgTheme = svgTheme;
    this._applyCardHeight(card);
    card.innerHTML = sanitizeHtml(body);
    this.replaceChildren(card);
  }
  _renderMissingConfig(theme, svgTheme) {
    this._setCardBody(
      `<div style="padding:16px;">${this._localize("card.error.missing_config")}</div>`,
      theme,
      svgTheme
    );
  }
  _renderPreviewCard(theme, svgTheme) {
    this._setCardBody(this._renderPreview(), theme, svgTheme);
  }
  _clearMissingAuthError(token) {
    if (token && this._error === MISSING_AUTH_ERROR) {
      this._error = void 0;
    }
  }
  _renderBody() {
    if (this._error) {
      return this._renderError();
    }
    if (this._svgContent) {
      return this._renderLayout();
    }
    return this._renderLoading();
  }
  _canFinishRender(token) {
    return !(!token && this._error === MISSING_AUTH_ERROR);
  }
  _finalizeRender() {
    this._ensureStyles();
    this._wireRetry();
    this._loadSvg();
    this._loadPayload();
    this._wireInteractions();
  }
  _applyCardHeight(card) {
    if (this.closest("hui-card-edit-mode")) {
      this.style.height = "100%";
      card.style.height = "100%";
      return;
    }
    const height = normalizeCardHeight(this._config?.card_height);
    if (!height) {
      card.style.removeProperty("height");
      return;
    }
    card.style.height = height;
  }
  async _loadSvg() {
    if (!this._shouldLoadSvg()) {
      return;
    }
    if (!this._ensureAuthForSvg()) {
      return;
    }
    const request = this._beginSvgRequest();
    if (!request) {
      return;
    }
    this._prepareSvgLoadingOverlay(request.isRefresh);
    const result = await loadSvg(
      this._fetchWithAuth.bind(this),
      request.url,
      request.controller.signal
    );
    this._completeSvgRequest(request.id, result, request.url);
  }
  _completeSvgRequest(requestId, result, url) {
    if (requestId !== this._svgRequestId) {
      return;
    }
    if ("aborted" in result) {
      this._loading = false;
      this._clearLoadingOverlay();
      void this._loadSvg();
      return;
    }
    this._finalizeSvgRequest(result, url);
  }
  async _loadPayload() {
    if (!this._shouldLoadPayload()) {
      return;
    }
    const request = this._beginPayloadRequest();
    if (!request) {
      return;
    }
    this._preparePayloadLoadingOverlay(request.isRefresh);
    const result = await loadPayload(
      this._fetchWithAuth.bind(this),
      request.url,
      request.controller.signal
    );
    this._completePayloadRequest(request.id, result, request.url);
  }
  _completePayloadRequest(requestId, result, url) {
    if (requestId !== this._payloadRequestId) {
      return;
    }
    if ("aborted" in result) {
      this._dataLoading = false;
      this._clearLoadingOverlay();
      void this._loadPayload();
      return;
    }
    this._finalizePayloadRequest(result, url);
  }
  _scheduleLoadingOverlay() {
    if (this._loadingOverlayTimeout) return;
    this._loadingOverlayTimeout = setTimeout(() => {
      if (this._isLoading()) {
        this._showLoadingOverlay = true;
        this._render();
      }
    }, 2e3);
  }
  _clearLoadingOverlay() {
    if (this._loadingOverlayTimeout) {
      clearTimeout(this._loadingOverlayTimeout);
      this._loadingOverlayTimeout = void 0;
    }
    if (!this._isLoading()) {
      this._showLoadingOverlay = false;
    }
  }
  _shouldLoadSvg() {
    if (!this._config?.svg_url || !this._hass) {
      return false;
    }
    return !(this._loading || this._config.svg_url === this._lastSvgUrl);
  }
  _ensureAuthForSvg() {
    if (this._getAuthToken()) {
      return true;
    }
    this._error = MISSING_AUTH_ERROR;
    this._render();
    return false;
  }
  _beginSvgRequest() {
    const url = this._config?.svg_url;
    if (!url) {
      return null;
    }
    this._svgAbortController?.abort();
    const controller = new AbortController();
    this._svgAbortController = controller;
    this._loading = true;
    return { id: ++this._svgRequestId, url, controller, isRefresh: !!this._svgContent };
  }
  _prepareSvgLoadingOverlay(isRefresh) {
    if (!isRefresh) {
      this._showLoadingOverlay = true;
      this._render();
      return;
    }
    this._scheduleLoadingOverlay();
  }
  _finalizeSvgRequest(result, url) {
    if ("error" in result && result.error) {
      this._error = `Failed to load SVG (${result.error})`;
    } else if ("data" in result) {
      this._svgContent = result.data.svg ?? "";
      this._themeBackground = result.data.background ?? void 0;
      this._error = void 0;
    }
    this._lastSvgUrl = url;
    this._loading = false;
    this._clearLoadingOverlay();
    this._render();
  }
  _shouldLoadPayload() {
    if (!this._config?.data_url || !this._hass) {
      return false;
    }
    if (this._dataLoading || this._config.data_url === this._lastDataUrl) {
      return false;
    }
    return !!this._getAuthToken();
  }
  _beginPayloadRequest() {
    const url = this._config?.data_url;
    if (!url) {
      return null;
    }
    this._payloadAbortController?.abort();
    const controller = new AbortController();
    this._payloadAbortController = controller;
    this._dataLoading = true;
    return { id: ++this._payloadRequestId, url, controller, isRefresh: !!this._payload };
  }
  _preparePayloadLoadingOverlay(isRefresh) {
    if (!isRefresh) {
      this._scheduleLoadingOverlay();
    }
  }
  _finalizePayloadRequest(result, url) {
    if ("error" in result && result.error) {
      this._error = `Failed to load payload (${result.error})`;
    } else if ("data" in result) {
      this._payload = result.data;
    }
    this._lastDataUrl = url;
    this._dataLoading = false;
    this._clearLoadingOverlay();
    this._applyPayloadUpdate();
  }
  _applyPayloadUpdate() {
    const svg3 = this.querySelector(".unifi-network-map__viewport svg");
    if (this._error || !this._svgContent || !svg3) {
      this._render();
      return;
    }
    this._wireInteractions();
    this._updateSelectionOnly();
  }
  _renderPreview() {
    return `
      <div class="unifi-network-map__preview">
        <img src="/unifi-network-map/card-preview.svg" alt="${this._localize("card.preview.alt")}" />
      </div>
    `;
  }
  _renderLoading() {
    return `
      <div class="unifi-network-map__loading">
        <div class="unifi-network-map__spinner" role="progressbar" aria-label="${this._localize("card.loading.aria")}"></div>
        <div class="unifi-network-map__loading-text">${this._localize("card.loading.map")}</div>
      </div>
    `;
  }
  _renderError() {
    return `
      <div class="unifi-network-map__error">
        <div class="unifi-network-map__error-text">${escapeHtml(this._formatErrorMessage(this._error))}</div>
        <button type="button" class="unifi-network-map__retry" data-action="retry">${this._localize("card.error.retry")}</button>
      </div>
    `;
  }
  _formatErrorMessage(error) {
    if (!error) {
      return this._localize("card.error.unknown");
    }
    if (error === MISSING_AUTH_ERROR) {
      return this._localize("card.error.missing_auth");
    }
    const svgMatch = error.match(/^Failed to load SVG \((.+)\)$/);
    if (svgMatch) {
      return this._localize("card.error.load_svg", { error: svgMatch[1] });
    }
    const payloadMatch = error.match(/^Failed to load payload \((.+)\)$/);
    if (payloadMatch) {
      return this._localize("card.error.load_payload", { error: payloadMatch[1] });
    }
    return error;
  }
  _renderLayout() {
    const safeSvg = this._svgContent ? sanitizeSvg(this._svgContent) : "";
    const viewportStyle = this._themeBackground ? `background: ${this._themeBackground}` : "";
    return `
      <div class="unifi-network-map__layout">
        <div class="unifi-network-map__viewport" style="${viewportStyle}">
          <div class="unifi-network-map__controls">
            <button type="button" data-action="zoom-in" title="${this._localize("card.controls.zoom_in")}">+</button>
            <button type="button" data-action="zoom-out" title="${this._localize("card.controls.zoom_out")}">-</button>
            <button type="button" data-action="reset" title="${this._localize("card.controls.reset_view")}">${this._localize("card.controls.reset")}</button>
          </div>
          ${this._renderLoadingOverlay()}
          ${safeSvg}
          <div class="unifi-network-map__status-layer"></div>
          <div class="unifi-network-map__tooltip" hidden></div>
          <div class="filter-bar-container"></div>
        </div>
        <div class="unifi-network-map__panel">
          ${this._renderPanelContent()}
        </div>
      </div>
    `;
  }
  _injectFilterBar(viewport) {
    const container = viewport.querySelector(".filter-bar-container");
    if (!container) return;
    const counts = countDeviceTypes(this._networkFilteredNodeTypes());
    const theme = this._config?.theme ?? "dark";
    const labels = this._getFilterLabels();
    const filterBar = this._getFilterBar(container);
    for (const type of this._filterDeviceTypes()) {
      const count = counts[type] ?? 0;
      const existing = filterBar.querySelector(
        `button[data-filter-type="${type}"]`
      );
      if (count === 0) {
        existing?.remove();
        continue;
      }
      const button = this._getFilterButton(filterBar, type);
      this._updateFilterButton(button, {
        type,
        count,
        theme,
        label: labels[type]
      });
    }
  }
  _renderLoadingOverlay() {
    if (!this._showLoadingOverlay || !this._isLoading()) {
      return "";
    }
    return `
      <div class="unifi-network-map__loading-overlay">
        <div class="unifi-network-map__spinner"></div>
        <div class="unifi-network-map__loading-text">${this._localize("card.loading.refresh")}</div>
      </div>
    `;
  }
  _isLoading() {
    return this._loading || this._dataLoading;
  }
  _wireRetry() {
    const retryButton = this.querySelector('[data-action="retry"]');
    if (!retryButton) return;
    retryButton.onclick = (event) => {
      event.preventDefault();
      this._retryLoad();
    };
  }
  _retryLoad() {
    this._error = void 0;
    this._lastSvgUrl = void 0;
    this._lastDataUrl = void 0;
    this._svgAbortController?.abort();
    this._payloadAbortController?.abort();
    this._showLoadingOverlay = true;
    this._loadSvg();
    this._loadPayload();
    this._render();
  }
  _updateSelectionOnly() {
    const panel = this.querySelector(".unifi-network-map__panel");
    if (panel) {
      panel.innerHTML = sanitizeHtml(this._renderPanelContent());
      panel.onclick = (event) => this._onPanelClick(event);
    }
    const svg3 = this.querySelector(".unifi-network-map__viewport svg");
    if (svg3) {
      this._highlightSelectedNode(svg3);
    }
  }
  _renderPanelContent() {
    return renderPanelContent(
      {
        payload: this._payload,
        selectedNode: this._selection.selectedNode,
        activeTab: this._activeTab,
        visibleNodes: this._networkVisibleNodes() ?? void 0
      },
      this._panelHelpers()
    );
  }
  _panelHelpers() {
    const theme = this._config?.theme ?? "dark";
    return {
      escapeHtml,
      getNodeTypeIcon: (nodeType) => this._getNodeTypeIcon(nodeType),
      getIcon: (name) => this._getIcon(name),
      getDomainIcon: (domain) => domainIcon(domain, theme),
      getStatusBadgeHtml: (state) => this._getStatusBadgeHtml(state),
      formatLastChanged: (value) => this._formatLastChanged(value),
      localize: this._localize
    };
  }
  _filterDeviceTypes() {
    return ["gateway", "switch", "ap", "client", "other"];
  }
  _getFilterLabels() {
    return {
      gateway: this._localize("panel.device_type.gateways"),
      switch: this._localize("panel.device_type.switches"),
      ap: this._localize("panel.device_type.access_points"),
      client: this._localize("panel.device_type.clients"),
      other: this._localize("panel.device_type.other")
    };
  }
  _getFilterBar(container) {
    let filterBar = container.querySelector(".filter-bar");
    if (!filterBar) {
      filterBar = document.createElement("div");
      filterBar.className = "filter-bar";
      container.appendChild(filterBar);
    }
    return filterBar;
  }
  _getFilterButton(filterBar, type) {
    let button = filterBar.querySelector(
      `button[data-filter-type="${type}"]`
    );
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.dataset.filterType = type;
      button.innerHTML = `<span class="filter-button__icon"></span><span class="filter-button__count"></span>`;
      button.onclick = (event) => this._onFilterButtonClick(event, type);
      filterBar.appendChild(button);
    }
    return button;
  }
  _onFilterButtonClick(event, type) {
    event.preventDefault();
    event.stopPropagation();
    this._filterState = toggleFilter(this._filterState, type);
    this._updateFilterDisplay();
  }
  _updateFilterButton(button, data) {
    const active = this._filterState[data.type];
    const titleKey = active ? "card.filter.hide" : "card.filter.show";
    const icon = nodeTypeIcon(data.type, data.theme);
    button.className = `filter-button ${active ? "filter-button--active" : "filter-button--inactive"}`;
    button.title = this._localize(titleKey, { label: data.label });
    const iconSpan = button.querySelector(".filter-button__icon");
    if (iconSpan) {
      iconSpan.innerHTML = icon;
    }
    const countSpan = button.querySelector(".filter-button__count");
    if (countSpan) {
      countSpan.textContent = String(data.count);
    }
  }
  _getNodeTypeIcon(nodeType) {
    const theme = this._config?.theme ?? "dark";
    return nodeTypeIcon(nodeType, theme);
  }
  _getIcon(name) {
    const theme = this._config?.theme ?? "dark";
    return iconMarkup(name, theme);
  }
  _getStatusBadgeHtml(state) {
    const labels = {
      online: this._localize("panel.status.online"),
      offline: this._localize("panel.status.offline"),
      unknown: this._localize("panel.status.unknown")
    };
    return `<span class="status-badge status-badge--${state}">${labels[state]}</span>`;
  }
  _formatLastChanged(isoString) {
    if (!isoString) return this._localize("card.time.unknown");
    try {
      const date = new Date(isoString);
      const now = /* @__PURE__ */ new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMin = Math.floor(diffMs / 6e4);
      if (diffMin < 1) return this._localize("card.time.just_now");
      if (diffMin < 60) return this._localize("card.time.minutes_ago", { count: diffMin });
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) return this._localize("card.time.hours_ago", { count: diffHours });
      const diffDays = Math.floor(diffHours / 24);
      return this._localize("card.time.days_ago", { count: diffDays });
    } catch {
      return this._localize("card.time.unknown");
    }
  }
  _ensureStyles() {
    if (this.querySelector("style[data-unifi-network-map]")) {
      return;
    }
    const style = document.createElement("style");
    style.dataset.unifiNetworkMap = "true";
    style.textContent = CARD_STYLES;
    this.appendChild(style);
    this._ensureGlobalStyles();
  }
  _ensureGlobalStyles() {
    if (document.head.querySelector("style[data-unifi-network-map-global]")) {
      return;
    }
    const style = document.createElement("style");
    style.dataset.unifiNetworkMapGlobal = "true";
    style.textContent = GLOBAL_STYLES;
    document.head.appendChild(style);
  }
  _applyVlanColors() {
    this._removeVlanStyles();
    if (!this._payload?.node_vlans || !this._payload?.vlan_info) {
      return;
    }
    const theme = this._config?.theme ?? "dark";
    const colorMap = assignVlanColors(this._payload.vlan_info, theme);
    const css = generateVlanStyles(this._payload.node_vlans, colorMap);
    if (!css) {
      return;
    }
    const style = document.createElement("style");
    style.dataset.unifiNetworkMapVlan = "true";
    style.textContent = css;
    this.appendChild(style);
  }
  _removeVlanStyles() {
    const existing = this.querySelector("style[data-unifi-network-map-vlan]");
    if (existing) {
      existing.remove();
    }
  }
  _wireInteractions() {
    const viewport = this.querySelector(".unifi-network-map__viewport");
    const svg3 = viewport?.querySelector("svg");
    const tooltip = viewport?.querySelector(".unifi-network-map__tooltip");
    const panel = this.querySelector(".unifi-network-map__panel");
    if (!viewport || !svg3 || !tooltip) {
      return;
    }
    this._ensureStyles();
    applyTransform(svg3, this._viewportState.viewTransform, this._viewportState.isPanning);
    this._annotateSvg(svg3);
    this._highlightSelectedNode(svg3);
    this._wireControls(svg3);
    this._bindViewport(viewport, svg3, tooltip);
    this._applyVlanColors();
    this._injectFilterBar(viewport);
    this._applyFilters(svg3);
    if (panel) {
      panel.onclick = (event) => this._onPanelClick(event);
    }
  }
  _annotateSvg(svg3) {
    removeSvgTitles(svg3);
    this._annotateEdges(svg3);
  }
  _bindViewport(viewport, svg3, tooltip) {
    const options = this._viewportOptions();
    const callbacks = this._viewportCallbacks();
    bindViewportInteractions({
      viewport,
      svg: svg3,
      state: this._viewportState,
      options,
      handlers: createDefaultViewportHandlers(
        this._payload?.edges,
        (name) => this._getIcon(name),
        this._localize,
        this._payload?.node_names
      ),
      callbacks,
      bindings: {
        tooltip,
        controls: viewport.querySelector(".unifi-network-map__controls")
      }
    });
  }
  _updateFilterDisplay() {
    const viewport = this.querySelector(".unifi-network-map__viewport");
    const svg3 = viewport?.querySelector("svg");
    if (svg3) {
      this._applyFilters(svg3);
    }
    if (viewport) {
      this._injectFilterBar(viewport);
    }
  }
  /** Nodes left by the card's vlan_filter / ssid_filter; null when none is set. */
  _networkVisibleNodes() {
    const filter = this._config ? parseNetworkFilter(this._config) : null;
    return filter && this._payload ? networkVisibleNodes(this._payload, filter) : null;
  }
  _networkFilteredNodeTypes() {
    const nodeTypes = this._payload?.node_types ?? {};
    const visible = this._networkVisibleNodes();
    if (!visible) {
      return nodeTypes;
    }
    return Object.fromEntries(Object.entries(nodeTypes).filter(([id]) => visible.has(id)));
  }
  _applyFilters(svg3) {
    const nodeTypes = this._payload?.node_types ?? {};
    const networkVisible = this._networkVisibleNodes();
    const hiddenNodes = /* @__PURE__ */ new Set();
    for (const [nodeId, nodeType] of Object.entries(nodeTypes)) {
      const normalized = normalizeDeviceType(nodeType);
      const visible = this._filterState[normalized] && (networkVisible === null || networkVisible.has(nodeId));
      const element = findNodeElement(svg3, nodeId);
      if (element) {
        element.classList.toggle("node--filtered", !visible);
        if (!visible) {
          hiddenNodes.add(nodeId);
        }
      }
    }
    this._applyEdgeFilters(svg3, hiddenNodes);
  }
  _applyEdgeFilters(svg3, hiddenNodes) {
    const edgePaths = svg3.querySelectorAll("path[data-edge-left][data-edge-right]");
    const filteredEdges = /* @__PURE__ */ new Set();
    for (const path of edgePaths) {
      const left = path.getAttribute("data-edge-left");
      const right = path.getAttribute("data-edge-right");
      if (!left || !right) continue;
      const shouldHide = hiddenNodes.has(left) || hiddenNodes.has(right);
      path.classList.toggle("edge--filtered", shouldHide);
      if (shouldHide) {
        filteredEdges.add(edgeKey(left, right));
      }
      const hitbox = path.nextElementSibling;
      if (hitbox?.getAttribute("data-edge-hitbox")) {
        hitbox.classList.toggle("edge--filtered", shouldHide);
      }
    }
    this._applyEdgeLabelFilters(svg3, filteredEdges);
  }
  _applyEdgeLabelFilters(svg3, filteredEdges) {
    const labeledElements = svg3.querySelectorAll("[data-edge-left][data-edge-right]:not(path)");
    for (const el of labeledElements) {
      const left = el.getAttribute("data-edge-left");
      const right = el.getAttribute("data-edge-right");
      if (!left || !right) continue;
      const shouldHide = filteredEdges.has(edgeKey(left, right));
      el.classList.toggle("edge--filtered", shouldHide);
    }
    const edgeLabels = svg3.querySelectorAll(".edgeLabel");
    for (const label of edgeLabels) {
      const left = label.getAttribute("data-edge-left");
      const right = label.getAttribute("data-edge-right");
      if (left && right) {
        const shouldHide = filteredEdges.has(edgeKey(left, right));
        label.classList.toggle("edge--filtered", shouldHide);
      }
    }
  }
  _onPanelClick(event) {
    const target = event.target;
    if (this._handleTabClick(target, event)) return;
    if (this._handleBackClick(target, event)) return;
    if (this._handleCopyClick(target, event)) return;
    if (this._handleNavigateDeviceClick(target, event)) return;
    if (this._handleViewPortsClick(target, event)) return;
    this._handleEntityClick(target, event);
  }
  _handleViewPortsClick(target, event) {
    const button = target.closest('[data-action="view-ports"]');
    if (!button) return false;
    event.preventDefault();
    const nodeId = button.getAttribute("data-node-name");
    if (nodeId) {
      this._showPortModal(nodeId);
    }
    return true;
  }
  _handleTabClick(target, event) {
    const tab = target.closest("[data-tab]");
    if (!tab) return false;
    event.preventDefault();
    const tabName = tab.getAttribute("data-tab");
    if (tabName && tabName !== this._activeTab) {
      this._activeTab = tabName;
      this._updateSelectionOnly();
    }
    return true;
  }
  _handleBackClick(target, event) {
    const backButton = target.closest('[data-action="back"]');
    if (!backButton) return false;
    event.preventDefault();
    clearSelectedNode(this._selection);
    this._activeTab = "overview";
    this._render();
    return true;
  }
  _handleCopyClick(target, event) {
    const copyButton = target.closest('[data-action="copy"]');
    if (!copyButton) return false;
    event.preventDefault();
    const value = copyButton.getAttribute("data-copy-value");
    if (value) {
      navigator.clipboard.writeText(value).then(() => {
        const textEl = copyButton.querySelector(".action-button__text");
        if (textEl) {
          const original = textEl.textContent;
          textEl.textContent = this._localize("toast.copied");
          setTimeout(() => {
            textEl.textContent = original;
          }, 1500);
        }
      });
    }
    return true;
  }
  _handleNavigateDeviceClick(target, event) {
    const link = target.closest("[data-navigate-device]");
    if (!link) return false;
    event.preventDefault();
    const deviceName = link.getAttribute("data-navigate-device");
    if (deviceName) {
      this._navigateToDevice(deviceName);
    }
    return true;
  }
  _handleEntityClick(target, event) {
    const entityButton = target.closest("[data-entity-id]");
    if (!entityButton) return false;
    event.preventDefault();
    if (this._selection.selectedNode) {
      this._showEntityModal(this._selection.selectedNode);
    }
    return true;
  }
  _showEntityModal(nodeId) {
    openEntityModal({
      controller: this._entityModal,
      nodeId,
      payload: this._payload,
      theme: this._config?.theme ?? "dark",
      getNodeTypeIcon: (nodeType) => this._getNodeTypeIcon(nodeType),
      formatLastChanged: (value) => this._formatLastChanged(value),
      localize: this._localize,
      onEntityDetails: (entityId) => this._openEntityDetails(entityId)
    });
  }
  _openEntityDetails(entityId) {
    this._removeEntityModal();
    window.setTimeout(() => {
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          bubbles: true,
          composed: true,
          detail: { entityId }
        })
      );
    }, 0);
  }
  _removeEntityModal() {
    closeEntityModal(this._entityModal);
  }
  _showContextMenu() {
    if (!this._contextMenu.menu) {
      return;
    }
    openContextMenu({
      controller: this._contextMenu,
      menu: this._contextMenu.menu,
      renderMenu: (nodeId) => this._renderContextMenu(nodeId),
      onAction: (action, nodeId, mac, ip) => this._handleContextMenuAction(action, nodeId, mac, ip)
    });
  }
  _renderContextMenu(nodeId) {
    return renderContextMenu({
      nodeId,
      payload: this._payload,
      theme: this._config?.theme ?? "dark",
      getNodeTypeIcon: (nodeType) => this._getNodeTypeIcon(nodeType),
      getIcon: (name) => this._getIcon(name),
      localize: this._localize
    });
  }
  _handleContextMenuAction(action, nodeId, mac, ip) {
    switch (action) {
      case "details":
        this._removeContextMenu();
        this._showEntityModal(nodeId);
        break;
      case "copy-mac":
        if (mac) {
          navigator.clipboard.writeText(mac).then(() => {
            this._showCopyFeedback(this._localize("toast.copy_mac"));
          });
        }
        this._removeContextMenu();
        break;
      case "copy-ip":
        if (ip) {
          navigator.clipboard.writeText(ip).then(() => {
            this._showCopyFeedback(this._localize("toast.copy_ip"));
          });
        }
        this._removeContextMenu();
        break;
      case "restart":
        this._handleRestartDevice(nodeId);
        this._removeContextMenu();
        break;
      case "view-ports":
        this._removeContextMenu();
        this._showPortModal(nodeId);
        break;
      default:
        this._removeContextMenu();
    }
  }
  _showPortModal(nodeId) {
    openPortModal({
      controller: this._portModal,
      nodeId,
      payload: this._payload,
      theme: this._config?.theme ?? "dark",
      getNodeTypeIcon: (nodeType) => this._getNodeTypeIcon(nodeType),
      localize: this._localize,
      onClose: () => this._removePortModal(),
      onDeviceClick: (deviceName) => {
        this._removePortModal();
        this._navigateToDevice(deviceName);
      }
    });
  }
  _navigateToDevice(deviceName) {
    const nodeType = this._payload?.node_types?.[deviceName];
    if (nodeType) {
      const deviceType = normalizeDeviceType(nodeType);
      const newFilterState = enableFilter(this._filterState, deviceType);
      if (newFilterState !== this._filterState) {
        this._filterState = newFilterState;
        this._updateFilterDisplay();
      }
    }
    selectNode(this._selection, deviceName);
    this._render();
  }
  _removePortModal() {
    closePortModal(this._portModal);
  }
  _showCopyFeedback(message) {
    showToast(message, "success");
  }
  _handleRestartDevice(nodeId) {
    const restartEntityId = this._findRestartButtonEntity(nodeId);
    if (!restartEntityId) {
      this._showActionError(this._localize("toast.no_entity"));
      return;
    }
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        detail: {
          action: "call-service",
          service: "button.press",
          target: { entity_id: restartEntityId }
        }
      })
    );
    this._showActionFeedback(this._localize("toast.restart_sent"));
  }
  _findRestartButtonEntity(nodeId) {
    const related = this._payload?.related_entities?.[nodeId] ?? [];
    const restartButton = related.find(
      (entity) => entity.domain === "button" && entity.entity_id.endsWith("_restart")
    );
    return restartButton?.entity_id ?? null;
  }
  _showActionFeedback(message) {
    showToast(message, "info");
  }
  _showActionError(message) {
    showToast(message, "error");
  }
  _removeContextMenu() {
    closeContextMenu(this._contextMenu);
  }
  _wireControls(svg3) {
    const zoomIn = this.querySelector('[data-action="zoom-in"]');
    const zoomOut = this.querySelector('[data-action="zoom-out"]');
    const reset = this.querySelector('[data-action="reset"]');
    const options = this._viewportOptions();
    const callbacks = this._viewportCallbacks();
    if (zoomIn) {
      zoomIn.onclick = (event) => {
        event.preventDefault();
        applyZoom(svg3, ZOOM_INCREMENT, this._viewportState, options, callbacks);
      };
    }
    if (zoomOut) {
      zoomOut.onclick = (event) => {
        event.preventDefault();
        applyZoom(svg3, -ZOOM_INCREMENT, this._viewportState, options, callbacks);
      };
    }
    if (reset) {
      reset.onclick = (event) => {
        event.preventDefault();
        resetView(svg3, this._viewportState, callbacks);
      };
    }
  }
  _viewportOptions() {
    return {
      minPanMovementThreshold: MIN_PAN_MOVEMENT_THRESHOLD,
      zoomIncrement: ZOOM_INCREMENT,
      minZoomScale: MIN_ZOOM_SCALE,
      maxZoomScale: MAX_ZOOM_SCALE,
      tooltipOffsetPx: TOOLTIP_OFFSET_PX
    };
  }
  _viewportCallbacks() {
    return {
      onNodeSelected: (nodeId) => {
        selectNode(this._selection, nodeId);
        this._updateSelectionOnly();
      },
      onHoverEdge: (edge) => {
        setHoveredEdge(this._selection, edge);
      },
      onHoverNode: (nodeId) => {
        setHoveredNode(this._selection, nodeId);
      },
      onOpenContextMenu: (x, y, nodeId) => {
        this._removeContextMenu();
        this._contextMenu.menu = { nodeId, x, y };
        this._showContextMenu();
      },
      onUpdateTransform: (transform) => {
        this._viewportState.viewTransform = transform;
      }
    };
  }
  _highlightSelectedNode(svg3) {
    highlightSelectedNode(svg3, this._selection.selectedNode);
  }
  _annotateEdges(svg3) {
    if (!this._payload?.edges) return;
    annotateEdges(svg3, this._payload.edges);
  }
};

// src/card/shared/editor-helpers.ts
function buildFormSchema(entries2, localize) {
  const entryOptions = entries2.map((entry) => ({
    label: entry.title,
    value: entry.entry_id
  }));
  return [
    {
      name: "entry_id",
      required: true,
      selector: { select: { mode: "dropdown", options: entryOptions } },
      label: localize("editor.entry_id")
    },
    {
      name: "theme",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { label: localize("editor.theme.dark"), value: "dark" },
            { label: localize("editor.theme.light"), value: "light" },
            { label: localize("editor.theme.unifi"), value: "unifi" },
            { label: localize("editor.theme.unifi_dark"), value: "unifi-dark" }
          ]
        }
      },
      label: localize("editor.theme")
    },
    {
      name: "svg_theme",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { label: localize("editor.svg_theme.unifi"), value: "unifi" },
            { label: localize("editor.svg_theme.unifi_dark"), value: "unifi-dark" },
            { label: localize("editor.svg_theme.minimal"), value: "minimal" },
            { label: localize("editor.svg_theme.minimal_dark"), value: "minimal-dark" },
            { label: localize("editor.svg_theme.classic"), value: "classic" },
            { label: localize("editor.svg_theme.classic_dark"), value: "classic-dark" }
          ]
        }
      },
      label: localize("editor.svg_theme")
    },
    {
      name: "icon_set",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { label: localize("editor.icon_set.modern"), value: "modern" },
            { label: localize("editor.icon_set.isometric"), value: "isometric" }
          ]
        }
      },
      label: localize("editor.icon_set")
    },
    {
      name: "card_height",
      selector: {
        text: {
          type: "text",
          suffix: "px"
        }
      },
      label: localize("editor.card_height")
    },
    {
      name: "vlan_filter",
      selector: { text: { type: "text" } },
      label: localize("editor.vlan_filter")
    },
    {
      name: "ssid_filter",
      selector: { text: { type: "text" } },
      label: localize("editor.ssid_filter")
    }
  ];
}
var NETWORK_FILTER_FIELDS = ["vlan_filter", "ssid_filter"];
function parseFilterText(field, text2) {
  const items = typeof text2 === "string" ? text2.split(",") : [];
  return field === "vlan_filter" ? parseVlanIds(items) : parseSsids(items);
}
function formatFilterText(field, value) {
  const items = field === "vlan_filter" ? parseVlanIds(value) : parseSsids(value);
  return items.join(", ");
}
function sameFilterList(left, right) {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}
function normalizeTheme(value) {
  if (value === "dark" || value === "light" || value === "unifi-dark") return value;
  return "unifi";
}
function normalizeSvgTheme(value) {
  const valid = ["unifi", "unifi-dark", "minimal", "minimal-dark", "classic", "classic-dark"];
  return valid.includes(value ?? "") ? value : "unifi";
}
function normalizeIconSet(value) {
  return value === "isometric" ? "isometric" : "modern";
}

// src/card/core/unifi-network-map-editor.ts
var UnifiNetworkMapEditor = class extends HTMLElement {
  constructor() {
    super(...arguments);
    this._entries = [];
    this._entriesRequested = false;
    this._localize = createLocalize();
    /** Raw text typed into the filter fields, kept so a trailing comma survives re-render. */
    this._filterInput = {};
    this._boundOnChange = (event) => this._onChange(event);
  }
  set hass(hass) {
    this._hass = hass;
    this._localize = createLocalize(hass);
    if (!this._entriesRequested && hass?.callWS) {
      this._entriesRequested = true;
      void this._loadEntries();
    }
  }
  setConfig(config) {
    this._config = config;
    this._render();
  }
  async _loadEntries() {
    if (!this._hass?.callWS) {
      return;
    }
    try {
      const entries2 = await this._hass.callWS({
        type: "config_entries/get",
        domain: DOMAIN
      });
      this._entries = entries2;
      if (!this._config?.entry_id && this._entries.length > 0) {
        this._updateConfigEntry(this._entries[0].entry_id);
        return;
      }
      this._render();
    } catch {
      this._entries = [];
      this._render();
    }
  }
  _render() {
    if (this._entries.length === 0) {
      this._renderNoEntries();
      return;
    }
    if (!this._form) {
      this._initializeForm();
      if (!this._form) {
        return;
      }
    }
    this._updateFormState();
  }
  _updateFormState() {
    if (!this._form) {
      return;
    }
    this._form.hass = this._hass;
    this._form.computeLabel = (schema) => schema.label ?? this._localize(`editor.${schema.name}`) ?? schema.name;
    this._form.computeHelper = (schema) => isFilterField(schema.name) ? this._localize(`editor.${schema.name}.helper`) : void 0;
    this._form.schema = this._buildFormSchema();
    this._form.data = this._buildFormData();
  }
  _buildFormData() {
    return {
      ...this._getFormDefaults(),
      ...this._getConfigFormValues()
    };
  }
  _getFormDefaults() {
    return {
      entry_id: "",
      theme: "unifi",
      svg_theme: "unifi",
      icon_set: "modern",
      card_height: "",
      vlan_filter: "",
      ssid_filter: ""
    };
  }
  _getConfigFormValues() {
    const cfg = this._config;
    if (!cfg) {
      return {};
    }
    const result = {};
    if (cfg.entry_id !== void 0) result.entry_id = cfg.entry_id;
    if (cfg.theme !== void 0) result.theme = cfg.theme;
    if (cfg.svg_theme !== void 0) result.svg_theme = cfg.svg_theme;
    if (cfg.icon_set !== void 0) result.icon_set = cfg.icon_set;
    if (cfg.card_height !== void 0) result.card_height = cfg.card_height;
    for (const field of NETWORK_FILTER_FIELDS) {
      result[field] = this._filterFormText(field);
    }
    return result;
  }
  /** What was typed, while it still means the stored list; otherwise the stored list as text. */
  _filterFormText(field) {
    const typed = this._filterInput[field];
    const stored = this._storedFilter(field);
    if (typed !== void 0 && sameFilterList(parseFilterText(field, typed), stored)) {
      return typed;
    }
    return formatFilterText(field, this._config?.[field]);
  }
  _storedFilter(field) {
    return parseFilterText(field, formatFilterText(field, this._config?.[field]));
  }
  _renderNoEntries() {
    this.innerHTML = `
      <div style="padding: 16px;">
        <p style="color: var(--secondary-text-color);">
          ${this._localize("editor.no_entries")}
        </p>
      </div>
    `;
    this._form = void 0;
  }
  _initializeForm() {
    this.innerHTML = `
      <div style="padding: 16px;">
        <ha-form></ha-form>
      </div>
    `;
    const form = this.querySelector("ha-form");
    if (!form) {
      return;
    }
    this._form = form;
    this._form.addEventListener("value-changed", this._boundOnChange);
  }
  _buildFormSchema() {
    return buildFormSchema(this._entries, this._localize);
  }
  _onChange(e) {
    const update = this._getConfigUpdate(e);
    if (!update || this._isConfigUnchanged(update)) {
      return;
    }
    this._updateConfig(update);
  }
  _updateConfigEntry(entryId) {
    this._updateConfig({
      entry_id: entryId,
      theme: this._config?.theme ?? "unifi",
      svg_theme: this._config?.svg_theme ?? "unifi",
      icon_set: this._config?.icon_set ?? "modern",
      vlan_filter: this._storedFilter("vlan_filter"),
      ssid_filter: this._storedFilter("ssid_filter")
    });
  }
  _updateConfig(update) {
    this._config = {
      ...this._config,
      type: "custom:unifi-network-map",
      entry_id: update.entry_id,
      theme: update.theme,
      svg_theme: update.svg_theme,
      icon_set: update.icon_set,
      card_height: update.card_height
    };
    for (const field of NETWORK_FILTER_FIELDS) {
      this._setFilter(field, update[field]);
    }
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true
      })
    );
  }
  /** Lists go into the card config; an empty list removes the key. */
  _setFilter(field, list) {
    if (!this._config) {
      return;
    }
    if (list.length > 0) {
      this._config = { ...this._config, [field]: list };
    } else {
      const { [field]: _removed, ...rest } = this._config;
      this._config = rest;
    }
  }
  _resolveFilter(field, value) {
    const text2 = value?.[field];
    if (typeof text2 !== "string") {
      return this._storedFilter(field);
    }
    this._filterInput[field] = text2;
    return parseFilterText(field, text2);
  }
  _getConfigUpdate(e) {
    const detail = e.detail;
    const entryId = this._resolveEntryId(detail.value);
    const themeValue = this._resolveTheme(detail.value);
    const svgThemeValue = detail.value?.svg_theme ?? this._config?.svg_theme;
    const iconSetValue = detail.value?.icon_set ?? this._config?.icon_set;
    const cardHeight = this._resolveCardHeight(detail.value);
    return {
      entry_id: entryId,
      theme: normalizeTheme(themeValue),
      svg_theme: normalizeSvgTheme(svgThemeValue),
      icon_set: normalizeIconSet(iconSetValue),
      card_height: cardHeight,
      vlan_filter: this._resolveFilter("vlan_filter", detail.value),
      ssid_filter: this._resolveFilter("ssid_filter", detail.value)
    };
  }
  _resolveEntryId(value) {
    return value?.entry_id ?? this._config?.entry_id ?? "";
  }
  _resolveTheme(value) {
    return value?.theme ?? this._config?.theme ?? "unifi";
  }
  _resolveCardHeight(value) {
    return value?.card_height ?? this._config?.card_height;
  }
  _isConfigUnchanged(update) {
    return this._sameBaseConfig(update) && this._sameFilters(update);
  }
  _sameBaseConfig(update) {
    return this._config?.entry_id === update.entry_id && this._config?.theme === update.theme && this._config?.svg_theme === update.svg_theme && this._config?.icon_set === update.icon_set && this._config?.card_height === update.card_height;
  }
  _sameFilters(update) {
    return NETWORK_FILTER_FIELDS.every(
      (field) => sameFilterList(this._storedFilter(field), update[field])
    );
  }
};
function isFilterField(name) {
  return NETWORK_FILTER_FIELDS.includes(name);
}

// src/unifi-network-map.ts
var CARD_VERSION = "0.5.14";
customElements.define("unifi-network-map", UnifiNetworkMapCard);
customElements.define("unifi-network-map-editor", UnifiNetworkMapEditor);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "unifi-network-map",
  name: "UniFi Network Map",
  description: "Displays your UniFi network topology as an interactive SVG map",
  preview: true,
  documentationURL: "https://github.com/merlijntishauser/unifi-network-maps",
  getEntitySuggestion
});
console.info(`unifi-network-map card loaded v${CARD_VERSION} (domain=${INTEGRATION_DOMAIN})`);
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
