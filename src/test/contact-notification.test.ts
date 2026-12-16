import { describe, expect, it } from "vitest";
import { buildContactOwnerNotification } from "@/lib/contact-notification";

describe("contact owner notification", () => {
  it("uses the stored message id so retries do not duplicate its email", () => {
    const notification = buildContactOwnerNotification({
      id: "message-123",
      name: "زائر",
      email: "visitor@example.com",
      message: "أريد أن أسأل عن الإسلام.",
      lang: "ar",
    });

    expect(notification.idempotencyKey).toBe("contact-message-123");
    expect(notification.replyTo).toBe("visitor@example.com");
    expect(notification.text).toContain("معرّف الرسالة: message-123");
    expect(notification.text).toContain("أريد أن أسأل عن الإسلام.");
  });

  it("keeps a message without an email deliverable to the owner", () => {
    const notification = buildContactOwnerNotification({
      id: "message-456",
      name: "Visitor",
      message: "I have a question about Islam.",
      lang: "en",
    });

    expect(notification).not.toHaveProperty("replyTo");
    expect(notification.idempotencyKey).toBe("contact-message-456");
    expect(notification.text).toContain("البريد: لم يُذكر");
  });
});
