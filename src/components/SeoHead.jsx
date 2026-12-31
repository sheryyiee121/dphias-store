import { useEffect } from 'react'
import {
  SITE_URL,
  SITE_NAME,
  SEO_TITLE,
  SEO_DESCRIPTION,
  OG_IMAGE,
  PAGE_SEO,
  keywordsMetaContent,
} from '../seo/seoConfig'
import { blogPosts } from '../data/blogPosts'
import { faqs } from '../data/faqs'

function upsertMeta(attrName, key, content) {
  let el = document.querySelector(`meta[${attrName}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function SeoHead({ title: titleProp, description: descProp, path: pathProp } = {}) {
  useEffect(() => {
    const path = pathProp || window.location.pathname.replace(/\/$/, '') || '/'
    const page = PAGE_SEO[path]
    const articleSlugMatch = path.match(/^\/blog\/([^/?]+)$/)
    const articlePost = articleSlugMatch
      ? blogPosts.find((post) => post.slug === decodeURIComponent(articleSlugMatch[1]))
      : null
    const title = titleProp || articlePost?.metaTitle || page?.title || SEO_TITLE
    const description = descProp || articlePost?.metaDescription || page?.description || SEO_DESCRIPTION
    const canonicalPath =
      path === '/refund' || path === '/refund-policy' || path === '/refunds-policy' ? '/terms' : path
    const canonical = canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`
    const knownPath =
      path === '/' ||
      Boolean(page) ||
      path === '/blog' ||
      Boolean(articlePost)

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'keywords', keywordsMetaContent())
    upsertMeta(
      'name',
      'robots',
      knownPath
        ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        : 'noindex, follow',
    )
    upsertMeta('name', 'author', SITE_NAME)

    upsertMeta('property', 'og:type', articlePost ? 'article' : 'website')
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:image', OG_IMAGE)
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '800')
    upsertMeta('property', 'og:image:alt', title)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_GB')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', OG_IMAGE)
    upsertMeta('name', 'twitter:image:alt', title)

    upsertLink('canonical', canonical)

    const webpageUrl = canonical
    const organizationId = `${SITE_URL}/#organization`
    const breadcrumbNames = {
      '/pricing': 'Packages',
      '/setup': 'Setup guide',
      '/blog': 'Blog',
      '/faq': 'FAQs',
      '/contact': 'Contact',
      '/about': 'About',
      '/terms': 'Terms & Conditions',
      '/privacy': 'Privacy policy',
    }
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': organizationId,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description: SEO_DESCRIPTION,
          areaServed: { '@type': 'Country', name: 'United Kingdom' },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+44 7307 389955',
            email: 'luxetrade4@gmail.com',
            contactType: 'customer support',
            areaServed: 'GB',
            availableLanguage: 'English',
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description: SEO_DESCRIPTION,
          inLanguage: 'en-GB',
          publisher: { '@id': organizationId },
        },
        {
          '@type': 'WebPage',
          '@id': `${webpageUrl}#webpage`,
          name: title,
          description,
          url: webpageUrl,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          inLanguage: 'en-GB',
        },
        ...(path !== '/'
          ? [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  ...(articlePost
                    ? [{ '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` }]
                    : []),
                  {
                    '@type': 'ListItem',
                    position: articlePost ? 3 : 2,
                    name: articlePost ? articlePost.title : breadcrumbNames[path] || title,
                    item: webpageUrl,
                  },
                ],
              },
            ]
          : []),
        ...(path === '/pricing'
          ? [
              {
                '@type': 'Service',
                name: 'SofiaPro streaming subscription packages',
                serviceType: 'Streaming subscription',
                description,
                provider: { '@id': organizationId },
                areaServed: { '@type': 'Country', name: 'United Kingdom' },
                url: webpageUrl,
              },
            ]
          : []),
        ...(articlePost
          ? [
              {
                '@type': 'BlogPosting',
                '@id': `${webpageUrl}#article`,
                headline: articlePost.title,
                description: articlePost.desc,
                image: articlePost.img,
                datePublished: articlePost.date,
                author: { '@id': organizationId },
                publisher: { '@id': organizationId },
                mainEntityOfPage: { '@id': `${webpageUrl}#webpage` },
                url: webpageUrl,
                inLanguage: 'en-GB',
              },
              ...(articlePost.faqs?.length
                ? [
                    {
                      '@type': 'FAQPage',
                      mainEntity: articlePost.faqs.map((faq) => ({
                        '@type': 'Question',
                        name: faq.question,
                        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                      })),
                    },
                  ]
                : []),
            ]
          : []),
        ...(path === '/faq'
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: faqs.map((item) => ({
                  '@type': 'Question',
                  name: item.q,
                  acceptedAnswer: { '@type': 'Answer', text: item.a },
                })),
              },
            ]
          : []),
      ],
    }

    let script = document.getElementById('seo-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'seo-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)

    return () => {
      // keep meta on unmount for SPA; optional cleanup omitted so refresh/HMR keeps tags
    }
  }, [titleProp, descProp, pathProp])

  return null
}
