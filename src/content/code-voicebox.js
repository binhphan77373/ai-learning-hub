"use strict";

(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/jamiepine/voicebox";
  // Bản phát hành v0.7.3. Các liên kết trỏ đến đúng hàm xử lý trong bản này.
  const revision = "bb38a11a1bdbcc01103a3c6312baf8af767e3ac4";
  const items = [
    {
      id: "VB001", name: "Chép lời và tạo phụ đề",
      note: "Gửi cùng một bản thu đến /v1/audio/transcriptions với model=whisper-1. Đổi response_format từ json sang srt. Bản v0.7.3 tạo một đoạn phụ đề duy nhất cho cả tệp.",
      meta: "AU02 · AU14", tracks: ["audio"], tags: ["Whisper", "STT"], path: "routes/openai_compat.py#L568",
    },
    {
      id: "VB002", name: "Tạo giọng đọc từ văn bản",
      note: "Gọi /v1/audio/speech với model=tts-1. Giữ nguyên nội dung (input) và giọng đọc (voice), đổi speed từ 1 lên 1.25 rồi so sánh thời lượng hai tệp WAV.",
      meta: "AU04 · AU14", tracks: ["audio"], tags: ["TTS", "REST API"], path: "routes/openai_compat.py#L394",
    },
    {
      id: "VB003", name: "Cho AI agent đọc câu trả lời qua MCP",
      note: "Chọn giọng bằng voicebox_list_profiles. Gọi voicebox_speak để đọc cùng một câu, lần đầu có profile, lần sau bỏ qua. Khi đó, Voicebox ưu tiên giọng đã gán cho ứng dụng MCP rồi mới đến giọng mặc định chung.",
      meta: "AG02 · AU06", tags: ["MCP", "Python"], path: "mcp_server/tools.py#L41",
    },
  ];

  return {
    id: "voicebox", order: 9, name: "Voicebox", short: "Voicebox", icon: "wave",
    revision: revision.slice(0, 7), updated: "2026-12-11", repo,
    groups: [{
      id: "voice", name: "Xử lý giọng nói trên máy cá nhân",
      about: "Mở Voicebox v0.7.3, chuẩn bị một bản thu ngắn và chọn mô hình hỗ trợ ngôn ngữ bạn muốn thử. Với bài MCP, hãy lưu hồ sơ giọng nói và đặt làm mặc định.",
      tracks: ["audio", "agents"],
    }],
    items: items.map(({ path, ...item }) => ({
      ...item, group: "voice", links: [{ kind: "code", url: `${repo}/blob/${revision}/backend/${path}` }],
    })),
  };
})());
