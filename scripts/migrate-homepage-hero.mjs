import pg from 'pg'

const { Client } = pg
const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  console.error('DATABASE_URL is required')
  process.exit(1)
}

const client = new Client({ connectionString })

try {
  await client.connect()
  await client.query('BEGIN')
  await client.query(`
    ALTER TABLE "homepage_settings"
      ADD COLUMN IF NOT EXISTS "hero_image_id" integer,
      ADD COLUMN IF NOT EXISTS "hero_eyebrow" varchar DEFAULT 'Care and Cure by Dr. Saima Absar' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_heading" varchar DEFAULT 'Homeopathic Doctor in Johar Town, Lahore' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_description" varchar DEFAULT 'Consult Dr. Saima Absar for considerate, private complementary homeopathic consultations—available online and at the Johar Town clinic.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_whatsapp_button_label" varchar DEFAULT 'Chat on WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_call_button_label" varchar DEFAULT 'Call Clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_disclaimer" varchar DEFAULT 'For emergencies, contact an appropriate emergency medical service. Homeopathy does not replace necessary medical care.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_doctor_name" varchar DEFAULT 'Dr. Saima Absar' NOT NULL,
      ADD COLUMN IF NOT EXISTS "hero_experience_label" varchar DEFAULT '5+ years of experience' NOT NULL
  `)
  await client.query('CREATE INDEX IF NOT EXISTS "homepage_settings_hero_image_idx" ON "homepage_settings" ("hero_image_id")')
  await client.query(`
    DO $$ BEGIN
      ALTER TABLE "homepage_settings"
        ADD CONSTRAINT "homepage_settings_hero_image_id_media_id_fk"
        FOREIGN KEY ("hero_image_id") REFERENCES "media"("id") ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$
  `)
  await client.query('COMMIT')
  console.log('Homepage hero CMS fields are ready.')
} catch (error) {
  await client.query('ROLLBACK').catch(() => undefined)
  console.error(error)
  process.exitCode = 1
} finally {
  await client.end().catch(() => undefined)
}
