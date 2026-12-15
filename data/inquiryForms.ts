export type FormType =
  | "cheery-fic"
  | "cheerys-art"
  | "anim-daddy"
  | "cheerys-tees";

export interface FormFieldSchema {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "radio" | "url" | "checkbox";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  helperText?: string;
  importantNote?: string;
}

export interface FormSectionSchema {
  title: string;
  description?: string;
  fields: FormFieldSchema[];
}

export interface VentureFormConfig {
  formType: FormType;
  ventureName: string;
  ventureCode: string;
  title: string;
  subtitle: string;
  accentColor: string;
  badgeText: string;
  sections: FormSectionSchema[];
  whatsappPrompt: string;
}

export const INQUIRY_FORMS: Record<FormType, VentureFormConfig> = {
  "cheery-fic": {
    formType: "cheery-fic",
    ventureName: "cheery_caricature",
    ventureCode: "FIC",
    title: "Commission a Caricature",
    subtitle: "Tell us about the occasion. We can discuss references after agreeing on a brief. Cheery will craft an expressive caricature tailored with personality.",
    accentColor: "amber",
    badgeText: "Venture 01 • Caricature Commission",
    whatsappPrompt: "Hi Cheery, I just submitted an inquiry for a caricature commission.",
    sections: [
      {
        title: "Your Details",
        fields: [
          { id: "fullName", label: "Full Name", type: "text", required: true, placeholder: "e.g. Maya Thomas" },
          { id: "whatsapp", label: "WhatsApp Number", type: "tel", required: true, placeholder: "+91 98765 43210", helperText: "We share sketches and progress directly via WhatsApp." },
          { id: "email", label: "Email Address (Optional)", type: "email", placeholder: "maya@example.com" },
          { id: "city", label: "City / Location", type: "text", required: true, placeholder: "e.g. Bangalore, India" },
        ],
      },
      {
        title: "Caricature Details",
        fields: [
          {
            id: "commissionType",
            label: "Commission Type",
            type: "select",
            required: true,
            options: [
              "Solo Portrait",
              "Couple Keepsake",
              "Family / Group Caricature",
              "Wedding event",
              "Birthday event",
              "Corporate event",
            ],
          },
          {
            id: "numberOfPeople",
            label: "Number of People to Draw",
            type: "select",
            required: true,
            options: ["1 Person", "2 People (Couple)", "3 to 5 People", "6+ Group"],
          },
          {
            id: "preferredStyle",
            label: "Preferred Art Style",
            type: "select",
            required: true,
            options: [
              "Classic Cheery Full-Color Caricature",
              "Minimalist Clean Ink Line Art",
            ],
          },
          { id: "occasion", label: "Occasion / Purpose", type: "text", placeholder: "e.g. 25th Wedding Anniversary, Birthday Gift, Farewell" },
          {
            id: "backgroundProps",
            label: "Special Background / Props / Hobbies",
            type: "textarea",
            placeholder: "Mention favorite hobbies, pets, instruments, clothes, or inside jokes to include in the sketch...",
          },
        ],
      },
      {
        title: "Timeline, Format & Delivery",
        fields: [
          { id: "deadline", label: "Needed-by Date / Event Date", type: "text", required: true, placeholder: "e.g. October 15, 2026" },
          {
            id: "deliveryFormat",
            label: "Delivery Format",
            type: "select",
            required: true,
            options: ["High-Res Digital File (Print-Ready 300 DPI)", "Digital File + Physical Framed Print (Delivery)", "Physical Canvas Delivery"],
          },
          { id: "notes", label: "Additional Notes or Questions", type: "textarea", placeholder: "Anything else Cheery should know about the person or project?" },
          {
            id: "consent",
            label: "I am 18 or older and consent to Cheery contacting me via WhatsApp/Email regarding this commission.",
            type: "checkbox",
            required: true,
          },
        ],
      },
    ],
  },

  "cheerys-art": {
    formType: "cheerys-art",
    ventureName: "cheerys_art",
    ventureCode: "ART",
    title: "Commission Custom Fine Art",
    subtitle: "Turn your space into a canvas of emotions, beauty, and memories. Inquire about bespoke canvas paintings, custom wall art, or painted clock dials.",
    accentColor: "purple",
    badgeText: "Venture 02 • Fine Art Commission",
    whatsappPrompt: "Hi Cheery, I just submitted an inquiry for custom artwork.",
    sections: [
      {
        title: "Your Details",
        fields: [
          { id: "fullName", label: "Full Name", type: "text", required: true, placeholder: "e.g. David Koshy" },
          { id: "whatsapp", label: "WhatsApp Number", type: "tel", required: true, placeholder: "+91 98765 43210" },
          { id: "email", label: "Email Address (Optional)", type: "email", placeholder: "david@example.com" },
          { id: "city", label: "City & State", type: "text", required: true, placeholder: "e.g. Kochi, Kerala" },
        ],
      },
      {
        title: "Artwork Vision & Medium",
        fields: [
          {
            id: "artMedium",
            label: "Artwork Medium",
            type: "select",
            required: true,
            options: ["Textured Canvas Painting (Impasto / Acrylic)", "Custom Wall Art & Murals", "Hand-Painted Clock Dial Statement Piece", "Mixed Media & Gold Leaf Canvas", "Faith & Scripture Custom Painting"],
          },
          { id: "dimensions", label: "Desired Dimensions / Wall Size", type: "text", required: true, placeholder: "e.g. 24x36 inches, 30x40 inches, or Clock 16-inch diameter" },
          { id: "roomSpace", label: "Destination Space", type: "text", placeholder: "e.g. Living room feature wall, Office boardroom, Master bedroom" },
          { id: "colourPreferences", label: "Preferred Color Palette & Mood", type: "text", placeholder: "e.g. Deep blues, emerald, gold leaf accents, earthy warm tones" },
          {
            id: "personalStory",
            label: "Creative theme",
            type: "textarea",
            placeholder: "Describe the style or symbolism without personal details.",
          },
        ],
      },
      {
        title: "Timeline & Budget",
        fields: [
          { id: "deadline", label: "Target Completion Date", type: "text", placeholder: "e.g. Within 4 weeks, Housewarming on Nov 20" },
          {
            id: "budgetRange",
            label: "Budget Range",
            type: "select",
            options: ["₹5,000 – ₹10,000", "₹10,000 – ₹20,000", "₹20,000 – ₹40,000", "Large Bespoke Commission (₹40,000+)", "Open to quote"],
          },
          { id: "deliveryNotes", label: "Delivery / Packaging Preference", type: "text", placeholder: "e.g. Stretched & framed, Rolled canvas tube for international shipping" },
          {
            id: "consent",
            label: "I am 18 or older and agree to be contacted by Cheerys Art Studio regarding this request.",
            type: "checkbox",
            required: true,
          },
        ],
      },
    ],
  },

  "anim-daddy": {
    formType: "anim-daddy",
    ventureName: "anim_daddy",
    ventureCode: "ANIM",
    title: "Ask about mentoring",
    subtitle: "For adults and parents or legal guardians only. Use your own contact details. If you’re under 18, ask a parent to enquire for you.",
    accentColor: "blue",
    badgeText: "Venture 03 • Animation Mentoring",
    whatsappPrompt: "Hi Cheery, I’d like to discuss animation mentoring.",
    sections: [
      {
        title: "Adult contact",
        description: "Please leave out the learner’s name, age, school, personal details and portfolio.",
        fields: [
          { id: "adultRole", label: "I am enquiring as", type: "select", required: true,
            options: ["Parent or legal guardian", "Adult learner", "Adult representing a school"] },
          { id: "fullName", label: "Your name (adult only)", type: "text", required: true },
          { id: "whatsapp", label: "Your WhatsApp number", type: "tel", required: true },
          { id: "trackInterest", label: "Programme", type: "select", required: true,
            options: ["Foundation", "Advanced animation", "Workshops", "Help me choose"] },
          { id: "consent", label: "I am 18 or older, am using my own details and agree to a reply about this enquiry on WhatsApp.", type: "checkbox", required: true },
        ],
      },
    ],
  },

  "cheerys-tees": {
    formType: "cheerys-tees",
    ventureName: "cheerys_tees",
    ventureCode: "TEES",
    title: "Custom Apparel & Batch Order Inquiry",
    subtitle: "From individual customized narrative tees to fellowship, team, and milestone event batch prints on premium heavyweight cotton.",
    accentColor: "orange",
    badgeText: "Venture 04 • Custom Apparel",
    whatsappPrompt: "Hi Cheery, I just submitted an apparel order inquiry.",
    sections: [
      {
        title: "Contact Details",
        fields: [
          { id: "fullName", label: "Your Name or Organization", type: "text", required: true, placeholder: "e.g. Grace Fellowship / Rohan Philip" },
          { id: "whatsapp", label: "WhatsApp Number", type: "tel", required: true, placeholder: "+91 98765 43210" },
          { id: "email", label: "Email Address", type: "email", required: true, placeholder: "rohan@example.com" },
          { id: "city", label: "Delivery City & Pin Code", type: "text", required: true, placeholder: "e.g. Hyderabad, 500081" },
        ],
      },
      {
        title: "Apparel Specifications",
        fields: [
          {
            id: "orderType",
            label: "Order Type",
            type: "select",
            required: true,
            options: ["Custom Batch for Event / Church / Team", "Individual Bespoke Artwork Tee", "Cheerys Lookbook Print (Living Water / Lion of Judah)", "Corporate Merchandise Run"],
          },
          {
            id: "garmentType",
            label: "Garment / Product Type",
            type: "select",
            required: true,
            options: ["Heavyweight 240+ GSM Combed Cotton T-Shirt", "Oversized Streetwear Drop-Shoulder Tee", "Canvas Tote Bag", "Hoodie / Sweatshirt", "Mixed Package"],
          },
          {
            id: "quantity",
            label: "Estimated Quantity",
            type: "select",
            required: true,
            options: ["1 – 5 Pieces (Samples / Individual)", "10 – 25 Pieces (Small Group)", "25 – 50 Pieces (Team / Fellowship)", "50 – 100+ Pieces (Large Event)"],
          },
          { id: "colors", label: "Preferred Garment Colors", type: "text", placeholder: "e.g. Pitch Black, Off-White, Sage, Washed Charcoal" },
          { id: "sizesBreakdown", label: "Anticipated Sizes", type: "text", placeholder: "e.g. 5 S, 12 M, 10 L, 8 XL, 2 XXL" },
          {
            id: "designTheme",
            label: "Design Theme, Scripture, or Message",
            type: "textarea",
            required: true,
            placeholder: "Describe the artwork: scripture verse, event theme, typography style, or custom illustration needed...",
          },
        ],
      },
      {
        title: "Timeline & Dispatch",
        fields: [
          { id: "deadline", label: "Target Delivery Date / Event Date", type: "text", required: true, placeholder: "e.g. November 10, 2026" },
          { id: "budget", label: "Target Budget per Piece or Total", type: "text", placeholder: "e.g. ₹600 – ₹900 per t-shirt" },
          {
            id: "consent",
            label: "I am 18 or older and consent to Cheerys Tees contacting me with mockup samples and batch pricing.",
            type: "checkbox",
            required: true,
          },
        ],
      },
    ],
  },
};

