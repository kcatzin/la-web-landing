// /src/composables/useMeta.ts
interface MetaOptions {
    title?: string
    description?: string
    keywords?: string
    ogTitle?: string
    ogDescription?: string
    ogImage?: string
    ogUrl?: string
    ogType?: string
    ogSiteName?: string
    twitterCard?: string
    twitterTitle?: string
    twitterDescription?: string
    twitterImage?: string
}

export function useMeta(options: MetaOptions) {
    // Title
    if (options.title) {
        document.title = options.title
        updateMetaTag('property', 'og:title', options.ogTitle || options.title)
        updateMetaTag('name', 'twitter:title', options.twitterTitle || options.title)
    }
    
    // Description
    if (options.description) {
        updateMetaTag('name', 'description', options.description)
        updateMetaTag('property', 'og:description', options.ogDescription || options.description)
        updateMetaTag('name', 'twitter:description', options.twitterDescription || options.description)
    }
    
    // Keywords
    if (options.keywords) {
        updateMetaTag('name', 'keywords', options.keywords)
    }
    
    // Open Graph
    if (options.ogImage) {
        updateMetaTag('property', 'og:image', options.ogImage)
        updateMetaTag('name', 'twitter:image', options.twitterImage || options.ogImage)
    }
    
    if (options.ogUrl) {
        updateMetaTag('property', 'og:url', options.ogUrl)
    }
    
    if (options.ogType) {
        updateMetaTag('property', 'og:type', options.ogType)
    }
    
    if (options.ogSiteName) {
        updateMetaTag('property', 'og:site_name', options.ogSiteName)
    }
    
    // Twitter
    if (options.twitterCard) {
        updateMetaTag('name', 'twitter:card', options.twitterCard)
    }
}

function updateMetaTag(attribute: string, name: string, content: string) {
    let element = document.querySelector(`meta[${attribute}="${name}"]`)
    
    if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, name)
        document.getElementsByTagName('head')[0].appendChild(element)
    }
    
    element.setAttribute('content', content)
}