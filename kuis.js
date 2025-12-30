let skor = 0;
let soalAktif = 0;

const soal = [
  {
    pertanyaan: "Apa risiko utama menggunakan Wi-Fi publik?",
    opsi: ["Pencurian Data", "Sinyal Lemah", "Baterai Boros"],
    jawaban: 0
  },
  {
    pertanyaan: "Keamanan Wi-Fi terbaik saat ini adalah?",
    opsi: ["WEP", "WPA2", "WPA3"],
    jawaban: 2
  },
  {
    pertanyaan: "Apa fungsi password Wi-Fi?",
    opsi: ["Mempercepat internet", "Membatasi akses", "Menghemat kuota"],
    jawaban: 1
  }
];

function tampilSoal() {
  document.getElementById("pertanyaan").innerText =
    soal[soalAktif].pertanyaan;

  document.getElementById("opsi1").innerText = soal[soalAktif].opsi[0];
  document.getElementById("opsi2").innerText = soal[soalAktif].opsi[1];
  document.getElementById("opsi3").innerText = soal[soalAktif].opsi[2];
}

function jawab(pilihan) {
  if (pilihan === soal[soalAktif].jawaban) {
    skor += 10;
    alert("Jawaban benar!");
  } else {
    alert("Jawaban salah.");
  }

  soalAktif++;

  if (soalAktif < soal.length) {
    tampilSoal();
  } else {
    document.getElementById("kuis").innerHTML =
      `<h2>Kuis Selesai</h2>
       <p>Skor akhir kamu: <b>${skor}</b></p>`;
  }
}

window.onload = tampilSoal;
