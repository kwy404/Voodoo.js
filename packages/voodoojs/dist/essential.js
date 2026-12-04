import { core, sound, hotkey, palette, registerMask, unmask, applyMask, masks, mask, clearErrors, showFieldError, showFormErrors, messages, serializeForm, validate, validator, dialog, prompt, confirm, alert, modal, VoodooCollection, fromHtml, ready2, query, setAppHost } from './chunk-MUXJVCWL.js';
import './chunk-ALO5HANL.js';
import './chunk-JDAV5NRN.js';
import { magic } from './chunk-BE2ASWWS.js';
import './chunk-I2N6KFR5.js';
import './chunk-LOFJNCFR.js';
import './chunk-RRPE43GX.js';
import './chunk-MK3DFVRB.js';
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