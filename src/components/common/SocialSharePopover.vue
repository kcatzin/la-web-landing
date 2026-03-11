<template>
    <BasePopover trigger="click">
        <template #reference>
            <BaseButton variant="primary" size="xs">
                <FontAwesomeIcon :icon="faShare" class="mr-1" />
                Compartir
            </BaseButton>
        </template>
        
        <template #content>
            <div class="w-full space-y-4">
                <BaseTitle size="sm" weight="bold" variant="primary" class="pb-3">
                    Compartir terreno
                </BaseTitle>
                
                <BaseText size="xs" variant="muted" class="pb-2">
                    Comparte este terreno con quien quieras
                </BaseText>
                
                <!-- Compartir nativo (móviles) -->
                <BaseButton
                    v-if="canShare"
                    variant="outline"
                    size="xs"
                    @click="handleNativeShare"
                    class="w-full"
                    :disabled="isSharing"
                >
                    <FontAwesomeIcon :icon="faMobileScreen" class="mr-2" />
                    Compartir
                </BaseButton>
                
                <!-- Redes sociales -->
                <div class="grid grid-cols-2 gap-2">
                    <BaseButton
                        v-for="social in socialNetworks"
                        :key="social.name"
                        variant="ghost"
                        size="xs"
                        @click="shareToSocial(social.platform, social.url)"
                        class="flex items-center gap-2 justify-start"
                    >
                        <FontAwesomeIcon :icon="social.icon" :class="social.color" />
                        {{ social.name }}
                    </BaseButton>
                </div>
                
                <!-- Copiar enlace -->
                <div class="grid pt-2">
                    <BaseText size="xs" variant="muted" class="mb-2">
                        O copia el enlace:
                    </BaseText>
                    <div class="grid grid-cols-[1fr_auto] gap-2">
                        <input
                            :value="shareData.url"
                            readonly
                            class="w-full px-2 py-1 text-xs border rounded bg-gray-50 text-gray-600"
                        ></input>
						
                        <BaseButton
                            variant="outline"
                            size="xs"
                            @click="copyLink"
                            :disabled="isSharing"
                        >
                            <FontAwesomeIcon :icon="faCopy" />
                        </BaseButton>
                    </div>
                </div>
            </div>
        </template>
    </BasePopover>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { 
    faShare, 
    faCopy, 
    faMobileScreen,
    faEnvelope
} from '@fortawesome/free-solid-svg-icons'
import { 
    faFacebook, 
    faTwitter, 
    faWhatsapp, 
    faTelegram, 
    faLinkedin 
} from '@fortawesome/free-brands-svg-icons'
import BasePopover from './BasePopover.vue'
import BaseButton from './BaseButton.vue'
import BaseTitle from './BaseTitle.vue'
import BaseText from './BaseText.vue'
import { useSocialShare } from '@/composables/useSocialShare'
import { showSuccess, showError } from '@/helpers/toastHelper'

interface Props {
    title: string
    description: string
    url: string
    image?: string
}

const props = defineProps<Props>()

const { generateShareUrls, shareToSocial, copyToClipboard, canShare, nativeShare, isSharing } = useSocialShare()

const shareData = computed(() => ({
    url: props.url,
    title: props.title,
    description: props.description,
    image: props.image
}))

const shareUrls = computed(() => generateShareUrls(shareData.value))

const socialNetworks = computed(() => [
    {
        name: 'Facebook',
        platform: 'facebook',
        url: shareUrls.value.facebook,
        icon: faFacebook,
        color: 'text-blue-600'
    },
    {
        name: 'Twitter',
        platform: 'twitter',
        url: shareUrls.value.twitter,
        icon: faTwitter,
        color: 'text-blue-400'
    },
    {
        name: 'WhatsApp',
        platform: 'whatsapp',
        url: shareUrls.value.whatsapp,
        icon: faWhatsapp,
        color: 'text-green-500'
    },
    {
        name: 'Telegram',
        platform: 'telegram',
        url: shareUrls.value.telegram,
        icon: faTelegram,
        color: 'text-blue-500'
    },
    {
        name: 'LinkedIn',
        platform: 'linkedin',
        url: shareUrls.value.linkedin,
        icon: faLinkedin,
        color: 'text-blue-700'
    },
    {
        name: 'Email',
        platform: 'email',
        url: shareUrls.value.email,
        icon: faEnvelope,
        color: 'text-gray-600'
    }
])

const handleNativeShare = async () => {
    isSharing.value = true
    
    const success = await nativeShare({
        title: props.title,
        text: props.description,
        url: props.url
    })
    
    if (success) {
        showSuccess('Contenido compartido exitosamente')
    }
    
    isSharing.value = false
}

const copyLink = async () => {
    isSharing.value = true
    
    const success = await copyToClipboard(props.url)
    
    if (success) {
        showSuccess('Enlace copiado al portapapeles')
    } else {
        showError('No se pudo copiar el enlace')
    }
    
    isSharing.value = false
}
</script>