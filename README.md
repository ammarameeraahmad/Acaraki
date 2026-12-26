# Jaman Batu Brew

Modul belajar dan rancangan pilot HERBEYOND 2027. Jalankan dengan Node.js 24 dan npm dari folder berisi package.json.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang dicetak Next.js. Untuk produksi, gunakan npm run build kemudian npm start. Model 3D memerlukan WebGL 2. Semua simulasi di memori browser dan kembali ke nilai awal setelah pindah modul. Tidak ada database atau koneksi langsung ke perangkat.

## Demo 5 menit

1. Tunjukkan hipotesis produk dan kontrol teh biasa. Cocokkan dengan foto guidebook halaman 14. Bahan asli belum terkonfirmasi.
2. Buka Alat 3D, urai perangkat dan pilih sensor beban. Uji 697, 700 dan 703 g. Konfirmasi 700 lalu masukkan 1.000 g (ketik 1000) dan konfirmasi untuk menahan lot sampai pemeriksaan mutu.
3. Buka Matriks untuk 5 kelompok berisi 5 indikator. Teks indikator diringkas dari bagian K. Jawaban merupakan usulan.
4. Di RAB ubah unit terjual dari 2000 ke 1600. Hasil operasi berubah dari Rp3.800.000 ke −Rp1.960.000. Titik impas volume variabel 1.225 botol berbeda dari minimum penjualan 1.737 botol bila sudah memproduksi 2.000.
5. Gunakan Sumber & naskah untuk menyiapkan dokumen terpisah. Jangan publikasikan materi kompetisi sebelum meninjau syarat orisinalitas.

## Uji perangkat dengan air

Buka firmware/Brew/Brew.ino lewat Arduino IDE dengan ESP32 Arduino Core, board ESP32 Dev Module dan library HX711 oleh bogde. Periksa pin pada modul Rekayasa. Serial Monitor 115200 baud. Saat pelat kosong dan stabil kirim z, letakkan massa referensi 1000 g, tunggu stabil lalu kirim k. Faktor tersimpan di NVS. Lepas massa referensi, pasang gelas kosong dan tekan tombol 25. Tuang air sedikit demi sedikit. Baris serial menunjukkan tahap, gram kumulatif, target. Setelah tiga rata-rata dalam rentang, tekan dan lepas tombol 26. Ulangi pada target kedua. HOLD berarti hentikan uji dan telaah data. Reset untuk uji baru setelah mengosongkan gelas.

Sketsa belum dikompilasi atau diuji di perangkat. Tidak ada aktuator, koneksi web, penggerak OLED atau fungsi keselamatan industri. Jangan gunakan untuk meluluskan produk.

## Catatan uji

Format jurnal yang disarankan untuk satu baris per sampel

```csv
waktu,operator,id_lot,formula,lot_jamu,lot_teh,kalibrasi,basis_g,total_g,suhu_C,pH,TA_g_L,Bx_semu,warna,endapan,aroma,status,alasan,peninjau
```

Gunakan kode panelis anonim terpisah. Semua biaya dan batas penerimaan adalah asumsi untuk diuji. Dokumen rujukan unggahan dan percakapan pribadi tidak disertakan dalam arsip.
