import { memo, useState, useCallback } from 'react'
import { NodeProps, useReactFlow } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

export const TextNode = memo(({ id, data, selected }: NodeProps) => {
  const nodeData = data as BoardNodeData
  const [isEditing, setIsEditing] = useState(false)
  const { setNodes } = useReactFlow()

  const handleDoubleClick = useCallback(() => {
    setIsEditing(true)
  }, [])

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      setIsEditing(false)
      const newLabel = e.target.innerText
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id ? { ...n, data: { ...n.data, label: newLabel } } : n
        )
      )
    },
    [id, setNodes]
  )

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      ;(e.target as HTMLElement).blur()
    }
  }, [])

  const style = nodeData.style || {}

  return (
    <div
      contentEditable={isEditing}
      suppressContentEditableWarning
      onDoubleClick={handleDoubleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className="outline-none whitespace-pre-wrap font-bold"
      style={{
        color: style.textColor || '#000000',
        fontSize: style.fontSize || 18,
        cursor: isEditing ? 'text' : 'inherit',
        padding: '4px 8px',
      }}
    >
      {nodeData.label || '文本'}
    </div>
  )
})

TextNode.displayName = 'TextNode'

