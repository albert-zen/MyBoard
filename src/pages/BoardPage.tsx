import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Canvas } from '@/components/Canvas'
import { useBoardStore } from '@/stores'
import { storage } from '@/services'
import { toPng, toSvg } from 'html-to-image'

export function BoardPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentBoard, nodes, setBoard, reset } = useBoardStore()
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [showExportMenu, setShowExportMenu] = useState(false)

  useEffect(() => {
    if (!id) return

    storage.getBoard(id).then((board) => {
      if (board) {
        setBoard(board)
      } else {
        navigate('/')
      }
    })

    return () => reset()
  }, [id, setBoard, reset, navigate])

  const handleRename = async () => {
    if (!currentBoard || !editName.trim()) return
    const updatedBoard = { ...currentBoard, name: editName.trim() }
    await storage.updateBoard(updatedBoard)
    setBoard(updatedBoard)
    setIsEditing(false)
  }

  const handleExport = useCallback(async (format: 'png' | 'svg') => {
    if (nodes.length === 0) {
      alert('画布为空，无法导出')
      return
    }

    const flowElement = document.querySelector('.react-flow__viewport') as HTMLElement
    if (!flowElement) return

    try {
      const dataUrl = await (format === 'png' ? toPng : toSvg)(flowElement, {
        backgroundColor: '#ffffff',
      })

      const link = document.createElement('a')
      link.download = `${currentBoard?.name || 'board'}.${format}`
      link.href = dataUrl
      link.click()
    } catch (error) {
      console.error('导出失败:', error)
      alert('导出失败，请重试')
    }

    setShowExportMenu(false)
  }, [nodes, currentBoard])

  if (!currentBoard) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="h-14 border-b border-gray-200 flex items-center px-4 justify-between bg-white shrink-0 shadow-sm">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium">返回</span>
        </button>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={handleRename}
              onKeyDown={(e) => e.key === 'Enter' && handleRename()}
              className="px-3 py-1.5 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          ) : (
            <button
              onClick={() => {
                setEditName(currentBoard.name)
                setIsEditing(true)
              }}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-colors group"
            >
              <span className="font-medium text-gray-900">{currentBoard.name}</span>
              <svg className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            导出
          </button>
          {showExportMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowExportMenu(false)} />
              <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-gray-200 z-20 py-1 min-w-[140px] animate-fade-in">
                <button
                  onClick={() => handleExport('png')}
                  className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                >
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  导出 PNG
                </button>
                <button
                  onClick={() => handleExport('svg')}
                  className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                >
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  导出 SVG
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Canvas */}
      <main className="flex-1 relative">
        <Canvas />
      </main>
    </div>
  )
}
