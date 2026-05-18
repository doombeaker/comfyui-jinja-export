import { app } from "../../scripts/app.js";
import { parseWorkflowIO } from "./workflow_io.js";

const PLUGIN_NAME = "jinja-export";

function loadCSS() {
  if (document.querySelector(`style[data-plugin="${PLUGIN_NAME}"]`)) return;
  const style = document.createElement("style");
  style.setAttribute("data-plugin", PLUGIN_NAME);
  style.textContent = `
.je-overlay{position:fixed;top:0;left:0;right:0;bottom:0;z-index:1000;pointer-events:none;display:flex}
.je-sidebar{pointer-events:auto;width:360px;height:100%;background:#1a1a2e;border-right:1px solid #333;display:flex;flex-direction:column;box-shadow:4px 0 20px rgba(0,0,0,.3);color:#e0e0e0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:13px}
.je-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #333}
.je-title{font-size:15px;font-weight:600;color:#fff;margin:0}
.je-icon-btn{background:none;border:none;color:#888;cursor:pointer;padding:4px;border-radius:4px;display:flex;align-items:center;justify-content:center;transition:color .15s,background .15s}
.je-icon-btn:hover{color:#fff;background:rgba(255,255,255,.08)}
.je-icon-btn-sm{padding:2px}
.je-steps{display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid #333;gap:8px}
.je-step{display:flex;align-items:center;gap:6px;color:#666;flex:1;font-size:12px}
.je-step-active{color:#e0e0e0}
.je-step-num{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;background:#333;color:#888;flex-shrink:0}
.je-step-active .je-step-num{background:#7c3aed;color:#fff}
.je-step-line{width:24px;height:1px;background:#444}
.je-content{flex:1;overflow-y:auto;padding:16px}
.je-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;height:280px;text-align:center}
.je-empty-icon{color:#555;margin-bottom:16px}
.je-empty-text{color:#bbb;font-size:13px;margin:0 0 8px;line-height:1.5}
.je-empty-hint{color:#666;font-size:12px;margin:2px 0}
.je-selected-list{display:flex;flex-direction:column;gap:8px}
.je-list-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}
.je-list-header h3{margin:0;font-size:13px;font-weight:500;color:#ccc}
.je-text-btn{background:none;border:none;color:#888;cursor:pointer;font-size:11px;padding:2px 4px}
.je-text-btn:hover{color:#fff}
.je-selected-node{border:1px solid #333;border-radius:6px;overflow:hidden;background:#222240}
.je-selected-node-header{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:#2a2a4a}
.je-node-title{color:#fff;font-weight:500;font-size:12px}
.je-node-count{color:#888;font-size:11px;margin-left:6px}
.je-selected-widget{display:flex;align-items:center;padding:6px 10px;border-top:1px solid #2a2a4a;gap:6px}
.je-widget-name{color:#d0d0d0;font-size:12px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.je-widget-value{color:#7c3aed;font-size:11px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.je-footer{padding:12px 16px;border-top:1px solid #333}
.je-footer-inner{display:flex;gap:8px}
.je-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 16px;border:none;border-radius:6px;font-size:13px;cursor:pointer;transition:background .15s,opacity .15s;font-weight:500}
.je-btn:disabled{opacity:.5;cursor:not-allowed}
.je-btn-primary{background:#7c3aed;color:#fff}
.je-btn-primary:hover:not(:disabled){background:#6d28d9}
.je-btn-secondary{background:#333;color:#ccc}
.je-btn-secondary:hover{background:#444}
.je-btn-block{width:100%}
.je-collapsed-panel{pointer-events:auto;width:28px;height:100%;background:#161628;border-left:1px solid #333;display:flex;align-items:center;justify-content:center}
.je-expand-btn{color:#888}
.je-expand-btn:hover{color:#fff}
.je-param-panel{pointer-events:auto;width:260px;height:100%;background:#161628;border-left:1px solid #333;display:flex;flex-direction:column;color:#e0e0e0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:12px;box-shadow:-4px 0 20px rgba(0,0,0,.2)}
.je-param-header{display:flex;align-items:center;justify-content:space-between;padding:12px;border-bottom:1px solid #333}
.je-param-header h3{margin:0;font-size:13px;font-weight:500}
.je-param-content{flex:1;overflow-y:auto;padding:8px}
.je-empty-params{color:#666;text-align:center;padding:24px;font-size:12px}
.je-param-group{border:1px solid #333;border-radius:6px;margin-bottom:8px;overflow:hidden}
.je-param-highlighted{box-shadow:0 0 0 2px #7c3aed;animation:je-pulse 1s ease-in-out 1}
@keyframes je-pulse{0%,100%{box-shadow:0 0 0 2px #7c3aed}50%{box-shadow:0 0 0 4px #7c3aed88}}
.je-param-group-header{display:flex;align-items:center;padding:6px 8px;background:#222240;gap:4px}
.je-param-node-name{color:#ddd;font-weight:500;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.je-param-node-name:hover{color:#fff}
.je-param-count{color:#888;font-size:11px;flex-shrink:0}
.je-check-box{width:16px;height:16px;border-radius:3px;border:1px solid #555;background:#2a2a4a;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;padding:0;color:#7c3aed}
.je-check-checked{background:#7c3aed22;border-color:#7c3aed}
.je-check-partial{background:#7c3aed11;border-color:#7c3aed88}
.je-check-dot{width:6px;height:6px;background:#7c3aed;border-radius:50%}
.je-param-list{padding:4px}
.je-param-item{display:flex;align-items:center;padding:4px 8px;border-radius:4px;cursor:pointer;gap:6px;transition:background .1s}
.je-param-item:hover{background:rgba(255,255,255,.04)}
.je-param-name{color:#bbb;font-size:11px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.je-export-step{display:flex;flex-direction:column;gap:12px}
.je-output-json{background:#0d0d1a;border:1px solid #333;border-radius:6px;padding:12px;font-size:11px;line-height:1.5;color:#b0b0d0;overflow-x:auto;white-space:pre-wrap;word-break:break-all;max-height:400px;overflow-y:auto;margin:0;font-family:"SF Mono","Fira Code","JetBrains Mono",Consolas,monospace}
.je-export-actions{display:flex;gap:8px}
.je-widget-arrow{color:#555;font-size:11px;margin:0 4px}
.je-widget-varname{color:#7c3aed;font-size:12px;cursor:pointer;padding:1px 6px;border-radius:3px;background:#7c3aed18;font-weight:500}
.je-widget-varname:hover{background:#7c3aed30}
.je-rename-input{background:#1a1a2e;border:1px solid #7c3aed;color:#e0e0e0;padding:2px 6px;border-radius:3px;font-size:12px;outline:none;width:120px;font-family:inherit}
`;
  document.head.appendChild(style);
}

