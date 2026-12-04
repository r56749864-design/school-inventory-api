
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/database');
const Category = require('../model/category');
const Item = require('../model/item');

const seedData = async () => {
  try {
    await connectDB();

    // Hapus data uji coba sebelumnya
    await Item.deleteMany({});
    await Category.deleteMany({});

    // Buat 4 kategori
    const categories = await Category.insertMany([
      {
        name: 'Elektronik',
        description: 'Peralatan elektronik sekolah'
      },
      {
        name: 'Furnitur',
        description: 'Perabot dan perlengkapan ruangan'
      },
      {
        name: 'Alat Tulis',
        description: 'Perlengkapan tulis dan administrasi'
      },
      {
        name: 'Olahraga',
        description: 'Peralatan kegiatan olahraga'
      }
    ]);

    // Buat 5 item untuk setiap kategori
    const items = [
      // Elektronik
      { name: 'Laptop', description: 'Laptop untuk pembelajaran', stock: 10, category: categories[0]._id },
      { name: 'Proyektor', description: 'Proyektor ruang kelas', stock: 5, category: categories[0]._id },
      { name: 'Printer', description: 'Printer untuk administrasi', stock: 4, category: categories[0]._id },
      { name: 'Speaker', description: 'Speaker untuk kegiatan sekolah', stock: 8, category: categories[0]._id },
      { name: 'Monitor', description: 'Monitor komputer', stock: 10, category: categories[0]._id },

      // Furnitur
      { name: 'Meja Siswa', description: 'Meja belajar siswa', stock: 30, category: categories[1]._id },
      { name: 'Kursi Siswa', description: 'Kursi belajar siswa', stock: 30, category: categories[1]._id },
      { name: 'Papan Tulis', description: 'Papan tulis ruang kelas', stock: 6, category: categories[1]._id },
      { name: 'Lemari', description: 'Lemari penyimpanan', stock: 5, category: categories[1]._id },
      { name: 'Rak Buku', description: 'Rak penyimpanan buku', stock: 4, category: categories[1]._id },

      // Alat Tulis
      { name: 'Pulpen', description: 'Pulpen tinta hitam', stock: 100, category: categories[2]._id },
      { name: 'Pensil', description: 'Pensil tulis', stock: 100, category: categories[2]._id },
      { name: 'Buku Tulis', description: 'Buku tulis siswa', stock: 100, category: categories[2]._id },
      { name: 'Penghapus', description: 'Penghapus pensil', stock: 50, category: categories[2]._id },
      { name: 'Spidol', description: 'Spidol papan tulis', stock: 30, category: categories[2]._id },

      // Olahraga
      { name: 'Bola Basket', description: 'Bola untuk olahraga basket', stock: 5, category: categories[3]._id },
      { name: 'Bola Voli', description: 'Bola untuk olahraga voli', stock: 5, category: categories[3]._id },
      { name: 'Bola Sepak', description: 'Bola untuk olahraga sepak bola', stock: 5, category: categories[3]._id },
      { name: 'Raket Bulu Tangkis', description: 'Raket untuk bulu tangkis', stock: 10, category: categories[3]._id },
      { name: 'Net Voli', description: 'Net untuk permainan voli', stock: 2, category: categories[3]._id }
    ];

    await Item.insertMany(items);

    console.log('Seed completed successfully!');
    console.log(`Categories created: ${categories.length}`);
    console.log(`Items created: ${items.length}`);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
