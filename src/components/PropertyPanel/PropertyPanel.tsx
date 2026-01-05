import { memo } from 'react'
import type { Node, Edge } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

interface PropertyPanelProps {
  selectedNodes: Node<BoardNodeData>[]
  selectedEdges: Edge[]
  onNodeStyleChange: (nodeId: string, style: Partial<BoardNodeData['style']>) => void
  onEdgeStyleChange: (edgeId: string, style: Record<string, unknown>) => void
}

const COLORS = [
  { value: '#ffffff', label: '白色' },
  { value: '#f97316', label: '橙色' },
  { value: '#eab308', label: '黄色' },
  { value: '#22c55e', label: '绿色' },
  { value: '#3b82f6', label: '蓝色' },
  { value: '#8b5cf6', label: '紫色' },
  { value: '#ec4899', label: '粉色' },
  { value: '#e5e7eb', label: '灰色' },
  { value: '#1e293b', label: '深色' },
]

export const PropertyPanel = memo(({ selectedNodes, selectedEdges, onNodeStyleChange, onEdgeStyleChange }: PropertyPanelProps) => {
  const selectedNode = selectedNodes[0]
  const selectedEdge = selectedEdges[0]

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="absolute right-4 top-20 z-10 animate-fade-in">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-56">
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
            <span className="text-sm">选中元素以编辑</span>
          </div>
        </div>
      </div>
    )
  }

  if (selectedNode) {
    const nodeData = selectedNode.data as BoardNodeData
    const style = nodeData.style || {}

    return (
      <div className="absolute right-4 top-20 z-10 animate-fade-in">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 w-60 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-medium text-gray-900 text-sm">节点属性</h3>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">背景色</label>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    title={color.label}
                    className="w-6 h-6 rounded-md border-2 transition-transform hover:scale-110"
                    style={{ 
                      backgroundColor: color.value,
                      borderColor: style.backgroundColor === color.value ? '#3b82f6' : '#e5e7eb'
                    }}
                    onClick={() => onNodeStyleChange(selectedNode.id, { backgroundColor: color.value })}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">边框色</label>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    title={color.label}
                    className="w-6 h-6 rounded-md border-2 transition-transform hover:scale-110"
                    style={{ 
                      backgroundColor: color.value,
                      borderColor: style.borderColor === color.value ? '#3b82f6' : '#e5e7eb'
                    }}
                    onClick={() => onNodeStyleChange(selectedNode.id, { borderColor: color.value })}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">文字色</label>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    title={color.label}
                    className="w-6 h-6 rounded-md border-2 transition-transform hover:scale-110"
                    style={{ 
                      backgroundColor: color.value,
                      borderColor: style.textColor === color.value ? '#3b82f6' : '#e5e7eb'
                    }}
                    onClick={() => onNodeStyleChange(selectedNode.id, { textColor: color.value })}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">字号</label>
                <span className="text-xs text-gray-400">{style.fontSize || 14}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="32"
                value={style.fontSize || 14}
                onChange={(e) => onNodeStyleChange(selectedNode.id, { fontSize: Number(e.target.value) })}
                className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedEdge) {
    return (
      <div className="absolute right-4 top-20 z-10 animate-fade-in">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 w-60 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-medium text-gray-900 text-sm">连线属性</h3>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">线条颜色</label>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    title={color.label}
                    className="w-6 h-6 rounded-md border-2 border-gray-200 transition-transform hover:scale-110"
                    style={{ backgroundColor: color.value }}
                    onClick={() => onEdgeStyleChange(selectedEdge.id, { style: { stroke: color.value } })}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">线条类型</label>
              <select
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">箭头</label>
              <select
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
        </div>
      </div>
    )
  }

  return null
})

PropertyPanel.displayName = 'PropertyPanel'
