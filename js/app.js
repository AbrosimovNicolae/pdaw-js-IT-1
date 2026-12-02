const nume = document.getElementById("nume");
const telefon = document.getElementById("telefon");
const ora = document.getElementById("ora");
const acord = document.getElementById("acord");
const buton = document.getElementById("buton");
const formBox = document.getElementById("form-box");
const rezultat = document.getElementById("rezultat");
const mesaj = document.getElementById("mesaj");

const cifre = "0123456789";

function numeValid() {
    return nume.value.trim().length >= 3;
}

function telefonValid() {
    const v = telefon.value;
    if (v.length !== 9) return false;
    for (const c of v) {
        if (!cifre.includes(c)) return false;
    }
    return true;
}

function oraValida() {
    const v = ora.value.trim();
    const n = parseInt(v);
    return String(n) === v && n >= 9 && n <= 19;
}