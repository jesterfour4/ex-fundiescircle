const categories = [
  {
    title: 'Leaving high-control religion',
    items: [
      'Resources on recognizing high-control group dynamics',
      'Personal accounts and memoirs from people who have left',
      'Community forums for those in transition',
    ],
  },
  {
    title: 'Religious trauma',
    items: [
      'Information on Religious Trauma Syndrome (RTS)',
      'Reading on spiritual abuse and its lasting effects',
      'Podcasts and interviews with survivors',
    ],
  },
  {
    title: 'Family and boundaries',
    items: [
      'Resources on navigating family estrangement',
      'Guides on communicating across belief divides',
      'Support for parents who have left with children',
    ],
  },
  {
    title: 'Grounding and nervous system care',
    items: [
      'Somatic and body-based approaches to healing',
      'Breathwork and grounding practices',
      'Reading on trauma and the nervous system',
    ],
  },
  {
    title: 'Books and podcasts',
    items: [
      'Titles recommended by circle participants (coming soon)',
      'Podcast episodes on fundamentalism and recovery (coming soon)',
    ],
  },
  {
    title: 'Crisis support',
    items: [
      '988 Suicide and Crisis Lifeline (call or text 988 in the US)',
      'Crisis Text Line: text HOME to 741741',
      'The Trevor Project (LGBTQ+ youth): 1-866-488-7386',
    ],
  },
]

export default function Resources() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Resources</span>
          <h1>A starting place, not a final answer.</h1>
          <p>
            Resources listed here are for education and support. They are not a
            substitute for professional care.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '58ch' }}>
            This page is being built out. For now, categories are listed as
            placeholders. Specific links and titles will be added as the circle grows.
          </p>

          {categories.map(cat => (
            <div className="resource-category" key={cat.title}>
              <h3>{cat.title}</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.5rem' }}>
                {cat.items.map(item => (
                  <li key={item} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.97rem' }}>
                    <span style={{ color: 'var(--accent-light)', flexShrink: 0 }}>◦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
