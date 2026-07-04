export const mataKuliah = [
  {
    id: "1",
    kode: "STI2546168",
    nama: "Big Data",
    sks: 3,
    kelas: "A",
    ruangan: "3C.2.05",
    hari: "Selasa",
    jam: "13:00",
    dosen: "Dr Evizal ST., M.Eng"
  },
  {
    id: "2",
    kode: "STI2545167",
    nama: "Implementasi dan Pengujian Perangkat Lunak",
    sks: 3,
    kelas: "E",
    ruangan: "3C.2.07",
    hari: "Rabu",
    jam: "08:45",
    dosen: "Panji Rachmat Setiawan S.Kom., MMSI"
  },
  {
    id: "3",
    kode: "STI2546139",
    nama: "Interaksi Manusia dan Komputer",
    sks: 3,
    kelas: "A",
    ruangan: "3D.3.15",
    hari: "Senin",
    jam: "08:45",
    dosen: "Ana Yulianti ST., M.Kom"
  },
  {
    id: "4",
    kode: "STI2540165",
    nama: "Kerja Praktek",
    sks: 2,
    kelas: "A",
    ruangan: "-",
    hari: "-",
    jam: "-",
    dosen: "-"
  },
  {
    id: "5",
    kode: "STI2546141",
    nama: "Pembelajaran Mesin",
    sks: 3,
    kelas: "F",
    ruangan: "3A.1.09",
    hari: "Rabu",
    jam: "10:30",
    dosen: "Mutia Fadhilla S.ST., M.Sc"
  },
  {
    id: "6",
    kode: "STI2546142",
    nama: "Pemrograman Mobile",
    sks: 3,
    kelas: "F",
    ruangan: "3A.1.08",
    hari: "Senin",
    jam: "14:45",
    dosen: "M Rizki Fadhilah S.T., M.Eng"
  },
  {
    id: "7",
    kode: "STI2546258",
    nama: "Sensor Jaringan Nirkabel",
    sks: 3,
    kelas: "B",
    ruangan: "3C.2.06",
    hari: "Jumat",
    jam: "15:15",
    dosen: "Dr Evizal ST., M.Eng"
  },
  {
    id: "8",
    kode: "STI2546143",
    nama: "Switching Routing dan Jaringan Nirkabel",
    sks: 3,
    kelas: "B",
    ruangan: "3C.2.08",
    hari: "Rabu",
    jam: "13:00",
    dosen: "Yudhi Arta ST., M.Kom"
  }
];

export const pertemuan = mataKuliah.map((item, index) => ({
  id: `${index + 1}`,
  matkul: item.nama,
  pertemuan: index + 1,
  topik: `Materi ${index + 1}`,
  tanggal: `2025-09-${index + 1}`
}));

export const jadwalHarian = [
  {
    title: "Senin",
    data: mataKuliah.filter((item) => item.hari === "Senin")
  },
  {
    title: "Selasa",
    data: mataKuliah.filter((item) => item.hari === "Selasa")
  },
  {
    title: "Rabu",
    data: mataKuliah.filter((item) => item.hari === "Rabu")
  },
  {
    title: "Jumat",
    data: mataKuliah.filter((item) => item.hari === "Jumat")
  }
];