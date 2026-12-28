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
      ADD COLUMN IF NOT EXISTS "trust_experience" varchar DEFAULT '5+ years' NOT NULL,
      ADD COLUMN IF NOT EXISTS "trust_experience_suffix" varchar DEFAULT 'of experience' NOT NULL,
      ADD COLUMN IF NOT EXISTS "trust_formats" varchar DEFAULT 'Online and physical consultations' NOT NULL,
      ADD COLUMN IF NOT EXISTS "trust_privacy" varchar DEFAULT 'Private consultations' NOT NULL,
      ADD COLUMN IF NOT EXISTS "trust_location" varchar DEFAULT 'Johar Town, Lahore' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_eyebrow" varchar DEFAULT 'Meet your consultant' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_subtitle" varchar DEFAULT 'Homeopathic Doctor in Johar Town, Lahore' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_intro" varchar DEFAULT 'With over 5 years of experience, Dr. Saima Absar offers personalised homeopathic consultations for children, women and adults at Care & Cure Homeopathic Clinic in Johar Town, Lahore.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_areas_heading" varchar DEFAULT 'Areas of Consultation' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_areas" varchar DEFAULT 'Autism & ADHD concerns
Speech & child development
Women''s health & PCOS
Hormonal & fertility concerns
Digestive & skin concerns
Behavioural & learning difficulties' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_award_title" varchar DEFAULT 'Iconic Women CEO Award' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_award_note" varchar DEFAULT 'Professional recognition' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_closing" varchar DEFAULT 'Offering private, individualised consultations in Lahore and online worldwide, designed to complement appropriate medical and evidence-based care.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "doctor_copy_use_about_text" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_eyebrow" varchar DEFAULT 'Consultation areas' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_heading" varchar DEFAULT 'How we may support you' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_intro" varchar DEFAULT 'Discuss your concerns in a private consultation. No treatment or cure outcome is guaranteed.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_autism_title" varchar DEFAULT 'Autism-related concerns' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_autism_text" varchar DEFAULT 'A complementary, family-centred consultation for concerns related to behaviour, sleep and daily routines.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_adhd_title" varchar DEFAULT 'ADHD-related concerns' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_adhd_text" varchar DEFAULT 'Discuss attention, restlessness, sleep and day-to-day wellbeing alongside appropriate professional care.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_growth_title" varchar DEFAULT 'Child growth concerns' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_growth_text" varchar DEFAULT 'A careful consultation about appetite, height, weight and general childhood wellbeing.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_pcos_title" varchar DEFAULT 'PCOS and menstrual health' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_pcos_text" varchar DEFAULT 'Private consultations for menstrual concerns, PCOS-related symptoms and everyday women’s health.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_fertility_title" varchar DEFAULT 'Fertility concerns' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_fertility_text" varchar DEFAULT 'A confidential complementary consultation that does not replace fertility assessment or specialist care.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_help_title" varchar DEFAULT 'Not sure where to start?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_help_text" varchar DEFAULT 'Tell the clinic what you would like guidance about and ask which consultation may be appropriate.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "service_copy_help_button" varchar DEFAULT 'Ask the clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_eyebrow" varchar DEFAULT 'Simple process' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_heading" varchar DEFAULT 'How to arrange a consultation' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_message_title" varchar DEFAULT 'Message us on WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_message_text" varchar DEFAULT 'Ask about fees, availability and the consultation format.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_confirm_title" varchar DEFAULT 'Confirm availability' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_confirm_text" varchar DEFAULT 'The clinic will guide you to a suitable available time.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_meet_title" varchar DEFAULT 'Meet Dr. Saima' NOT NULL,
      ADD COLUMN IF NOT EXISTS "steps_meet_text" varchar DEFAULT 'Join online or visit the Johar Town clinic.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_eyebrow" varchar DEFAULT 'Visit the clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_heading" varchar DEFAULT 'Visit Care and Cure in Johar Town' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_address_label" varchar DEFAULT 'Address' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_hours_label" varchar DEFAULT 'Opening hours' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_directions_label" varchar DEFAULT 'Get Directions' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_booking_label" varchar DEFAULT 'Book on WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_photos_label" varchar DEFAULT 'View all photos' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_empty_text" varchar DEFAULT 'Add active, original clinic photographs in the Gallery section of the CMS.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "visit_booking_message" varchar DEFAULT 'I would like to book a clinic visit.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_eyebrow" varchar DEFAULT 'Patient feedback' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_heading" varchar DEFAULT 'Experiences shared with the clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_intro" varchar DEFAULT 'Only authentic, consented and source-verifiable reviews should be published.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_placeholder_title" varchar DEFAULT 'Verified Google reviews' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_placeholder_text" varchar DEFAULT 'Connect or add verified Google review sources in the CMS before publishing patient quotes or names.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_map_label" varchar DEFAULT 'View the clinic on Google Maps' NOT NULL,
      ADD COLUMN IF NOT EXISTS "reviews_show_testimonials" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_eyebrow" varchar DEFAULT 'Common questions' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_heading" varchar DEFAULT 'Before you contact the clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_use_collection" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_question1" varchar DEFAULT 'Where is the clinic located?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_answer1" varchar DEFAULT 'The clinic is located at {address}.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_question2" varchar DEFAULT 'Are online consultations available?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_answer2" varchar DEFAULT 'Yes. Online video consultations are available for patients in Pakistan and abroad, subject to availability.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_question3" varchar DEFAULT 'What are the consultation fees?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_answer3" varchar DEFAULT 'Please message the clinic on WhatsApp for current consultation fees and availability.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_question4" varchar DEFAULT 'Do I need to book before visiting?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_answer4" varchar DEFAULT 'Please confirm availability on WhatsApp before visiting so the clinic can guide you about the best time.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_question5" varchar DEFAULT 'Can homeopathy cure autism?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "faq_copy_answer5" varchar DEFAULT 'No. Autism is not an illness to be cured. Homeopathy should not replace evidence-based developmental, behavioural, educational or medical support.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_concerns_heading" varchar DEFAULT 'Other concerns you may discuss' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_video_eyebrow" varchar DEFAULT 'From Dr. Saima' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_video_empty" varchar DEFAULT 'Four original Dr. Saima video thumbnails are required in the CMS. Demo thumbnails are intentionally not displayed.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_blog_eyebrow" varchar DEFAULT 'Health information' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_blog_link" varchar DEFAULT 'Read More' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_mobile_whatsapp" varchar DEFAULT 'WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_mobile_call" varchar DEFAULT 'Call Now' NOT NULL,
      ADD COLUMN IF NOT EXISTS "home_labels_medical_specialty" varchar DEFAULT 'Complementary and Alternative Medicine' NOT NULL,
      ADD COLUMN IF NOT EXISTS "contact_copy_eyebrow" varchar DEFAULT 'Contact Care and Cure' NOT NULL,
      ADD COLUMN IF NOT EXISTS "contact_copy_heading" varchar DEFAULT 'Ready to discuss your health concerns?' NOT NULL,
      ADD COLUMN IF NOT EXISTS "contact_copy_intro" varchar DEFAULT 'Ask about consultation fees and availability. You can review your message before sending it through WhatsApp.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "contact_copy_whatsapp_label" varchar DEFAULT 'Chat on WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "contact_copy_call_label" varchar DEFAULT 'Call Clinic' NOT NULL,
      ADD COLUMN IF NOT EXISTS "contact_copy_use_existing" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_use_existing" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_eyebrow" varchar DEFAULT 'Choose what works for you' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_heading" varchar DEFAULT 'Consultation options' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_online_title" varchar DEFAULT 'Online Video Consultation' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_online_text" varchar DEFAULT 'Speak with Dr. Saima from home. Available for patients across Pakistan and internationally, subject to availability.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_online_benefits" varchar DEFAULT 'Private video consultation
