const prisma = require('../config/utils');

// Melihat semua data siswa
const getAllSiswa = async (req, res) => {
    try {
        const siswa = await prisma.siswa.findMany({});
        return res.json(siswa);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Melihat data siswa tertentu
const getSiswaById = async (req, res) => {
    try {
        const kode_siswa = req.params.id;
        const siswa = await prisma.siswa.findUnique({
            where: { kode_siswa }
        });

        if (!siswa) {
            return res.status(404).json({ message: 'Siswa tidak ditemukan' });
        }
        return res.json(siswa);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Menambah data siswa
const createSiswa = async (req, res) => {
    try {
        const { kode_siswa, nama_siswa, alamat_siswa, tanggal_lahir, jurusan_siswa } = req.body;

        // Pastikan tanggal_lahir tidak kosong
        if (!tanggal_lahir) {
            return res.status(400).json({ message: "Tanggal lahir harus diisi!" });
        }

        const data = {
            kode_siswa,
            nama_siswa,
            alamat_siswa,
            tanggal_lahir: new Date(tanggal_lahir), 
            jurusan_siswa
        };

        const siswa = await prisma.siswa.create({ data });
        return res.status(201).json(siswa);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: error.message });
    }
};

// Memperbarui data siswa
const updateSiswa = async (req, res) => {
    try {
        const kode_siswa = req.params.id;
        const { nama_siswa, alamat_siswa, tanggal_lahir, jurusan_siswa } = req.body;
        
        const data = {
            nama_siswa,
            alamat_siswa,
            tanggal_lahir: new Date(tanggal_lahir),
            jurusan_siswa
        };
        
        const siswa = await prisma.siswa.update({
            where: { kode_siswa },
            data
        });

        return res.json(siswa);
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Siswa tidak ditemukan' });
        }
        return res.status(400).json({ message: error.message });
    }
}

// Menghapus data siswa
const deleteSiswa = async (req, res) => {
    try {
        const kode_siswa = req.params.id;
        await prisma.siswa.delete({ where: { kode_siswa } });
        return res.json({ message: 'Siswa berhasil dihapus' });
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Siswa tidak ditemukan' });
        }
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports = {
    getAllSiswa,
    getSiswaById,
    createSiswa,
    updateSiswa,
    deleteSiswa
}