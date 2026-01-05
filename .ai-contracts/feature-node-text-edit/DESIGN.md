# DESIGN: 节点文本编辑功能

## 问题分析
当前实现问题：
1. `contentEditable` 元素的内容由 React 渲染 `{nodeData.label}`
2. 每次父组件状态变化导致重渲染时，编辑中的内容会被覆盖为原值
3. 双击时 `setIsEditing(true)` 触发重渲染，导致刚设置的 `contentEditable=true` 后内容被重置

## 解决方案
使用 `useRef` 管理编辑文本，避免 React 渲染覆盖：
1. 进入编辑模式时，用 ref 保存当前文本
2. 编辑完成（blur/Enter）时，从 DOM 读取文本并更新状态
3. 非编辑状态下正常渲染 label

## 改动文件
- `src/components/Canvas/nodes/RectangleNode.tsx`
- `src/components/Canvas/nodes/RoundedRectNode.tsx`
- `src/components/Canvas/nodes/CylinderNode.tsx`
- `src/components/Canvas/nodes/TextNode.tsx`

