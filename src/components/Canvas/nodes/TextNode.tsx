import { memo, useState, useCallback, useRef, useEffect } from 'react'
import { NodeProps, useReactFlow } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

// Implements: .ai-contracts/feature-node-text-edit/CONTRACT.md#R1
export const TextNode = memo(({ id, data, selected }: NodeProps) => {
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
      ref={textRef}
      contentEditable={isEditing}
      suppressContentEditableWarning
      onDoubleClick={handleDoubleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className="outline-none whitespace-pre-wrap font-bold min-w-[20px] transition-all"
      style={{
        color: style.textColor || '#1e293b',
        fontSize: style.fontSize || 20,
        cursor: isEditing ? 'text' : 'inherit',
        padding: '4px 8px',
        textShadow: selected ? '0 0 8px rgba(59,130,246,0.5)' : 'none',
      }}
    >
      {nodeData.label || '文本'}
    </div>
  )
})

TextNode.displayName = 'TextNode'