function el(tag, cls, attrs, children) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "textContent") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "disabled") { if (v) e.disabled = true; }
      else if (k === "checked") { if (v) e.checked = true; }
      else if (k === "type") e.type = v;
      else e.setAttribute(k, v);
    }
  }
  if (children) {
    for (const c of Array.isArray(children) ? children : [children]) {
      if (typeof c === "string") e.appendChild(document.createTextNode(c));
      else if (c) e.appendChild(c);
    }
  }
  return e;
}

function svgIcon(pathD, size = 16) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", pathD);
  svg.appendChild(p);
  return svg;
}

const ICONS = {
  check: "M20 6 9 17l-5-5",
  chevronDown: "m6 9 6 6 6-6",
  chevronUp: "m18 15-6-6-6 6",
  x: "M18 6 6 18M6 6l12 12",
  arrowRight: "M5 12h14M12 5l7 7-7 7",
  chevronLeft: "m15 18-6-6 6-6",
  grip: "M9 5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M9 12m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M9 19m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M15 5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M15 12m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M15 19m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
  refresh: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M3 21v-5h5",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
  copy: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z",
};

class JinjaExportDialog {
  constructor() {
    this.container = null;
    this.availableParams = [];
    this.checkedParams = {};
    this.selectedNodes = [];
    this.currentStep = 1;
    this.collapsedNodes = {};
    this.sidebarCollapsed = false;
    this.highlightedNodeId = null;
    this.originalNodeColors = new Map();
    this._originalOnNodeSelected = null;
    this._highlightTimer = null;
    this.fullPrompt = null;
    this.customNames = {};
    this.editingKey = null;
  }

