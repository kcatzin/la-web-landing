import { computed, ref } from 'vue'

export function useSocialShare() {
    const isSharing = ref(false)

    const generateShareUrls = (data: {
        url: string
        title: string
        description: string
        image?: string
    }) => {
        const encodedUrl = encodeURIComponent(data.url)
        const encodedTitle = encodeURIComponent(data.title)
        const encodedDescription = encodeURIComponent(data.description)
        //const encodedImage = data.image ? encodeURIComponent(data.image) : ''

        return {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
            twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, // &via=Landora
            whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
            telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
            email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`,
            copy: data.url
        }
    }

    const shareToSocial = (platform: string, url: string) => {
        if (platform === 'copy') {
            copyToClipboard(url)
            return
        }

        // Abrir en nueva ventana
        const width = 600
        const height = 400
        const left = (window.screen.width / 2) - (width / 2)
        const top = (window.screen.height / 2) - (height / 2)

        window.open(
            url,
            'share',
            `width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes`
        )
    }

    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text)
            // Aquí puedes mostrar un toast de éxito
            return true
        } catch (err) {
            // Fallback para navegadores que no soportan clipboard API
            const textArea = document.createElement('textarea')
            textArea.value = text
            document.body.appendChild(textArea)
            textArea.focus()
            textArea.select()
            
            try {
                document.execCommand('copy')
                return true
            } catch (fallbackErr) {
                console.error('Error al copiar:', fallbackErr)
                return false
            } finally {
                document.body.removeChild(textArea)
            }
        }
    }

    const canShare = computed(() => 'share' in navigator)

    const nativeShare = async (data: {
        title: string
        text: string
        url: string
    }) => {
        if (canShare.value) {
            try {
                await navigator.share(data)
                return true
            } catch (err) {
                return false
            }
        }
        return false
    }

    return {
        generateShareUrls,
        shareToSocial,
        copyToClipboard,
        canShare,
        nativeShare,
        isSharing
    }
}