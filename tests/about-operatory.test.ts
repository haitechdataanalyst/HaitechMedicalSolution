// Run: node --test tests/about-operatory.test.ts   (Node 22.6+ strips types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import { OPERATORY, enquiryHref } from "../lib/about-operatory.ts";

const decode = (href: string) => {
    const url = new URL(href);
    return { to: url.pathname, subject: url.searchParams.get("subject"), body: url.searchParams.get("body") ?? "" };
};

test("every operatory item has a unique id and a brand page", () => {
    assert.equal(new Set(OPERATORY.map((item) => item.id)).size, OPERATORY.length);
    for (const item of OPERATORY) assert.match(item.href, /^\/product\/[a-z]+$/);
});

test("the enquiry lists the picked items in operatory order, whatever order they were picked in", () => {
    const { to, subject, body } = decode(enquiryHref("sales@example.com", ["burs", "chair"]));
    assert.equal(to, "sales@example.com");
    assert.equal(subject, "Enquiry: Almadent, Strauss");
    assert.ok(body.indexOf("chair (Almadent)") < body.indexOf("burs (Strauss)"));
});

test("with nothing picked the link is still a plain enquiry", () => {
    const { subject, body } = decode(enquiryHref("sales@example.com", []));
    assert.equal(subject, "Enquiry from the About page");
    assert.match(body, /My clinic is in:/);
});

test("unknown ids are ignored", () => {
    assert.equal(decode(enquiryHref("a@b.c", ["nope"])).subject, "Enquiry from the About page");
});
