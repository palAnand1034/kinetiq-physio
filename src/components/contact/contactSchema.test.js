import assert from "node:assert/strict"
import test from "node:test"
import { contactSchema } from "./contactSchema.js"

const validateEmail = (email) => contactSchema.shape.email.safeParse(email)

test("accepts a valid Gmail address", () => {
  assert.equal(validateEmail("person@gmail.com").success, true)
})

test("rejects an email without an @ separator", () => {
  assert.equal(validateEmail("persongmail.com").success, false)
})

test("rejects an email without a domain extension", () => {
  assert.equal(validateEmail("person@gmail").success, false)
})

test("rejects an empty local part", () => {
  assert.equal(validateEmail("@gmail.com").success, false)
})

test("rejects whitespace instead of trimming it", () => {
  assert.equal(validateEmail("person @gmail.com").success, false)
  assert.equal(validateEmail("person@gmail.com ").success, false)
})

test("suggests the likely Gmail domain typo without changing the value", () => {
  const result = validateEmail("person@gail.com")
  assert.equal(result.success, false)
  assert.match(result.error.issues[0].message, /Did you mean gmail\.com\?/)
})

test("accepts a structurally valid custom domain", () => {
  assert.equal(validateEmail("person@kinetiq-demo.example").success, true)
})
