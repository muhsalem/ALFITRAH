export type ContactNotificationInput = {
  id: string;
  name: string;
  email?: string;
  message: string;
  lang: "ar" | "en";
};

/** Builds one owner notification whose retry identity is the stored message. */
export function buildContactOwnerNotification(input: ContactNotificationInput) {
  return {
    subject: "رسالة جديدة من زائر — الفطرة",
    text: [
      `الاسم: ${input.name}`,
      `البريد: ${input.email || "لم يُذكر"}`,
      `اللغة: ${input.lang}`,
      `معرّف الرسالة: ${input.id}`,
      "",
      input.message,
    ].join("\n"),
    ...(input.email ? { replyTo: input.email } : {}),
    idempotencyKey: `contact-${input.id}`,
  };
}
