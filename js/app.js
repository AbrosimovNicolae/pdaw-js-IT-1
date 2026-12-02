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

function arataEroare(camp, idEroare, valid) {
    const eroare = document.getElementById(idEroare);
    if (valid) {
        camp.classList.remove("invalid");
        eroare.classList.remove("visible");
    } else {
        camp.classList.add("invalid");
        eroare.classList.add("visible");
    }
    return valid;
}

function verificaNume() { return arataEroare(nume, "eroare-nume", numeValid()); }
function verificaTelefon() { return arataEroare(telefon, "eroare-telefon", telefonValid()); }
function verificaOra() { return arataEroare(ora, "eroare-ora", oraValida()); }

acord.addEventListener("change", function () {
    if (acord.checked) {
        buton.classList.add("active");
    } else {
        buton.classList.remove("active");
    }
});

buton.addEventListener("click", function () {
    if (!acord.checked) return;

    const a = verificaNume();
    const b = verificaTelefon();
    const c = verificaOra();

    if (a && b && c) {
        formBox.style.display = "none";
        rezultat.style.display = "block";
        mesaj.textContent = nume.value.trim() + ", te sunăm să confirmăm ora.";
    }
});

// Bonus: verificare în timp real
nume.addEventListener("input", verificaNume);
telefon.addEventListener("input", verificaTelefon);
ora.addEventListener("input", verificaOra);
