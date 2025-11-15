import request from "supertest";
import app from "../src/server.js";

let user1Token, user1Id;
let user2Token, user2Id;

describe("Messages API", () => {
  beforeAll(async () => {
    // Create user 1
    let res = await request(app).post("/auth/signup").send({
      username: "john",
      email: "john@example.com",
      password: "123456",
    });
    user1Id = res.body.id;

    res = await request(app).post("/auth/login").send({
      email: "john@example.com",
      password: "123456",
    });
    user1Token = res.body.token;

    // Create user 2
    res = await request(app).post("/auth/signup").send({
      username: "sarah",
      email: "sarah@example.com",
      password: "123456",
    });
    user2Id = res.body.id;

    res = await request(app).post("/auth/login").send({
      email: "sarah@example.com",
      password: "123456",
    });
    user2Token = res.body.token;
  });

  test("User1 can send message to User2", async () => {
    const res = await request(app)
      .post("/messages")
      .set("Authorization", `Bearer ${user1Token}`)
      .send({
        receiverId: user2Id,
        content: "Hello Sarah!"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.content).toBe("Hello Sarah!");
  });

  test("User2 can fetch conversation", async () => {
    const res = await request(app)
      .get(`/messages/${user1Id}`)
      .set("Authorization", `Bearer ${user2Token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].content).toBe("Hello Sarah!");
  });
});
