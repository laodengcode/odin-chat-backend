import request from "supertest";
import app from "../src/server.js";

let token;

describe("Auth API", () => {
  test("Signup works", async () => {
    const res = await request(app)
      .post("/auth/signup")
      .send({
        email: "test@example.com",
        username: "tester",
        password: "123456"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe("test@example.com");
  });

  test("Login works", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({
        email: "test@example.com",
        password: "123456"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  test("Get /auth/me works", async () => {
    const res = await request(app)
      .get("/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe("test@example.com");
  });
});
