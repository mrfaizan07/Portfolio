import { Helmet } from 'react-helmet-async'

const SITE = {
  name: 'Mohd Faizan',
  owner: 'Mohd Faizan',
  url: 'https://mohd-faizan-phpq.onrender.com',
  image: 'https://mohd-faizan-phpq.onrender.com/profile.jpg',
  favicon: '/favicon.svg',
  twitterHandle: '@mrfaizan061',
  email: 'mailto:umohdfaizan@gmail.com',
  phone: '+918810743304',
  github: 'https://github.com/mrfaizan07',
  linkedin: 'https://www.linkedin.com/in/mohd-faizan-05a435309/',
  recursorUrl: 'https://recursor.in',
  bytesoftUrl: 'https://bytesoft.in',
  defaultDescription:
    'Mohd Faizan is the CEO of Recursor Technology (formerly ByteSoft) and a Full Stack MERN & AI/ML Software Developer based in Lucknow, India. Explore his portfolio, GitHub, LinkedIn, and software engineering work.',
  defaultKeywords:
    'Mohd Faizan, Mohd Faizan CEO, CEO of Recursor Technology, CEO of ByteSoft, Recursor Technology, ByteSoft, Mohd Faizan Software Developer, Mohd Faizan Portfolio, Mohd Faizan GitHub, Mohd Faizan LinkedIn, Full Stack Developer, MERN Stack Developer, AI ML Developer, Integral University, Lucknow',
}

const normalizePath = (path) => {
  if (!path || path === '/') return '/'
  return path.startsWith('/') ? path : `/${path}`
}

