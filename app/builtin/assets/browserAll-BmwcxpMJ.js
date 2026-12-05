import { et as extensions } from "./Shader-B-ThFsYS.js";
import { c as Container } from "./CanvasSource-C_nj_6jz.js";
import "./init-D2tyARnU.js";
import { AccessibilitySystem, DOMPipe, EventSystem, FederatedContainer, accessibilityTarget } from "./lib-DU311OZS.js";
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
