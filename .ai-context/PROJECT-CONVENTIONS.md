# Myboard - 项目约定

## 运行方式

### 开发环境
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 运行测试
npm test

# 运行测试（监听模式）
npm run test:watch

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 代码检查
npm run lint

# 代码格式化
npm run format
```

### 目录结构
```
src/
├── components/       # React 组件
├── stores/          # Zustand 状态管理
├── services/        # 业务服务层
├── hooks/           # 自定义 Hooks
├── types/           # TypeScript 类型
├── utils/           # 工具函数
├── __tests__/       # 测试文件
└── App.tsx          # 应用入口
```

---

## 代码风格

### 命名约定
| 类型 | 风格 | 示例 |
|------|------|------|
| 组件文件 | PascalCase | `RectangleNode.tsx` |
| 工具/服务文件 | camelCase | `storage.ts` |
| 类型文件 | camelCase | `board.ts` |
| 组件名 | PascalCase | `RectangleNode` |
| 函数名 | camelCase | `createBoard` |
| 常量 | UPPER_SNAKE_CASE | `DEFAULT_ZOOM` |
| 类型/接口 | PascalCase | `Board`, `NodeStyle` |

### 文件组织
- 每个组件一个目录（如果有子组件或样式）
- 简单组件可以单文件
- 测试文件放在 `__tests__/` 或组件同级 `*.test.tsx`

### 导入顺序
1. React 及相关
2. 第三方库
3. 内部组件
4. 内部工具/类型
5. 样式文件

```typescript
// 示例
import { useState, useCallback } from 'react';
import { useReactFlow } from 'reactflow';
import { RectangleNode } from '@/components/Canvas/nodes';
import { useBoard } from '@/stores/boardStore';
import type { Node } from '@/types';
```

---

## 测试约定

### 测试框架
- **Vitest**: 单元测试 & 集成测试
- **Testing Library**: React 组件测试

### 测试文件命名
- `*.test.ts` - 工具函数测试
- `*.test.tsx` - 组件测试

### 测试原则
1. 每个功能至少一个测试
2. 测试用户行为，不测实现细节
3. 边界条件必须覆盖

---

## Git 约定

### 提交信息格式
```
<type>(<scope>): <subject>

类型：
- feat: 新功能
- fix: 修复
- refactor: 重构
- test: 测试
- docs: 文档
- chore: 构建/工具
```

### 分支策略
- `main`: 稳定版本
- `dev`: 开发分支
- `feature/*`: 功能分支

---

## 环境变量

当前项目为纯前端，暂无需要配置的环境变量。

如后续需要添加：
- 开发环境：`.env.development`
- 生产环境：`.env.production`

---

## 依赖版本

| 依赖 | 版本 | 用途 |
|------|------|------|
| react | ^18.x | UI 框架 |
| react-dom | ^18.x | React DOM |
| reactflow | ^11.x | 流程图引擎 |
| zustand | ^4.x | 状态管理 |
| dexie | ^4.x | IndexedDB 封装 |
| html-to-image | ^1.x | 导出图片 |
| tailwindcss | ^3.x | CSS 框架 |

