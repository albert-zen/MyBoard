# Myboard - 技术设计文档

## 技术栈选型

| 层级 | 技术 | 说明 |
|------|------|------|
| 框架 | React 18 + TypeScript | 组件化、类型安全 |
| 构建 | Vite | 快速开发体验 |
| 绘图引擎 | React Flow | 专为流程图/节点图设计的库 |
| 状态管理 | Zustand | 轻量、简洁 |
| 样式 | Tailwind CSS | 快速原型、实用优先 |
| 本地存储 | IndexedDB (via Dexie.js) | 大容量本地存储 |
| 图片导出 | html-to-image | 将 DOM 导出为图片 |
| 测试 | Vitest + Testing Library | 与 Vite 集成好 |

---

## 核心数据结构

### Board（白板）
```typescript
interface Board {
  id: string;              // UUID
  name: string;            // 白板名称
  thumbnail?: string;      // 缩略图 base64（可选）
  createdAt: number;       // 创建时间戳
  updatedAt: number;       // 最后修改时间戳
  viewport: Viewport;      // 视口状态
  nodes: Node[];           // 节点列表
  edges: Edge[];           // 连接线列表
}

interface Viewport {
  x: number;               // 视口 X 偏移
  y: number;               // 视口 Y 偏移
  zoom: number;            // 缩放比例 0.25-4
}
```

### Node（节点）
```typescript
interface Node {
  id: string;              // UUID
  type: NodeType;          // 节点类型
  position: { x: number; y: number };
  data: {
    label: string;         // 显示文本
    style?: NodeStyle;     // 样式配置
  };
  width?: number;
  height?: number;
  selected?: boolean;
}

type NodeType = 'rectangle' | 'roundedRect' | 'cylinder' | 'text';

interface NodeStyle {
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  fontSize?: number;
  textColor?: string;
}
```

### Edge（连接线）
```typescript
interface Edge {
  id: string;              // UUID
  source: string;          // 起点节点 ID
  target: string;          // 终点节点 ID
  sourceHandle?: string;   // 起点连接点
  targetHandle?: string;   // 终点连接点
  type: EdgeType;          // 线条类型
  data?: {
    style?: EdgeStyle;
  };
}

type EdgeType = 'straight' | 'step' | 'smoothstep' | 'bezier';

interface EdgeStyle {
  stroke?: string;         // 线条颜色
  strokeWidth?: number;    // 线条宽度
  markerEnd?: boolean;     // 终点箭头
  markerStart?: boolean;   // 起点箭头
}
```

---

## 模块划分

```
src/
├── components/           # UI 组件
│   ├── Canvas/          # 画布组件（核心）
│   │   ├── Canvas.tsx
│   │   ├── nodes/       # 自定义节点类型
│   │   │   ├── RectangleNode.tsx
│   │   │   ├── RoundedRectNode.tsx
│   │   │   ├── CylinderNode.tsx
│   │   │   └── TextNode.tsx
│   │   └── edges/       # 自定义连接线
│   ├── Toolbar/         # 左侧工具栏
│   ├── PropertyPanel/   # 右侧属性面板
│   ├── FileList/        # 文件列表页
│   └── common/          # 通用组件
├── stores/              # Zustand 状态
│   ├── boardStore.ts    # 当前白板状态
│   └── fileStore.ts     # 文件列表状态
├── services/            # 业务逻辑
│   ├── storage.ts       # IndexedDB 操作
│   └── export.ts        # 导出功能
├── hooks/               # 自定义 Hooks
│   ├── useHistory.ts    # 撤销/重做
│   └── useAutoSave.ts   # 自动保存
├── types/               # TypeScript 类型定义
├── utils/               # 工具函数
└── App.tsx              # 根组件（路由）
```

---

## 核心接口

### 存储服务 (storage.ts)
```typescript
interface StorageService {
  // 白板 CRUD
  createBoard(name: string): Promise<Board>;
  getBoard(id: string): Promise<Board | undefined>;
  updateBoard(board: Board): Promise<void>;
  deleteBoard(id: string): Promise<void>;
  listBoards(): Promise<Board[]>;
  
  // 缩略图
  updateThumbnail(id: string, thumbnail: string): Promise<void>;
}
```

### 导出服务 (export.ts)
```typescript
interface ExportService {
  exportToPng(element: HTMLElement, filename: string): Promise<void>;
  exportToSvg(element: HTMLElement, filename: string): Promise<void>;
}
```

---

## 页面路由

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | FileListPage | 文件列表首页 |
| `/board/:id` | BoardPage | 白板编辑页 |

---

## 边界与约束

1. **数据只存本地**：所有数据存储在浏览器 IndexedDB，清除浏览器数据会丢失
2. **单用户场景**：不考虑多用户、多设备同步
3. **节点数量上限**：建议单白板不超过 500 个节点（性能考虑）
4. **导出图片大小**：超大画布导出可能受浏览器内存限制

---

## 失败策略

| 场景 | 策略 |
|------|------|
| IndexedDB 不可用 | 降级到 localStorage（数据量有限） |
| 自动保存失败 | 显示警告，提示手动保存 |
| 导出图片失败 | 显示错误提示，建议缩小导出范围 |
| 节点过多导致卡顿 | 显示性能警告 |

