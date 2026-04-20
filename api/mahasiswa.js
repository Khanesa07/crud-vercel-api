const express = require("express");
const app = express();

app.use(express.json());

let data = [
  { id: 1, nama: "Budi", jurusan: "TI" },
  { id: 2, nama: "Siti", jurusan: "SI" }
];

// GET ALL
app.get("/api/mahasiswa", (req, res) => {
  res.json(data);
});

// GET BY ID
app.get("/api/mahasiswa/:id", (req, res) => {
  const item = data.find(x => x.id == req.params.id);
  res.json(item);
});

// POST
app.post("/api/mahasiswa", (req, res) => {
  const baru = {
    id: data.length + 1,
    nama: req.body.nama,
    jurusan: req.body.jurusan
  };

  data.push(baru);
  res.json(baru);
});

// PUT
app.put("/api/mahasiswa/:id", (req, res) => {
  const item = data.find(x => x.id == req.params.id);

  item.nama = req.body.nama;
  item.jurusan = req.body.jurusan;

  res.json(item);
});

// DELETE
app.delete("/api/mahasiswa/:id", (req, res) => {
  data = data.filter(x => x.id != req.params.id);
  res.json({message:"hapus berhasil"});
});

module.exports = app;