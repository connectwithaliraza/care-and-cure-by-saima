import { address } from '@/lib/clinic'
import type { GlobalConfig } from 'payload'

import { publicGlobalAccess } from '@/access/publicReadAuthenticatedWrite'
import { seoFields } from '@/fields/seoFields'
import { createEditorialFields } from '@/fields/editorialFields'

export const AboutDoctor: GlobalConfig = {
  slug: 'about-doctor',
  label: 'About Dr. Saima',
  admin: { group: 'Content' },
  access: publicGlobalAccess,
  fields: [
    { name: 'pageTitle', type: 'text', required: true, defaultValue: 'About Dr. Saima Absar', maxLength: 90 },
    { name: 'doctorName', type: 'text', required: true, defaultValue: 'Dr. Saima Absar', maxLength: 80 },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'intro', type: 'textarea', required: true, maxLength: 320 },
    { name: 'biography', type: 'textarea', required: true, maxLength: 4000 },
    { name: 'qualifications', type: 'textarea', required: true, maxLength: 800, admin: { description: 'Only publish verified qualifications and professional memberships.' } },
    {
      name: 'areasOfFocus', label: 'Areas of focus', type: 'array', dbName: 'doctor_focus_areas', minRows: 1, maxRows: 15,
      fields: [{ name: 'area', type: 'text', required: true, maxLength: 100 }],
    },
    { name: 'keywords', type: 'text', admin: { description: 'Internal editorial keywords. Search engines do not use a meta-keywords tag.' } },
    { name: 'mapHeading', type: 'text', defaultValue: 'Visit Care and Cure in Johar Town', maxLength: 100 },
    { name: 'mapQuery', type: 'text', defaultValue: address, admin: { description: 'Address or place query used to create the embedded Google map.' } },
    {
      name: 'profile', label: 'Doctor Profile', type: 'group',
      fields: [
        { name: 'heroHeading', type: 'text', required: true, defaultValue: "Meet Dr. Saima Absar" },
        { name: 'subtitle', type: 'text', required: true, defaultValue: "Homeopathic Doctor in Lahore" },
        { name: 'bookingLabel', type: 'text', required: true, defaultValue: "Book on WhatsApp" },
        { name: 'experienceLabel', type: 'text', required: true, defaultValue: "5+ Years of Experience" },
        { name: 'formatsLabel', type: 'text', required: true, defaultValue: "Online & In-Clinic Consultations" },
        { name: 'locationLabel', type: 'text', required: true, defaultValue: "Johar Town, Lahore" },
        { name: 'storyHeading', type: 'text', required: true, defaultValue: "About the Doctor" },
        { name: 'approachHeading', type: 'text', required: true, defaultValue: "What to expect" },
        { name: 'approachPoints', type: 'textarea', required: true, defaultValue: "Personalized consultations\nAttentive listening\nFlexible appointments" },
      ],
    },
    {
      name: 'recognition', label: 'Awards & Recognition', type: 'group',
      fields: [
        { name: 'heading', type: 'text', required: true, defaultValue: "Awards & Recognition" },
        { name: 'awardTitle', type: 'text', required: true, defaultValue: "Iconic Women CEO Award" },
        { name: 'details', type: 'textarea', required: true, defaultValue: "Professional recognition for Dr. Saima Absar." },
      ],
    },
    {
      name: 'credentialsCopy', label: 'Verified Credentials', type: 'group',
      fields: [
        { name: 'heading', type: 'text', required: true, defaultValue: "Education & Professional Credentials" },
        { name: 'publishVerified', type: 'checkbox', required: true, defaultValue: false, admin: { description: 'Enable only after verifying every qualification, registration and certification listed here.' } },
        { name: 'registration', type: 'textarea', defaultValue: "" },
        { name: 'certifications', type: 'textarea', defaultValue: "" },
      ],
    },
    {
      name: 'consultationCopy', label: 'Consultations', type: 'group',
      fields: [
        { name: 'areasHeading', type: 'text', required: true, defaultValue: "Consultation Areas" },
        { name: 'areas', type: 'textarea', required: true, defaultValue: "Child & Family Wellbeing\nChild Growth\nWomen’s Wellbeing\nFertility Concerns\nEmotional Wellbeing\nEveryday Health Concerns" },
        { name: 'optionsHeading', type: 'text', required: true, defaultValue: "Consultation Options", admin: { hidden: true } },
        { name: 'onlineTitle', type: 'text', required: true, defaultValue: "Online Video Consultation", admin: { hidden: true } },
        { name: 'clinicTitle', type: 'text', required: true, defaultValue: "Physical Clinic Visit", admin: { hidden: true } },
        { name: 'feeNote', type: 'text', required: true, defaultValue: "Consultation fees available on request.", admin: { hidden: true } },
        { name: 'onlineMessage', type: 'text', required: true, defaultValue: "I would like to book an online video consultation.", admin: { hidden: true } },
        { name: 'clinicMessage', type: 'text', required: true, defaultValue: "I would like to book an in-clinic consultation.", admin: { hidden: true } },
      ],
    },
    {
      name: 'pageLabels', label: 'Section Labels', type: 'group',
      fields: [
        { name: 'videosHeading', type: 'text', required: true, defaultValue: "Videos from Dr. Saima" },
        { name: 'galleryHeading', type: 'text', required: true, defaultValue: "Inside the Clinic" },
        { name: 'locationEyebrow', type: 'text', required: true, defaultValue: "Clinic Location" },
        { name: 'directionsLabel', type: 'text', required: true, defaultValue: "Open in Google Maps" },
        { name: 'finalHeading', type: 'text', required: true, defaultValue: "Book Your Consultation with Dr. Saima Absar" },
      ],
    },
    createEditorialFields('about_references'),
    seoFields,
  ],
}
