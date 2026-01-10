# SalesHUD Pro 需求规格说明书 (v2.0)

## 文档信息



| 项目名称 | SalesHUD Pro（可配置的销售驾驶舱） | 版本号  | v2.0                           |
| ---- | ----------------------- | ---- | ------------------------------ |
| 核心定位 | 全自定义逻辑的账号估价与话术辅助 SPA    | 迭代重点 | 配置系统与数据持久化                     |
| 目标用户 | 销售从业人员                  | 技术核心 | React + Zustand + LocalStorage |

## 1. 项目目标

开发一款**支持用户全自定义配置**的销售辅助工具，核心价值在于：



* 动态适配市场变化（如游戏更新、价格调整），无需修改代码即可更新估价规则

* 支持话术内容的灵活管理，满足不同场景的营销需求

* 数据本地持久化，确保配置不丢失

* 兼顾 “高效使用” 与 “灵活配置” 的双重体验

## 2. 技术栈要求



| 技术类别   | 选型要求                                   | 核心用途         |
| ------ | -------------------------------------- | ------------ |
| 核心框架   | React + Vite                           | 项目基础构建       |
| UI 组件库 | Shadcn/ui 或 Tailwind CSS + Headless UI | 界面快速开发，保证美观性 |
| 状态管理   | Zustand + persist 中间件                  | 状态管理与本地持久化   |
| 图标库    | Lucide React                           | 提供统一风格的图标支持  |
| 数据存储   | LocalStorage                           | 配置数据本地持久化    |

## 3. 核心功能模块

### 3.1 动态估价计算器（A 模块）

#### 3.1.1 功能描述



* 表单动态渲染：根据`valuationConfig`中的字段配置，自动生成对应的输入组件（数字输入框、复选框、下拉选择框等）

* 实时计算逻辑：监听所有输入组件的变化，基于以下公式计算预估价格：



```
预估价格 = 基础底价（basePrice） + Σ(各字段输入值 × 对应字段单价/权重)
```



* 结果输出：实时显示计算结果，提供 “生成报价单” 按钮，点击后复制格式化文本（如 “账号预估价格：XXX 元，包含 XX 皮肤 XX 个，XX 道具 XX 个”）

#### 3.1.2 约束条件



* 输入组件类型必须与`ValuationField`中定义的`type`一致

* 计算过程需无感知延迟，输入变化后立即更新结果

* 支持数值合法性校验（如数字输入框仅允许非负整数）

### 3.2 话术快捷回复（B 模块）

#### 3.2.1 功能描述



* 基础交互：话术卡片点击即复制，复制成功后显示 Toast 提示

* 分类管理：支持按`scriptCategories`中的分类进行 Tab 切换

* 搜索功能：支持模糊搜索话术内容或标签，实时过滤结果

* 展示形式：按分类分组展示话术，卡片式布局，支持滚动加载

### 3.3 配置与管理面板（C 模块）- 核心迭代功能

#### 3.3.1 入口设计



* 提供全局 “设置” 入口（建议在页面右上角，图标为⚙️）

* 点击后弹出 Modal 或抽屉式面板，包含 “话术管理” 和 “估价模型配置” 两个标签页

#### 3.3.2 话术管理（Script Manager）



| 功能      | 详细描述                                                                                    |
| ------- | --------------------------------------------------------------------------------------- |
| 分类管理    | 支持新增、编辑、删除话术分类（需校验分类名称非空）                                                               |
| 话术 CRUD | 1. 新增：在指定分类下添加话术，支持输入文本和标签；. 编辑：修改现有话术的文本或标签；3. 删除：单个话术删除或批量删除，需二次确认；4. 查询：按分类筛选，支持本地搜索 |
| 数据约束    | 分类名称不可重复，话术文本不可为空，标签支持多值输入（逗号分隔）                                                        |

#### 3.3.3 估价模型配置（Model Editor）



| 功能     | 详细描述                                                                                                                                           |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 基础底价设置 | 提供输入框，支持修改`basePrice`（基础起步价），仅允许非负整数                                                                                                           |
| 现有字段编辑 | 支持修改字段的`label`（显示名称）、`price`（单价 / 权重），`select`类型支持编辑选项                                                                                         |
| 新增字段   | 支持添加新的`ValuationField`，需配置：1. 唯一 ID（自动生成或用户输入）；2. 显示名称（label）；3. 字段类型（number/boolean/select）； 单价 / 权重（price）；. 若为 select 类型，需添加选项（label+value） |
| 字段删除   | 支持删除现有字段（系统默认字段需提示 “删除后可能影响计算逻辑”）                                                                                                              |
| 重置功能   | 提供 “重置为默认配置” 按钮，点击后恢复初始估价模型（需二次确认）                                                                                                             |

