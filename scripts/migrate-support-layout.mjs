import pg from 'pg'

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required')

const columns = ["overview_heading","assessment_heading","signs_heading","signs_note","steps_heading","activities_heading","activities_intro","home_heading","home_intro","care_heading","care_intro","care_list_heading","care_limitations","cta_heading","cta_text","whatsapp_label","call_label"]
const arrays = ["support_sign_cards","support_step_cards","support_activity_cards","support_home_tips"]
const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()

try {
  await client.query('BEGIN')
  for (const versioned of [false, true]) {
    const parent = versioned ? '_support_topics_v' : 'support_topics'
    const prefix = versioned ? 'version_' : ''
    await client.query(`ALTER TABLE "${parent}"
      ${columns.map((column) => `ADD COLUMN IF NOT EXISTS "${prefix}${column}" varchar`).join(', ')},
      ADD COLUMN IF NOT EXISTS "${prefix}home_image_id" integer REFERENCES "media"("id") ON DELETE SET NULL
    `)
    await client.query(`CREATE INDEX IF NOT EXISTS "${parent}_${prefix}home_image_idx" ON "${parent}" ("${prefix}home_image_id")`)

    for (const name of arrays) {
      const table = versioned ? `_${name}_v` : name
      await client.query(`CREATE TABLE IF NOT EXISTS "${table}" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "${parent}"("id") ON DELETE CASCADE,
        "id" ${versioned ? 'serial' : 'varchar'} PRIMARY KEY,
        "title" varchar,
        "description" varchar
        ${versioned ? ', "_uuid" varchar' : ''}
        ${name === 'support_activity_cards' ? ', "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL' : ''}
      )`)
      await client.query(`CREATE INDEX IF NOT EXISTS "${table}_parent_id_idx" ON "${table}" ("_parent_id")`)
      await client.query(`CREATE INDEX IF NOT EXISTS "${table}_order_idx" ON "${table}" ("_order")`)
      if (name === 'support_activity_cards') {
        await client.query(`CREATE INDEX IF NOT EXISTS "${table}_image_idx" ON "${table}" ("image_id")`)
      }
    }
  }
  await client.query('COMMIT')
  console.log('Support page CMS fields are ready.')
} catch (error) {
  await client.query('ROLLBACK')
  throw error
} finally {
  await client.end()
}
