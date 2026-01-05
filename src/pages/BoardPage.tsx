import { useEffect, useState, useRef, useCallback } from 'react'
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
    return <div className="p-8">加载中...</div>
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="h-12 border-b flex items-center px-4 justify-between bg-white shrink-0">
        <button
          onClick={() => navigate('/')}
          className="text-gray-600 hover:text-gray-900"
        >
          ← 返回
        </button>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={handleRename}
              onKeyDown={(e) => e.key === 'Enter' && handleRename()}
              className="border rounded px-2 py-1 text-sm"
              autoFocus
            />
          ) : (
            <span
              className="font-medium cursor-pointer hover:text-blue-500"
              onClick={() => {
                setEditName(currentBoard.name)
                setIsEditing(true)
              }}
            >
              {currentBoard.name}
            </span>
          )}
        </div>
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
          >
            导出
          </button>
          {showExportMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowExportMenu(false)} />
              <div className="absolute right-0 top-full mt-1 bg-white rounded shadow-lg border z-20 py-1 min-w-[100px]">
                <button
                  onClick={() => handleExport('png')}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                >
                  导出 PNG
                </button>
                <button
                  onClick={() => handleExport('svg')}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                >
                  导出 SVG
                </button>
              </div>
            </>
          )}
        </div>
      </header>
      <main className="flex-1">
        <Canvas />
      </main>
    </div>
  )
}
