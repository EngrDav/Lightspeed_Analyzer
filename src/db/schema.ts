import {
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const analyses = pgTable(
  "analyses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    url: text("url").notNull(),
    host: text("host").notNull(),
    overallScore: integer("overall_score").notNull(),
    performanceScore: integer("performance_score").notNull(),
    seoScore: integer("seo_score").notNull(),
    securityScore: integer("security_score").notNull(),
    /** Null when Moz/Ahrefs credentials are absent — we store no modelled authority. */
    authorityScore: integer("authority_score"),
    grade: text("grade").notNull(),
    summary: text("summary").notNull(),
    metrics: jsonb("metrics").notNull(),
    checks: jsonb("checks").notNull(),
    recommendations: jsonb("recommendations").notNull(),
    sources: jsonb("sources").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("analyses_host_idx").on(table.host)],
);

export const leads = pgTable("leads", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull(),
  url: text("url").notNull(),
  analysisId: uuid("analysis_id"),
  source: text("source").notNull().default("report_download"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  phone: text("phone"),
  website: text("website"),
  preferredDate: text("preferred_date"),
  challenge: text("challenge"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type AnalysisRow = typeof analyses.$inferSelect;
export type BookingInsert = typeof bookings.$inferInsert;
export type LeadInsert = typeof leads.$inferInsert;
