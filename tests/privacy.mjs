import assert from "node:assert/strict";
import { INQUIRY_FORMS, validatedInquiry } from "../data/inquiryForms.ts";
for (const [type, config] of Object.entries(INQUIRY_FORMS)) {
  const fields = Object.fromEntries(config.sections.flatMap(s => s.fields).filter(f => f.required).map(f =>
    [f.id, f.options?.[0] ?? ({checkbox:true,tel:"9876500000",email:"example@example.org"}[f.type] ?? "Example")]));
  assert.ok(validatedInquiry(type, fields));
  for (const extra of [{consent:false},{consent:"true"},{studentName:"Old form"},{notes:"https://example.org/file"},{ageGroup:"Under 14"},{portfolioLink:"private"}]) {
    assert.equal(validatedInquiry(type,{...fields,...extra}), undefined);
  }
  if (type === "anim-daddy") {
    assert.equal(validatedInquiry(type, {...fields, adultRole:""}), undefined);
    assert.equal(validatedInquiry(type, {...fields, adultRole:"Child"}), undefined);
    assert.equal(validatedInquiry(type, {...fields, trackInterest:"free text"}), undefined);
  }
}
console.log("All four forms passed adult contact and minimisation tests.");
