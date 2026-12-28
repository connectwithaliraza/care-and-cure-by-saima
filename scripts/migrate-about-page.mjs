import pg from 'pg'

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required')

const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()

try {
  await client.query(`
    ALTER TABLE "about_doctor"
      ADD COLUMN IF NOT EXISTS "profile_hero_heading" varchar DEFAULT 'Meet Dr. Saima Absar' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_subtitle" varchar DEFAULT 'Homeopathic Doctor in Lahore' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_booking_label" varchar DEFAULT 'Book on WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_experience_label" varchar DEFAULT '5+ Years of Experience' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_formats_label" varchar DEFAULT 'Online & In-Clinic Consultations' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_location_label" varchar DEFAULT 'Johar Town, Lahore' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_story_heading" varchar DEFAULT 'About the Doctor' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_approach_heading" varchar DEFAULT 'What to expect' NOT NULL,
      ADD COLUMN IF NOT EXISTS "profile_approach_points" varchar DEFAULT 'Personalized consultations
Attentive listening
Flexible appointments' NOT NULL,
      ADD COLUMN IF NOT EXISTS "recognition_heading" varchar DEFAULT 'Awards & Recognition' NOT NULL,
      ADD COLUMN IF NOT EXISTS "recognition_award_title" varchar DEFAULT 'Iconic Women CEO Award' NOT NULL,
      ADD COLUMN IF NOT EXISTS "recognition_details" varchar DEFAULT 'Professional recognition for Dr. Saima Absar.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "credentials_copy_heading" varchar DEFAULT 'Education & Professional Credentials' NOT NULL,
      ADD COLUMN IF NOT EXISTS "credentials_copy_publish_verified" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "credentials_copy_registration" varchar DEFAULT '',
      ADD COLUMN IF NOT EXISTS "credentials_copy_certifications" varchar DEFAULT '',
      ADD COLUMN IF NOT EXISTS "consultation_copy_areas_heading" varchar DEFAULT 'Consultation Areas' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_areas" varchar DEFAULT 'Child & Family Wellbeing
Child Growth
Women’s Wellbeing
Fertility Concerns
Emotional Wellbeing
Everyday Health Concerns' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_options_heading" varchar DEFAULT 'Consultation Options' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_online_title" varchar DEFAULT 'Online Video Consultation' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_clinic_title" varchar DEFAULT 'Physical Clinic Visit' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_fee_note" varchar DEFAULT 'Consultation fees available on request.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_online_message" varchar DEFAULT 'I would like to book an online video consultation.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "consultation_copy_clinic_message" varchar DEFAULT 'I would like to book an in-clinic consultation.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "page_labels_videos_heading" varchar DEFAULT 'Videos from Dr. Saima' NOT NULL,
      ADD COLUMN IF NOT EXISTS "page_labels_gallery_heading" varchar DEFAULT 'Inside the Clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "page_labels_location_eyebrow" varchar DEFAULT 'Clinic Location' NOT NULL,
      ADD COLUMN IF NOT EXISTS "page_labels_directions_label" varchar DEFAULT 'Open in Google Maps' NOT NULL,
      ADD COLUMN IF NOT EXISTS "page_labels_final_heading" varchar DEFAULT 'Book Your Consultation with Dr. Saima Absar' NOT NULL
  `)
  console.log('About page CMS fields are ready.')
} finally {
  await client.end()
}