  open() {
    console.log("[jinja-export] open() called");
    try {
      loadCSS();
      if (this.container) {
        this.container.remove();
      }
      this.checkedParams = {};
      this.selectedNodes = [];
      this.currentStep = 1;
      this.collapsedNodes = {};
      this.sidebarCollapsed = false;
      this.highlightedNodeId = null;
      this.fullPrompt = null;
      this.customNames = {};
      this.editingKey = null;
      this.saveOriginalNodeColors();
      this.fetchWorkflowIO();
      this.render();
      this.hookCanvasNodeSelected();
      console.log("[jinja-export] render() done, container attached:", !!this.container);
    } catch (e) {
      console.error("[jinja-export] open() failed:", e);
    }
  }

  close() {
    this.restoreNodeColors();
    this.unhookCanvasNodeSelected();
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
  }

  hookCanvasNodeSelected() {
    if (!app || !app.canvas) return;
    this._originalOnNodeSelected = app.canvas.onNodeSelected;
    const self = this;
    app.canvas.onNodeSelected = function (node) {
      if (self._originalOnNodeSelected) {
        self._originalOnNodeSelected.call(this, node);
      }
      self.onCanvasNodeSelected(node);
    };
  }

  unhookCanvasNodeSelected() {
    if (!app || !app.canvas) return;
    if (this._originalOnNodeSelected) {
      app.canvas.onNodeSelected = this._originalOnNodeSelected;
      this._originalOnNodeSelected = null;
    }
  }

  onCanvasNodeSelected(node) {
    if (!node || !this.container) return;
    const nodeId = String(node.id);
    const grouped = this.getGroupedParams();
    if (!grouped[nodeId]) return;

    if (this._highlightTimer) clearTimeout(this._highlightTimer);

    this.highlightedNodeId = nodeId;
    this.collapsedNodes[nodeId] = false;

    this.updateHighlightInDOM();

    this._highlightTimer = setTimeout(() => {
      this.highlightedNodeId = null;
      this.updateHighlightInDOM();
    }, 3000);
  }

  updateHighlightInDOM() {
    if (!this.container) return;
    const groups = this.container.querySelectorAll(".je-param-group");
    for (const g of groups) {
      const gid = g.getAttribute("data-node-id");
      if (gid === this.highlightedNodeId) {
        g.classList.add("je-param-highlighted");
        g.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        g.classList.remove("je-param-highlighted");
      }
    }
  }

  saveOriginalNodeColors() {
    if (!app || !app.graph || !app.graph._nodes) return;
    this.originalNodeColors.clear();
    for (const node of app.graph._nodes) {
      if (node) {
        this.originalNodeColors.set(node.id, { color: node.color, bgcolor: node.bgcolor });
      }
    }
  }

  restoreNodeColors() {
    if (!app || !app.graph || !app.graph._nodes) return;
    for (const node of app.graph._nodes) {
      if (node) {
        const original = this.originalNodeColors.get(node.id);
        if (original) {
          node.color = original.color || undefined;
          node.bgcolor = original.bgcolor || undefined;
        } else {
          node.color = undefined;
          node.bgcolor = undefined;
        }
      }
    }
    this.originalNodeColors.clear();
    app.canvas.setDirty(true, true);
  }

  highlightNode(nodeId) {
    if (!app || !app.graph || !app.graph._nodes) return;
    const node = app.graph.getNodeById(Number(nodeId));
    if (!node) return;
    node.color = "#7C3AED";
    node.bgcolor = "#7C3AED22";
    app.canvas.setDirty(true, true);
  }

