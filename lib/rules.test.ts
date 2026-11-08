import test from "node:test";
import assert from "node:assert/strict";
import { validatePhone, buildEnquirySummary, prepareEnquirySubmission } from "./submitEnquiry";
import { StaticChatEngine } from "../data/chatbot";

test("validatePhone validates Indian phone numbers correctly", () => {
  assert.equal(validatePhone("8087962121"), true);
  assert.equal(validatePhone("8805621111"), true);
  assert.equal(validatePhone("+918087962121"), true);
  assert.equal(validatePhone("+91-8805621111"), true);
  assert.equal(validatePhone("9823012345"), true);

  // Invalid cases
  assert.equal(validatePhone("12345"), false);
  assert.equal(validatePhone("abcdefghij"), false);
  assert.equal(validatePhone("0000000000"), false);
  assert.equal(validatePhone(""), false);
});

test("buildEnquirySummary includes all specified fields", () => {
  const summary = buildEnquirySummary({
    fullName: "Sunil Kadam",
    phone: "9823012345",
    email: "sunil@example.com",
    buyerType: "Contractor",
    interestedIn: "Plywood & Block Boards",
    message: "Need 40 sheets of 18mm BWP marine ply for Baner project.",
    itemsList: ["BWP Marine Grade Plywood (710 IS)", "Solid Core Flush Doors"],
  });

  assert.match(summary, /Sunil Kadam/);
  assert.match(summary, /9823012345/);
  assert.match(summary, /Contractor/);
  assert.match(summary, /BWP Marine Grade Plywood/);
  assert.match(summary, /Baner project/);
});

test("prepareEnquirySubmission enforces mandatory fields and outputs encoded URL", () => {
  const fail = prepareEnquirySubmission({
    fullName: "",
    phone: "",
    email: "",
    buyerType: "Homeowner",
    interestedIn: "Plywood",
    message: "",
  });
  assert.equal(fail.success, false);
  assert.match(fail.errorMessage || "", /Full name is required/);

  const ok = prepareEnquirySubmission({
    fullName: "Amit Sharma",
    phone: "9822001122",
    email: "",
    buyerType: "Homeowner",
    interestedIn: "Laminates",
    message: "Looking for Royale Touche catalog",
  });
  assert.equal(ok.success, true);
  assert.ok(ok.whatsappUrl?.startsWith("https://wa.me/918087962121?text="));
  assert.ok(!ok.whatsappUrl?.includes(" "), "URL must not contain raw unencoded spaces");
});

test("StaticChatEngine triggers mandatory honesty rule for price and stock queries", async () => {
  const engine = new StaticChatEngine();

  const priceQuery = await engine.processMessage("What is the price of 18mm plywood?");
  assert.match(priceQuery.text, /I can't see live prices or stock here/);
  assert.ok(priceQuery.actionLink?.isWhatsApp, "Must provide WhatsApp handoff link");

  const stockQuery = await engine.processMessage("Do you have 100 sheets in stock today?");
  assert.match(stockQuery.text, /I can't see live prices or stock here/);
});

test("StaticChatEngine responds with verified category data for product questions", async () => {
  const engine = new StaticChatEngine();
  const res = await engine.processMessage("What types of plywood and laminates do you supply?");
  assert.match(res.text, /We supply wholesale Plywood/);
  assert.equal(res.actionLink?.href, "/products");
});
