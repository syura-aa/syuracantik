// 1. Inisialisasi elemen global
const resultDisplay = document.getElementById('result');

/**
 * LOGIKA KALKULATOR (MODE FISIK)
 */
function appendToDisplay(value) {
    if (resultDisplay.innerText === '0' || resultDisplay.innerText === 'Error') {
        resultDisplay.innerText = value;
    } else {
        resultDisplay.innerText += value;
    }
}

function clearDisplay() {
    resultDisplay.innerText = '0';
}

function backspace() {
    if (resultDisplay.innerText.length > 1) {
        resultDisplay.innerText = resultDisplay.innerText.slice(0, -1);
    } else {
        resultDisplay.innerText = '0';
    }
}

function calculate() {
    try {
        // Mengganti simbol visual menjadi operator matematika
        let expression = resultDisplay.innerText.replace(/÷/g, '/').replace(/×/g, '*');
        let finalResult = eval(expression);
        
        // Menampilkan hasil, dibulatkan jika desimal panjang
        resultDisplay.innerText = Number.isInteger(finalResult) ? finalResult : finalResult.toFixed(2);
    } catch (e) {
        resultDisplay.innerText = 'Error';
    }
}

/**
 * LOGIKA PERPINDAHAN MODE
 */
function switchMode(mode) {
    const calcContent = document.getElementById('kalkulator-content');
    const storyContent = document.getElementById('cerita-content');
    const btnCalc = document.getElementById('mode-kalkulator');
    const btnStory = document.getElementById('mode-cerita');

    if (mode === 'kalkulator') {
        calcContent.style.display = 'block';
        storyContent.style.display = 'none';
        btnCalc.classList.add('active');
        btnStory.classList.remove('active');
    } else {
        calcContent.style.display = 'none';
        storyContent.style.display = 'block';
        btnStory.classList.add('active');
        btnCalc.classList.remove('active');
    }
}

/**
 * LOGIKA SOAL CERITA & MODAL HOLOGRAM
 */
function handleProcess() {
    const inputField = document.getElementById('nlp-input');
    const inputRaw = inputField.value;
    const inputLower = inputRaw.toLowerCase().trim();
    const modal = document.getElementById('answer-modal');
    const modalBody = document.getElementById('modal-body');

    if (!inputLower) {
        alert("Silakan ketikkan soal atau pertanyaan!");
        return;
    }

    let jawabanTeks = "";
    let isNamaPertanyaan = false;

    // 1. Cek Pertanyaan Khusus "Siapa namamu"
    if (inputLower.includes("siapa namamu") || inputLower.includes("siapa nama mu") || inputLower.includes("siapa nama kamu")) {
        jawabanTeks = "Syura Cantik";
        isNamaPertanyaan = true;
    } 
    // 2. Logika Hitung Angka Otomatis
    else {
        const numbers = inputLower.match(/\d+/g);
        const sum = numbers ? numbers.reduce((acc, num) => acc + parseInt(num), 0) : 0;
        
        jawabanTeks = sum;
        
        // Sinkronisasi: Update angka di layar utama kalkulator
        resultDisplay.innerText = sum; 
    }

    // 3. Update Tampilan Modal dengan Tema Hologram (Hitam, Merah, Ungu, Pink)
    modalBody.innerHTML = `
        <h3 style="color:#ff0000; font-size:18px; margin-bottom:10px; font-weight:bold; text-shadow: 0 0 10px rgba(255,0,0,0.5);">Hasil Perhitungan</h3>
        <p style="color:#ff69b4; font-size:10px; letter-spacing:2px; text-align:center; font-weight:bold; margin-bottom:20px;">HASIL ANALISIS SYURA</p>
        
        <div style="background:#000000; padding:15px; border-radius:15px; border: 1px solid #800080; border-left:5px solid #ff69b4; margin-bottom:25px; text-align:left; box-shadow: 0 0 15px rgba(128, 0, 128, 0.4);">
            <small style="color:#94a3b8; font-size:10px; text-transform:uppercase;">Pertanyaan:</small>
            <p style="color:white; font-style:italic; font-size:14px; margin:5px 0;">"${inputRaw}"</p>
        </div>

        <div style="text-align:center;">
            <small style="color:white; font-size:14px;">Jawaban:</small>
            <h1 style="background: linear-gradient(to right, #ff0000, #ff69b4, #800080); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size:${isNamaPertanyaan ? '45px' : '65px'}; margin:10px 0; font-weight:bold; filter: drop-shadow(0 0 8px rgba(255, 105, 180, 0.6));">
                ${jawabanTeks}
            </h1>
        </div>
    `;

    // Munculkan Modal
    modal.style.display = 'flex';
}ss

// Fungsi Tutup Modal
function closeModal() {
    document.getElementById('answer-modal').style.display = 'none';
}

// Klik di luar box modal untuk menutup
window.onclick = function(event) {
    const modal = document.getElementById('answer-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}