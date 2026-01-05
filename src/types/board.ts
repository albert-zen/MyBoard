import type { Node, Edge } from '@xyflow/react'

/** 视口状态 */
export interface Viewport {
  x: number
  y: number
  zoom: number
}

/** 节点类型 */
export type BoardNodeType = 'rectangle' | 'roundedRect' | 'cylinder' | 'text'

/** 节点样式 */
export interface NodeStyle {
  backgroundColor?: string
  borderColor?: string
  borderWidth?: number
  fontSize?: number
  textColor?: string
}

/** 节点数据 */
export interface BoardNodeData {
  label: string
  style?: NodeStyle
}

/** 连线类型 */
export type BoardEdgeType = 'straight' | 'step' | 'smoothstep' | 'bezier'

/** 连线样式 */
export interface EdgeStyle {
  stroke?: string
  strokeWidth?: number
}

/** 白板数据 */
export interface Board {
  id: string
  name: string
  thumbnail?: string
  createdAt: number
  updatedAt: number
  viewport: Viewport
  nodes: Node<BoardNodeData>[]
  edges: Edge[]
}

