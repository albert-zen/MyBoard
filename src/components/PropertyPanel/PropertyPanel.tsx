import { memo, useCallback } from 'react'
import type { Node, Edge } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

interface PropertyPanelProps {
  selectedNodes: Node<BoardNodeData>[]
  selectedEdges: Edge[]
  onNodeStyleChange: (nodeId: string, style: Partial<BoardNodeData['style']>) => void
  onEdgeStyleChange: (edgeId: string, style: Record<string, unknown>) => void
}

const COLORS = ['#ffffff', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#e5e7eb', '#374151']

export const PropertyPanel = memo(({ selectedNodes, selectedEdges, onNodeStyleChange, onEdgeStyleChange }: PropertyPanelProps) => {
  const selectedNode = selectedNodes[0]
  const selectedEdge = selectedEdges[0]

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="absolute right-4 top-20 bg-white rounded-lg shadow-lg p-4 w-48 z-10">
        <div className="text-gray-500 text-sm">选中元素以编辑属性</div>
      </div>
    )
  }

  if (selectedNode) {
    const nodeData = selectedNode.data as BoardNodeData
    const style = nodeData.style || {}

    return (
      <div className="absolute right-4 top-20 bg-white rounded-lg shadow-lg p-4 w-56 z-10">
        <h3 className="font-medium mb-3">节点属性</h3>
        
        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">背景色</label>
          <div className="flex flex-wrap gap-1">
            {COLORS.map((color) => (
              <button
                key={color}
                className="w-6 h-6 rounded border border-gray-300"
                style={{ backgroundColor: color }}
                onClick={() => onNodeStyleChange(selectedNode.id, { backgroundColor: color })}
              />
            ))}
          </div>
        </div>

        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">边框色</label>
          <div className="flex flex-wrap gap-1">
            {COLORS.map((color) => (
              <button
                key={color}
                className="w-6 h-6 rounded border border-gray-300"
                style={{ backgroundColor: color }}
                onClick={() => onNodeStyleChange(selectedNode.id, { borderColor: color })}
              />
            ))}
          </div>
        </div>

        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">文字色</label>
          <div className="flex flex-wrap gap-1">
            {COLORS.map((color) => (
              <button
                key={color}
                className="w-6 h-6 rounded border border-gray-300"
                style={{ backgroundColor: color }}
                onClick={() => onNodeStyleChange(selectedNode.id, { textColor: color })}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-600 block mb-1">字体大小</label>
          <input
            type="range"
            min="12"
            max="32"
            value={style.fontSize || 14}
            onChange={(e) => onNodeStyleChange(selectedNode.id, { fontSize: Number(e.target.value) })}
            className="w-full"
          />
        </div>
      </div>
    )
  }

  if (selectedEdge) {
    return (
      <div className="absolute right-4 top-20 bg-white rounded-lg shadow-lg p-4 w-56 z-10">
        <h3 className="font-medium mb-3">连线属性</h3>
        
        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">线条颜色</label>
          <div className="flex flex-wrap gap-1">
            {COLORS.map((color) => (
              <button
                key={color}
                className="w-6 h-6 rounded border border-gray-300"
                style={{ backgroundColor: color }}
                onClick={() => onEdgeStyleChange(selectedEdge.id, { style: { stroke: color } })}
              />
            ))}
          </div>
        </div>

        <div className="mb-3">
          <label className="text-sm text-gray-600 block mb-1">线条类型</label>
          <select
            className="w-full border rounded p-1"
            value={selectedEdge.type || 'smoothstep'}
            onChange={(e) => onEdgeStyleChange(selectedEdge.id, { type: e.target.value })}
          >
            <option value="straight">直线</option>
            <option value="step">折线</option>
            <option value="smoothstep">平滑折线</option>
            <option value="bezier">曲线</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-600 block mb-1">箭头</label>
          <select
            className="w-full border rounded p-1"
            value={selectedEdge.markerEnd ? 'arrow' : 'none'}
            onChange={(e) => onEdgeStyleChange(selectedEdge.id, { 
              markerEnd: e.target.value === 'arrow' ? { type: 'arrowclosed' } : undefined 
            })}
          >
            <option value="none">无</option>
            <option value="arrow">箭头</option>
          </select>
        </div>
      </div>
    )
  }

  return null
})

PropertyPanel.displayName = 'PropertyPanel'

