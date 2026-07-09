function islemYap(aksiyon) {
  const input = document.getElementById("cipherInput").value;
  const algo = document.getElementById("algoSelect").value;
  const outputEl = document.getElementById("resultOutput");
  let output = "";

  if (!input.trim()) {
    alert("Metin kutusu boş, önce bir şeyler yaz aga! .d");
    return;
  }

  try {
    if (algo === "base64") {
      output = aksiyon === "sifrele" ? encodeBase64(input) : decodeBase64(input);
    } else if (algo === "caesar") {
      output = aksiyon === "sifrele" ? caesarEngine(input, 3) : caesarEngine(input, -3);
    } else if (algo === "reverse") {
      output = reverseText(input);
    } else if (algo === "binary") {
      output = aksiyon === "sifrele" ? binaryEncode(input) : binaryDecode(input);
    } else if (algo === "morse") {
      output = aksiyon === "sifrele" ? morseEncode(input) : morseDecode(input);
    }

    outputEl.innerText = output;
  } catch (error) {
    outputEl.innerText = "Hata: İşlem başarısız! Formatı kontrol et aga. :D";
  }
}

function encodeBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary);
}

function decodeBase64(str) {
  const binary = atob(str);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function caesarEngine(str, shift) {
  const normalizedShift = ((shift % 26) + 26) % 26;

  return str.replace(/[a-z]/gi, (char) => {
    const code = char.charCodeAt(0);
    const base = code >= 65 && code <= 90 ? 65 : 97;
    return String.fromCharCode(((code - base + normalizedShift) % 26) + base);
  });
}

function reverseText(str) {
  return str.split("").reverse().join("");
}

function binaryEncode(str) {
  return Array.from(new TextEncoder().encode(str))
    .map((byte) => byte.toString(2).padStart(8, "0"))
    .join(" ");
}

function binaryDecode(str) {
  const cleaned = str.replace(/\s+/g, "");
  if (cleaned.length % 8 !== 0) {
    throw new Error("İkili veri uzunluğu geçersiz.");
  }

  let output = "";
  for (let i = 0; i < cleaned.length; i += 8) {
    const chunk = cleaned.slice(i, i + 8);
    output += String.fromCharCode(parseInt(chunk, 2));
  }

  return new TextDecoder().decode(new TextEncoder().encode(output));
}

function morseEncode(str) {
  const morseMap = {
    a: ".-",
    b: "-...",
    c: "-.-.",
    d: "-..",
    e: ".",
    f: "..-.",
    g: "--.",
    h: "....",
    i: "..",
    j: ".---",
    k: "-.-",
    l: ".-..",
    m: "--",
    n: "-.",
    o: "---",
    p: ".--.",
    q: "--.-",
    r: ".-.",
    s: "...",
    t: "-",
    u: "..-",
    v: "...-",
    w: ".--",
    x: "-..-",
    y: "-.--",
    z: "--..",
    0: "-----",
    1: ".----",
    2: "..---",
    3: "...--",
    4: "....-",
    5: ".....",
    6: "-....",
    7: "--...",
    8: "---..",
    9: "----.",
    ç: "-.-.-",
    ğ: "--.--",
    ı: ".-..",
    ö: "---.",
    ş: "...-...",
    ü: "..--",
    space: "/"
  };

  return str
    .toLowerCase()
    .split("")
    .map((char) => (char === " " ? morseMap.space : morseMap[char] || "?"))
    .join(" ");
}

function morseDecode(str) {
  const morseMap = {
    ".-": "a",
    "-...": "b",
    "-.-.": "c",
    "-..": "d",
    ".": "e",
    "..-.": "f",
    "--.": "g",
    "....": "h",
    "..": "i",
    ".---": "j",
    "-.-": "k",
    ".-..": "l",
    "--": "m",
    "-.": "n",
    "---": "o",
    ".--.": "p",
    "--.-": "q",
    ".-.": "r",
    "...": "s",
    "-": "t",
    "..-": "u",
    "...-": "v",
    ".--": "w",
    "-..-": "x",
    "-.--": "y",
    "--..": "z",
    "-----": "0",
    ".----": "1",
    "..---": "2",
    "...--": "3",
    "....-": "4",
    ".....": "5",
    "-....": "6",
    "--...": "7",
    "---..": "8",
    "----.": "9",
    "-.-.-": "ç",
    "--.--": "ğ",
    ".-..": "ı",
    "---.": "ö",
    "...-...": "ş",
    "..--": "ü"
  };

  return str
    .split(" ")
    .map((token) => (token === "/" ? " " : morseMap[token] || "?"))
    .join("")
    .toUpperCase();
}

if (typeof window !== "undefined") {
  window.islemYap = islemYap;
  window.encodeBase64 = encodeBase64;
  window.decodeBase64 = decodeBase64;
  window.caesarEngine = caesarEngine;
  window.reverseText = reverseText;
  window.binaryEncode = binaryEncode;
  window.binaryDecode = binaryDecode;
  window.morseEncode = morseEncode;
  window.morseDecode = morseDecode;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    encodeBase64,
    decodeBase64,
    caesarEngine,
    reverseText,
    binaryEncode,
    binaryDecode,
    morseEncode,
    morseDecode
  };
}