import { snakeCase } from "drizzle-orm/pg-core";

const app = snakeCase.schema("app");

export const businessCategory = app.enum("category", [
  "healthcare-and-clinics",
  "salons-barbershops-and-personal-care",
  "restaurants-cafes-and-cloud-kitchens",
  "repair-and-service-centers",
  "retail-and-click-and-collect-counters",
  "education-and-campus-offices",
  "banks-government-and-public-service-desks",
  "events-hospitality-and-attractions",
  "others",
]);
