const express = require("express");
const app = express();

app.use(express.json());

// route siswa
const siswaRoutes = require("./siswaController");
app.use("/siswa", siswaRoutes);

// export untuk testing
module.exports = app;

// jalankan server (opsional)
if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
  });
}
