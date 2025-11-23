const express = require('express'); // import express
const cors = require('cors'); // import cors

const app = express();

const siswaRoutes = require('./routes/siswaRoutes'); // mengimpor routes untuk siswa

// MIDDLEWARE
app.use(cors()); // agar cors enable untuk semua origin, terutama saat front end origin berbeda

app.use(express.json()); // parsing ke JSON

// ngeset prefix API
app.use('/api/siswa', siswaRoutes); // mount route siswa di api/siswa

// health-check, ngecek kira-kira udah bisa berjalan apa belum
app.get('/', (req, res) => {
    res.send('API berjalan - gunakan /api/siswa'); // mengirim respon jika API berjalan
});

const PORT = process.env.PORT || 3000; // inisialisasi PORT
app.listen(PORT, () => {
    console.log(`Server berjalan pada port ${PORT}`);
}); // menampilkan tulisan jika server berhasil dijalankan