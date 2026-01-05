import { memo, useState } from 'react'
import type { BoardNodeType } from '@/types'

interface ToolbarProps {
  onAddNode: (type: BoardNodeType) => void
}

const tools = [
  { 
    type: 'rectangle' as const, 
    label: '矩形', 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="1" strokeWidth="2" />
      </svg>
    )
  },
  { 
    type: 'roundedRect' as const, 
    label: '圆角矩形', 
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="4" />
      </svg>
    )
  },
  { 
    type: 'cylinder' as const, 
    label: '数据库', 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <ellipse cx="12" cy="6" rx="8" ry="3" strokeWidth="2" />
        <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" strokeWidth="2" />
      </svg>
    )
  },
  { 
    type: 'text' as const, 
    label: '文本', 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
      </svg>
    )
  },
]

export const Toolbar = memo(({ onAddNode }: ToolbarProps) => {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null)

  return (
    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-1.5 flex flex-col gap-1">
        {tools.map((tool) => (
          <div key={tool.type} className="relative">
            <button
              onClick={() => onAddNode(tool.type)}
              onMouseEnter={() => setHoveredTool(tool.type)}
              onMouseLeave={() => setHoveredTool(null)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              {tool.icon}
            </button>
            {hoveredTool === tool.type && (
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-gray-900 text-white text-xs rounded-md whitespace-nowrap animate-fade-in">
                {tool.label}
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
})

Toolbar.displayName = 'Toolbar'