  unhighlightNode(nodeId) {
    if (!app || !app.graph) return;
    const node = app.graph.getNodeById(Number(nodeId));
    if (!node) return;
    const original = this.originalNodeColors.get(Number(nodeId));
    if (original) {
      node.color = original.color || undefined;
      node.bgcolor = original.bgcolor || undefined;
    } else {
      node.color = undefined;
      node.bgcolor = undefined;
    }
    app.canvas.setDirty(true, true);
  }

  focusNode(nodeId) {
    if (!app || !app.graph) return;
    const node = app.graph.getNodeById(Number(nodeId));
    if (!node) return;
    if (app.canvas && typeof app.canvas.centerOnNode === "function") {
      app.canvas.centerOnNode(node);
    }
    app.canvas.setDirty(true, true);
  }

  async fetchWorkflowIO() {
    try {
      const graphData = await app.graphToPrompt();
      this.fullPrompt = graphData.output;
      const responseData = parseWorkflowIO({
        prompt: graphData.output,
        extra_data: {
          extra_pnginfo: { workflow: graphData.workflow },
        },
      });

      if (responseData?.data?.inputs) {
        responseData.data.inputs = responseData.data.inputs.map((input) => {
          if (!Array.isArray(input.params)) return input;
          let params = input.params;
          if (input.name === "LoadVideo") {
            params = params.filter((p) => p.name !== "video-preview" && p.name !== "videopreview");
          }
          return params === input.params ? input : { ...input, params };
        });
      }

      this.availableParams = [];
      if (responseData?.data?.inputs && Array.isArray(responseData.data.inputs)) {
        for (const node of responseData.data.inputs) {
          if (Array.isArray(node.params)) {
            for (const param of node.params) {
              this.availableParams.push({
                nodeId: node.nodeId,
                nodeName: node.title || node.displayName || node.name,
                widgetName: param.name,
                widgetLabel: param.displayName || param.name,
                widgetType: param.type,
                defaultValue: param.defaultValue,
                checked: false,
              });
            }
          }
        }
      }

      this.render();
    } catch (error) {
      console.error("[jinja-export] Failed to fetch workflow IO:", error);
      this.availableParams = [];
      this.render();
    }
  }

  getGroupedParams() {
    const grouped = {};
    for (const param of this.availableParams) {
      if (!grouped[param.nodeId]) {
        grouped[param.nodeId] = { nodeName: param.nodeName, params: [] };
      }
      grouped[param.nodeId].params.push(param);
    }
    return grouped;
  }

  getSelectedWidgets() {
    const selected = [];
    for (const param of this.availableParams) {
      const key = `${param.nodeId}-${param.widgetName}`;
      if (this.checkedParams[key]) {
        selected.push(param);
      }
    }
    return selected;
  }

  handleCheck(param, checked) {
    const key = `${param.nodeId}-${param.widgetName}`;
    if (checked) {
      this.checkedParams[key] = true;
      this.highlightNode(param.nodeId);
      this.focusNode(param.nodeId);
    } else {
      delete this.checkedParams[key];
      const stillHasChecked = this.availableParams.some(
        (p) => p.nodeId === param.nodeId && this.checkedParams[`${p.nodeId}-${p.widgetName}`]
      );
      if (!stillHasChecked) {
        this.unhighlightNode(param.nodeId);
      }
    }
    this.updateSelectedNodes();
    this.render();
  }

  toggleSelectAll(nodeId, groupParams) {
    const allChecked = groupParams.every((p) => this.checkedParams[`${p.nodeId}-${p.widgetName}`]);
    for (const param of groupParams) {
      this.handleCheckDirect(param, !allChecked);
    }
    this.updateSelectedNodes();
    this.render();
  }

  handleCheckDirect(param, checked) {
    const key = `${param.nodeId}-${param.widgetName}`;
    if (checked) {
      this.checkedParams[key] = true;
      this.highlightNode(param.nodeId);
    } else {
      delete this.checkedParams[key];
      const stillHasChecked = this.availableParams.some(
        (p) => p.nodeId === param.nodeId && this.checkedParams[`${p.nodeId}-${p.widgetName}`]
      );
      if (!stillHasChecked) {
        this.unhighlightNode(param.nodeId);
      }
    }
  }

