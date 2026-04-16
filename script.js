const display = document.getElementById('display');
const nlpInput = document.getElementById('nlpInput');
const nlpStatus = document.getElementById('nlpStatus');

// 1. Logika Tombol Fisik
function appendToDisplay(input) {
    if (display.value === "0" || display.value === "Error") display.value = input;
    else display.value += input;
}

function clearDisplay() {
    display.value = "";
    nlpStatus.style.display = "none";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value === "") return;
        // Mengubah simbol visual ke simbol JS
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        display.value = eval(expression);
    } catch (e) {
        display.value = "Error";
    }
}

// 2. Logika NLP (Kalde AI)
function processNLP() {
    let originalText = nlpInput.value.trim();
    let text = originalText.toLowerCase();
    
    if (originalText === "") {
        showStatus("⚠️ Masukkan kalimat atau soal matematika!", "error");
        return;
    }

    // Fitur Siapa Nama Mu
    if (text.includes("siapa") && text.includes("nama")) {
        display.value = "Kalde";
        showStatus("🤖 Halo! Nama saya adalah <b>Kalde</b> (Kalkulator Cara'de).", "success");
        return;
    }

    // Mapping Kata Bahasa Indonesia
    const mapping = {
        'nol': 0, 'satu': 1, 'dua': 2, 'tiga': 3, 'empat': 4, 'lima': 5,
        'enam': 6, 'tujuh': 7, 'delapan': 8, 'sembilan': 9, 'sepuluh': 10,
        'tambah': '+', 'plus': '+', 'dan': '+',
        'kurang': '-', 'minus': '-',
        'kali': '*', 'dikali': '*',
        'bagi': '/', 'dibagi': '/'
    };

    for (let word in mapping) {
        let regex = new RegExp(`\\b${word}\\b`, 'g');
        text = text.replace(regex, mapping[word]);
    }

    // Ekstrak angka dan operator (Regex)
    let mathString = text.replace(/[^0-9\+\-\*\/\.]/g, '');

    try {
        if (mathString !== "" && /[0-9]/.test(mathString)) {
            let result = eval(mathString);
            display.value = result;

            showStatus(
                `✅ <b>Soal Ditemukan!</b><br>` +
                `Input: "${originalText}"<br>` +
                `Hasil: <b>${result}</b>`, 
                "success"
            );
        } else {
            showStatus(
                `❌ <b>Tidak Dikenali!</b><br>` +
                `Maaf, Kalde tidak mengerti kalimat: "${originalText}".`, 
                "error"
            );
        }
    } catch (e) {
        showStatus("❌ Format matematika tidak valid.", "error");
    }
}

function showStatus(msg, type) {
    nlpStatus.innerHTML = msg;
    nlpStatus.style.display = "block";
    nlpStatus.className = `status-msg status-${type}`;
}