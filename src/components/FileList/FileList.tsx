import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFileStore } from '@/stores'

export function FileList() {
  const navigate = useNavigate()
  const { boards, loading, loadBoards, createBoard, deleteBoard } = useFileStore()

  useEffect(() => {
    loadBoards()
  }, [loadBoards])

  const handleCreate = async () => {
    const board = await createBoard('未命名白板')
    navigate(`/board/${board.id}`)
  }

  if (loading) {
    return <div className="p-8">加载中...</div>
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">我的白板</h1>
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          新建白板
        </button>
      </div>

      {boards.length === 0 ? (
        <div className="text-gray-500 text-center py-12">
          暂无白板，点击上方按钮创建
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {boards.map((board) => (
            <div
              key={board.id}
              className="border rounded-lg p-4 hover:shadow-lg cursor-pointer transition-shadow"
              onClick={() => navigate(`/board/${board.id}`)}
            >
              <div className="aspect-video bg-gray-100 rounded mb-2 overflow-hidden">
                {board.thumbnail ? (
                  <img src={board.thumbnail} alt={board.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    空白板
                  </div>
                )}
              </div>
              <div className="font-medium truncate">{board.name}</div>
              <div className="text-sm text-gray-500">
                {new Date(board.updatedAt).toLocaleString()}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  if (confirm('确定删除此白板？')) {
                    deleteBoard(board.id)
                  }
                }}
                className="mt-2 text-red-500 text-sm hover:underline"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