  updateSelectedNodes() {
    const nodeMap = {};
    for (const param of this.availableParams) {
      const key = `${param.nodeId}-${param.widgetName}`;
      if (!this.checkedParams[key]) continue;

      if (!nodeMap[param.nodeId]) {
        nodeMap[param.nodeId] = {
          id: Number(param.nodeId),
          title: param.nodeName,
          type: param.widgetType,
          comfyClass: param.widgetType,
          widgets: [],
        };
      }
      nodeMap[param.nodeId].widgets.push({
        name: param.widgetName,
        displayName: param.widgetLabel,
        value: param.defaultValue,
        type: param.widgetType,
      });
    }
    this.selectedNodes = Object.values(nodeMap);
  }

  goToStep2() {
    if (this.getSelectedWidgets().length === 0) return;
    this.currentStep = 2;
    this.render();
  }

  goToStep1() {
    this.currentStep = 1;
    this.render();
  }

  renderOutput() {
    if (!this.fullPrompt) return "";
    const replaced = JSON.parse(JSON.stringify(this.fullPrompt));
    for (const node of this.selectedNodes) {
      const nodeId = String(node.id);
      if (!replaced[nodeId] || !replaced[nodeId].inputs) continue;
      for (const w of node.widgets) {
        const varName = this.customNames[`${nodeId}-${w.name}`] || w.name;
        const defaultVal = this.toJinjaDefault(w.value);
        replaced[nodeId].inputs[w.name] = `{{ request.${varName}|default(${defaultVal}) }}`;
      }
    }
    return this.toJinjaJson(replaced, 0);
  }

  toJinjaDefault(val) {
    if (typeof val === "string") return JSON.stringify(val);
    if (typeof val === "number") return String(val);
    if (typeof val === "boolean") return String(val);
    if (val === null) return "null";
    return JSON.stringify(val);
  }

  toJinjaJson(obj, depth) {
    const pad = "  ".repeat(depth);
    const pad1 = "  ".repeat(depth + 1);
    if (obj === null) return "null";
    if (typeof obj === "number") return String(obj);
    if (typeof obj === "boolean") return String(obj);
    if (typeof obj === "string") {
      if (obj.startsWith("{{ request.") && obj.endsWith(" }}")) return obj;
      return JSON.stringify(obj);
    }
    if (Array.isArray(obj)) {
      const items = obj.map((v) => this.toJinjaJson(v, depth + 1));
      return `[${items.join(", ")}]`;
    }
    const entries = Object.entries(obj);
    const fields = entries.map(([k, v]) => {
      const val = this.toJinjaJson(v, depth + 1);
      return `${pad1}${JSON.stringify(k)}: ${val}`;
    });
    return `{\n${fields.join(",\n")}\n${pad}}`;
  }

