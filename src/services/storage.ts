import Dexie, { type EntityTable } from 'dexie'
import type { Board } from '@/types'

/** IndexedDB 数据库 */
const db = new Dexie('MyboardDB') as Dexie & {
  boards: EntityTable<Board, 'id'>
}

db.version(1).stores({
  boards: 'id, name, updatedAt',
})

/** 存储服务 */
export const storage = {
  /** 创建白板 */
  async createBoard(name: string): Promise<Board> {
    const now = Date.now()
    const board: Board = {
      id: crypto.randomUUID(),
      name,
      createdAt: now,
      updatedAt: now,
      viewport: { x: 0, y: 0, zoom: 1 },
      nodes: [],
      edges: [],
    }
    await db.boards.add(board)
    return board
  },

  /** 获取白板 */
  async getBoard(id: string): Promise<Board | undefined> {
    return db.boards.get(id)
  },

  /** 更新白板 */
  async updateBoard(board: Board): Promise<void> {
    board.updatedAt = Date.now()
    await db.boards.put(board)
  },

  /** 删除白板 */
  async deleteBoard(id: string): Promise<void> {
    await db.boards.delete(id)
  },

  /** 获取所有白板 */
  async listBoards(): Promise<Board[]> {
    return db.boards.orderBy('updatedAt').reverse().toArray()
  },

  /** 更新缩略图 */
  async updateThumbnail(id: string, thumbnail: string): Promise<void> {
    await db.boards.update(id, { thumbnail, updatedAt: Date.now() })
  },
}

