import { describe, it, expect } from "vitest";
import { pups, emptyFilters, filterPups, matchPups, puppyStats, validFavorites } from "@/lib/pups";
import {
  formatInquiryEmailBody,
  normalizePhoneDigits,
  validateInquiry,
  type Inquiry,
} from "@/lib/inquiry";
describe("Static puppy rules", () => {
  it("never treats reserved puppies as available", () => {
    const result = filterPups(pups, { ...emptyFilters, status: "available" });
    expect(result.length).toBe(7);
    expect(result.every((p) => p.status === "available")).toBe(true);
    expect(result.some((p) => p.id === "sample-archie")).toBe(true);
  });
  it("computes every statistic from the supplied array", () => {
    expect(puppyStats(pups)).toEqual({ total: 10, available: 7, reserve: 3 });
    expect(puppyStats(pups.filter((p) => p.status === "reserve"))).toEqual({
      total: 3,
      available: 0,
      reserve: 3,
    });
  });
  it("searches names, coats and personality", () => {
    expect(filterPups(pups, { ...emptyFilters, search: "teddy" }).map((p) => p.id)).toEqual([
      "sample-teddy",
    ]);
    expect(filterPups(pups, { ...emptyFilters, search: "silver" }).length).toBe(5);
    expect(filterPups(pups, { ...emptyFilters, search: "thoughtful" }).map((p) => p.id)).toEqual([
      "sample-willow",
    ]);
  });
  it("combines all six filters", () => {
    expect(
      filterPups(pups, {
        ...emptyFilters,
        sex: "Female",
        coat: "dapple",
        energy: "calm",
        space: "apartment",
        company: "solo",
        status: "available",
      }).map((p) => p.id),
    ).toEqual(["sample-willow"]);
  });
  it("sorts by both name directions and age", () => {
    expect(filterPups(pups, { ...emptyFilters, sort: "az" })[0]?.name).toBe("Archie");
    expect(filterPups(pups, { ...emptyFilters, sort: "za" })[0]?.name).toBe("Willow");
    expect(filterPups(pups, { ...emptyFilters, sort: "age" })[0]?.weeks).toBe(8);
  });
  it("returns up to four featured puppies", () => {
    expect(
      filterPups(pups, emptyFilters)
        .slice(0, 4)
        .map((p) => p.id),
    ).toEqual(["sample-poppy", "sample-teddy", "sample-willow", "sample-archie"]);
  });
  it("deterministically matches preferences and excludes reserved puppies", () => {
    const result = matchPups(pups, {
      energy: "playful",
      space: "yard",
      company: "family",
      coat: "chocolate",
    });
    expect(result.exact).toBe(true);
    expect(result.results.map((p) => p.id)).toEqual(["sample-teddy"]);
  });
  it("returns the closest available matches when no exact match exists", () => {
    const result = matchPups(pups, {
      energy: "calm",
      space: "yard",
      company: "solo",
      coat: "silver",
    });
    expect(result.exact).toBe(false);
    expect(result.results.length).toBe(3);
    expect(result.results.every((p) => p.status === "available")).toBe(true);
    expect(result.results[0]?.id).toBe("sample-willow");
  });
  it("ignores invalid or deleted IDs and duplicates", () => {
    expect(validFavorites(["sample-teddy", "deleted", null, "sample-teddy"])).toEqual([
      "sample-teddy",
    ]);
    expect(validFavorites({})).toEqual([]);
  });
});
describe("Email inquiry rules", () => {
  const inquiry: Inquiry = {
    name: "Taylor",
    email: "taylor@example.org",
    phone: "+15550100",
    country: "Canada",
    city: "Toronto",
    puppy: "Teddy",
    message: "I would like to learn more.",
  };
  it("requires name, valid email, country, city and a message", () => {
    expect(
      validateInquiry({
        ...inquiry,
        name: "",
        email: "bad",
        country: " ",
        city: "",
        message: " ",
      }),
    ).toEqual({
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      country: "Please enter your country.",
      city: "Please enter your city.",
      message: "Please tell us a little about your inquiry.",
    });
    expect(validateInquiry(inquiry)).toEqual({});
  });
  it("keeps the phone number optional", () => {
    expect(validateInquiry({ ...inquiry, phone: "" })).toEqual({});
  });
  it("accepts only valid international phone numbers and strips non-digits from input", () => {
    expect(normalizePhoneDigits("+1 (555) ABC-0100", 10)).toBe("15550100");
    expect(validateInquiry({ ...inquiry, phone: "+15550100" })).toEqual({});
    expect(validateInquiry({ ...inquiry, phone: "+1abc5550100" }).phone).toBe(
      "Enter a valid phone number with its country code.",
    );
    expect(validateInquiry({ ...inquiry, phone: `+1${"5".repeat(15)}` }).phone).toBe(
      "Enter a valid phone number with its country code.",
    );
  });
  it("includes adopter contact, location and puppy in the email body", () => {
    const body = formatInquiryEmailBody(inquiry);
    expect(body).toContain("Name: Taylor");
    expect(body).toContain("Email: taylor@example.org");
    expect(body).toContain("Phone: +15550100");
    expect(body).toContain("Location: Toronto, Canada");
    expect(body).toContain("Puppy: Teddy");
    expect(body).toContain(inquiry.message);
  });
});
