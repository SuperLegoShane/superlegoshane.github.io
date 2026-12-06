/*
 * Starter file 
 */
(function() {
  "use strict";

  window.addEventListener("load", init);
  
  function init() {
    console.log("Window loaded!");

    document.getElementById("encrypt-it").addEventListener("click", handleClick);
    document.getElementById("reset").addEventListener("click", handleReset);
  }

  function handleClick() {
    console.log("Button clicked!");

    const text = document.getElementById("input-text").value;
    document.getElementById("result").textContent = shiftCipher(text);
  }

  function handleReset() {
    document.getElementById("input-text").value = "";
    document.getElementById("result").textContent = "";
  }

  function shiftCipher(text) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        result += String.fromCharCode((code - 65 + 1) % 26 + 97);
      } else if (code >= 97 && code <= 122) {
        result += String.fromCharCode((code - 97 + 1) % 26 + 97);
      } else {
        result += text[i];
      }
    }
    return result;
  }

})();
