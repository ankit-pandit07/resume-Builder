import {
  boolean,
  date,
  integer,
  pgTable,
  serial,
  text,
  varchar,
} from "drizzle-orm/pg-core";
import { documentTable } from "./document";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import z from "zod";

export const experienceTable = pgTable("experience", {
  id: serial("id").notNull().primaryKey(),
  docId: integer("document_id").references(() => documentTable.id, {
    onDelete: "cascade",
  }),
  title: varchar("title", { length: 255 }),
  companyName: varchar("comapany_name", { length: 255 }),
  city: varchar("city", { length: 255 }),
  state: varchar("state", { length: 500 }),
  currentWorking: boolean("currentWorking").notNull().default(false),
  workSummary: text("work_Summary"),
  startDate: date("start_date"),
  endDate: date("end_date"),
});

export const experienceRelations = relations(
  experienceTable,
  ({ one }) => ({
    document: one(documentTable, {
      fields: [experienceTable.docId],
      references: [documentTable.id],
    }),
  })
);

export const experienceTableSchema = createInsertSchema(
  experienceTable
).pick({
  title: true,
  companyName: true,
  city: true,
  state: true,
  currentWorking: true,
  workSummary: true,
  startDate: true,
  endDate: true,
});
export type PersonalSchema = z.infer<typeof experienceTable>;
