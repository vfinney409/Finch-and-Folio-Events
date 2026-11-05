export type ServiceGuide = {
  slug: string;
  title: string;
  heading: string;
  description: string;
  lead: string;
  paragraphs: string[];
  packageIds: string[];
  faqs: { question: string; answer: string }[];
};

export const serviceGuides: ServiceGuide[] = [
  {
    slug: "wedding-officiant-topeka",
    title: "Wedding Officiant in Topeka, KS | Finch and Folio Events",
    heading: "Wedding officiant services in Topeka, Kansas",
    description: "Explore micro-wedding officiating from $175 and custom ceremonies for $450 with Vicky Finney in Topeka and Northeast Kansas.",
    lead: "Choose a simple, intimate ceremony or a personalized script with planning meetings and rehearsal support. Vicky Finney offers professional officiant services in Topeka and Northeast Kansas.",
    paragraphs: [
      "The Short Story is designed for a micro-wedding with up to 49 guests and no more than eight people in the processional, including the couple. For $175, choose from five standard ceremony scripts with minor personalizations. Two hours of event-day service begin with arrival one hour before the ceremony.",
      "The Heart of the Story is $450 and gives you more room to shape the ceremony together. It includes ceremony-planning meetings, a customized script, one hour of rehearsal if scheduled, and arrival two hours before the ceremony. Your finalized script is shared with applicable parties at least one week before the event.",
      "If you also need someone to manage vendors and the wedding-day timeline, ask about The Duology. This $1,100 service combines officiating and day-of coordination. Officiant services on their own do not include general wedding coordination or the full reception.",
      "Travel within Topeka and Shawnee County is included. Additional travel and overnight arrangements are priced separately. Bring your valid marriage license and follow the issuing court's return instructions. Please arrange any microphones or other audio equipment with your DJ or audio provider.",
    ],
    packageIds: ["the-short-story", "the-heart-of-the-story", "the-duology"],
    faqs: [
      { question: "How much does a wedding officiant cost with Finch and Folio Events?", answer: "The Short Story micro-wedding officiant service is $175. The Heart of the Story custom officiant service is $450. The Duology combines officiating and day-of coordination for $1,100. Additional travel and add-ons are priced separately." },
      { question: "Can we write a personalized wedding ceremony?", answer: "Yes. The Heart of the Story includes a customized ceremony script and planning meetings. The Short Story uses one of five standard scripts with minor customizations to names, pronouns, and a personal detail." },
      { question: "Is rehearsal included?", answer: "The Heart of the Story includes one hour of rehearsal if scheduled. The Short Story allows a brief rehearsal or processional walkthrough within its two-hour service window if time permits." },
    ],
  },
  {
    slug: "day-of-wedding-coordination-topeka",
    title: "Day-of Wedding Coordination in Topeka | Finch and Folio Events",
    heading: "Day-of wedding coordination in Topeka",
    description: "Topeka day-of wedding coordination for $750: planning check-ins, a final timeline, vendor communication, rehearsal support, and six event-day hours.",
    lead: "You make the wedding plans. Vicky helps carry them out, coordinates the people involved, and keeps the timeline moving so you and your guests can enjoy the celebration.",
    paragraphs: [
      "The Plot Comes Together is $750 and includes six total hours of event-day coordination, beginning two hours before the ceremony. The service brings together vendor communication, ceremony and reception logistics, and a customized final timeline distributed at least one week before your event.",
      "The preparation starts before the wedding day. Your service includes a wedding-planning check-in meeting three to six months before the event and a day-of itinerary drafting meeting one to three months before it. One hour of rehearsal and processional coordination is included if scheduled.",
      "Day-of coordination is suited to couples who are making their own arrangements and want a professional point person for the celebration. It carries out the plans you have already made. It is different from comprehensive wedding planning or event design, which Finch and Folio Events does not currently provide.",
      "If your day needs more coverage, additional coordination hours are $50 per hour and an additional assistant is $175. Ask about the right scope for your venue, timeline, and guest arrangements. Couples who also need an officiant can ask about The Duology for $1,100.",
    ],
    packageIds: ["the-plot-comes-together", "the-duology"],
    faqs: [
      { question: "How much is day-of wedding coordination in Topeka?", answer: "The Plot Comes Together is $750. It includes planning check-ins, a final timeline, vendor communication, ceremony and reception logistics, one hour of rehearsal if scheduled, and six total event-day hours. Extra hours, assistants, and applicable travel are priced separately." },
      { question: "When does event-day coverage begin?", answer: "The six-hour event-day coordination window begins two hours before the ceremony. Discuss your complete timeline during your consultation so the coverage fits your plans." },
      { question: "Will you plan our entire wedding?", answer: "This is a coordination service for plans you have already made. Comprehensive wedding planning and event design are not currently offered. The First Chapter provides a separate budget, timeline, and vendor-guidance service for couples planning their own wedding." },
    ],
  },
  {
    slug: "wedding-planning-guidance-topeka",
    title: "Wedding Planning Guidance in Topeka | Finch and Folio Events",
    heading: "Wedding planning guidance for Northeast Kansas couples",
    description: "Get a customized wedding budget, month-by-month checklist, and local vendor resources with The First Chapter, a $150 planning-guidance service.",
    lead: "For newly engaged couples who want to plan their own wedding, The First Chapter offers a practical starting point: a budget, a timeline, and local resources.",
    paragraphs: [
      "The First Chapter is $150 and begins with a virtual 30-minute consultation before booking. After full payment, you receive a customized budget based on your estimated guest count, preferred date and venue options, and overall spending limit.",
      "A month-by-month planning checklist is tailored to your date and stage of planning. A curated list of local vendors and venues includes links and contact information where available, giving you resources to research and contact yourself.",
      "This service is currently for Northeast Kansas couples who have booked a venue or have a shortlist of preferred venues and wedding dates. If you are outside that area, inquire to discuss available support. Budget recommendations are estimates; individual venue and vendor prices may change.",
      "The First Chapter offers guidance rather than full-service planning. You independently tour venues, choose and secure vendors, and make your wedding arrangements. The service includes a $50 credit toward standard Custom Officiant Services or Day-of Coordination, subject to the stated credit conditions.",
    ],
    packageIds: ["the-first-chapter"],
    faqs: [
      { question: "What does the $150 planning-guidance service include?", answer: "The First Chapter includes a customized budget, a month-by-month planning checklist, and a curated list of local vendor and venue resources. These materials are provided after full payment." },
      { question: "Do you book vendors or tour venues for us?", answer: "No. This service gives you a roadmap and local resources. You independently tour venues, plan the wedding, and secure vendors. Comprehensive wedding planning is not included." },
      { question: "How does the $50 service credit work?", answer: "The credit can be applied toward standard Custom Officiant Services or Day-of Coordination. It cannot be combined with other discounts or credits and does not apply to travel fees or add-ons." },
    ],
  },
  {
    slug: "event-coordination-topeka",
    title: "Event Coordination in Topeka, KS | Finch and Folio Events",
    heading: "Local event planning and coordination in Topeka",
    description: "Flexible support for private celebrations, workshops, fundraisers, and community events in Topeka and Northeast Kansas, starting at $40/hour with a three-hour minimum.",
    lead: "Get help organizing an idea, coordinating existing plans, or managing event-day logistics for a moderately sized, local, private event.",
    paragraphs: [
      "Finch and Folio Events offers hourly event planning and coordination support for individuals, businesses, nonprofits, schools, and community organizations throughout Topeka and Northeast Kansas.",
      "Event Services starts at $40 per hour with a three-hour minimum. The scope is tailored to your event, priorities, and budget. Share the event type, date, venue or city, and the support you need so Vicky can discuss availability and pricing.",
      "This support can suit community workshops, nonprofit fundraisers, business open houses, and private celebrations. You may need help turning an idea into an organized plan, bringing together details you have already arranged, or keeping logistics moving on the day.",
      "Your first inquiry is a conversation about the event and its needs. A free consultation comes before an agreement or retainer. Specific responsibilities, coverage, and any additional costs should be discussed before you book.",
    ],
    packageIds: [],
    faqs: [
      { question: "What types of events can you support?", answer: "Event Services supports moderately sized, local, private events, including community workshops, nonprofit fundraisers, business open houses, and private celebrations. Inquire to discuss the fit for your event." },
      { question: "What is the hourly rate and minimum?", answer: "Event Services starts at $40 per hour with a three-hour minimum. Share your event details to discuss the scope, availability, and pricing." },
      { question: "What should I include in an event inquiry?", answer: "Include the type of event, your event date, the venue or city, and the support you need. Select Event Services in the inquiry form. You can leave the partner-name field blank for an event inquiry." },
    ],
  },
];

export function serviceGuideForPackage(id: string) {
  return serviceGuides.find((guide) => guide.packageIds.includes(id));
}

export const indexablePaths = ["/", "/about", "/services", "/process", "/gallery", "/testimonials", "/faq", "/contact", ...serviceGuides.map((guide) => `/services/${guide.slug}`)];
