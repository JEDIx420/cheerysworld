// Exercise the Apps Script receiver offline, with no access to real workbooks.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { INQUIRY_FORMS, REPLY_NOTICE_VERSION } from "../data/inquiryForms.ts";

const app = vm.createContext({});
vm.runInContext(readFileSync(new URL("../integrations/google-sheets/Code.gs", import.meta.url), "utf8"), app);
const sharedSecret = "synthetic-test-only";
let configured = true;
app.PropertiesService = { getScriptProperties: () => ({
  getProperty: key => key === "SHARED_SECRET" && configured ? sharedSecret : undefined
}) };
app.ContentService = {
  createTextOutput: text => ({ setMimeType: () => JSON.parse(text) }),
  MimeType: { JSON: "JSON" },
};
let opened = 0;
app.SpreadsheetApp = { openById(){ opened += 1; throw new Error("No real workbook"); } };
for (const [formType, config] of Object.entries(INQUIRY_FORMS)) {
  const fields = Object.fromEntries(config.sections.flatMap(s=>s.fields).map(f=>[f.id,
    f.options?.[0] ?? ({checkbox:true,tel:"9876500000",email:"example@example.org"}[f.type] ?? "Example")]));
  if (formType === "anim-daddy") Object.assign(fields,{studentName:"Adult contact only",parentGuardian:fields.fullName});
  const payload = { formType, noticeVersion:REPLY_NOTICE_VERSION, sharedSecret, ventureFields:fields,
    masterLead:{name:fields.fullName,whatsapp:fields.whatsapp,consent:true} };
  assert(app.acceptCurrentInquiry(payload));
  for (const extra of [{ageGroup:"Example"},{portfolioLink:"file"},{consent:false},{notes:"https://example.org"}]) {
    assert.equal(app.acceptCurrentInquiry({...payload,ventureFields:{...fields,...extra}}),false);
  }
  if(formType==="anim-daddy"){
    assert.equal(app.acceptCurrentInquiry({...payload,ventureFields:{...fields,studentName:"Unexpected"}}),false);
  }
  const send = extra=>app.doPost({postData:{contents:JSON.stringify({...payload,...extra})}});
  for (const invalid of [{sheetId:"other"},{sharedSecret:""},{noticeVersion:"old"}]) assert.equal(send(invalid).success,false);
  configured=false;
  assert.equal(send({}).success,false);
  configured=true;
}
assert.equal(opened,0);
console.log("Four current forms accepted. Stale consent, child fields, attachment links and unverified destinations rejected before spreadsheet access.");
