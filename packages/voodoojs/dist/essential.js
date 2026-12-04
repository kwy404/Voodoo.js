import { core, sound, hotkey, palette, registerMask, unmask, applyMask, masks, mask, clearErrors, showFieldError, showFormErrors, messages, serializeForm, validate, validator, dialog, prompt, confirm, alert, modal, VoodooCollection, fromHtml, ready2, query, setAppHost } from './chunk-IGWKC6FQ.js';
import './chunk-CEQ3RGBP.js';
import './chunk-SCHENJFN.js';
import { magic } from './chunk-6D2PX25U.js';
import './chunk-TGI56KNP.js';
import './chunk-UWJEUSSS.js';
import './chunk-H6PILT4L.js';
import './chunk-2XZVESLR.js';
import './chunk-NLXHK44K.js';

/**
 * Voodoo.js v1.1.1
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