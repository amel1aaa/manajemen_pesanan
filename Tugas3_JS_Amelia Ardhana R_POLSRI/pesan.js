// Array awal produk
const produk = [
    { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
    { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
    { id: 3, nama: "Keyboard", harga: 350000, stok: 7 },
];
  
// Fungsi render tabel ke HTML
function renderTabel() {
    const tbody = document.getElementById("produkToko");
    tbody.innerHTML = "";
  
    produk.forEach(item => {
      const row = `
        <tr>
          <td>${item.id}</td>
          <td>${item.nama}</td>
          <td>Rp ${item.harga.toLocaleString("id-ID")}</td>
          <td>${item.stok}</td>
        </tr>
      `;
      tbody.innerHTML += row;
    });
}
  
// Fungsi tambah produk
function tambahProduk() {
    const nama = document.getElementById("namaProduk").value.trim();
    const harga = parseInt(document.getElementById("hargaProduk").value);
    const stok = parseInt(document.getElementById("stokProduk").value);
  
    if (nama && !isNaN(harga) && !isNaN(stok)) {
      produk.push({
        id: produk.length + 1, // ID otomatis sesuai jumlah produk
        nama: nama,
        harga: harga,
        stok: stok
      });
  
      renderTabel();
  
      // Reset input
      document.getElementById("namaProduk").value = "";
      document.getElementById("hargaProduk").value = "";
      document.getElementById("stokProduk").value = "";
    } else {
      alert("Harap isi semua field dengan benar!");
    }
}
  
// Fungsi hapus produk
function hapusProduk() {
    const idInput = parseInt(document.getElementById("hapusId").value);
    const index = produk.findIndex(item => item.id === idInput);
  
    if (index !== -1) {
      produk.splice(index, 1);

      // Reset ulang ID biar tetap urut
      produk.forEach((item, i) => {
        item.id = i + 1;
      });
  
      renderTabel();
    } else {
      alert("Produk dengan ID " + idInput + " tidak ditemukan!");
    }
  
    document.getElementById("hapusId").value = "";
}
  
// Render pertama kali
renderTabel();  