  copyOutput() {
    const text = this.renderOutput();
    navigator.clipboard.writeText(text).then(() => {
      const btn = this.container?.querySelector(".je-copy-btn");
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = orig; }, 1500);
      }
    });
  }

  render() {
    if (this.container) this.container.remove();

    this.container = el("div", "je-overlay");
    const sidebar = el("div", "je-sidebar");
    const header = el("div", "je-header");
    const title = el("h2", "je-title", { textContent: "Jinja Export" });
    const closeBtn = el("button", "je-icon-btn", { onClick: () => this.close() });
    closeBtn.appendChild(svgIcon(ICONS.x, 18));
    header.appendChild(title);
    header.appendChild(closeBtn);
    sidebar.appendChild(header);

    const stepsBar = this.renderSteps();
    sidebar.appendChild(stepsBar);

    const content = el("div", "je-content");
    if (this.currentStep === 1) {
      content.appendChild(this.renderStep1());
    } else {
      content.appendChild(this.renderStep2());
    }
    sidebar.appendChild(content);

    const footer = el("div", "je-footer");
    footer.appendChild(this.renderFooter());
    sidebar.appendChild(footer);

    this.container.appendChild(sidebar);

    if (this.currentStep === 1 && !this.sidebarCollapsed) {
      const paramPanel = this.renderParamSelector();
      this.container.appendChild(paramPanel);
    } else if (this.currentStep === 1 && this.sidebarCollapsed) {
      const collapsedPanel = el("div", "je-collapsed-panel");
      const expandBtn = el("button", "je-icon-btn je-expand-btn", {
        onClick: () => { this.sidebarCollapsed = false; this.render(); },
        title: "Expand",
      });
      expandBtn.appendChild(svgIcon("M9 5l7 7-7 7", 18));
      collapsedPanel.appendChild(expandBtn);
      this.container.appendChild(collapsedPanel);
    }

    document.body.appendChild(this.container);
  }

  renderSteps() {
    const bar = el("div", "je-steps");
    const step1 = el("div", `je-step ${this.currentStep === 1 ? "je-step-active" : ""}`);
    step1.appendChild(el("div", "je-step-num", { textContent: "1" }));
    step1.appendChild(el("span", "", { textContent: "Select Params" }));
    bar.appendChild(step1);

    bar.appendChild(el("div", "je-step-line"));
    const step2 = el("div", `je-step ${this.currentStep === 2 ? "je-step-active" : ""}`);
    step2.appendChild(el("div", "je-step-num", { textContent: "2" }));
    step2.appendChild(el("span", "", { textContent: "Export" }));
    bar.appendChild(step2);
    return bar;
  }

  renderStep1() {
    const selected = this.getSelectedWidgets();
    if (selected.length > 0) {
      return this.renderSelectedList(selected);
    }
    const empty = el("div", "je-empty");
    const icon = el("div", "je-empty-icon");
    icon.appendChild(svgIcon(ICONS.refresh, 32));
    empty.appendChild(icon);
    empty.appendChild(el("p", "je-empty-text", { textContent: "Check the params in the right panel to select fields you want to export." }));
    empty.appendChild(el("p", "je-empty-hint", { textContent: "Selected nodes will be highlighted in purple on the canvas." }));
    empty.appendChild(el("p", "je-empty-hint", { textContent: "Click [Next] when done." }));
    return empty;
  }

  renderSelectedList(selected) {
    const container = el("div", "je-selected-list");
    const header = el("div", "je-list-header");
    header.appendChild(el("h3", "", { textContent: "Selected Params" }));
    const clearBtn = el("button", "je-text-btn", { textContent: "Clear All", onClick: () => { this.checkedParams = {}; this.customNames = {}; this.updateSelectedNodes(); this.render(); } });
    header.appendChild(clearBtn);
    container.appendChild(header);

    for (const node of this.selectedNodes) {
      const nodeEl = el("div", "je-selected-node");
      const nodeHeader = el("div", "je-selected-node-header");
      nodeHeader.appendChild(el("span", "je-node-title", { textContent: node.title }));
      nodeHeader.appendChild(el("span", "je-node-count", { textContent: `${node.widgets.length}` }));
      nodeEl.appendChild(nodeHeader);

      for (const w of node.widgets) {
        const paramKey = `${node.id}-${w.name}`;
        const varName = this.customNames[paramKey] || w.name;
        const isEditing = this.editingKey === paramKey;

        const widgetEl = el("div", "je-selected-widget");

        if (isEditing) {
          const input = el("input", "je-rename-input", {
            type: "text",
            value: varName,
          });
          input.addEventListener("blur", () => {
            this.setCustomName(paramKey, input.value.trim() || w.name);
            this.editingKey = null;
          });
          input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              this.setCustomName(paramKey, input.value.trim() || w.name);
              this.editingKey = null;
              this.render();
            } else if (e.key === "Escape") {
              this.editingKey = null;
              this.render();
            }
          });
          widgetEl.appendChild(input);
          setTimeout(() => { input.focus(); input.select(); }, 0);
        } else {
          widgetEl.appendChild(el("span", "je-widget-name", { textContent: w.displayName }));
          widgetEl.appendChild(el("span", "je-widget-arrow", { textContent: "→" }));
          widgetEl.appendChild(el("span", "je-widget-varname", {
            textContent: varName,
            onClick: () => { this.editingKey = paramKey; this.render(); },
          }));
        }

        widgetEl.appendChild(el("span", "je-widget-value", { textContent: String(w.value ?? "").substring(0, 30) }));
        const removeBtn = el("button", "je-icon-btn je-icon-btn-sm", {
          onClick: () => {
            delete this.checkedParams[`${node.id}-${w.name}`];
            delete this.customNames[paramKey];
            const stillHasChecked = this.availableParams.some(
              (p) => p.nodeId === String(node.id) && this.checkedParams[`${p.nodeId}-${p.widgetName}`]
            );
            if (!stillHasChecked) this.unhighlightNode(node.id);
            this.updateSelectedNodes();
            this.render();
          },
        });
        removeBtn.appendChild(svgIcon(ICONS.x, 12));
        widgetEl.appendChild(removeBtn);
        nodeEl.appendChild(widgetEl);
      }
      container.appendChild(nodeEl);
    }
    return container;
  }

  setCustomName(paramKey, name) {
    if (name) {
      this.customNames[paramKey] = name;
    } else {
      delete this.customNames[paramKey];
    }
  }

  renderStep2() {
    const container = el("div", "je-export-step");
    const text = this.renderOutput();
    const pre = el("pre", "je-output-json", { textContent: text });
    container.appendChild(pre);

    const btnRow = el("div", "je-export-actions");
    const copyBtn = el("button", "je-btn je-btn-primary je-copy-btn", { textContent: "Copy to Clipboard", onClick: () => this.copyOutput() });
    copyBtn.insertBefore(svgIcon(ICONS.copy, 14), copyBtn.firstChild);
    btnRow.appendChild(copyBtn);
    container.appendChild(btnRow);
    return container;
  }

  renderFooter() {
    const footer = el("div", "je-footer-inner");
    if (this.currentStep === 1) {
      const nextBtn = el("button", "je-btn je-btn-primary je-btn-block", {
        textContent: "Next",
        disabled: this.getSelectedWidgets().length === 0,
        onClick: () => this.goToStep2(),
      });
      nextBtn.appendChild(svgIcon(ICONS.arrowRight, 14));
      footer.appendChild(nextBtn);
    } else {
      const backBtn = el("button", "je-btn je-btn-secondary", {
        textContent: "Back",
        onClick: () => this.goToStep1(),
      });
      backBtn.insertBefore(svgIcon(ICONS.chevronLeft, 14), backBtn.firstChild);
      footer.appendChild(backBtn);

      const exportBtn = el("button", "je-btn je-btn-primary", { textContent: "Done", onClick: () => this.close() });
      exportBtn.insertBefore(svgIcon(ICONS.send, 14), exportBtn.firstChild);
      footer.appendChild(exportBtn);
    }
    return footer;
  }

  renderParamSelector() {
    const grouped = this.getGroupedParams();
    const panel = el("div", "je-param-panel");
    const panelHeader = el("div", "je-param-header");
    panelHeader.appendChild(el("h3", "", { textContent: "Select Params" }));
    const collapseBtn = el("button", "je-icon-btn", {
      onClick: () => { this.sidebarCollapsed = true; this.render(); },
    });
    collapseBtn.appendChild(svgIcon(ICONS.chevronLeft, 14));
    panelHeader.appendChild(collapseBtn);
    panel.appendChild(panelHeader);

    const panelContent = el("div", "je-param-content");

    if (this.availableParams.length === 0) {
      panelContent.appendChild(el("div", "je-empty-params", { textContent: "No configurable params found" }));
    } else {
      for (const [nodeId, group] of Object.entries(grouped)) {
        const isCollapsed = this.collapsedNodes[nodeId];
        const allChecked = group.params.every((p) => this.checkedParams[`${p.nodeId}-${p.widgetName}`]);
        const someChecked = group.params.some((p) => this.checkedParams[`${p.nodeId}-${p.widgetName}`]);

        const nodeEl = el("div", `je-param-group ${this.highlightedNodeId === nodeId ? "je-param-highlighted" : ""}`);
        nodeEl.setAttribute("data-node-id", nodeId);

        const groupHeader = el("div", "je-param-group-header");

        const collapseToggle = el("button", "je-icon-btn je-icon-btn-sm", {
          onClick: () => { this.collapsedNodes[nodeId] = !this.collapsedNodes[nodeId]; this.render(); },
        });
        collapseToggle.appendChild(svgIcon(isCollapsed ? ICONS.chevronDown : ICONS.chevronUp, 12));
        groupHeader.appendChild(collapseToggle);

        const nameSpan = el("span", "je-param-node-name", {
          textContent: group.nodeName,
          onClick: () => this.focusNode(nodeId),
        });
        groupHeader.appendChild(nameSpan);

        groupHeader.appendChild(el("span", "je-param-count", { textContent: `(${group.params.length})` }));

        const checkAllBtn = el("button", `je-check-box ${allChecked ? "je-check-checked" : someChecked ? "je-check-partial" : ""}`, {
          onClick: () => this.toggleSelectAll(nodeId, group.params),
        });
        if (allChecked) checkAllBtn.appendChild(svgIcon(ICONS.check, 12));
        else if (someChecked) {
          const dot = el("div", "je-check-dot");
          checkAllBtn.appendChild(dot);
        }
        groupHeader.appendChild(checkAllBtn);

        nodeEl.appendChild(groupHeader);

        if (!isCollapsed) {
          const paramList = el("div", "je-param-list");
          for (const param of group.params) {
            if (param.widgetName === "model_version_id") continue;
            const key = `${param.nodeId}-${param.widgetName}`;
            const isChecked = !!this.checkedParams[key];
            const label = el("label", "je-param-item");

            const checkBox = el("button", `je-check-box ${isChecked ? "je-check-checked" : ""}`, {
              onClick: () => this.handleCheck(param, !isChecked),
            });
            if (isChecked) checkBox.appendChild(svgIcon(ICONS.check, 12));
            label.appendChild(checkBox);

            const hiddenInput = el("input", "", { type: "checkbox", checked: isChecked });
            hiddenInput.style.display = "none";
            label.appendChild(hiddenInput);

            label.appendChild(el("span", "je-param-name", {
              textContent: param.widgetLabel || param.widgetName,
              title: param.widgetLabel || param.widgetName,
            }));

            paramList.appendChild(label);
          }
          nodeEl.appendChild(paramList);
        }
        panelContent.appendChild(nodeEl);
      }
    }
    panel.appendChild(panelContent);
    return panel;
  }
}

