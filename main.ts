import { mkdirSync, writeFileSync } from "node:fs";

// Pendek tajam (dinilai pendek), suara laptop pasrah-sarkastik, taruhan konkret 38 halaman belum tersimpan.
// Revisi finalisasi: "Fine." satu kata membuka dengan kepasrahan,
// lalu ancaman yang hanya bisa diucapkan laptop yang akan mati:
// ia membawa pergi 38 halaman tesis yang belum tersimpan.
// Tidak ada penjelasan baterai atau layar berkedip karena brief
// sudah memberi adegan itu; baris ini murni kata terakhirnya.
// Panjang 53 karakter sengaja jauh di bawah batas 120 karena
// kriteria keempat memberi nilai pada yang lebih pendek.
// Angka 38 halaman membuat taruhannya spesifik dan menyakitkan;
// "my thesis" saja akan terdengar seperti premis stok.
const ENTRY = "Fine. I'm taking your unsaved 38-page thesis with me.";
const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 120;

if (ENTRY.trim().length === 0) throw new Error("entry must not be blank");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");
const chars = [...ENTRY].length;
if (chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, over the ${MAX_CHARS} cap`);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${OUT_PATH}`);
