import { create } from 'zustand'
import type { Board } from '@/types'
import { storage } from '@/services/storage'

interface FileState {
  /** 白板列表 */
  boards: Board[]
  /** 是否加载中 */
  loading: boolean

  /** 加载白板列表 */
  loadBoards: () => Promise<void>
  /** 创建白板 */
  createBoard: (name: string) => Promise<Board>
  /** 删除白板 */
  deleteBoard: (id: string) => Promise<void>
  /** 重命名白板 */
  renameBoard: (id: string, name: string) => Promise<void>
}

export const useFileStore = create<FileState>((set, get) => ({
  boards: [],
  loading: false,

  loadBoards: async () => {
    set({ loading: true })
    const boards = await storage.listBoards()
    set({ boards, loading: false })
  },

  createBoard: async (name) => {
    const board = await storage.createBoard(name)
    set({ boards: [board, ...get().boards] })
    return board
  },

  deleteBoard: async (id) => {
    await storage.deleteBoard(id)
    set({ boards: get().boards.filter((b) => b.id !== id) })
  },

  renameBoard: async (id, name) => {
    const board = await storage.getBoard(id)
    if (board) {
      board.name = name
      await storage.updateBoard(board)
      set({ boards: get().boards.map((b) => (b.id === id ? board : b)) })
    }
  },
}))

