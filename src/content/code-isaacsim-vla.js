"use strict";

// Các thành phần có mã của MyLovelyAxe/isaacsim_vla_ws, bản 1a8a922 ngày 21/06/2026. Nhánh mặc định của repo là
// robot/so101_new_calib nên liên kết dùng permalink theo commit. Repo chưa ghi giấy phép.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/MyLovelyAxe/isaacsim_vla_ws";
  const base = `${repo}/tree/1a8a9220c0ba7d6ebf0b93365bc296455272a5c0/`;

  const groups = [
    {
      id: "vla",
      name: "Isaac Sim và VLA trên ROS 2",
      about:
        "Workspace ROS 2 Humble nối Isaac Sim 5.1 với model VLA SmolVLA chạy trên máy trạm hoặc Jetson Orin Nano. Repo chưa ghi giấy phép.",
      tracks: ["robot"],
    },
  ];

  // Mã|nhóm|đường dẫn trong repo|tên|mô tả.
  const items = `
I001|vla|src/vla_center|vla_center ROS 2 package|Gói ROS 2 chuyển ảnh camera, trạng thái khớp và hành động giữa Isaac Sim và SmolVLA qua ZMQ.
I002|vla|safety_estimator|Safety estimator|Mạng nơ-ron chấm điểm rủi ro của hành động VLA đề xuất dựa trên lịch sử ngắn, kèm mã huấn luyện.
I003|vla|isaacsim_scene|Isaac Sim scene scripts|Script dựng cảnh trong Isaac Sim: thêm khối hộp và đặt lại vị trí khối.
I004|vla|bash|Isaac Sim and ROS 2 helper scripts|Script khởi động Isaac Sim với tay máy SO-101, xem ảnh camera trong RViz2 và gửi lệnh khớp thử.
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, path, name, note] = line.split("|");
      const url = base + path.split("/").map(encodeURIComponent).join("/");
      return { id, group, name, note, meta: path, tags: [], links: [{ kind: "code", url }] };
    });

  return {
    id: "isaacsim-vla",
    order: 7,
    name: "isaacsim_vla_ws",
    short: "Isaac Sim VLA",
    icon: "robot",
    revision: "1a8a922",
    updated: "2026-06-21",
    repo,
    groups,
    items,
  };
})());
