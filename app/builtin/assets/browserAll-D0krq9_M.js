import { et as extensions } from "./Shader-B-ThFsYS.js";
import { c as Container } from "./CanvasSource-C_nj_6jz.js";
import "./init-acsf_4sp.js";
import { AccessibilitySystem, DOMPipe, EventSystem, FederatedContainer, accessibilityTarget } from "./lib-Cvl0_RU7.js";
//#region node_modules/pixi.js/lib/accessibility/init.mjs
extensions.add(AccessibilitySystem);
extensions.mixin(Container, accessibilityTarget);
//#endregion
//#region node_modules/pixi.js/lib/dom/init.mjs
extensions.add(DOMPipe);
//#endregion
//#region node_modules/pixi.js/lib/events/init.mjs
extensions.add(EventSystem);
extensions.mixin(Container, FederatedContainer);
//#endregion
