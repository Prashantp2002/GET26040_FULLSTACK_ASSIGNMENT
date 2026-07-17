import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";

import app from "../app.js";

import User from "../models/User.js";
import Customer from "../models/Customer.js";

let mongoServer;

let adminAgent;
let firstAgent;
let secondAgent;

let firstAgentCustomerId;

beforeAll(async () => {
  process.env.JWT_SECRET = "jest_test_secret_key";
  process.env.COOKIE_EXPIRY_MINUTES = "15";
  process.env.NODE_ENV = "test";

  mongoServer = await MongoMemoryServer.create();

  const mongoUri = mongoServer.getUri();

  await mongoose.connect(mongoUri);

  await User.create({
    name: "Test Admin",
    email: "admin@test.com",
    password: "Admin@123",
    role: "admin",
  });

  await User.create({
    name: "Agent One",
    email: "agent1@test.com",
    password: "Agent@123",
    role: "agent",
  });

  await User.create({
    name: "Agent Two",
    email: "agent2@test.com",
    password: "Agent@123",
    role: "agent",
  });
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();

  await mongoose.connection.close();

  await mongoServer.stop();
});

describe("Authentication API", () => {
  test("should login Admin successfully", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "admin@test.com",
        password: "Admin@123",
        role: "admin",
      });

    expect(response.statusCode).toBe(200);

    expect(response.body.success).toBe(true);

    expect(response.body.user.role).toBe("admin");

    expect(response.headers["set-cookie"]).toBeDefined();
  });

  test("should reject invalid password", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "admin@test.com",
        password: "WrongPassword",
        role: "admin",
      });

    expect(response.statusCode).toBe(401);

    expect(response.body.success).toBe(false);
  });

  test("should reject protected route without cookie", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.statusCode).toBe(401);

    expect(response.body.message).toBe(
      "Authentication required"
    );
  });
});

describe("Admin API", () => {
  beforeAll(async () => {
    adminAgent = request.agent(app);

    await adminAgent
      .post("/api/auth/login")
      .send({
        email: "admin@test.com",
        password: "Admin@123",
        role: "admin",
      });
  });

  test("Admin should create an Agent", async () => {
    const response = await adminAgent
      .post("/api/admin/agents")
      .send({
        name: "Created Agent",
        email: "created.agent@test.com",
        password: "Agent@123",
      });

    expect(response.statusCode).toBe(201);

    expect(response.body.agent.role).toBe("agent");
  });

  test("Admin should get Agent list", async () => {
    const response = await adminAgent
      .get("/api/admin/agents?page=1&limit=10");

    expect(response.statusCode).toBe(200);

    expect(Array.isArray(response.body.agents))
      .toBe(true);

    expect(response.body.pagination)
      .toBeDefined();
  });
});

describe("Role-Based Access Control", () => {
  beforeAll(async () => {
    firstAgent = request.agent(app);

    await firstAgent
      .post("/api/auth/login")
      .send({
        email: "agent1@test.com",
        password: "Agent@123",
        role: "agent",
      });
  });

  test("Agent should not access Admin APIs", async () => {
    const response = await firstAgent
      .get("/api/admin/agents");

    expect(response.statusCode).toBe(403);

    expect(response.body.success).toBe(false);
  });

  test("Admin should not access Agent customer APIs", async () => {
    const response = await adminAgent
      .post("/api/customers")
      .send({
        fullName: "Admin Customer",
        dateOfBirth: "1995-01-01",
        mobile: "9876543210",
        aadhaar: "123456789012",
        address: "Mumbai",
      });

    expect(response.statusCode).toBe(403);
  });
});

describe("Agent Customer Ownership Isolation", () => {
  beforeAll(async () => {
    secondAgent = request.agent(app);

    await secondAgent
      .post("/api/auth/login")
      .send({
        email: "agent2@test.com",
        password: "Agent@123",
        role: "agent",
      });
  });

  test("Agent One should create customer", async () => {
    const response = await firstAgent
      .post("/api/customers")
      .send({
        fullName: "Ownership Customer",
        dateOfBirth: "1995-01-01",
        mobile: "9876543210",
        email: "owner@test.com",
        aadhaar: "123456789012",
        pan: "ABCDE1234F",
        address: "Mumbai",
      });

    expect(response.statusCode).toBe(201);

    firstAgentCustomerId =
      response.body.customer._id;

    expect(firstAgentCustomerId).toBeDefined();
  });

  test("Agent Two should not view Agent One customer", async () => {
    const response = await secondAgent
      .get(
        `/api/customers/${firstAgentCustomerId}`
      );

    expect(response.statusCode).toBe(404);

    expect(response.body.message).toBe(
      "Customer not found"
    );
  });

  test("Agent Two should not edit Agent One customer", async () => {
    const response = await secondAgent
      .put(
        `/api/customers/${firstAgentCustomerId}`
      )
      .send({
        address: "Hacked Address",
      });

    expect(response.statusCode).toBe(404);

    const customer = await Customer.findById(
      firstAgentCustomerId
    );

    expect(customer.address).toBe("Mumbai");
  });

  test("Agent Two should not issue policy for Agent One customer", async () => {
    const response = await secondAgent
      .post("/api/policies/issue")
      .send({
        customerId: firstAgentCustomerId,
        premium: 25000,
        premiumFrequency: "Monthly",
        policyTerm: 20,
        startDate: "2099-01-01",
        nominee: {
          name: "Test Nominee",
          relationship: "Brother",
        },
      });

    expect(response.statusCode).toBe(404);

    expect(response.body.message).toBe(
      "Customer not found"
    );
  });
});

describe("Policy API", () => {
  test("Agent One should issue valid policy", async () => {
    const response = await firstAgent
      .post("/api/policies/issue")
      .send({
        customerId: firstAgentCustomerId,
        premium: 25000,
        premiumFrequency: "Monthly",
        policyTerm: 20,
        startDate: "2099-01-01",
        nominee: {
          name: "Valid Nominee",
          relationship: "Brother",
        },
      });

    expect(response.statusCode).toBe(201);

    expect(response.body.success).toBe(true);

    expect(response.body.policy.agent)
      .toBeDefined();
  });

  test("should reject premium below 5000", async () => {
    const response = await firstAgent
      .post("/api/policies/issue")
      .send({
        customerId: firstAgentCustomerId,
        premium: 3000,
        premiumFrequency: "Monthly",
        policyTerm: 20,
        startDate: "2099-01-01",
        nominee: {
          name: "Valid Nominee",
          relationship: "Brother",
        },
      });

    expect(response.statusCode).toBe(400);

    expect(response.body.errors.premium).toBe(
      "Minimum premium is ₹5,000"
    );
  });
});