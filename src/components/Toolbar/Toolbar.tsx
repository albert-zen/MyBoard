import { memo } from 'react'
import type { BoardNodeType } from '@/types'

interface ToolbarProps {
  onAddNode: (type: BoardNodeType) => void
}

const tools = [
  { type: 'rectangle' as const, label: '矩形', icon: '▢' },
  { type: 'roundedRect' as const, label: '圆角矩形', icon: '▢' },
  { type: 'cylinder' as const, label: '数据库', icon: '⬭' },
  { type: 'text' as const, label: '文本', icon: 'T' },
]

export const Toolbar = memo(({ onAddNode }: ToolbarProps) => {
  return (
    <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg p-2 flex flex-col gap-1 z-10">
      {tools.map((tool) => (
        <button
          key={tool.type}
          onClick={() => onAddNode(tool.type)}
          className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-lg"
          title={tool.label}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  )
})

Toolbar.displayName = 'Toolbar'

