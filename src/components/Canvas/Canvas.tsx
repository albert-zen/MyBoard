import { useCallback, useRef, useEffect, useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type NodeTypes,
  MarkerType,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useBoardStore } from '@/stores'
import { useHistory, useAutoSave } from '@/hooks'
import { Toolbar } from '@/components/Toolbar'
import { PropertyPanel } from '@/components/PropertyPanel'
import { RectangleNode, RoundedRectNode, CylinderNode, TextNode } from './nodes'
import type { BoardNodeType, BoardNodeData } from '@/types'

const nodeTypes: NodeTypes = {
  rectangle: RectangleNode,
  roundedRect: RoundedRectNode,
  cylinder: CylinderNode,
  text: TextNode,
}

function CanvasInner() {
  const {
    currentBoard,
    nodes,
    edges,
    viewport,
    setNodes,
    setEdges,
    setViewport,
  } = useBoardStore()

  const { pushState, undo, redo } = useHistory()
  const { screenToFlowPosition } = useReactFlow()
  const containerRef = useRef<HTMLDivElement>(null)

  // 自动保存
  useAutoSave(currentBoard, nodes, edges, viewport)

  // 节点变化处理
  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      const hasPositionChange = changes.some(
        (c) => c.type === 'position' && c.dragging === false
      )
      if (hasPositionChange) {
        pushState(nodes, edges)
      }
      setNodes(applyNodeChanges(changes, nodes) as Node<BoardNodeData>[])
    },
    [nodes, edges, setNodes, pushState]
  )

  // 连线变化处理
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      const hasRemove = changes.some((c) => c.type === 'remove')
      if (hasRemove) {
        pushState(nodes, edges)
      }
      setEdges(applyEdgeChanges(changes, edges))
    },
    [nodes, edges, setEdges, pushState]
  )

  // 创建连线
  const onConnect: OnConnect = useCallback(
    (connection) => {
      pushState(nodes, edges)
      setEdges(
        addEdge(
          {
            ...connection,
            type: 'smoothstep',
            markerEnd: { type: MarkerType.ArrowClosed },
          },
          edges
        )
      )
    },
    [nodes, edges, setEdges, pushState]
  )

  // 添加节点
  const handleAddNode = useCallback(
    (type: BoardNodeType) => {
      pushState(nodes, edges)
      const position = screenToFlowPosition({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      })
      const newNode: Node<BoardNodeData> = {
        id: crypto.randomUUID(),
        type,
        position,
        data: { label: getDefaultLabel(type) },
      }
      setNodes([...nodes, newNode])
    },
    [nodes, edges, setNodes, pushState, screenToFlowPosition]
  )

  // 节点样式变更
  const handleNodeStyleChange = useCallback(
    (nodeId: string, style: Partial<BoardNodeData['style']>) => {
      pushState(nodes, edges)
      setNodes(
        nodes.map((n) =>
          n.id === nodeId
            ? { ...n, data: { ...n.data, style: { ...n.data.style, ...style } } }
            : n
        ) as Node<BoardNodeData>[]
      )
    },
    [nodes, edges, setNodes, pushState]
  )

  // 连线样式变更
  const handleEdgeStyleChange = useCallback(
    (edgeId: string, updates: Record<string, unknown>) => {
      pushState(nodes, edges)
      setEdges(edges.map((e) => (e.id === edgeId ? { ...e, ...updates } : e)))
    },
    [nodes, edges, setEdges, pushState]
  )

  // 选中的元素
  const selectedNodes = useMemo(
    () => nodes.filter((n) => n.selected),
    [nodes]
  )
  const selectedEdges = useMemo(
    () => edges.filter((e) => e.selected),
    [edges]
  )

  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }
      if ((e.target as HTMLElement).contentEditable === 'true') {
        return
      }

      // Delete: 删除选中元素
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodes.length > 0 || selectedEdges.length > 0) {
          pushState(nodes, edges)
          const selectedNodeIds = new Set(selectedNodes.map((n) => n.id))
          const selectedEdgeIds = new Set(selectedEdges.map((e) => e.id))
          setNodes(nodes.filter((n) => !selectedNodeIds.has(n.id)) as Node<BoardNodeData>[])
          setEdges(
            edges.filter(
              (e) =>
                !selectedEdgeIds.has(e.id) &&
                !selectedNodeIds.has(e.source) &&
                !selectedNodeIds.has(e.target)
            )
          )
        }
      }

      // Ctrl+Z: 撤销
      if (e.ctrlKey && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        const prev = undo(nodes, edges)
        if (prev) {
          setNodes(prev.nodes as Node<BoardNodeData>[])
          setEdges(prev.edges)
        }
      }

      // Ctrl+Y / Ctrl+Shift+Z: 重做
      if ((e.ctrlKey && e.key === 'y') || (e.ctrlKey && e.shiftKey && e.key === 'z')) {
        e.preventDefault()
        const next = redo(nodes, edges)
        if (next) {
          setNodes(next.nodes as Node<BoardNodeData>[])
          setEdges(next.edges)
        }
      }

      // Ctrl+C: 复制
      if (e.ctrlKey && e.key === 'c') {
        if (selectedNodes.length > 0) {
          localStorage.setItem('myboard-clipboard', JSON.stringify(selectedNodes))
        }
      }

      // Ctrl+V: 粘贴
      if (e.ctrlKey && e.key === 'v') {
        const clipboard = localStorage.getItem('myboard-clipboard')
        if (clipboard) {
          pushState(nodes, edges)
          const copiedNodes = JSON.parse(clipboard) as Node<BoardNodeData>[]
          const newNodes = copiedNodes.map((n) => ({
            ...n,
            id: crypto.randomUUID(),
            position: { x: n.position.x + 20, y: n.position.y + 20 },
            selected: false,
          }))
          setNodes([...nodes, ...newNodes] as Node<BoardNodeData>[])
        }
      }

      // Ctrl+A: 全选
      if (e.ctrlKey && e.key === 'a') {
        e.preventDefault()
        setNodes(nodes.map((n) => ({ ...n, selected: true })) as Node<BoardNodeData>[])
        setEdges(edges.map((e) => ({ ...e, selected: true })))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nodes, edges, selectedNodes, selectedEdges, setNodes, setEdges, pushState, undo, redo])

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onViewportChange={setViewport}
        nodeTypes={nodeTypes}
        defaultViewport={viewport}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        deleteKeyCode={null}
        selectionKeyCode="Shift"
        multiSelectionKeyCode="Control"
      >
        <Background gap={15} />
        <Controls />
        <MiniMap />
      </ReactFlow>
      <Toolbar onAddNode={handleAddNode} />
      <PropertyPanel
        selectedNodes={selectedNodes}
        selectedEdges={selectedEdges}
        onNodeStyleChange={handleNodeStyleChange}
        onEdgeStyleChange={handleEdgeStyleChange}
      />
    </div>
  )
}

export function Canvas() {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  )
}

function getDefaultLabel(type: BoardNodeType): string {
  switch (type) {
    case 'rectangle':
      return '矩形'
    case 'roundedRect':
      return '圆角矩形'
    case 'cylinder':
      return '数据库'
    case 'text':
      return '文本'
  }
}
