import assert from 'node:assert/strict'
import {displayHours, clinicInstagram, instagramProfile, address, credentials, experience, publicLink, updateAddress, portrait} from '../src/lib/clinic.ts'

assert.equal(updateAddress('679 A F2, Phase 1, Johar Town, Lahore, Pakistan'), address)
assert.equal(updateAddress('Another location'), 'Another location')
assert.equal(credentials('Qualifications to be verified and added.'), experience)
assert.equal(credentials('Verified degree'), 'Verified degree')
assert.equal(publicLink('https://www.instagram.com/'), false)
assert.equal(publicLink('https://youtube.com/@careandcuredemo'), false)
assert.equal(publicLink('https://youtube.com/watch?v=example'), true)
assert.equal(portrait({ filename: 'doctor-placeholder.png' }), null)
assert.equal(portrait({ filename: 'doctor.jpg' }).filename, 'doctor.jpg')
assert.equal(instagramProfile('https://www.instagram.com/'), clinicInstagram)
assert.equal(instagramProfile(null), clinicInstagram)
assert.equal(instagramProfile('https://instagram.com/careandcuredemo/'), clinicInstagram)
assert.equal(instagramProfile('https://instagram.com/newprofile/'), 'https://instagram.com/newprofile/')
const oldSchedule = { days: 'Monday – Saturday', hours: '10:00 AM – 7:00 PM' }
assert.equal(displayHours(oldSchedule), '11:00 AM – 9:00 PM')
assert.equal(displayHours({ ...oldSchedule, closed: true }), 'Closed')
assert.equal(displayHours({ ...oldSchedule, hours: '12 PM – 3 PM' }), '12 PM – 3 PM')
