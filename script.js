const lanjut = document.getElementById("Nextt");
const namaInput = document.getElementById("nama");
const sukaSelect = document.getElementById("suka");
const halaman1 = document.getElementById("halaman1");
const halaman2 = document.getElementById("halaman2");
const sapaan = document.getElementById("sapaan");
const mauButton = document.getElementById("Ihhkoktau");
const tidakButton = document.getElementById("Huekcuihh");
const music = document.getElementById("background-music");
const clickSound = document.getElementById("click-sound");

lanjut.addEventListener("click", () => {
  music.play();
  clickSound.currentTime = 0;
clickSound.play();
  const nama = namaInput.value.trim();

  if (!nama) {
    alert("Namanya siapa nihh? 😳");
    namaInput.focus();
    return;
  }

  halaman1.style.display = "none";
  halaman2.style.display = "block";
  sapaan.textContent = `Hai ${nama}! Wah, ternyata kamu suka :3 ${sukaSelect.value}.`;
});

tidakButton.addEventListener("pointerenter", () => {
  const margin = 12;
  const maxLeft = Math.max(margin, window.innerWidth - tidakButton.offsetWidth - margin);
  const maxTop = Math.max(margin, window.innerHeight - tidakButton.offsetHeight - margin);

  tidakButton.style.position = "fixed";
  tidakButton.style.left = `${margin + Math.random() * (maxLeft - margin)}px`;
  tidakButton.style.top = `${margin + Math.random() * (maxTop - margin)}px`;
});

mauButton.addEventListener("click", () => {
  alert("Tuhkan aku bilang juga apa 😜💖");
});