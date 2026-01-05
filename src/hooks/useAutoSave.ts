import { useEffect, useRef } from 'react'
import type { Node, Edge } from '@xyflow/react'
import type { Board, Viewport } from '@/types'
import { storage } from '@/services'

const SAVE_DELAY = 2000

export function useAutoSave(
  board: Board | null,
  nodes: Node[],
  edges: Edge[],
  viewport: Viewport
) {
  const timeoutRef = useRef<number>()
  const lastSaveRef = useRef<string>('')

  useEffect(() => {
    if (!board) return

    const currentState = JSON.stringify({ nodes, edges, viewport })
    if (currentState === lastSaveRef.current) return

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = window.setTimeout(async () => {
      const updatedBoard: Board = {
        ...board,
        nodes,
        edges,
        viewport,
        updatedAt: Date.now(),
      }
      await storage.updateBoard(updatedBoard)
      lastSaveRef.current = currentState
    }, SAVE_DELAY)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [board, nodes, edges, viewport])
}

