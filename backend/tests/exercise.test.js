const request = require("supertest");
const app = require("../src/app");

describe("Exercise API", () => {
  it("should return an array of exercises", async () => {
    const response = await request(app).get("/api/exercises");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
