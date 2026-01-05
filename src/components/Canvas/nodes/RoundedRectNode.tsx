import { memo, useState, useCallback, useRef, useEffect } from 'react'
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

// Implements: .ai-contracts/feature-node-text-edit/CONTRACT.md#R1
export const RoundedRectNode = memo(({ id, data, selected }: NodeProps) => {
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

  return (
    <div
      className="min-w-[100px] min-h-[40px] flex items-center justify-center transition-shadow"
      style={{
        backgroundColor: style.backgroundColor || '#f97316',
        border: `${style.borderWidth || 0}px solid ${style.borderColor || '#ea580c'}`,
        color: style.textColor || '#ffffff',
        fontSize: style.fontSize || 14,
        padding: '10px 18px',
        borderRadius: 12,
        boxShadow: selected 
          ? '0 0 0 2px #3b82f6, 0 4px 12px rgba(59,130,246,0.25)' 
          : '0 2px 8px rgba(249,115,22,0.3)',
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-white/50 !border-white hover:!bg-white" />
      <Handle type="target" position={Position.Left} className="!bg-white/50 !border-white hover:!bg-white" />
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
        {nodeData.label || '圆角矩形'}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-white/50 !border-white hover:!bg-white" />
      <Handle type="source" position={Position.Right} className="!bg-white/50 !border-white hover:!bg-white" />
    </div>
  )
})

RoundedRectNode.displayName = 'RoundedRectNode'