## 4. 数据结构规范

### 4.1 核心接口定义（TypeScript）



```
// 估价字段配置接口

interface ValuationField {

&#x20; id: string;          // 唯一标识（如 "legendary-skin"）

&#x20; label: string;       // 显示名称（如 "传说皮肤数"）

&#x20; type: 'number' | 'boolean' | 'select'; // 输入组件类型

&#x20; price: number;       // 单价或权重（如 50 表示50元/个）

&#x20; options?: { label: string; value: number }\[]; // select类型专属选项

}

// 估价模型整体配置

interface ValuationConfig {

&#x20; basePrice: number;   // 基础起步价（如 100 元）

&#x20; fields: ValuationField\[]; // 所有估价字段集合

}

// 话术项接口

interface ScriptItem {

&#x20; id: string;          // 唯一标识

&#x20; text: string;        // 话术内容

&#x20; tags?: string\[];     // 标签（用于搜索）

}

// 话术分类接口

interface ScriptCategory {

&#x20; id: string;          // 分类唯一标识

&#x20; name: string;        // 分类名称（如 "开场白"）

&#x20; scripts: ScriptItem\[]; // 该分类下的所有话术

}

// 全局应用状态

interface AppState {

&#x20; // 状态数据

&#x20; valuationConfig: ValuationConfig;

&#x20; scriptCategories: ScriptCategory\[];

&#x20;&#x20;

&#x20; // 估价配置相关操作

&#x20; updateValuationField: (id: string, newConfig: PartialuationField>) => void;

&#x20; addValuationField: (field: ValuationField) => void;

&#x20; deleteValuationField: (id: string) => void;

&#x20; updateBasePrice: (price: number) => void;

&#x20;&#x20;

&#x20; // 话术相关操作

&#x20; addScriptCategory: (category: OmitCategory, 'id'>) => void;

&#x20; editScriptCategory: (id: string, newName: string) => void;

&#x20; deleteScriptCategory: (id: string) => void;

&#x20; addScript: (categoryId: string, script: Omit, 'id'>) => void;

&#x20; editScript: (categoryId: string, scriptId: string, newText: string) => void;

&#x20; deleteScript: (categoryId: string, scriptId: string) => void;

&#x20;&#x20;

&#x20; // 重置功能

&#x20; resetToDefault: () => void;

}
```

### 4.2 数据持久化要求



* 使用 Zustand 的 `persist` 中间件，将 `AppState` 完整持久化到 LocalStorage

* 存储键名统一为 `saleshud-pro-state`

* 初始默认数据：需提供一套合理的默认配置（如基础底价 100 元、默认 3-5 个估价字段、2-3 个话术分类及示例话术）

## 5. 界面交互规范

### 5.1 模式切换



* 全局添加 “编辑模式 / 工作模式” 切换开关（建议在顶部导航栏）

* 工作模式：隐藏所有编辑按钮，仅保留计算、复制等核心功能，界面简洁无干扰

* 编辑模式：显示所有配置入口（如字段旁的编辑图标、话术卡片的删除 / 修改按钮）

### 5.2 交互反馈



* 复制成功：显示绿色 Toast 提示 “已复制到剪贴板”，持续 2 秒

* 操作成功：（如新增字段、修改话术）显示蓝色 Toast 提示 “操作成功”

* 错误提示：（如输入非法值、重复分类名称）显示红色 Toast 提示具体错误信息

* 二次确认：删除操作、重置配置需弹出确认弹窗，防止误操作

### 5.3 响应式设计



* 桌面端：支持多列布局（计算器 + 话术面板并排）

* 移动端：自动切换为单列布局，配置面板使用抽屉式（从右侧滑出）

* 最小适配宽度：320px（兼容主流手机）

## 6. 实施步骤



| 步骤 | 任务内容   | 交付物                                                |
| -- | ------ | -------------------------------------------------- |
| 1  | 项目初始化  | 搭建 React+Vite 项目，安装 Tailwind、Zustand 等依赖           |
| 2  | 状态层开发  | 实现 Zustand Store，定义数据结构，配置 LocalStorage 持久化，编写默认数据 |
| 3  | 核心组件开发 | 开发动态估价计算器、话术快捷回复组件（基于 Store 数据渲染）                  |
| 4  | 配置面板开发 | 开发设置入口、话术管理模块、估价模型配置模块                             |
| 5  | 交互优化   | 添加模式切换、Toast 提示、二次确认弹窗等交互反馈                        |
| 6  | 测试与修复  | 测试所有功能（CRUD、计算逻辑、持久化），修复 bug                       |
| 7  | 性能优化   | 优化组件渲染性能，减少不必要的重渲染                                 |



```
```

> （注：文档部分内容可能由 AI 生成）