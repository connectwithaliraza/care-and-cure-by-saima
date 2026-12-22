type Person = {
  fullName?: string | null
  professionalRole?: string | null
}

type Reference = {
  id?: string | null
  sourceTitle: string
  publisher: string
  sourceURL: string
  publicationDate?: string | null
  accessedDate?: string | null
}

export type EditorialData = {
  author?: number | Person | null
  reviewer?: number | Person | null
  reviewDate?: string | null
  references?: Reference[] | null
}

function getPerson(value: EditorialData['author']) {
  return value && typeof value === 'object' ? value : null
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-PK', { dateStyle: 'long' }).format(new Date(value))
}

export function getEditorialPersonName(value: EditorialData['author']) {
  return getPerson(value)?.fullName || undefined
}

export function EditorialTrust({ editorial }: { editorial?: EditorialData | null }) {
  if (!editorial) return null
  const author = getPerson(editorial.author)
  const reviewer = getPerson(editorial.reviewer)
  const hasTrustDetails = author || reviewer || editorial.reviewDate
  const references = editorial.references || []
  if (!hasTrustDetails && !references.length) return null

  return <section className="editorial-trust" aria-label="Editorial information">
    {hasTrustDetails ? <div className="editorial-byline">
      {author ? <p><span>Written by</span><strong>{author.fullName}</strong>{author.professionalRole ? <small>{author.professionalRole}</small> : null}</p> : null}
      {reviewer ? <p><span>Medically reviewed by</span><strong>{reviewer.fullName}</strong>{reviewer.professionalRole ? <small>{reviewer.professionalRole}</small> : null}</p> : null}
      {editorial.reviewDate ? <p><span>Last reviewed</span><strong>{formatDate(editorial.reviewDate)}</strong></p> : null}
    </div> : null}

    {references.length ? <div className="editorial-references">
      <h2>Sources and references</h2>
      <ol>{references.map((reference) => <li key={reference.id || reference.sourceURL}>
        <a href={reference.sourceURL} target="_blank" rel="noreferrer">{reference.sourceTitle}</a>
        <span>{reference.publisher}</span>
        {reference.publicationDate ? <small>Published {formatDate(reference.publicationDate)}</small> : null}
        {reference.accessedDate ? <small>Accessed {formatDate(reference.accessedDate)}</small> : null}
      </li>)}</ol>
    </div> : null}
  </section>
}
