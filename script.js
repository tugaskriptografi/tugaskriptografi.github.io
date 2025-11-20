// Small script: wire search button and keyboard enter on input
const searchInput = document.querySelector('#search');
const searchBtn = document.querySelector('#searchBtn');

searchBtn.addEventListener('click', e => {
  e.preventDefault();
  const q = searchInput.value.trim();
  if(!q) {
    alert('Masukkan kata kunci pencarian');
    return;
  }
  // For demo, just show a result box (could be replaced by actual search)
  alert('Hasil pencarian untuk: ' + q);
});

searchInput.addEventListener('keyup', e => {
  if(e.key === 'Enter'){
    searchBtn.click();
  }
});

/* ==========================
   Caesar & Vigenere Logic
   ==========================
*/

// Caesar helper
function caesarShiftChar(ch, shift) {
  const A = 'A'.charCodeAt(0);
  const a = 'a'.charCodeAt(0);
  const code = ch.charCodeAt(0);
  if (code >= A && code <= A + 25) {
    return String.fromCharCode(((code - A + shift) % 26 + 26) % 26 + A);
  } else if (code >= a && code <= a + 25) {
    return String.fromCharCode(((code - a + shift) % 26 + 26) % 26 + a);
  }
  return ch; // non-letter
}

function caesarEncrypt(text, shift) {
  return text.split('').map(ch => caesarShiftChar(ch, shift)).join('');
}

function caesarDecrypt(text, shift) {
  return caesarEncrypt(text, -shift);
}

// Vigenere helper (A/a maps to 0 shift)
function vigenereEncrypt(text, key) {
  if (!key) return text;
  key = key.replace(/[^a-zA-Z]/g, '');
  if (!key) return text; // no alpha chars in key
  let res = '';
  let keyIdx = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const code = ch.charCodeAt(0);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      const k = key[keyIdx % key.length];
      const shift = (k.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0));
      res += caesarShiftChar(ch, shift);
      keyIdx++;
    } else {
      res += ch; // keep punctuation and spacing
    }
  }
  return res;
}

function vigenereDecrypt(text, key) {
  if (!key) return text;
  key = key.replace(/[^a-zA-Z]/g, '');
  if (!key) return text;
  let res = '';
  let keyIdx = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const code = ch.charCodeAt(0);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      const k = key[keyIdx % key.length];
      const shift = (k.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0));
      res += caesarShiftChar(ch, -shift);
      keyIdx++;
    } else {
      res += ch;
    }
  }
  return res;
}

/* ======== Page Wiring ======== */
// Caesar page
const caesarInput = document.querySelector('#caesarInput');
if (caesarInput) {
  const inEl = caesarInput;
  const outEl = document.querySelector('#caesarOutput');
  const shiftEl = document.querySelector('#caesarShift');
  document.querySelector('#caesarEncrypt').addEventListener('click', () => {
    const s = Number(shiftEl.value || 0) % 26;
    outEl.value = caesarEncrypt(inEl.value, s);
  });
  document.querySelector('#caesarDecrypt').addEventListener('click', () => {
    const s = Number(shiftEl.value || 0) % 26;
    outEl.value = caesarDecrypt(inEl.value, s);
  });
  document.querySelector('#caesarClear').addEventListener('click', () => { inEl.value = ''; outEl.value = ''; });
  document.querySelector('#caesarCopy').addEventListener('click', () => { navigator.clipboard?.writeText(outEl.value); });
}

// Vigenere page
const vigenereInput = document.querySelector('#vigenereInput');
if (vigenereInput) {
  const inEl = vigenereInput;
  const outEl = document.querySelector('#vigenereOutput');
  const keyEl = document.querySelector('#vigenereKey');
  document.querySelector('#vigenereEncrypt').addEventListener('click', () => {
    outEl.value = vigenereEncrypt(inEl.value, keyEl.value);
  });
  document.querySelector('#vigenereDecrypt').addEventListener('click', () => {
    outEl.value = vigenereDecrypt(inEl.value, keyEl.value);
  });
  document.querySelector('#vigenereClear').addEventListener('click', () => { inEl.value = ''; outEl.value = ''; keyEl.value = ''; });
  document.querySelector('#vigenereCopy').addEventListener('click', () => { navigator.clipboard?.writeText(outEl.value); });
}
