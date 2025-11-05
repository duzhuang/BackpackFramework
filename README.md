# Cocos Creator 背包框架 (BackpackFramework)

一个基于Cocos Creator的模块化、可扩展的背包系统框架，采用TypeScript开发，支持插件化物品逻辑和事件驱动的架构。

## 🚀 项目特性

### 核心特性
- **模块化架构** - 基于组件化设计，支持功能模块的独立开发和维护
- **插件化系统** - 通过插件机制支持不同类型的物品逻辑扩展
- **事件驱动** - 内置事件总线，支持物品使用、数量变更等事件的监听
- **类型安全** - 完整的TypeScript类型定义，提供良好的开发体验
- **性能优化** - 支持动态加载和内存管理优化


## 📁 项目结构

```
assets/da-framework/backpack-module/
├── BackpackModule.ts          # 主模块入口，单例模式
├── config/
│   └── itemConfigs.ts         # 物品配置表
├── core/                      # 核心模块
│   ├── Container.ts           # 物品容器管理
│   ├── ItemLogic.ts          # 物品逻辑处理
│   ├── PluginManager.ts      # 插件管理器
│   ├── IItemPlugin.ts        # 插件接口定义
│   ├── EventBus.ts           # 事件总线
│   └── types.ts              # 类型定义
├── plugins/                   # 插件实现
│   ├── HealPlugin.ts         # 治疗物品插件
│   ├── AttackPlugin.ts       # 攻击物品插件
│   └── DefensePlugin.ts      # 防御物品插件
├── runtime/
│   └── dynamicLoader.ts      # 动态加载器
└── index.ts                  # 模块导出
```

## 🛠️ 快速开始

### 环境要求
- Cocos Creator 2.4.5+
- TypeScript 4.0+

### 安装与配置

1. **克隆项目**
```bash
git clone git@github.com:duzhuang/BackpackFramework.git
cd BackpackFramework
```

2. **打开项目**
```bash
# 使用Cocos Creator打开项目
```

3. **配置物品数据**
在 `config/itemConfigs.ts` 中配置物品信息：
```typescript
export const itemConfigs: Record<string, any> = {
    "1001": {
        "type": "heal",
        "value": 50
    },
    "1002": {
        "type": "attack", 
        "attackAmount": 10
    }
    // 更多配置...
}
```

## 📖 使用指南

### 基本使用

1. **初始化背包模块**
```typescript
import { BackpackModule } from './assets/da-framework/backpack-module/BackpackModule';

// 初始化物品数据
const items = new Map<string, IItemData>([
    ['1001', { id: '1001', type: 'heal', count: 5, icon: 'heal_icon' }],
    ['1002', { id: '1002', type: 'attack', count: 3, icon: 'attack_icon' }]
]);

// 初始化模块
BackpackModule.instance.initItemLogic(items);
```

2. **使用物品**
```typescript
const itemLogic = BackpackModule.instance.getItemLogic();
itemLogic.useItem('1001'); // 使用治疗物品
```

3. **监听事件**
```typescript
// 监听物品使用事件
cc.game.on('ITEM_USED', (itemId: string) => {
    console.log(`物品 ${itemId} 被使用`);
});

// 监听物品数量更新事件
cc.game.on('ITEM_COUNT_UPDATED', (itemId: string, count: number) => {
    console.log(`物品 ${itemId} 数量更新为: ${count}`);
});
```

### 插件开发

1. **创建自定义插件**
```typescript
import { IItemPlugin } from './core/IItemPlugin';
import { IItemData } from './core/types';

export class CustomPlugin implements IItemPlugin {
    type = "custom";

    use(itemData: IItemData, config: any) {
        // 自定义使用逻辑
        console.log(`使用自定义物品: ${itemData.id}`);
    }

    validate(itemData: IItemData, config: any) {
        return config.type === this.type;
    }

    preview(itemData: IItemData, config: any) {
        return "自定义物品效果预览";
    }
}
```

2. **注册插件**
```typescript
import { PluginManager } from './core/PluginManager';
import { CustomPlugin } from './plugins/CustomPlugin';

// 在BackpackModule的registerPlugins方法中添加
PluginManager.register(new CustomPlugin());
```

## 🔧 API 文档

### BackpackModule 类

| 方法 | 描述 | 参数 | 返回值 |
|------|------|------|--------|
| `instance` | 获取单例实例 | - | `BackpackModule` |
| `initItemLogic(items)` | 初始化物品逻辑 | `items: Map<string, IItemData>` | `void` |
| `getItemLogic()` | 获取物品逻辑实例 | - | `ItemLogic` |

### Container 类

| 方法 | 描述 | 参数 | 返回值 |
|------|------|------|--------|
| `addItem(itemData, count)` | 添加物品 | `itemData: IItemData`, `count: number` | `boolean` |
| `removeItem(itemId, count)` | 移除物品 | `itemId: string`, `count: number` | `boolean` |
| `updateItemCount(itemId, count)` | 更新物品数量 | `itemId: string`, `count: number` | `boolean` |
| `findItem(itemId)` | 查找物品 | `itemId: string` | `IItemData | undefined` |
| `findAllItems()` | 获取所有物品 | - | `IItemData[]` |
| `clearItems()` | 清空所有物品 | - | `void` |

### ItemLogic 类

| 方法 | 描述 | 参数 | 返回值 |
|------|------|------|--------|
| `useItem(itemId)` | 使用物品 | `itemId: string` | `void` |


---

**注意**: 本项目仍在积极开发中，API可能会发生变化。建议在生产环境使用前进行充分测试。