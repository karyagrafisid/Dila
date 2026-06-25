const textElement = document.getElementById('movingText');
let position = 100; // Mulai dari persentase lebar layar
const speed = 15; // Kecepatan pergerakan

function move() {
  position -= speed;
  
  // Reset posisi jika teks sudah sepenuhnya keluar dari layar sebelah kiri
  if (position < -800) {
    position = 800;
  }
  
  textElement.style.transform = `translateX(${position}%)`;
  requestAnimationFrame(move);
}

// Jalankan animasi
move();