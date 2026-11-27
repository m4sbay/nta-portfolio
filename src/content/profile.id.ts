import { profile as english, type Profile } from "./profile";

export const profile: Profile = {
  ...english,
  profession: "Dokter Gigi",
  headline: "Berbekal pendidikan klinis dan pengalaman sebagai asisten dokter gigi.",
  description: "Lulusan Profesi Dokter Gigi · Universitas Baiturrahmah",
  about: [
    { type: "paragraph", segments: [
      "Saya menyelesaikan pendidikan profesi dokter gigi di Universitas ",
      { type: "mention", entity: "universitas-baiturrahmah" },
      ", dengan pendidikan klinis di ",
      { type: "mention", entity: "rsgmp-baiturrahmah" },
      " Baiturrahmah."
    ] },
    "Sebelum menjadi dokter gigi, saya bekerja sebagai asisten dokter gigi, membantu komunikasi dengan pasien, pendampingan tindakan, sterilisasi instrumen, dokumentasi klinis, serta kerja sama tim.",
    "Selama kuliah, saya juga berkontribusi di Divisi Kajian Strategis dan Aksi (Kastrad), Badan Eksekutif Mahasiswa (BEM)."
  ],
  education: [
    { ...english.education[0], program: "Program Profesi Dokter Gigi", field: "Kedokteran Gigi", status: "Selesai", description: "Telah menyelesaikan pendidikan profesi dokter gigi, termasuk pendidikan klinis di RSGMP Baiturrahmah." },
    { ...english.education[1], program: "Sarjana Kedokteran Gigi", field: "Kedokteran Gigi", status: "Selesai · Mulai 2021", description: "Telah menyelesaikan pendidikan sarjana kedokteran gigi, mencakup pembelajaran akademik dan praklinis dalam ilmu dasar kedokteran gigi, kesehatan mulut, dan perawatan pasien." }
  ],
  experience: {
    ...english.experience,
    title: "Asisten Dokter Gigi",
    location: "Padang, Sumatera Barat, Indonesia",
    description: "Membantu dokter gigi dalam tindakan klinis sehari-hari dan mendukung operasional klinik. Tanggung jawab mencakup persiapan pasien, pendampingan tindakan, sterilisasi instrumen, dokumentasi klinis, dan menjaga kerapian lingkungan perawatan."
  },
  organization: {
    ...english.organization,
    name: "Badan Eksekutif Mahasiswa (BEM)",
    division: "Divisi Kajian Strategis dan Aksi (Kastrad)"
  },
  skills: [
    { id: "communication", label: "Komunikasi dengan Pasien" },
    { id: "assistance", label: "Pendampingan Tindakan" },
    { id: "sterilization", label: "Sterilisasi Instrumen" },
    { id: "documentation", label: "Dokumentasi Klinis" },
    { id: "teamwork", label: "Kerja Sama Tim" }
  ]
};
