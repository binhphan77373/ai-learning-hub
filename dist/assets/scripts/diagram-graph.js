"use strict";

window.AI_DEPENDENCY_GRAPH = (() => {
  function ranks(orderedModules) {
    const rankById = new Map();
    const layers = [];
    for (const module of orderedModules) {
      const rank = Math.max(-1, ...module.prereq.map((id) => rankById.get(id))) + 1;
      rankById.set(module.id, rank);
      (layers[rank] ??= []).push(module);
    }
    return layers;
  }

  function connect(graph) {
    const canvas = graph.querySelector("canvas");
    const context = canvas.getContext("2d");
    const theme = getComputedStyle(graph);
    const edgeColor = theme.getPropertyValue("--blue-outline");
    const activeColor = theme.getPropertyValue("--blue");
    const dimmedColor = theme.getPropertyValue("--line");
    const nodes = [...graph.querySelectorAll("[data-graph-node]")];
    const edges = nodes.flatMap((target) =>
      target.dataset.prerequisites
        .split(" ")
        .filter(Boolean)
        .map((source) => ({
          source,
          target: target.dataset.graphNode,
        })),
    );
    const vertical = matchMedia("(max-width: 700px)");
    const listeners = new AbortController();
    let animation;
    let hovered = "";
    let focused = "";

    function draw() {
      const frame = graph.getBoundingClientRect();
      if (!frame.width || !frame.height || !context) return;
      const ratio = Math.min(devicePixelRatio || 1, 2, 4096 / frame.width, 4096 / frame.height);
      const width = Math.ceil(frame.width * ratio);
      const height = Math.ceil(frame.height * ratio);
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, frame.width, frame.height);
      const boxes = new Map(
        nodes.map((node) => [node.dataset.graphNode, node.getBoundingClientRect()]),
      );
      const active = hovered || focused;

      function paint({ source, target }, emphasized, lane) {
        const from = boxes.get(source);
        const to = boxes.get(target);
        if (!from || !to) return;
        const x1 = (vertical.matches ? from.left : from.right) - frame.left;
        const x2 = to.left - frame.left - 3;
        const y1 = from.top + from.height / 2 - frame.top;
        const y2 = to.top + to.height / 2 - frame.top;
        context.strokeStyle = emphasized ? activeColor : active ? dimmedColor : edgeColor;
        context.lineWidth = emphasized ? 2.4 : 1.25;
        context.beginPath();
        context.moveTo(x1, y1);
        if (vertical.matches) {
          const gutter = Math.max(4, Math.min(x1, x2) - 11 - (lane % 3) * 5);
          context.quadraticCurveTo(gutter, y1, gutter, y1 + 9);
          context.lineTo(gutter, y2 - 9);
          context.quadraticCurveTo(gutter, y2, x2, y2);
        } else {
          const midpoint = (x1 + x2) / 2;
          context.bezierCurveTo(midpoint, y1, midpoint, y2, x2, y2);
        }
        context.moveTo(x2 - 5, y2 - 3.5);
        context.lineTo(x2, y2);
        context.lineTo(x2 - 5, y2 + 3.5);
        context.stroke();
      }

      const relates = ({ source, target }) => active && (source === active || target === active);
      edges.forEach((edge, lane) => {
        if (!relates(edge)) paint(edge, false, lane);
      });
      edges.forEach((edge, lane) => {
        if (relates(edge)) paint(edge, true, lane);
      });
    }

    function scheduleDraw() {
      cancelAnimationFrame(animation);
      animation = requestAnimationFrame(draw);
    }

    for (const node of nodes) {
      const id = node.dataset.graphNode;
      const options = { signal: listeners.signal };
      node.addEventListener(
        "pointerenter",
        () => {
          hovered = id;
          scheduleDraw();
        },
        options,
      );
      node.addEventListener(
        "pointerleave",
        () => {
          hovered = "";
          scheduleDraw();
        },
        options,
      );
      node.addEventListener(
        "focusin",
        () => {
          focused = id;
          scheduleDraw();
        },
        options,
      );
      node.addEventListener(
        "focusout",
        () => {
          focused = "";
          scheduleDraw();
        },
        options,
      );
    }

    const observer = new ResizeObserver(scheduleDraw);
    observer.observe(graph);
    vertical.addEventListener("change", scheduleDraw, { signal: listeners.signal });
    scheduleDraw();
    return () => {
      listeners.abort();
      observer.disconnect();
      cancelAnimationFrame(animation);
    };
  }

  return { ranks, connect };
})();
