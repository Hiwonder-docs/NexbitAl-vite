import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"docs/Appendix.md","filePath":"docs/Appendix.md"}');
const _sfc_main = { name: "docs/Appendix.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><p>Google Drive: <a href="https://drive.google.com/drive/folders/15jhkq12U7pL7WHicNOIyktUFOoqbe8XD?usp=sharing" target="_blank" rel="noreferrer">Nexbit AI Resources</a></p><p>Program Files: <a href="https://drive.google.com/drive/folders/1GHPV1nICFCSHcfUgemWAcvnbjmbgRBhi?usp=sharing" target="_blank" rel="noreferrer">Program File Collection</a></p><p>Firmware Files: <a href="https://drive.google.com/drive/folders/1c7Y2_ka8WyRF9u5ViAY84j50st_vAHib?usp=sharing" target="_blank" rel="noreferrer">Firmware &amp; Flashing Tools</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("docs/Appendix.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Appendix = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Appendix as default
};
