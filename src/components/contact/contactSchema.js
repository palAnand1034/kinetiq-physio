import { z } from "zod"

const phonePattern = /^\+?[0-9\s().-]{7,24}$/
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/
const commonEmailDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com"]

function isOneEditAway(value, target) {
  if (Math.abs(value.length - target.length) > 1) return false

  let valueIndex = 0
  let targetIndex = 0
  let edits = 0

  while (valueIndex < value.length && targetIndex < target.length) {
    if (value[valueIndex] === target[targetIndex]) {
      valueIndex += 1
      targetIndex += 1
      continue
    }

    edits += 1
    if (edits > 1) return false

    if (value.length > target.length) valueIndex += 1
    else if (value.length < target.length) targetIndex += 1
    else {
      valueIndex += 1
      targetIndex += 1
    }
  }

  if (valueIndex < value.length || targetIndex < target.length) edits += 1
  return edits <= 1
}

const emailSchema = z.string().superRefine((email, context) => {
  const addEmailIssue = (message) => context.addIssue({ code: "custom", message })

  if (!email) {
    addEmailIssue("Enter your email address.")
    return
  }

  if (/\s/.test(email)) {
    addEmailIssue("Email addresses cannot contain spaces.")
    return
  }

  const atIndex = email.indexOf("@")
  if (atIndex < 0 || atIndex !== email.lastIndexOf("@")) {
    addEmailIssue("Enter a valid email address with one @ symbol.")
    return
  }

  const localPart = email.slice(0, atIndex)
  const domain = email.slice(atIndex + 1).toLowerCase()
  if (!localPart) {
    addEmailIssue("Add a name before the @ symbol.")
    return
  }

  if (localPart.length > 64 || localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..") || !emailPattern.test(email)) {
    addEmailIssue("Enter an email with a valid domain extension, such as name@example.com.")
    return
  }

  const suggestion = commonEmailDomains.find((provider) => domain !== provider && isOneEditAway(domain, provider))
  if (suggestion) addEmailIssue(`Did you mean ${suggestion}?`)
})

export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(100, "Keep your name under 100 characters."),
  email: emailSchema,
  phone: z.string().trim().refine((value) => {
    if (!value) return true
    const digits = value.replace(/\D/g, "").length
    return phonePattern.test(value) && digits >= 7 && digits <= 15
  }, "Enter a valid phone number, or leave this field blank."),
  service: z.string().max(80, "Choose a shorter service name."),
  message: z.string().trim().min(1, "Add a short message.").max(2000, "Keep your message under 2,000 characters."),
  consent: z.boolean().refine((value) => value, "Confirm that you understand this demo form does not send your information."),
})

export const contactFormDefaults = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  consent: false,
}

