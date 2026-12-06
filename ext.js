import match from "./lib.js";

Object.prototype.matchme = function (...patterns) {
  return match(...patterns)(Object(this));
};

Array.prototype.matchme = function (...patterns) {
  const matcher = match(...patterns);
  Array.prototype.forEach.call(this, (value) => matcher(value));
};

Number.prototype.matchme = function (...patterns) {
  return match(...patterns)(Number(this));
};

String.prototype.matchme = function (...patterns) {
  return match(...patterns)(String(this));
};
