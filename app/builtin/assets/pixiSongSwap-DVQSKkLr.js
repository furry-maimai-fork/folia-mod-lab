//#region src/components/visualizer/pixiSongSwap.ts
var PixiSongSwap = class {
	constructor(hooks) {
		this.hooks = hooks;
		this.pending = null;
	}
	get active() {
		return this.pending !== null;
	}
	/** 正在交接的新歌（还没切过去）。 */
	get song() {
		return this.pending?.song ?? null;
	}
	/** 已经建好、还没切过去的场景（tuning / 尺寸变化时需要一起更新或丢弃）。 */
	get staged() {
		return this.pending?.staged ?? null;
	}
	/** 丢掉已建好的 staged（它是按旧的尺寸 / tuning 建的）；交接照常在下一帧切，切的时候重建。 */
	dropStaged() {
		const pending = this.pending;
		if (!pending?.staged) return;
		this.hooks.discard(pending.staged);
		pending.staged = null;
	}
	/** 开始一次交接，两帧之后 resolve。 */
	begin(song, signal) {
		return new Promise((resolve) => {
			const onAbort = () => this.settle(true);
			this.pending = {
				song,
				staged: null,
				prepared: false,
				settle: resolve,
				detachAbort: () => signal?.removeEventListener("abort", onAbort)
			};
			signal?.addEventListener("abort", onAbort, { once: true });
		});
	}
	/**
	* 每帧开头调用：第一帧 stage，第二帧 commit。
	*
	* One frame of the handover. First frame builds the incoming scene while the outgoing song
	* still holds the picture; second frame cuts to it. Nothing is drawn over the change - the
	* point is that the cut costs no work, not that it is hidden.
	*/
	advance() {
		const pending = this.pending;
		if (!pending) return;
		if (!pending.prepared) {
			pending.prepared = true;
			pending.staged = this.hooks.stage(pending.song);
			return;
		}
		this.settle(true);
	}
	/**
	* 立即了结：commit 为 false（运行时正在销毁）时只丢弃 staged。
	*
	* Finishes an in-flight handover immediately, committing whatever it was still holding.
	*/
	settle(commit) {
		const pending = this.pending;
		if (!pending) return;
		this.pending = null;
		pending.detachAbort();
		if (commit) this.hooks.commit(pending.song, pending.staged);
		else if (pending.staged) this.hooks.discard(pending.staged);
		pending.settle();
	}
};
//#endregion
export { PixiSongSwap as t };
