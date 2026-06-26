// Array.from polyfill for RecordProvider compatibility
// In a separate file to avoid Jelly parser corruption of inline scripts
(function () {
  if (typeof Symbol === "undefined" || !Symbol.iterator) return;
  var origFrom = Array.from;
  (Array as any).from = function (arrayLike: any) {
    if (arrayLike instanceof Set) {
      var arr: any[] = [];
      arrayLike.forEach(function (v: any) { arr.push(v); });
      return arr;
    }
    if (arrayLike instanceof Map) {
      var arr: any[] = [];
      arrayLike.forEach(function (v: any, k: any) { arr.push([k, v]); });
      return arr;
    }
    if (origFrom) return origFrom.call(Array, arrayLike);
    var arr: any[] = [];
    if (arrayLike && arrayLike.length !== undefined) {
      for (var i = 0; i < arrayLike.length; i++) arr.push(arrayLike[i]);
      return arr;
    }
    if (arrayLike && typeof arrayLike[Symbol.iterator] === "function") {
      var iter = arrayLike[Symbol.iterator]();
      var step: any;
      while (!(step = iter.next()).done) arr.push(step.value);
      return arr;
    }
    return arr;
  };
})();

export {};
