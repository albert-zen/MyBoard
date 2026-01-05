import { memo, useState, useCallback } from 'react'
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react'
import type { BoardNodeData } from '@/types'

export const RoundedRectNode = memo(({ id, data, selected }: NodeProps) => {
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
      className="min-w-[100px] min-h-[40px] flex items-center justify-center rounded-lg"
      style={{
        backgroundColor: style.backgroundColor || '#f97316',
        border: `${style.borderWidth || 2}px solid ${style.borderColor || '#ea580c'}`,
        color: style.textColor || '#ffffff',
        fontSize: style.fontSize || 14,
        padding: '8px 16px',
        borderRadius: 12,
      }}
    >
      <Handle type="target" position={Position.Top} />
      <Handle type="target" position={Position.Left} />
      <div
        contentEditable={isEditing}
        suppressContentEditableWarning
        onDoubleClick={handleDoubleClick}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className="outline-none text-center whitespace-pre-wrap"
        style={{ cursor: isEditing ? 'text' : 'inherit' }}
      >
        {nodeData.label || '圆角矩形'}
      </div>
      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Right} />
    </div>
  )
})

RoundedRectNode.displayName = 'RoundedRectNode'

