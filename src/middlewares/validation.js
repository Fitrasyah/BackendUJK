const validateSiswa = (req, res, next) => {
    let { nama_siswa, alamat_siswa, tanggal_lahir, jurusan_siswa } = req.body;

    if (nama_siswa === undefined || 
        alamat_siswa === undefined || 
        tanggal_lahir === undefined || 
        jurusan_siswa === undefined) {
        return res.status(400).json({
            message: "Nama siswa, alamat siswa, tanggal lahir, dan jurusan siswa wajib diisi"
        });
    }
    next();
}

module.exports = { validateSiswa };