const dialog = new JinjaExportDialog();
window.jinjaExportDialog = dialog;

app.registerExtension({
  name: `${PLUGIN_NAME}.main`,
  commands: [
    {
      id: `${PLUGIN_NAME}.publish`,
      label: "Jinja Export",
      icon: "pi pi-send",
      function: () => dialog.open(),
    },
  ],
  menuCommands: [
    {
      path: ["Jinja Export"],
      commands: [`${PLUGIN_NAME}.publish`],
    },
  ],
  async setup() {
    const existingBtn = document.querySelector("#jinja-export-btn");
    if (existingBtn) return;
    const btn = document.createElement("button");
    btn.id = "jinja-export-btn";
    btn.textContent = "🚀 Jinja Export";
    btn.style.cssText = `
      position:fixed; bottom:60px; right:16px; z-index:9999;
      padding:8px 16px; background:#7c3aed; color:#fff; border:none;
      border-radius:6px; cursor:pointer; font-size:13px; font-weight:500;
      box-shadow:0 2px 8px rgba(124,58,237,0.4);
      transition:background 0.15s;
    `;
    btn.onmouseover = () => { btn.style.background = "#6d28d9"; };
    btn.onmouseout = () => { btn.style.background = "#7c3aed"; };
    btn.onclick = () => dialog.open();
    document.body.appendChild(btn);
  },
});
