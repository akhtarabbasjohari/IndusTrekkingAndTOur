export function buildEnquiry(form: Record<string, string | boolean>, mode: string = "planner"): string {
  if(mode === "availability") return ["AVAILABILITY ENQUIRY", `Adventure: ${form.destination}`, `Adventure type: ${form.activity}`, `Trip preference: ${form.preference || "Either option"}`, `Preferred month: ${form.flexible ? "Flexible" : form.departure || "Flexible"}`, `Travelers: ${form.travelers}`, `Name: ${form.firstName} ${form.lastName}`, `Email: ${form.email}`].join("\n");
  return [
    mode === "quote" ? "QUOTATION REQUEST" : "INDUS TREKKING & TOUR - CUSTOM TRIP ENQUIRY", "",
    `Trip preference: ${form.preference}`,
    `Adventure type: ${form.activity}`, `Preferred destination/trip: ${form.destination || "Open to suggestions"}`,
    `Departure: ${form.departure || "Not decided"}${form.flexible ? " (flexible dates)" : ""}`,
    `Duration: ${form.days || "Flexible"} days`, `Travelers: ${form.travelers}`,
    `Experience level: ${form.experience || "To be discussed"}`,
    `Accommodation: ${form.accommodation || "To be discussed"}`,
    `Budget: ${form.budget ? form.currency + " " + form.budget + " per person" : "Not specified"}`,
    `Single room in hotel: ${form.hotelSingle}`, `Single tent: ${form.tentSingle}`, "",
    "TRAVELER'S REQUEST:", form.needs, "",
    "CONTACT:", `${form.firstName} ${form.lastName}`, `Country: ${form.country}`,
    `Email: ${form.email}`, `Phone/WhatsApp: ${form.phone || "Not supplied"}`,
    "", "This is a request for a proposal, not a confirmed booking."
  ].join("\n");
}

