/* ---------------------------------------------------------------------
// 2018
// ------------------------------------------------------------------ */

"use strict";

function Timer(classDigits, classDescription, callback) {
  if (!(this instanceof Timer)) {
    return new Timer(classDigits, classDescription, callback);
  }

  this._callback = callback || function () {};
  this._descriptions = document.querySelectorAll(classDescription);
  this._digits = document.querySelectorAll(classDigits);
  this._interval = null;
  this._seconds = Math.floor(
    (new Date(new Date().getFullYear() + 1, 0) - new Date()) / 1000,
  );

  this._render();
  this._play();
}

Timer.prototype._play = function () {
  this._interval = setInterval(
    function () {
      this._tick();
    }.bind(this),
    1000,
  );
};

Timer.prototype._render = function () {
  function getTime(secondsTotal) {
    var days, hours, minutes, seconds, temp;

    temp = secondsTotal;
    seconds = temp % 60;

    temp = Math.floor(temp / 60);
    minutes = temp % 60;

    temp = Math.floor(temp / 60);
    hours = temp % 24;

    temp = Math.floor(temp / 24);
    days = temp;

    return [days, hours, minutes, seconds];
  }

  function getDigitsForRender(days, hours, minutes, seconds) {
    return [
      days > 99
        ? days.toString()
        : days > 9
          ? (days = "0" + days)
          : (days = "00" + days),
      hours > 9 ? hours.toString() : (hours = "0" + hours),
      minutes > 9 ? minutes.toString() : (minutes = "0" + minutes),
      seconds > 9 ? seconds.toString() : (seconds = "0" + seconds),
    ];
  }

  function getDescriptionsForRender(days, hours, minutes, seconds) {
    // https://gist.github.com/realmyst/1262561#gistcomment-2032406
    function declinationOfNumerals(number, titles) {
      return titles[
        number % 10 == 1 && number % 100 != 11
          ? 0
          : number % 10 >= 2 &&
              number % 10 <= 4 &&
              (number % 100 < 10 || number % 100 >= 20)
            ? 1
            : 2
      ];
    }

    return [
      declinationOfNumerals(days, ["День", "Дня", "Дней"]),
      declinationOfNumerals(hours, ["Час", "Часа", "Часов"]),
      declinationOfNumerals(minutes, ["Минута", "Минуты", "Минут"]),
      declinationOfNumerals(seconds, ["Секунда", "Секунды", "Секунд"]),
    ];
  }

  var time = getTime(this._seconds),
    digitsForRender = getDigitsForRender.apply(null, time),
    descriptionsForRender = getDescriptionsForRender.apply(null, time);

  for (var i = 0; i < this._digits.length; i++) {
    this._digits[i].textContent = digitsForRender[i];
    this._descriptions[i].textContent = descriptionsForRender[i];
  }
};

Timer.prototype._stop = function () {
  clearTimeout(this._interval);
};

Timer.prototype._tick = function () {
  if (this._seconds > 0) {
    this._seconds--;
    this._render();
  } else {
    this._stop();
    this._callback();
  }
};

window.onload = function () {
  var callback = function () {
    alert("С Новым Годом!");
  };

  window.timer = Timer(".timer__digits", ".timer__description", callback);
};
