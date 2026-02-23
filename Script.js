function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function parseRupiah(str) {
  return parseInt(str.replace(/[^0-9]/g, "")) || 0;
}

// AUTO FORMAT INPUT
function setupCurrencyInput(id) {
  const input = document.getElementById(id);

  input.addEventListener("input", function () {
    let value = parseRupiah(this.value);
    this.value = value ? formatRupiah(value) : "";
  });
}

setupCurrencyInput("bahan");
setupCurrencyInput("lain");

function hitung() {
  const bahan = parseRupiah(document.getElementById("bahan").value);
  const lain = parseRupiah(document.getElementById("lain").value);
  const jumlah = parseInt(document.getElementById("jumlah").value) || 0;
  const margin = parseFloat(document.getElementById("margin").value) || 0;

  if (jumlah <= 0) {
    alert("Jumlah produk harus lebih dari 0");
    return;
  }

  const total = bahan + lain;
  const hpp = total / jumlah;
  const jual = hpp + (hpp * margin / 100);
  const untung = jual - hpp;

  document.getElementById("hpp").innerText = formatRupiah(Math.round(hpp));
  document.getElementById("jual").innerText = formatRupiah(Math.round(jual));
  document.getElementById("untung").innerText = formatRupiah(Math.round(untung));
}