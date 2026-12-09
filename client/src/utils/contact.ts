// Public contact number already displayed in the website footer.
// Set VITE_WHATSAPP_NUMBER in the frontend environment to override it.
export const WHATSAPP_NUMBER = (
  import.meta.env.VITE_WHATSAPP_NUMBER || "963986228742"
).replace(/[^\d]/g, "");
