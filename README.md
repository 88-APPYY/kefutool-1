# SalesHUD Pro v2.0

专业的销售辅助工具 - 支持全自定义配置的账号估价与话术管理系统

## 功能特性

### 核心功能
- **动态估价计算器**：根据配置自动生成表单，实时计算账号价值
- **话术快捷回复**：分类管理话术，一键复制，支持搜索和标签
- **配置管理系统**：完整的话术和估价模型配置界面
- **数据持久化**：所有配置自动保存到本地存储

### 特色功能
- **工作/编辑模式切换**：工作模式简洁无干扰，编辑模式支持完整配置
- **实时计算**：输入变化立即更新预估价格
- **报价单生成**：一键生成格式化的报价文本
- **响应式设计**：完美适配桌面和移动设备

## 技术栈

- **React 19** + **TypeScript** - 现代化前端框架
- **Vite** - 快速的构建工具
- **Zustand** - 轻量级状态管理
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Lucide React** - 精美的图标库

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 使用指南

### 1. 账号估价
1. 在左侧"账号估价计算器"中填写账号信息
2. 系统会实时计算预估价格
3. 点击"生成报价单"按钮复制格式化的报价信息

### 2. 话术管理
1. 在右侧"话术快捷回复"面板浏览话术
2. 点击话术卡片即可复制内容
3. 使用搜索框快速查找需要的话术
4. 切换分类标签查看不同类型的话术

### 3. 配置管理
1. 点击右上角"设置"按钮打开配置面板
2. **话术管理**：添加/编辑/删除话术分类和话术内容
3. **估价模型配置**：
   - 修改基础底价
   - 添加/删除估价字段
   - 配置字段类型和单价
   - 为下拉选择字段配置选项

### 4. 模式切换
- **工作模式**：界面简洁，隐藏所有编辑功能，专注于使用
- **编辑模式**：显示编辑按钮，可以快速删除话术等操作

## 数据存储

所有配置数据保存在浏览器的 LocalStorage 中，键名为 `saleshud-pro-state`。

- 数据会自动保存，无需手动操作
- 清除浏览器数据会导致配置丢失
- 可以通过"重置为默认配置"恢复初始设置

## 项目结构

```
saleshud-pro/
├── src/
│   ├── components/          # React 组件
│   │   ├── Toast.tsx       # 提示组件
│   │   ├── ValuationCalculator.tsx  # 估价计算器
│   │   ├── ScriptPanel.tsx          # 话术面板
│   │   ├── SettingsModal.tsx        # 设置弹窗
│   │   ├── ScriptManager.tsx        # 话术管理
│   │   └── ModelEditor.tsx          # 模型编辑器
│   ├── store/              # 状态管理
│   │   ├── useStore.ts     # Zustand Store
│   │   └── defaultData.ts  # 默认配置数据
│   ├── types/              # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx             # 主应用组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 开发说明

### 添加新的估价字段类型
在 `src/types/index.ts` 中扩展 `ValuationField` 接口的 `type` 字段。

### 自定义默认数据
修改 `src/store/defaultData.ts` 中的配置。

### 样式定制
使用 Tailwind CSS 的配置文件 `tailwind.config.js` 进行主题定制。

## 许可证

MIT License

---

**SalesHUD Pro** - 让销售工作更高效！
