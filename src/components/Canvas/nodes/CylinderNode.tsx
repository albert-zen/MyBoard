import { memo, useState, useCallback, useRef, useEffect } from 'react'
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

// Implements: .ai-contracts/feature-node-text-edit/CONTRACT.md#R1
export const CylinderNode = memo(({ id, data, selected }: NodeProps) => {
  const nodeData = data as BoardNodeData
  const [isEditing, setIsEditing] = useState(false)
  const { setNodes } = useReactFlow()
  const textRef = useRef<HTMLDivElement>(null)

  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setIsEditing(true)
  }, [])

  useEffect(() => {
    if (isEditing && textRef.current) {
      textRef.current.focus()
      const range = document.createRange()
      range.selectNodeContents(textRef.current)
      const sel = window.getSelection()
      sel?.removeAllRanges()
      sel?.addRange(range)
    }
  }, [isEditing])

  const handleBlur = useCallback(() => {
    setIsEditing(false)
    const newLabel = textRef.current?.innerText || ''
    setNodes((nds) =>
      nds.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, label: newLabel } } : n
      )
    )
  }, [id, setNodes])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      textRef.current?.blur()
    }
    e.stopPropagation()
  }, [])

  const style = nodeData.style || {}
  const bgColor = style.backgroundColor || '#e2e8f0'
  const borderColor = style.borderColor || '#94a3b8'

  return (
    <div 
      className="relative min-w-[120px] transition-all" 
      style={{ 
        color: style.textColor || '#1e293b', 
        fontSize: style.fontSize || 14,
        filter: selected ? 'drop-shadow(0 0 0 2px #3b82f6) drop-shadow(0 4px 12px rgba(59,130,246,0.25))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
      }}
    >
      <Handle type="target" position={Position.Top} style={{ top: 8 }} className="!bg-gray-400 !border-white hover:!bg-blue-500" />
      <Handle type="target" position={Position.Left} style={{ top: '50%' }} className="!bg-gray-400 !border-white hover:!bg-blue-500" />
      {/* 圆柱体顶部椭圆 */}
      <svg width="100%" height="20" viewBox="0 0 120 20" preserveAspectRatio="none">
        <ellipse cx="60" cy="10" rx="60" ry="10" fill={bgColor} stroke={borderColor} strokeWidth="2" />
      </svg>
      {/* 圆柱体主体 */}
      <div
        className="flex items-center justify-center"
        style={{
          backgroundColor: bgColor,
          borderLeft: `2px solid ${borderColor}`,
          borderRight: `2px solid ${borderColor}`,
          minHeight: 50,
          marginTop: -1,
          padding: '8px 16px',
        }}
      >
        <div
          ref={textRef}
          contentEditable={isEditing}
          suppressContentEditableWarning
          onDoubleClick={handleDoubleClick}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="outline-none text-center whitespace-pre-wrap min-w-[20px] font-medium"
          style={{ cursor: isEditing ? 'text' : 'inherit' }}
        >
          {nodeData.label || '数据库'}
        </div>
      </div>
      {/* 圆柱体底部椭圆 */}
      <svg width="100%" height="20" viewBox="0 0 120 20" preserveAspectRatio="none" style={{ marginTop: -1 }}>
        <ellipse cx="60" cy="10" rx="60" ry="10" fill={bgColor} stroke={borderColor} strokeWidth="2" />
      </svg>
      <Handle type="source" position={Position.Bottom} style={{ bottom: 8 }} className="!bg-gray-400 !border-white hover:!bg-blue-500" />
      <Handle type="source" position={Position.Right} style={{ top: '50%' }} className="!bg-gray-400 !border-white hover:!bg-blue-500" />
    </div>
  )
})

CylinderNode.displayName = 'CylinderNode'
