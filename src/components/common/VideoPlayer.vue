<template>
	<div class="video-player-container">
		<div
			v-if="!isLoaded"
			class="video-placeholder"
			:class="{ loading: loading }"
			@click="loadVideo"
		>
			<div class="play-button-overlay">
				<button class="play-button" :disabled="loading" aria-label="Reproducir video">
					<FontAwesomeIcon v-if="!loading" :icon="faPlay" class="play-icon" />
					<FontAwesomeIcon v-else :icon="faSpinner" class="loading-icon" spin />
				</button>
			</div>
			<div v-if="poster" class="poster-image">
				<img :src="poster" :alt="title || 'Video thumbnail'" />
			</div>
			<div v-else class="default-poster">
				<!-- <FontAwesomeIcon :icon="faVideo" class="video-icon" />
				<p v-if="title" class="video-title">{{ title }}</p> -->
			</div>
		</div>

		<video
			v-show="isLoaded"
			ref="videoElement"
			:poster="poster"
			:class="videoClasses"
			:controls="controls"
			:autoplay="autoplay"
			:muted="muted"
			:loop="loop"
			:preload="preload"
			playsinline
			@loadstart="onLoadStart"
			@loadeddata="onLoadedData"
			@canplay="onCanPlay"
			@error="onError"
			@play="onPlay"
			@pause="onPause"
			@ended="onEnded"
		>
			<source :src="src" :type="getVideoType(src)" />
			Tu navegador no soporta el elemento video.
		</video>

		<div v-if="showError" class="error-message">
			<FontAwesomeIcon :icon="faExclamationTriangle" />
			<span>Error al cargar el video</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faPlay, faSpinner, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons'

interface Props {
	src: string
	title?: string
	poster?: string
	width?: string | number
	height?: string | number
	controls?: boolean
	autoplay?: boolean
	muted?: boolean
	loop?: boolean
	preload?: 'none' | 'metadata' | 'auto'
	lazy?: boolean
	rounded?: boolean
	shadow?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	controls: true,
	autoplay: false,
	muted: false,
	loop: false,
	preload: 'metadata',
	lazy: true,
	rounded: true,
	shadow: true,
})

const emit = defineEmits<{
	loadStart: []
	loadedData: []
	play: []
	pause: []
	ended: []
	error: [error: Event]
}>()

const videoElement = ref<HTMLVideoElement>()
const isLoaded = ref(!props.lazy)
const loading = ref(false)
const showError = ref(false)
// Tracks whether the user clicked play but the video hasn't started yet due to loading state.
const pendingPlay = ref(false)

const videoClasses = computed(() => [
	'video-element',
	{
		'rounded-lg': props.rounded,
		'shadow-lg': props.shadow,
	},
])

const getVideoType = (url: string): string => {
	const extension = url.split('.').pop()?.toLowerCase()
	switch (extension) {
		case 'mp4':
			return 'video/mp4'
		case 'webm':
			return 'video/webm'
		case 'ogg':
			return 'video/ogg'
		default:
			return 'video/mp4'
	}
}

const loadVideo = () => {
	if (isLoaded.value || loading.value) return

	loading.value = true
	showError.value = false
	isLoaded.value = true
	pendingPlay.value = true

	// Intentar reproducir inmediatamente después de montar el <video>
	nextTick(() => {
		tryPlay()
	})
}

// Helper para intentar reproducir con manejo de promesa
const tryPlay = async () => {
	if (!videoElement.value) return
	try {
		await videoElement.value.play()
		pendingPlay.value = false
	} catch (error) {
		console.error('Video autoplay failed:', error)
		showError.value = true
		emit('error', error instanceof Event ? error : new Event('error'))
	}
}

const onLoadStart = () => {
	loading.value = true
	emit('loadStart')
}

const onLoadedData = () => {
	loading.value = false
	emit('loadedData')
	// Si el usuario hizo click, intenta reproducir
	if (pendingPlay.value) {
		tryPlay()
	}
}

const onCanPlay = () => {
	if (pendingPlay.value) {
		tryPlay()
	}
}

const onError = (event: Event) => {
	loading.value = false
	showError.value = true
	emit('error', event)
}

const onPlay = () => {
	emit('play')
}

const onPause = () => {
	emit('pause')
}

const onEnded = () => {
	emit('ended')
}

// Auto-load si no es lazy
watch(
	() => props.lazy,
	(newVal) => {
		if (!newVal && !isLoaded.value) {
			loadVideo()
		}
	},
	{ immediate: true }
)
</script>

<style scoped>
.video-player-container {
	position: relative;
	display: inline-block;
	width: 100%;
	max-width: 100%;
}

.video-element {
	width: 100%;
	height: auto;
	display: block;
}

.video-placeholder {
	position: relative;
	width: 100%;
	min-height: 400px;
	background: linear-gradient(
		135deg,
		var(--color-landora-primary) 0%,
		var(--color-landora-secondary) 100%
	);
	border-radius: 8px;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	overflow: hidden;
	transition: transform 0.2s ease;
}

.video-placeholder:hover {
	transform: scale(1.02);
}

.video-placeholder.loading {
	cursor: default;
}

.video-placeholder.loading:hover {
	transform: none;
}

.poster-image {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	z-index: 1;
}

.poster-image img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	border-radius: 8px;
}

.default-poster {
	text-align: center;
	color: white;
	z-index: 1;
}

.video-icon {
	font-size: 3rem;
	margin-bottom: 1rem;
	opacity: 0.8;
}

.video-title {
	font-size: 1.125rem;
	font-weight: 500;
	margin: 0;
	opacity: 0.9;
}

.play-button-overlay {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 2;
}

.play-button {
	width: 80px;
	height: 80px;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.95);
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	transition: all 0.3s ease;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.play-button:hover:not(:disabled) {
	background: rgba(255, 255, 255, 1);
	transform: scale(1.1);
	box-shadow: 0 6px 25px rgba(0, 0, 0, 0.3);
}

.play-button:disabled {
	cursor: default;
	opacity: 0.7;
}

.play-icon {
	font-size: 1.5rem;
	color: #667eea;
	margin-left: 4px; /* Pequeño ajuste visual para centrar */
}

.loading-icon {
	font-size: 1.5rem;
	color: #667eea;
}

.error-message {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	display: flex;
	align-items: center;
	gap: 8px;
	color: #ef4444;
	background: rgba(255, 255, 255, 0.95);
	padding: 12px 16px;
	border-radius: 8px;
	font-weight: 500;
	z-index: 3;
}

.rounded-lg {
	border-radius: 8px;
}

.shadow-lg {
	box-shadow:
		0 10px 25px -3px rgba(0, 0, 0, 0.1),
		0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* Responsive */
@media (max-width: 640px) {
	.play-button {
		width: 60px;
		height: 60px;
	}

	.play-icon,
	.loading-icon {
		font-size: 1.25rem;
	}

	.video-icon {
		font-size: 2rem;
	}
}
</style>
