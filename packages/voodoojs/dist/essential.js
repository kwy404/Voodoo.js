import { core, sound, hotkey, palette, registerMask, unmask, applyMask, masks, mask, clearErrors, showFieldError, showFormErrors, messages, serializeForm, validate, validator, dialog, prompt, confirm, alert, modal, VoodooCollection, fromHtml, ready2, query, setAppHost } from './chunk-E5TAVEI6.js';
import './chunk-RIRBJRZR.js';
import './chunk-W6YXNQOR.js';
import { magic } from './chunk-JFONGCKT.js';
import './chunk-KDGAQXSC.js';
import './chunk-7G7ODGPX.js';
import './chunk-6H6ONP4J.js';
import './chunk-RALP6OAD.js';
import './chunk-A5WGPDRA.js';

/**
 * Voodoo.js v1.1.0
 * JavaScript feels like magic.
 * (c) 2026 Voodoo.js contributors. MIT License.
 */

// src/essential.ts
var V = ((input, context) => query(input, context));
Object.assign(V, core, {
  query,
  ready: ready2,
  fromHtml,
  Collection: VoodooCollection,
  modal,
  alert,
  confirm,
  prompt,
  dialog,
  validator,
  validate,
  validateForm: validate,
  serializeForm,
  messages,
  showFormErrors,
  showFieldError,
  clearErrors,
  mask,
  masks,
  applyMask,
  unmask,
  registerMask,
  palette,
  hotkey,
  sound,
  magic
});
setAppHost(V);
var essential_default = V;

export { V, essential_default as default };
//# sourceMappingURL=essential.js.map
//# sourceMappingURL=essential.js.map