import { create } from 'zustand'
import type { Node, Edge } from '@xyflow/react'
import type { Board, BoardNodeData, Viewport } from '@/types'

interface BoardState {
  /** 当前白板 */
  currentBoard: Board | null
  /** 节点列表 */
  nodes: Node<BoardNodeData>[]
  /** 连线列表 */
  edges: Edge[]
  /** 视口 */
  viewport: Viewport

  /** 设置当前白板 */
  setBoard: (board: Board) => void
  /** 设置节点 */
  setNodes: (nodes: Node<BoardNodeData>[]) => void
  /** 设置连线 */
  setEdges: (edges: Edge[]) => void
  /** 设置视口 */
  setViewport: (viewport: Viewport) => void
  /** 添加节点 */
  addNode: (node: Node<BoardNodeData>) => void
  /** 删除节点 */
  deleteNode: (id: string) => void
  /** 更新节点 */
  updateNode: (id: string, data: Partial<BoardNodeData>) => void
  /** 清空状态 */
  reset: () => void
}

const initialState = {
  currentBoard: null,
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
}

export const useBoardStore = create<BoardState>((set) => ({
  ...initialState,

  setBoard: (board) =>
    set({
      currentBoard: board,
      nodes: board.nodes,
      edges: board.edges,
      viewport: board.viewport,
    }),

  setNodes: (nodes) => set({ nodes }),

  setEdges: (edges) => set({ edges }),

  setViewport: (viewport) => set({ viewport }),

  addNode: (node) => set((state) => ({ nodes: [...state.nodes, node] })),

  deleteNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
    })),

  updateNode: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    })),

  reset: () => set(initialState),
}))

