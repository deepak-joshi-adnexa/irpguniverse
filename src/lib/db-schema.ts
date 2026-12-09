import { int, mysqlTable, timestamp, varchar, text } from 'drizzle-orm/mysql-core';

export const contactMessages = mysqlTable('contact_messages', {
  id: varchar('id', { length: 36 }).primaryKey(),
  name: varchar('name', { length: 120 }).notNull(), email: varchar('email', { length: 254 }).notNull(),
  topic: varchar('topic', { length: 25 }).notNull(), game: varchar('game', { length: 140 }).notNull(),
  message: text('message').notNull(), created: timestamp('created').defaultNow().notNull(),
});
export const newsletterSignups = mysqlTable('newsletter_signups', {
  email: varchar('email', { length: 254 }).primaryKey(),
  token: varchar('token', { length: 64 }).notNull(),
  confirmed: timestamp('confirmed'),
  created: timestamp('created').defaultNow().notNull(),
});
export const rateLimits = mysqlTable('rate_limits', {
  bucket: varchar('bucket', { length: 120 }).primaryKey(),
  hits: int('hits').notNull(), expires: timestamp('expires').notNull(),
});