Confirmed time on WhatsApp
No registration form required' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_online_button" varchar DEFAULT 'Ask about online consultation' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_online_message" varchar DEFAULT 'I am interested in an online video consultation.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_fee_note" varchar DEFAULT 'Consultation fees available on request.',
      ADD COLUMN IF NOT EXISTS "appointment_copy_clinic_title" varchar DEFAULT 'Physical Clinic Visit' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_clinic_text" varchar DEFAULT 'Visit the clinic at 47 J2 Block, Johar Town, near Expo Center Gate 2 after confirming availability.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_clinic_benefits" varchar DEFAULT 'Private in-person consultation
Monday–Saturday, 11 AM–9 PM
Easy WhatsApp confirmation' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_clinic_button" varchar DEFAULT 'Ask about a clinic visit' NOT NULL,
      ADD COLUMN IF NOT EXISTS "appointment_copy_clinic_message" varchar DEFAULT 'I am interested in a physical clinic visit.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_use_clinic_details" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_address" varchar DEFAULT '47 J2 Block, Johar Town, Lahore, near Expo Center Gate 2' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_hours" varchar DEFAULT 'Monday–Saturday, 11 AM–9 PM' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_brand_mark" varchar DEFAULT 'C+' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_about" varchar DEFAULT 'About' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_treatments" varchar DEFAULT 'Treatments' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_kits" varchar DEFAULT 'Medical kits' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_all_kits" varchar DEFAULT 'View all medical kits' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_videos" varchar DEFAULT 'Videos' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_blog" varchar DEFAULT 'Blog' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_contact" varchar DEFAULT 'Contact' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_menu" varchar DEFAULT 'Menu' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_whatsapp" varchar DEFAULT 'WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "header_copy_mobile_whatsapp" varchar DEFAULT 'Chat on WhatsApp' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_use_timings" boolean DEFAULT false NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_hours" varchar DEFAULT 'Monday to Saturday, 11 AM to 9 PM' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_short_hours" varchar DEFAULT 'Monday–Saturday, 11 AM–9 PM' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_days" varchar DEFAULT 'Monday – Saturday' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_time" varchar DEFAULT '11:00 AM – 9:00 PM' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_note" varchar DEFAULT 'Please confirm availability on WhatsApp before visiting.' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_schema_hours" varchar DEFAULT 'Mo-Sa 11:00-21:00' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_contact" varchar DEFAULT 'Contact' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_clinic_hours" varchar DEFAULT 'Clinic hours' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_follow" varchar DEFAULT 'Follow' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_privacy" varchar DEFAULT 'Privacy' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_terms" varchar DEFAULT 'Terms' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_medical" varchar DEFAULT 'Medical disclaimer' NOT NULL,
      ADD COLUMN IF NOT EXISTS "footer_copy_disclaimer" varchar DEFAULT 'Information on this website does not replace medical advice.' NOT NULL
  `)
  await client.query(`
    ALTER TABLE "testimonials"
      ADD COLUMN IF NOT EXISTS "approved_for_homepage" boolean DEFAULT false
  `)
  await client.query('COMMIT')
  console.log('Homepage content CMS fields are ready.')
} catch (error) {
  await client.query('ROLLBACK').catch(() => undefined)
  console.error(error)
  process.exitCode = 1
} finally {
  await client.end().catch(() => undefined)
}
