const formKontak = document.querySelector('#kontak form');
const namaInput = document.getElementById('nama');
const emailInput = document.getElementById('email');
const formError = document.getElementById('formError');

formKontak.addEventListener('submit', function (event) {

  event.preventDefault();

  const namaKosong = namaInput.value.trim() === '';
  const emailKosong = emailInput.value.trim() === '';

  if (namaKosong || emailKosong) {
    formError.textContent = 'Nama dan email wajib diisi sebelum mengirim pesan.';
    formError.style.color = '#c0392b';
    formError.style.display = 'block';
    return;
  }

  formError.textContent = 'Pesan berhasil dikirim. Terima kasih, ' + namaInput.value.trim() + '!';
  formError.style.color = '#1abc9c';
  formError.style.display = 'block';
  formKontak.reset();
});

// ===== AJAX: ambil jadwal dari REST API (NestJS + Prisma + PostgreSQL) =====
const API_JADWAL = 'http://localhost:3000/api/jadwal';

const NAMA_HARI = {
  SENIN: 'Senin', SELASA: 'Selasa', RABU: 'Rabu',
  KAMIS: 'Kamis', JUMAT: 'Jumat', SABTU: 'Sabtu'
};

function muatJadwal() {
  const $tbody = $('#isiJadwal');

  $.getJSON(API_JADWAL, { page: 1, limit: 100 })
    .done(function (hasil) {
      $tbody.empty();

      if (!hasil.data || hasil.data.length === 0) {
        $tbody.append('<tr><td colspan="4">Belum ada jadwal di database.</td></tr>');
        return;
      }

      hasil.data.forEach(function (j) {
        const $tr = $('<tr>');
        $('<td>').text(NAMA_HARI[j.hari] || j.hari).appendTo($tr);
        $('<td>').text(j.jamMulai.replace(':', '.') + ' - ' + j.jamSelesai.replace(':', '.')).appendTo($tr);
        $('<td>').text(j.mataKuliah).appendTo($tr);
        $('<td>').text(j.ruang).appendTo($tr);
        $tbody.append($tr);
      });
    })
    .fail(function () {
      $tbody.html('<tr><td colspan="4">Gagal memuat jadwal. Pastikan server back-end berjalan di http://localhost:3000.</td></tr>');
    });
}

$(document).ready(function () {
  muatJadwal();

  $('#toggleJadwal').on('click', function () {

    $('#tabelJadwal').slideToggle(300);

    const tombol = $(this);
    if (tombol.text() === 'Sembunyikan Jadwal') {
      tombol.text('Tampilkan Jadwal');
    } else {
      tombol.text('Sembunyikan Jadwal');
    }
  });
});