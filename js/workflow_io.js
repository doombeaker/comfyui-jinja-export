/**
 * Workflow IO parser for jinja-export
 * Ported from bizydraft/js/workflow_io.js
 * Extracts input parameters from workflow graph data
 */

const BASIC_TYPES = ["number", "string", "boolean"];

function isBasicType(val) {
  return BASIC_TYPES.includes(typeof val);
}

function getInputParams(prompt) {
  const inputParams = [];
  for (const [nodeId, node] of Object.entries(prompt)) {
    const classType = node.class_type;
    const inputs = node.inputs || {};
    for (const [k, v] of Object.entries(inputs)) {
      if (isBasicType(v)) {
        inputParams.push({
          node_id: nodeId,
          class_type: classType,
          param_name: k,
          param_value: v,
        });
      }
    }
  }
  return inputParams;
}

function getLeafNodesFromPrompt(prompt, workflow) {
  const referenced = new Set();

  if (workflow && Array.isArray(workflow.links)) {
    for (const link of workflow.links) {
      if (Array.isArray(link) && link.length > 1) {
        referenced.add(String(link[1]));
      }
    }
  } else {
    for (const [nodeId, node] of Object.entries(prompt)) {
      const inputs = node.inputs || {};
      for (const v of Object.values(inputs)) {
        if (Array.isArray(v) && v.length > 0 && (typeof v[0] === "string" || typeof v[0] === "number")) {
          referenced.add(String(v[0]));
        }
      }
    }
  }

  const allNodes = new Set(Object.keys(prompt));
  return new Set([...allNodes].filter((x) => !referenced.has(x)));
}

function getNodeIdFromWfNodes(wfNodes, nodeId) {
  for (const wfNode of wfNodes) {
    if (String(wfNode.id || 0) === nodeId) return wfNode;
  }
  return null;
}

function summarizeParams(inputParams, excludeNodeIds, wfNodes) {
  const summary = {};
  for (const param of inputParams) {
    const nodeId = param.node_id;
    if (excludeNodeIds.has(nodeId)) continue;

    const wfNode = getNodeIdFromWfNodes(wfNodes, nodeId);
    let title = param.class_type;
    if (wfNode && wfNode.title) title = wfNode.title;

    const key = `${param.class_type}_${nodeId}`;
    if (!summary[key]) {
      summary[key] = {
        name: param.class_type,
        displayName: param.class_type,
        nodeId: nodeId,
        params: [],
        title: title,
      };
    }

    let paramType = typeof param.param_value;
    if (paramType === "number") {
      paramType = Number.isInteger(param.param_value) ? "INT" : "FLOAT";
    } else {
      paramType = paramType.toUpperCase();
    }

    summary[key].params.push({
      name: param.param_name,
      displayName: param.param_name,
      type: paramType,
      defaultValue: param.param_value,
    });
  }

  return Object.values(summary);
}

function parseWorkflowIO(requestData) {
  const prompt = requestData.prompt || {};
  const extraData = requestData.extra_data || {};
  const extraPnginfo = extraData.extra_pnginfo || {};
  const workflow = extraPnginfo.workflow || {};
  const wfNodes = workflow.nodes || [];

  const leafNodes = getLeafNodesFromPrompt(prompt, workflow);
  const outputNodes = [];
  for (const nodeId of leafNodes) {
    const node = prompt[nodeId];
    const classType = node.class_type;
    const wfNode = getNodeIdFromWfNodes(wfNodes, nodeId);
    let title = classType;
    if (wfNode && wfNode.title) title = wfNode.title;
    outputNodes.push({ nodeId, name: classType, displayName: classType, title, params: [] });
  }

  const inputParams = getInputParams(prompt);
  const inputSummary = summarizeParams(inputParams, leafNodes, wfNodes);

  return { data: { inputs: inputSummary, outputs: outputNodes } };
}

export { parseWorkflowIO, isBasicType, getInputParams, getLeafNodesFromPrompt, summarizeParams };
