import pg from 'pg'

const { Client } = pg
const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  console.error('DATABASE_URL is required')
  process.exit(1)
}

const client = new Client({ connectionString })

const addConstraint = async (name, statement) => {
  const { rowCount } = await client.query(
    'SELECT 1 FROM pg_constraint WHERE conname = $1',
    [name],
  )
  if (!rowCount) await client.query(statement)
}

try {
  await client.connect()
  await client.query('BEGIN')

  await client.query(`
    DO $$ BEGIN
      CREATE TYPE "enum_redirects_redirect_type" AS ENUM ('permanent', 'temporary');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    CREATE TABLE IF NOT EXISTS "content_people" (
      "id" serial PRIMARY KEY NOT NULL,
      "full_name" varchar NOT NULL,
      "slug" varchar NOT NULL,
      "professional_role" varchar NOT NULL,
      "qualifications" varchar,
      "biography" varchar,
      "profile_image_id" integer,
      "profile_page_enabled" boolean DEFAULT false NOT NULL,
      "active" boolean DEFAULT true NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "redirects" (
      "id" serial PRIMARY KEY NOT NULL,
      "from_path" varchar NOT NULL,
      "to_path" varchar NOT NULL,
      "redirect_type" "enum_redirects_redirect_type" DEFAULT 'permanent' NOT NULL,
      "active" boolean DEFAULT true NOT NULL,
      "reason" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    CREATE UNIQUE INDEX IF NOT EXISTS "content_people_slug_idx" ON "content_people" ("slug");
    CREATE INDEX IF NOT EXISTS "content_people_profile_image_idx" ON "content_people" ("profile_image_id");
    CREATE INDEX IF NOT EXISTS "content_people_active_idx" ON "content_people" ("active");
    CREATE INDEX IF NOT EXISTS "content_people_updated_at_idx" ON "content_people" ("updated_at");
    CREATE INDEX IF NOT EXISTS "content_people_created_at_idx" ON "content_people" ("created_at");
    CREATE UNIQUE INDEX IF NOT EXISTS "redirects_from_path_idx" ON "redirects" ("from_path");
    CREATE INDEX IF NOT EXISTS "redirects_active_idx" ON "redirects" ("active");
    CREATE INDEX IF NOT EXISTS "redirects_updated_at_idx" ON "redirects" ("updated_at");
    CREATE INDEX IF NOT EXISTS "redirects_created_at_idx" ON "redirects" ("created_at");

    ALTER TABLE "blog_posts"
      ADD COLUMN IF NOT EXISTS "editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "support_topics"
      ADD COLUMN IF NOT EXISTS "editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "pages"
      ADD COLUMN IF NOT EXISTS "editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "medical_kits"
      ADD COLUMN IF NOT EXISTS "editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "about_doctor"
      ADD COLUMN IF NOT EXISTS "editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "editorial_review_date" timestamp(3) with time zone;

    ALTER TABLE "_blog_posts_v"
      ADD COLUMN IF NOT EXISTS "version_editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "_support_topics_v"
      ADD COLUMN IF NOT EXISTS "version_editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "_pages_v"
      ADD COLUMN IF NOT EXISTS "version_editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_review_date" timestamp(3) with time zone;
    ALTER TABLE "_medical_kits_v"
      ADD COLUMN IF NOT EXISTS "version_editorial_author_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_reviewer_id" integer,
      ADD COLUMN IF NOT EXISTS "version_editorial_review_date" timestamp(3) with time zone;

    ALTER TABLE "seo_defaults"
      ADD COLUMN IF NOT EXISTS "homepage_canonical_u_r_l" varchar,
      ADD COLUMN IF NOT EXISTS "blog_listing_s_e_o_title" varchar,
      ADD COLUMN IF NOT EXISTS "blog_listing_s_e_o_description" varchar,
      ADD COLUMN IF NOT EXISTS "blog_listing_s_e_o_canonical_u_r_l" varchar,
      ADD COLUMN IF NOT EXISTS "blog_listing_s_e_o_share_image_id" integer,
      ADD COLUMN IF NOT EXISTS "blog_listing_s_e_o_no_index" boolean DEFAULT false,
      ADD COLUMN IF NOT EXISTS "medical_kits_listing_s_e_o_title" varchar,
      ADD COLUMN IF NOT EXISTS "medical_kits_listing_s_e_o_description" varchar,
      ADD COLUMN IF NOT EXISTS "medical_kits_listing_s_e_o_canonical_u_r_l" varchar,
      ADD COLUMN IF NOT EXISTS "medical_kits_listing_s_e_o_share_image_id" integer,
      ADD COLUMN IF NOT EXISTS "medical_kits_listing_s_e_o_no_index" boolean DEFAULT false;

    ALTER TABLE "payload_locked_documents_rels"
      ADD COLUMN IF NOT EXISTS "content_people_id" integer,
      ADD COLUMN IF NOT EXISTS "redirects_id" integer;
  `)

  const referenceTables = [
    ['blog_references', 'blog_posts'],
    ['support_references', 'support_topics'],
    ['page_references', 'pages'],
    ['kit_references', 'medical_kits'],
    ['about_references', 'about_doctor'],
    ['_blog_references_v', '_blog_posts_v'],
    ['_support_references_v', '_support_topics_v'],
    ['_page_references_v', '_pages_v'],
    ['_kit_references_v', '_medical_kits_v'],
  ]

  for (const [table, parent] of referenceTables) {
    const versioned = table.startsWith('_')
    await client.query(`
      CREATE TABLE IF NOT EXISTS "${table}" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" ${versioned ? 'serial' : 'varchar'} PRIMARY KEY NOT NULL,
        "source_title" varchar,
        "publisher" varchar,
        "source_u_r_l" varchar,
        "publication_date" timestamp(3) with time zone,
        "accessed_date" timestamp(3) with time zone${versioned ? ', "_uuid" varchar' : ''}
      )
    `)
    await addConstraint(
      `${table}_parent_id_fk`,
      `ALTER TABLE "${table}" ADD CONSTRAINT "${table}_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "${parent}"("id") ON DELETE cascade ON UPDATE no action`,
    )
    await client.query(`CREATE INDEX IF NOT EXISTS "${table}_order_idx" ON "${table}" ("_order")`)
    await client.query(`CREATE INDEX IF NOT EXISTS "${table}_parent_id_idx" ON "${table}" ("_parent_id")`)
  }

  const editorialParents = ['blog_posts', 'support_topics', 'pages', 'medical_kits', 'about_doctor']
  for (const table of editorialParents) {
    for (const role of ['author', 'reviewer']) {
      await addConstraint(
        `${table}_editorial_${role}_id_content_people_id_fk`,
        `ALTER TABLE "${table}" ADD CONSTRAINT "${table}_editorial_${role}_id_content_people_id_fk" FOREIGN KEY ("editorial_${role}_id") REFERENCES "content_people"("id") ON DELETE set null ON UPDATE no action`,
      )
      await client.query(`CREATE INDEX IF NOT EXISTS "${table}_editorial_${role}_idx" ON "${table}" ("editorial_${role}_id")`)
    }
  }

  const versionParents = ['_blog_posts_v', '_support_topics_v', '_pages_v', '_medical_kits_v']
  for (const table of versionParents) {
    for (const role of ['author', 'reviewer']) {
      await addConstraint(
        `${table}_version_editorial_${role}_id_content_people_id_fk`,
        `ALTER TABLE "${table}" ADD CONSTRAINT "${table}_version_editorial_${role}_id_content_people_id_fk" FOREIGN KEY ("version_editorial_${role}_id") REFERENCES "content_people"("id") ON DELETE set null ON UPDATE no action`,
      )
      await client.query(`CREATE INDEX IF NOT EXISTS "${table}_version_editorial_${role}_idx" ON "${table}" ("version_editorial_${role}_id")`)
    }
  }

  await addConstraint(
    'content_people_profile_image_id_media_id_fk',
    'ALTER TABLE "content_people" ADD CONSTRAINT "content_people_profile_image_id_media_id_fk" FOREIGN KEY ("profile_image_id") REFERENCES "media"("id") ON DELETE set null ON UPDATE no action',
  )
  await addConstraint(
    'seo_defaults_blog_listing_s_e_o_share_image_id_media_id_fk',
    'ALTER TABLE "seo_defaults" ADD CONSTRAINT "seo_defaults_blog_listing_s_e_o_share_image_id_media_id_fk" FOREIGN KEY ("blog_listing_s_e_o_share_image_id") REFERENCES "media"("id") ON DELETE set null ON UPDATE no action',
  )
  await addConstraint(
    'seo_defaults_medical_kits_listing_s_e_o_share_image_id_media_id_fk',
    'ALTER TABLE "seo_defaults" ADD CONSTRAINT "seo_defaults_medical_kits_listing_s_e_o_share_image_id_media_id_fk" FOREIGN KEY ("medical_kits_listing_s_e_o_share_image_id") REFERENCES "media"("id") ON DELETE set null ON UPDATE no action',
  )
  await addConstraint(
    'payload_locked_documents_rels_content_people_fk',
    'ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_content_people_fk" FOREIGN KEY ("content_people_id") REFERENCES "content_people"("id") ON DELETE cascade ON UPDATE no action',
  )
  await addConstraint(
    'payload_locked_documents_rels_redirects_fk',
    'ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "redirects"("id") ON DELETE cascade ON UPDATE no action',
  )

  await client.query(`
    CREATE INDEX IF NOT EXISTS "seo_defaults_blog_listing_s_e_o_share_image_idx" ON "seo_defaults" ("blog_listing_s_e_o_share_image_id");
    CREATE INDEX IF NOT EXISTS "seo_defaults_medical_kits_listing_s_e_o_share_image_idx" ON "seo_defaults" ("medical_kits_listing_s_e_o_share_image_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_content_people_id_idx" ON "payload_locked_documents_rels" ("content_people_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" ("redirects_id");
  `)

  await client.query('COMMIT')
  console.log('Editorial SEO fields, references, profiles, and redirects are ready.')
} catch (error) {
  await client.query('ROLLBACK').catch(() => undefined)
  console.error(error)
  process.exitCode = 1
} finally {
  await client.end().catch(() => undefined)
}
