## 优化

```ts   
private useBackpackItem(itemId: number) {
    const item = this.m_items.get(itemId);
    if (!item || item.count === 0) {
        return;
    }

    // 具体执行逻辑
    if (item.id === 1001) {
        // 处理道具1001的逻辑
        console.log("逻辑层：使用药水，回血 +100");
    }

    // 更新道具数量
    item.count--;

    // 通知道具数量更新
    cc.game.emit("packbackItemCountUpdate",itemId);
}
```

***

**问题：**

当 ItemLogic.useBackpackItem 里需要处理的道具越来越多时，如果继续使用 if/esle 会导致代码冗长，维护困难。

***

**解决思路：**

1、策略模式

- 为每种道具定义一个“处理器”类或函数。
- ItemLogic 不直接写逻辑，而是根据 itemId 或 itemType 找到对应的处理器来执行。



2、数据驱动

3、事件/脚本驱动