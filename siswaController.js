const express = require("express");
const router = express.Router();
const mysql = require("mysql2");

// koneksi database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "pengujianbeckend"
});

// GET data siswa
router.get("/", (req, res) => {
  db.query("SELECT * FROM tbl_siswa", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json(result);
  });
});

// POST data siswa
router.post("/", (req, res) => {
  const { nama, kelas, jurusan } = req.body;

  db.query(
    "INSERT INTO tbl_siswa (nama, kelas, jurusan) VALUES (?, ?, ?)",
    [nama, kelas, jurusan],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }
      res.status(200).json({ message: "Data siswa berhasil ditambahkan" });
    }
  );
});

// PUT data siswa
router.put("/:id", (req, res) => {
  const { nama, kelas, jurusan } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE tbl_siswa SET nama=?, kelas=?, jurusan=? WHERE id=?",
    [nama, kelas, jurusan, id],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }
      res.status(200).json({ message: "Data siswa berhasil diupdate" });
    }
  );
});

// DELETE data siswa
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM tbl_siswa WHERE id=?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }
      res.status(200).json({ message: "Data siswa berhasil dihapus" });
    }
  );
});

module.exports = router;
