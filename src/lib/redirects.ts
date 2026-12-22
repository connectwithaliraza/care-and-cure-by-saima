import type { CollectionAfterChangeHook } from 'payload'

function buildPath(basePath: string, slug: string) {
  const base = basePath === '/' ? '' : basePath.replace(/\/$/, '')
  return `${base}/${slug}`.replace(/\/+/g, '/')
}

export function createSlugRedirectHook(basePath: string): CollectionAfterChangeHook {
  return async ({ doc, previousDoc, operation, req }) => {
    if (operation !== 'update' || !previousDoc?.slug || !doc?.slug || previousDoc.slug === doc.slug) return doc

    const fromPath = buildPath(basePath, previousDoc.slug)
    const toPath = buildPath(basePath, doc.slug)
    if (fromPath === toPath) return doc

    const payload = req.payload
    const existing = await payload.find({
      collection: 'redirects',
      where: { fromPath: { equals: fromPath } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    const data = {
      fromPath,
      toPath,
      redirectType: 'permanent' as const,
      active: true,
      reason: `Automatically created after changing the slug from “${previousDoc.slug}” to “${doc.slug}”.`,
    }

    if (existing.docs[0]) {
      await payload.update({ collection: 'redirects', id: existing.docs[0].id, data, overrideAccess: true })
    } else {
      await payload.create({ collection: 'redirects', data, overrideAccess: true })
    }

    const earlierRedirects = await payload.find({
      collection: 'redirects',
      where: { and: [{ toPath: { equals: fromPath } }, { active: { equals: true } }] },
      limit: 100,
      depth: 0,
      overrideAccess: true,
    })
    await Promise.all(earlierRedirects.docs.map((item) => payload.update({
      collection: 'redirects',
      id: item.id,
      data: { toPath },
      overrideAccess: true,
    })))

    return doc
  }
}

export async function findActiveRedirect(payload: any, fromPath: string) {
  const result = await payload.find({
    collection: 'redirects',
    where: { and: [{ fromPath: { equals: fromPath } }, { active: { equals: true } }] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const item = result.docs[0]
  if (!item || item.toPath === fromPath) return null
  return item as { toPath: string; redirectType: 'permanent' | 'temporary' }
}
