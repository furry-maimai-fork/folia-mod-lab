//#region src/components/visualizer/pixi/pixiDisplayResources.ts
var unloadPixiDisplayTree = (root) => {
	const stack = [...root.children ?? []];
	while (stack.length > 0) {
		const node = stack.pop();
		if (node.children?.length) stack.push(...node.children);
		node.context?.unload?.();
		node.unload?.();
	}
};
/** Unloads descendants exactly once when a retained Pixi tree leaves the visible set. */
var setPixiDisplayTreeVisibility = (root, visible) => {
	const wasVisible = root.visible !== false;
	root.visible = visible;
	if (wasVisible && !visible) unloadPixiDisplayTree(root);
};
/**
* 销毁整棵显示树，Graphics 自建的 GraphicsContext 一并销毁，构造时传进来的共享 context 不动。
* 不能用 destroy({ children: true })：Container 会把这份选项原样传给子节点，而 Pixi 8 的 Graphics.destroy
* 只要收到选项对象、却没写 context: true，就不销毁自建的 context，它的 GPU 批数据要等 Pixi 的 GC 空闲 60 秒才收；
* 写 context: true 又会把共享的 context 一起销毁。所以逐个节点不带参数 destroy()——Graphics 只在这时按归属销毁
* 自建的 context；其余节点不带参数与 { children: true } 一样，都不动纹理。
*/
var destroyPixiDisplayTree = (root) => {
	const order = [];
	const stack = [root];
	while (stack.length > 0) {
		const node = stack.pop();
		order.push(node);
		if (node.children?.length) stack.push(...node.children);
	}
	for (let index = order.length - 1; index >= 0; index -= 1) order[index].destroy?.();
};
var destroyPixiContainerChildren = (container) => {
	container.removeChildren().forEach(destroyPixiDisplayTree);
};
//#endregion
export { unloadPixiDisplayTree as i, destroyPixiDisplayTree as n, setPixiDisplayTreeVisibility as r, destroyPixiContainerChildren as t };
