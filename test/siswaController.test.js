const request = require("supertest");
const app = require("../index");

describe("Unit Testing API Siswa", () => {

  test("GET /siswa", async () => {
    const res = await request(app).get("/siswa");
    expect(res.statusCode).toBe(200);
  });

  test("POST /siswa", async () => {
    const res = await request(app)
      .post("/siswa")
      .send({
        nama: "Andi",
        kelas: "XII",
        jurusan: "RPL"
      });

    expect(res.statusCode).toBe(200);
  });

  test("PUT /siswa/1", async () => {
    const res = await request(app)
      .put("/siswa/1")
      .send({
        nama: "Andi Update",
        kelas: "XI",
        jurusan: "TKJ"
      });

    expect(res.statusCode).toBe(200);
  });

  test("DELETE /siswa/1", async () => {
    const res = await request(app).delete("/siswa/1");
    expect(res.statusCode).toBe(200);
  });

});
