import { toPng, toSvg } from 'html-to-image'

/** 导出服务 */
export const exportService = {
  /** 导出为 PNG */
  async exportToPng(element: HTMLElement, filename: string): Promise<void> {
    const dataUrl = await toPng(element, { backgroundColor: '#ffffff' })
    downloadFile(dataUrl, `${filename}.png`)
  },

  /** 导出为 SVG */
  async exportToSvg(element: HTMLElement, filename: string): Promise<void> {
    const dataUrl = await toSvg(element, { backgroundColor: '#ffffff' })
    downloadFile(dataUrl, `${filename}.svg`)
  },

  /** 生成缩略图 */
  async generateThumbnail(element: HTMLElement): Promise<string> {
    return toPng(element, {
      backgroundColor: '#ffffff',
      width: 300,
      height: 200,
      style: { transform: 'scale(0.2)', transformOrigin: 'top left' },
    })
  },
}

function downloadFile(dataUrl: string, filename: string) {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}

