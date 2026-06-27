import { ref } from 'vue'
import html2canvas from 'html2canvas'
import type { SharePayload } from '../utils/shareUrl'
import { encodeShareUrl } from '../utils/shareUrl'

export function useShare() {
  const isCapturing = ref(false)
  const capturedImage = ref<string>('')
  const copySuccess = ref(false)
  const captureError = ref('')

  async function captureElement(el: HTMLElement): Promise<string> {
    isCapturing.value = true
    captureError.value = ''
    capturedImage.value = ''
    try {
      const canvas = await html2canvas(el, {
        backgroundColor: '#0d0820',
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        // Ignore elements that break html2canvas (canvas, backdrop-filter)
        ignoreElements: (element) => {
          return element.tagName === 'CANVAS' ||
            element.classList.contains('star-canvas')
        }
      })
      const dataUrl = canvas.toDataURL('image/png')
      capturedImage.value = dataUrl
      return dataUrl
    } catch (e) {
      captureError.value = '截图生成失败，请直接使用复制链接'
      return ''
    } finally {
      isCapturing.value = false
    }
  }

  function downloadImage(dataUrl: string, filename = 'tarot-reading.png') {
    if (!dataUrl) return
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = filename
    a.style.display = 'none'
    document.body.appendChild(a)
    a.click()
    // Clean up after a tick
    setTimeout(() => document.body.removeChild(a), 100)
  }

  async function copyLink(payload?: SharePayload) {
    const url = payload ? encodeShareUrl(payload) : window.location.href
    // Modern clipboard API (HTTPS / localhost)
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url)
        copySuccess.value = true
        setTimeout(() => { copySuccess.value = false }, 2500)
        return
      } catch {
        // fall through to legacy method
      }
    }
    // Legacy fallback (works on HTTP too)
    try {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0'
      document.body.appendChild(textarea)
      textarea.focus()
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      copySuccess.value = true
      setTimeout(() => { copySuccess.value = false }, 2500)
    } catch {
      copySuccess.value = false
    }
  }

  return {
    isCapturing, capturedImage, copySuccess, captureError,
    captureElement, downloadImage, copyLink
  }
}
