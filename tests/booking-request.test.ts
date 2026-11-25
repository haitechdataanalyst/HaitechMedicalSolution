// Run: node --test tests/booking-request.test.ts   (Node 22.6+ strips types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO_SUBJECT, composeDemoMessage } from "../lib/booking-request.ts";

const details = { city: "Mumbai", preferredTiming: "Weekday mornings", products: "Almadent chair, Bondent CBCT" };

test("the subject says it is a demo request", () => {
    assert.equal(DEMO_SUBJECT, "Product demo request");
});

test("the message lists city, timing and equipment, then the notes", () => {
    const message = composeDemoMessage(details, "Please call after 5pm.");
    assert.equal(message, "City: Mumbai\nPreferred days and times: Weekday mornings\nEquipment to see: Almadent chair, Bondent CBCT\n\nNotes:\nPlease call after 5pm.");
});

test("without notes there is no empty Notes block", () => {
    assert.doesNotMatch(composeDemoMessage(details, "   "), /Notes/);
});

test("empty answers are left out rather than printed blank", () => {
    const message = composeDemoMessage({ ...details, products: "  " }, "");
    assert.doesNotMatch(message, /Equipment to see/);
    assert.doesNotMatch(message, /: \n/);
});

test("the message never exceeds what the lead backend accepts", () => {
    assert.ok(composeDemoMessage(details, "x".repeat(9000)).length <= 5000);
});