const SEO = ({
  title,
  description = SITE.defaultDescription,
  keywords = SITE.defaultKeywords,
  type = 'website',
  path = '/',
  image = SITE.image,
  schema = [],
  noindex = false,
  publishedTime,
  modifiedTime,
  articleSection,
  tags = [],
  isArticle = false,
  isBlogPost = false,
}) => {
  const pagePath = normalizePath(path)
  const canonicalUrl = `${SITE.url}${pagePath === '/' ? '' : pagePath}`
  const fullTitle = title.includes(SITE.owner) ? title : `${title} | ${SITE.owner}`

  const personId = `${SITE.url}/#person`
  const websiteId = `${SITE.url}/#website`
  const orgId = `${SITE.recursorUrl}/#organization`

  // 1. Unified Person Entity
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: SITE.owner,
    alternateName: ['Faizan Developer', 'MohdFaizan07', 'mrfaizan07'],
    url: SITE.url,
    mainEntityOfPage: SITE.url,
    image: {
      '@type': 'ImageObject',
      url: image,
      contentUrl: image,
      caption: 'Mohd Faizan - CEO of Recursor Technology and Software Developer',
    },
    jobTitle: 'CEO of Recursor Technology (formerly ByteSoft) & Full Stack Software Developer',
    description: SITE.defaultDescription,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'India',
    },
    worksFor: { '@id': orgId },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Integral University',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lucknow',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'India',
      },
    },
    knowsAbout: [
      'Software Development',
      'Full Stack Web Development',
      'MERN Stack',
      'React',
      'Node.js',
      'Python',
      'Machine Learning',
      'Artificial Intelligence',
      'REST APIs',
      'MongoDB',
    ],
    sameAs: [
      SITE.url,
      SITE.github,
      SITE.linkedin,
      SITE.recursorUrl,
      SITE.bytesoftUrl,
    ],
    nationality: {
      '@type': 'Country',
      name: 'India',
    },
  }

  // 2. Unified Organization Entity (Recursor Technology / formerly ByteSoft)
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: 'Recursor Technology',
    alternateName: 'ByteSoft',
    url: SITE.recursorUrl,
    description:
      'Recursor Technology (formerly ByteSoft) is a software engineering, full-stack web, and AI/ML solutions company led by CEO Mohd Faizan.',
    employee: {
      '@id': personId,
    },
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'India',
    },
    sameAs: [
      SITE.recursorUrl,
      SITE.bytesoftUrl,
      SITE.url,
      SITE.github,
      SITE.linkedin,
    ],
  }

  // 3. WebSite Entity
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE.name,
    alternateName: 'Mohd Faizan Portfolio',
    url: SITE.url,
    description: SITE.defaultDescription,
    inLanguage: 'en-IN',
    publisher: { '@id': personId },
    author: { '@id': personId },
    isAccessibleForFree: true,
  }

  // 4. ProfilePage Entity
  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: fullTitle,
    description: description,
    url: canonicalUrl,
    isPartOf: { '@id': websiteId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: image,
      contentUrl: image,
      caption: 'Mohd Faizan - CEO of Recursor Technology and Software Developer',
    },
    mainEntity: { '@id': personId },
  }

  // 5. BreadcrumbList
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE.url,
    },
  ]

  if (pagePath !== '/') {
    const pageName = title.replace(/\s*\|\s*.*/, '')
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: pageName,
      item: canonicalUrl,
    })
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  }

  // 6. FAQPage (Helps Google AI Overviews summarize About + Portfolio, LinkedIn & GitHub)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Who is Mohd Faizan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Mohd Faizan is the CEO of Recursor Technology (formerly ByteSoft) and a Full Stack MERN & AI/ML Software Developer based in Lucknow, India. He completed his BCA in 2026 with a 9.4 CGPA and is currently pursuing his MCA 1st Year at Integral University. Official links — Portfolio: ${SITE.url}, LinkedIn: ${SITE.linkedin}, GitHub: ${SITE.github}.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Who is the CEO of Recursor Technology and ByteSoft?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Mohd Faizan is the CEO of Recursor Technology (${SITE.recursorUrl}), formerly known as ByteSoft (${SITE.bytesoftUrl}).`,
        },
      },
      {
        '@type': 'Question',
        name: "Where can I find Mohd Faizan's portfolio, LinkedIn, and GitHub?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Mohd Faizan's official profiles are: Portfolio (${SITE.url}), LinkedIn (${SITE.linkedin}), and GitHub (${SITE.github}).`,
        },
      },
    ],
  }

  const articleSchema =
    isArticle || isBlogPost
      ? {
          '@context': 'https://schema.org',
          '@type': isBlogPost ? 'BlogPosting' : 'Article',
          headline: fullTitle,
          description: description,
          image: image,
          author: { '@id': personId },
          publisher: { '@id': personId },
          datePublished: publishedTime || new Date().toISOString(),
          dateModified: modifiedTime || new Date().toISOString(),
          articleSection: articleSection || 'Software Development',
          keywords: keywords,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          ...(tags.length > 0 && { about: tags.map((tag) => ({ '@type': 'Thing', name: tag })) }),
        }
      : null

  const allSchemas = [
    personSchema,
    organizationSchema,
    websiteSchema,
    profilePageSchema,
    breadcrumbSchema,
    faqSchema,
    ...(articleSchema ? [articleSchema] : []),
    ...schema,
  ]

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={SITE.owner} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />
      <meta
        name="googlebot"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />

      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hreflang="en-in" href={canonicalUrl} />
      <link rel="alternate" hreflang="x-default" href={canonicalUrl} />

      <meta property="og:type" content={isArticle ? 'article' : type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:alt" content="Mohd Faizan - CEO of Recursor Technology and Software Developer" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_IN" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {articleSection && <meta property="article:section" content={articleSection} />}
      {tags.map((tag, index) => (
        <meta key={index} property="article:tag" content={tag} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SITE.twitterHandle} />
      <meta name="twitter:creator" content={SITE.twitterHandle} />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content="Mohd Faizan - CEO of Recursor Technology and Software Developer" />

      {allSchemas.map((schemaItem, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schemaItem)}
        </script>
      ))}
    </Helmet>
  )
}

export default SEO