// Bump whenever the adult contact terms or use of answers changes.
export const REPLY_NOTICE_VERSION = "2026-12-15.1";

// The server accepts only the current public form, including an affirmative adult
// response. A cached version with child or file fields must never reach Sheets.
export function validatedInquiry(type: unknown, input: unknown) {
  if (typeof type !== "string" || !Object.hasOwn(INQUIRY_FORMS, type)) return;
  if (!input || typeof input !== "object" || Array.isArray(input)) return;
  const fields = input as Record<string, unknown>;
  const definitions = INQUIRY_FORMS[type as FormType].sections.flatMap(s => s.fields);
  if (Object.keys(fields).some(k => !definitions.some(d => d.id === k))) return;
  if (fields.consent !== true) return;
  const clean: Record<string, string> = {};
  for (const field of definitions) {
    if (field.type === "checkbox") continue;
    const value = fields[field.id] ?? "";
    if (typeof value !== "string") return;
    const text = value.trim();
    if (field.required && !text) return;
    if (!text) continue;
    if (text.length > (field.type === "textarea" ? 1200 : 160)) return;
    if (field.options && !field.options.includes(text)) return;
    if (field.type === "tel" && (!/^\+?[0-9 ()-]{7,24}$/.test(text) || text.replace(/\D/g, "").length < 7)) return;
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return;
    if (/(?:https?:\/\/|www\.)/i.test(text)) return;
    // Send plain text, even if the sheet interprets leading operators as formulas.
    clean[field.id] = /^[=+@-]/.test(text) ? "'" + text : text;
  }
  return clean;
}
