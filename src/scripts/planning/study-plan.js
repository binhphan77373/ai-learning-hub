export function planGoal(model, id) {
  const { t, pathById, trackById, guideById, modulesByTrack, projectById } = model;
  const path = pathById.get(id);
  if (path) {
    return {
      core: path.id === "core",
      title: t`Chuyên sâu: ${path.name}`,
      about: path.about,
      goals: path.id === "core" ? [] : path.goals,
      project: projectById.get(path.project),
      name: path.name,
    };
  }
  const track = typeof id === "string" && id.startsWith("track:") && trackById.get(id.slice(6));
  if (!track) return undefined;
  const guide = guideById.get(track.id);
  return {
    core: false,
    title: t`Chuyên ngành: ${track.name}`,
    about: guide.outcome,
    goals: modulesByTrack.get(track.id).map((module) => module.id),
    project: projectById.get(guide.project),
    name: track.name,
  };
}

// Cùng thứ tự cho kế hoạch, bảng học phần và các tệp xuất.
export function studyPlan(model, goal, scope) {
  const { t, withPrerequisites, stages, coreIds } = model;
  const target = withPrerequisites(goal.goals.concat(goal.project?.prereq ?? []));
  const targetIds = new Set(target.map((module) => module.id));
  const optional = goal.core
    ? []
    : stages.flatMap((stage) => stage.modules).filter((module) => !targetIds.has(module.id));
  const included = goal.core || scope === "full" ? coreIds : targetIds;
  const item = (module) => ({ id: module.id, name: module.name, module });
  const phases = stages.map((stage) => ({
    key: stage.id,
    title: stage.title,
    note: stage.result,
    items: stage.modules.filter((module) => included.has(module.id)).map(item),
  }));
  const extra = target.filter((module) => !coreIds.has(module.id));
  if (extra.length) {
    phases.push({ key: "chuyen-sau", title: goal.title, note: goal.about, items: extra.map(item) });
  }
  const modules = phases.flatMap((phase) => phase.items.map((item) => item.module));
  if (goal.project) {
    const { project } = goal;
    phases.push({
      key: "du-an",
      title: t`Dự án: ${project.name}`,
      note: project.deliver,
      items: [{ id: project.id, name: project.name, project }],
    });
  }
  return { goal, optional, modules, extra, phases: phases.filter((phase) => phase.items.length) };
}

export function pathPlan(model, path, scope) {
  const plan = studyPlan(model, planGoal(model, path.id), scope);
  const milestones = plan.modules.filter((module) => path.goals.includes(module.id));
  return { ...plan, milestones };
}

export function pathScopeField({ html, t, esc, optionList }, scope, { disabled = false } = {}) {
  const options = [
    { id: "full", name: t("Học đủ nền tảng chung") },
    { id: "lean", name: t("Chỉ học phần cần cho mục tiêu") },
  ];
  return html`<label class="path-scope-field">Phạm vi
    <span class="select-field"><select id="path-scope"${disabled ? " disabled" : ""}>${optionList(options, scope)}</select></span>
  </label><noscript><p>${esc(options[0].name)}</p></noscript>`;
}
