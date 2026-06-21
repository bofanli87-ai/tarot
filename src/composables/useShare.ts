import { ref } from 'vue'
import html2canvas from 'html2canvas'

export function useShare() {
  const isCapturing = ref(false)
  const capturedImage = ref<string>('')
  const copySuccess = ref(false)

  async function captureElement(el: HTMLElement): Promise<string> {
    isCapturing.value = true
    try {
      const canvas = await html2canvas(el, {
        backgroundColor: '#0d0820',
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false
      })
      const dataUrl = canvas.toDataURL('image/png')
      capturedImage.value = dataUrl
      return dataUrl
    } finally {
      isCapturing.value = false
    }
  }

  function downloadImage(dataUrl: string, filename = 'tarot-reading.png') {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = filename
    a.click()
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      copySuccess.value = true
      setTimeout(() => { copySuccess.value = false }, 2000)
    } catch {
      // fallback
    }
  }

  return { isCapturing, capturedImage, copySuccess, captureElement, downloadImage, copyLink }
}
