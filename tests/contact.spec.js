const { test, expect } = require("@playwright/test");

const testCases = [
  {
    id: "TC-TCT-01",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "a".repeat(50),
    message: "a".repeat(700),
    expected: "Message sent successfully!",
  },
  {
    id: "TC-TCT-02",
    name: "a".repeat(51),
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "a".repeat(50),
    message: "a".repeat(700),
    expected: "Your name cannot exceed 50 characters.",
  },
  {
    id: "TC-TCT-03",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "09123456789",
    subject: "a".repeat(50),
    message: "a".repeat(700),
    expected: "Phone number is invalid!",
  },
  {
    id: "TC-TCT-04",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "a".repeat(51),
    message: "a".repeat(700),
    expected: "Subject cannot exceed 50 characters.",
  },
  {
    id: "TC-TCT-05",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "a".repeat(50),
    message: "a".repeat(701),
    expected: "Message cannot exceed 700 characters.",
  },
  {
    id: "TC-TCT-06",
    name: "",
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "Help",
    message: "Test",
    expected: "Please type all field!",
  },
  {
    id: "TC-TCT-07",
    name: "Nguyen Van A",
    email: "abcgmail.com",
    phone: "0912345678",
    subject: "Need help",
    message: "Hi",
    expected: "Your emaill is invalid!.",
  },
  {
    id: "TC-TCT-08",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "",
    message: "a".repeat(700),
    expected: "Please type all field!",
  },
  {
    id: "TC-TCT-09",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "0912345678",
    subject: "a".repeat(50),
    message: "",
    expected: "Please type all field!",
  },
  {
    id: "TC-TCT-10",
    name: "a".repeat(50),
    email: "",
    phone: "0912345678",
    subject: "Help",
    message: "Test",
    expected: "Please type all field!",
  },
  {
    id: "TC-TCT-11",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "",
    subject: "Help",
    message: "Test",
    expected: "Please type all field!",
  },
  {
    id: "TC-TCT-12",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "@#34%11@#*",
    subject: "Help",
    message: "Test",
    expected: "Phone number is invalid!.",
  },
  {
    id: "TC-TCT-13",
    name: "a".repeat(50),
    email: "abc@gmail.com",
    phone: "helloworld",
    subject: "Help",
    message: "Test",
    expected: "Phone number is invalid!.",
  },
];

test.describe("Contact Form Test Cases", () => {
  for (const tc of testCases) {
    test(tc.id, async ({ page }) => {
      await page.goto("https://ecommerce-dinh-27.vercel.app/about");

      await page.fill('input[name="name"]', tc.name);
      await page.fill('input[name="email"]', tc.email);
      await page.fill('input[name="phone"]', tc.phone);
      await page.fill('input[name="subject"]', tc.subject);
      await page.fill('textarea[name="message"]', tc.message);

      await page.locator('button:has-text("Send Message")').first().click();

      const actualText = (await page.locator("#announcement").textContent())
        ?.trim()
        .toLowerCase();

      expect(actualText).toBe(tc.expected.toLowerCase());
    });
  }
});
