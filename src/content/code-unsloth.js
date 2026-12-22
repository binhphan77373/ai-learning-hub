"use strict";

// Notebook trong unslothai/notebooks (giấy phép LGPL-3.0), đối chiếu bản f26bcac ngày 11/12/2026: 181 notebook
// không trùng nhau ở phần Colab của README và 7 notebook có trong nb/ nhưng README chưa liệt kê
// (Advanced Llama GRPO LoRA, Gemma 4 12B, Meta Synthetic Data). Bản Kaggle, AMD, Intel và HuggingFace Course
// là bản sao cùng nội dung trong nb/ nên không tách thẻ. Tên model lấy theo mã nạp model trong notebook khi
// tên trong README khác (Openenv Wordle chạy Gemma 3 1B, Advanced GRPO chạy Llama 3.2 3B).
// GPU lấy từ dòng "To run this..." ở đầu notebook; để trống khi notebook không ghi.
// Bốn notebook nằm ngoài repo: ba notebook Google Drive (ChatML, KTO, nhiều bộ dữ liệu) và bản phân loại
// văn bản của timothelaborie.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/unslothai/notebooks";
  const colab = "https://colab.research.google.com/github/unslothai/notebooks/blob/main/nb/";

  const groups = [
    {
      id: "chat",
      name: "Hội thoại và làm theo chỉ dẫn",
      about:
        "Tinh chỉnh LoRA hoặc QLoRA cho hội thoại, làm theo chỉ dẫn và suy luận trên nhiều họ model mở. Mỗi thẻ mở thẳng notebook trên Colab; thư mục nb/ còn bản Kaggle và AMD của phần lớn notebook.",
      tracks: ["llm"],
    },
    {
      id: "rl",
      name: "GRPO, DPO và học tăng cường",
      about:
        "Học tăng cường và học theo sở thích: thưởng cho đáp án toán đúng, chơi trò chơi, tự viết kernel và căn chỉnh theo phản hồi.",
      tracks: ["rl", "llm"],
    },
    {
      id: "vision",
      name: "Thị giác, đa phương thức và OCR",
      about:
        "Tinh chỉnh model thị giác–ngôn ngữ, model đa phương thức và OCR trên dữ liệu ảnh kèm văn bản.",
      tracks: ["cv", "gen", "llm"],
    },
    {
      id: "speech",
      name: "Giọng nói và âm thanh",
      about:
        "Tổng hợp giọng nói, chép lời và tinh chỉnh phần nghe của model đa phương thức.",
      tracks: ["audio", "llm"],
    },
    {
      id: "embed",
      name: "Embedding và phân loại văn bản",
      about:
        "Tinh chỉnh model embedding cho tìm kiếm ngữ nghĩa và model phân loại văn bản.",
      tracks: ["rag", "llm"],
    },
    {
      id: "tools",
      name: "Gọi công cụ",
      about:
        "Dạy model nhỏ gọi hàm, gọi công cụ qua nhiều lượt và điều khiển hành động trên điện thoại.",
      tracks: ["agents", "llm"],
    },
    {
      id: "deploy",
      name: "Lượng tử hóa, suy luận và triển khai",
      about:
        "Huấn luyện trên trọng số lượng tử hóa, chạy suy luận và xuất model sang điện thoại, Ollama hoặc ExecuTorch.",
      tracks: ["sys", "llm"],
    },
    {
      id: "data",
      name: "Tiền huấn luyện tiếp, chưng cất và dữ liệu",
      about:
        "Tiền huấn luyện tiếp trên văn bản thô, chưng cất tri thức, sinh dữ liệu tổng hợp và các cách dùng dữ liệu khác.",
      tracks: ["llm"],
    },
  ];

  // Mã tác vụ|nhãn hiện trên thẻ|mô tả chung cho mọi notebook cùng tác vụ.
  const tasks = new Map(
    `
conv|Conversational|Tinh chỉnh LoRA cho hội thoại nhiều lượt theo chat template của model.
alpaca|Alpaca|Tinh chỉnh làm theo chỉ dẫn trên dữ liệu kiểu Alpaca gồm instruction, input và output.
chatml|ChatML|Tinh chỉnh hội thoại theo định dạng ChatML trên dữ liệu kiểu ShareGPT.
reason|Reasoning|Trộn dữ liệu suy luận toán với hội thoại thường để model giữ cả chế độ suy luận lẫn trả lời nhanh.
thinking|Thinking|Tinh chỉnh khả năng suy luận từng bước trên dữ liệu toán OpenMathReasoning.
moe|MoE|Tinh chỉnh model Mixture-of-Experts, mỗi token chỉ kích hoạt một phần tham số.
finetune|Fine-tuning|Quy trình LoRA đầy đủ: nạp model, chuẩn bị dữ liệu, huấn luyện, chạy thử và lưu model.
longctx|500K context|Tinh chỉnh với ngữ cảnh rất dài nhờ các tối ưu bộ nhớ của Unsloth.
code|CodeForces CoT|Tinh chỉnh suy luận lập trình thi đấu trên lời giải chain-of-thought của CodeForces.
grpo-gsm8k|GRPO · GSM8K|Huấn luyện suy luận toán bằng GRPO, thưởng khi đáp án GSM8K đúng và đúng định dạng.
grpo-dapo|GRPO · DAPO Math|Huấn luyện suy luận toán bằng GRPO trên bộ đề DAPO Math.
grpo-deepscaler|GRPO · DeepScaleR|Huấn luyện suy luận toán bằng GRPO trên bộ đề DeepScaleR.
grpo-kernel|GRPO · CUDA kernel|Dùng GRPO để model tự viết kernel nhân ma trận nhanh hơn, có biện pháp chống reward hacking.
game-2048|RL · 2048|Dạy model lập chiến lược chơi 2048 bằng học tăng cường.
sudoku|RL · Sudoku|Dạy model giải Sudoku bằng học tăng cường.
minesweeper|RL · Minesweeper|Dạy model chơi dò mìn bằng học tăng cường GRPO.
wordle|RL · Wordle|Dạy model chơi Wordle bằng GRPO trong môi trường OpenEnv.
multienv|RL · Multi-environment|Huấn luyện học tăng cường trên nhiều môi trường NeMo Gym cùng lúc.
vision-math|GRPO · Vision Math|Dạy model thị giác giải toán có hình bằng GRPO.
grpo-tools|GRPO · Tool use|Dạy model gọi công cụ tính toán qua nhiều lượt để giải toán, huấn luyện bằng GRPO.
ppo|PPO|RLHF kiểu cổ điển: reward model chấm câu trả lời và PPO đẩy model về phía câu trả lời điểm cao.
dpo|DPO|Tinh chỉnh theo sở thích bằng DPO trên cặp câu trả lời được chọn và bị loại.
orpo|ORPO|Gộp tinh chỉnh chỉ dẫn và học sở thích vào một bước huấn luyện bằng ORPO.
kto|KTO|Tinh chỉnh theo nhãn tốt hoặc xấu của từng câu trả lời bằng KTO, không cần cặp so sánh.
vision|Vision|Tinh chỉnh model thị giác–ngôn ngữ trên cặp ảnh và văn bản.
multimodal|Multimodal|Chạy thử rồi tinh chỉnh model nhận nhiều loại đầu vào như văn bản, ảnh và âm thanh.
decision|Decision Model|Gắn đầu chấm điểm vào LLM để chọn một phương án kèm xác suất thay vì sinh văn bản.
ocr|OCR|Tinh chỉnh model OCR đọc chữ trong ảnh tài liệu.
ocr-eval-set|OCR · CER|Đo tỉ lệ lỗi ký tự (CER) trên cả tập đánh giá trước và sau khi tinh chỉnh OCR.
ocr-eval|OCR · CER|Đo tỉ lệ lỗi ký tự (CER) trên một mẫu trước và sau khi tinh chỉnh OCR.
tts|TTS|Tinh chỉnh model chuyển văn bản thành giọng nói theo giọng đọc trong dữ liệu.
stt|STT|Tinh chỉnh Whisper để chép lời chính xác hơn trên dữ liệu giọng nói riêng.
audio|Audio|Tinh chỉnh phần nghe của model đa phương thức để chép lời và dịch âm thanh.
embed|Embeddings|Tinh chỉnh model embedding cho tìm kiếm ngữ nghĩa trên dữ liệu riêng.
embed-image|Image Embeddings|Tinh chỉnh embedding chung cho ảnh và văn bản.
embed-audio|Audio Embeddings|Tinh chỉnh embedding chung cho âm thanh và văn bản.
search-multi|Multimodal Search|Tìm văn bản, ảnh và âm thanh bằng cùng một model embedding và đo Recall@K.
classify|Classification|Tinh chỉnh model phân loại văn bản vào các nhãn cho trước.
tools|Tool Calling|Tinh chỉnh model gọi hàm: chọn đúng công cụ và điền tham số dạng JSON.
tools-multi|Multi-turn Tool Calling|Tinh chỉnh gọi công cụ qua nhiều lượt hội thoại, nhận kết quả rồi trả lời.
tools-reason|Tool Calling · Thinking|Tinh chỉnh gọi công cụ kèm phần suy nghĩ trước khi gọi, theo định dạng của FunctionGemma.
mobile|Mobile Actions|Tinh chỉnh model gọi các hành động trên điện thoại như tạo lịch hẹn hay đặt báo thức.
lmstudio|LM Studio|Tinh chỉnh model gọi hàm rồi nạp vào LM Studio để chạy cục bộ.
studio|Unsloth Studio|Chạy Unsloth Studio trên Colab: giao diện web để chat với model và tinh chỉnh không cần viết mã.
inference|Inference|Chỉ chạy suy luận với model có sẵn, không có bước huấn luyện.
gguf|GGUF|Huấn luyện LoRA ngay trên trọng số GGUF lượng tử hóa, cùng tệp dùng để chạy với llama.cpp.
nf4|NF4|Huấn luyện LoRA trên model nạp ở dạng 4-bit NF4.
fp8|FP8|Huấn luyện LoRA trên trọng số FP8 của model MoE lớn.
bf16|BF16|Huấn luyện LoRA ở độ chính xác BF16 đầy đủ trên GPU nhiều bộ nhớ.
qat|QAT|Huấn luyện có mô phỏng lượng tử hóa (QAT) để model giữ chất lượng sau khi nén.
phone|Phone Deployment|Tinh chỉnh model nhỏ rồi xuất để chạy trên điện thoại.
executorch|ExecuTorch|Tinh chỉnh model nhỏ có suy luận rồi xuất sang ExecuTorch để chạy trên thiết bị.
ollama|Ollama|Tinh chỉnh rồi xuất model để chạy cục bộ bằng Ollama.
completion|Text Completion|Tinh chỉnh model viết tiếp văn bản thô, không dùng chat template.
cpt|Continued Pretraining|Tiền huấn luyện tiếp trên văn bản thô để model học ngôn ngữ hoặc lĩnh vực mới.
translation|New language|Tiền huấn luyện tiếp trên Wikipedia tiếng Hàn rồi tinh chỉnh chỉ dẫn bằng dữ liệu Alpaca đã dịch, để model dùng được ngôn ngữ mới.
distill|Knowledge Distillation|Model học sinh nhỏ học theo phân phối đầu ra của model thầy lớn hơn.
raft|RAFT|Tinh chỉnh kèm ngữ cảnh truy hồi để model học trả lời từ tài liệu, kể cả khi có tài liệu nhiễu.
diffusion|Diffusion LM|Tinh chỉnh model ngôn ngữ khuếch tán giải Sudoku bằng cách sửa nhiều ô song song qua từng bước.
datasets|Multiple Datasets|Gộp nhiều bộ dữ liệu hội thoại vào một lần tinh chỉnh.
synthetic|Synthetic Data|Sinh cặp hỏi đáp tổng hợp từ tài liệu bằng synthetic-data-kit rồi tinh chỉnh trên đó.
`
      .trim()
      .split("\n")
      .map((line) => {
        const [id, label, note] = line.split("|");
        return [id, { label, note }];
      }),
  );

  // Mã|nhóm|tác vụ|tên model|thẻ thêm|GPU|tệp trong nb/ hoặc liên kết Colab đầy đủ.
  const items = `
U001|chat|finetune|gpt-oss (20B)||GPU T4 miễn phí|gpt-oss-(20B)-Fine-tuning.ipynb
U002|chat|reason|Qwen3 (14B)||GPU T4 miễn phí|Qwen3_(14B)-Reasoning-Conversational.ipynb
U003|chat|alpaca|Mistral v0.3 (7B)||GPU T4 miễn phí|Mistral_v0.3_(7B)-Alpaca.ipynb
U004|chat|alpaca|Llama 3.1 (8B)||GPU T4 miễn phí|Llama3.1_(8B)-Alpaca.ipynb
U005|chat|conv|Llama 3.2 (1B + 3B)||GPU T4 miễn phí|Llama3.2_(1B_and_3B)-Conversational.ipynb
U006|chat|conv|Phi-4 (14B)||GPU T4 miễn phí|Phi_4-Conversational.ipynb
U007|chat|conv|Gemma 4 (31B)||GPU A100|Gemma4_(31B)-Text.ipynb
U008|chat|conv|Gemma 4 (E4B)||GPU L4|Gemma4_(E4B)-Text.ipynb
U009|chat|conv|Gemma 4 (26B-A4B)||GPU A100|Gemma4_(26B_A4B)-Text.ipynb
U010|chat|conv|Gemma 4 (E2B)||GPU T4 miễn phí|Gemma4_(E2B)-Text.ipynb
U011|chat|conv|Gemma 4 (12B)||GPU A100|Gemma4_(12B)_Text.ipynb
U012|chat|conv|DeepSeek V4.1 Flash (748B-A16B)|GGUF|GPU A100|DeepSeek_V4.1_Flash_(748B-A16B)-Conversational.ipynb
U013|chat|conv|ERNIE 4.5 (21B-A3B)||GPU L4|ERNIE_4_5_21B_A3B_PT-Conversational.ipynb
U014|chat|conv|GLM Flash||GPU A100|GLM_Flash_A100(80GB).ipynb
U015|chat|longctx|gpt-oss (20B)||GPU A100|gpt_oss_(20B)_500K_Context_Fine_tuning.ipynb
U016|chat|finetune|gpt-oss (120B)||GPU A100|gpt-oss-(120B)_A100-Fine-tuning.ipynb
U017|chat|conv|Gemma 3 (4B)||GPU T4 miễn phí|Gemma3_(4B).ipynb
U018|chat|conv|Gemma 3 (27B)||GPU A100|Gemma3_(27B)_A100-Conversational.ipynb
U019|chat|conv|Gemma 3 (270M)||GPU T4 miễn phí|Gemma3_(270M).ipynb
U020|chat|alpaca|Gemma 2 (9B)||GPU T4 miễn phí|Gemma2_(9B)-Alpaca.ipynb
U021|chat|alpaca|Gemma 2 (2B)||GPU T4 miễn phí|Gemma2_(2B)-Alpaca.ipynb
U022|chat|conv|CodeGemma (7B)||GPU T4 miễn phí|CodeGemma_(7B)-Conversational.ipynb
U023|chat|conv|Granite 4.0 (3B)||GPU T4 miễn phí|Granite4.0.ipynb
U024|chat|conv|Granite 4.0 (350M)||GPU T4 miễn phí|Granite4.0_350M.ipynb
U025|chat|conv|LFM2.5 (1.2B)||GPU L4|LFM2.5_(1.2B)-Conversational.ipynb
U026|chat|conv|LFM2 (1.2B)||GPU T4 miễn phí|Liquid_LFM2_(1.2B)-Conversational.ipynb
U027|chat|conv|LFM2||GPU T4 miễn phí|Liquid_LFM2-Conversational.ipynb
U028|chat|alpaca|Falcon H1 (0.5B)||GPU T4 miễn phí|Falcon_H1_(0.5B)-Alpaca.ipynb
U029|chat|alpaca|Falcon H1||GPU T4 miễn phí|Falcon_H1-Alpaca.ipynb
U030|chat|alpaca|Llama 3 (8B)||GPU T4 miễn phí|Llama3_(8B)-Alpaca.ipynb
U031|chat|conv|Llama 3.3 (70B)||GPU A100|Llama3.3_(70B)_A100-Conversational.ipynb
U032|chat|conv|Llama 3 (8B)||GPU T4 miễn phí|Llama3_(8B)-Conversational.ipynb
U033|chat|alpaca|TinyLlama (1.1B)||GPU T4 miễn phí|TinyLlama_(1.1B)-Alpaca.ipynb
U034|chat|conv|Mistral v0.3 (7B)||GPU T4 miễn phí|Mistral_v0.3_(7B)-Conversational.ipynb
U035|chat|reason|Magistral (24B)||GPU L4|Magistral_(24B)-Reasoning-Conversational.ipynb
U036|chat|alpaca|Mistral Small (22B)||GPU T4 miễn phí|Mistral_Small_(22B)-Alpaca.ipynb
U037|chat|alpaca|Mistral NeMo (12B)||GPU T4 miễn phí|Mistral_Nemo_(12B)-Alpaca.ipynb
U038|chat|reason|Nemotron Nano 3 (30B-A3B)||GPU A100|Nemotron-Nano-3-30B-A3B_A100.ipynb
U039|chat|reason|Nemotron 3 Nano (30B-A3B)||GPU A100|Nemotron-3-Nano-30B-A3B_A100.ipynb
U040|chat|conv|Phi-3.5 Mini||GPU T4 miễn phí|Phi_3.5_Mini-Conversational.ipynb
U041|chat|conv|Phi-3 Medium||GPU T4 miễn phí|Phi_3_Medium-Conversational.ipynb
U042|chat|conv|Qwen3.8 (27B)||GPU T4 miễn phí|Qwen3.8_(27B)-Conversational.ipynb
U043|chat|conv|Qwen3.8 Flash Next (125B-A6B)||GPU A100|Qwen3.8_Flash_Next_(125B-A6B)-Conversational.ipynb
U044|chat|conv|Qwen3 (4B) Instruct||GPU T4 miễn phí|Qwen3_(4B)-Instruct.ipynb
U045|chat|moe|Qwen3.5 MoE||GPU A100|Qwen3_5_MoE.ipynb
U046|chat|conv|Qwen3.5 (27B)||GPU A100|Qwen_3_5_27B_A100(80GB).ipynb
U047|chat|reason|Qwen3 (32B)||GPU A100|Qwen3_(32B)_A100-Reasoning-Conversational.ipynb
U048|chat|reason|Qwen3 (14B)||GPU T4 miễn phí|Qwen3_(14B).ipynb
U049|chat|thinking|Qwen3 (4B)||GPU T4 miễn phí|Qwen3_(4B)-Thinking.ipynb
U050|chat|moe|Qwen3 MoE||GPU A100|Qwen3_MoE.ipynb
U051|chat|alpaca|Qwen2.5 (7B)||GPU T4 miễn phí|Qwen2.5_(7B)-Alpaca.ipynb
U052|chat|conv|Qwen2.5 Coder (14B)||GPU T4 miễn phí|Qwen2.5_Coder_(14B)-Conversational.ipynb
U053|chat|moe|Qwen3.6 MoE||GPU A100|Qwen3_6_MoE.ipynb
U054|chat|alpaca|Qwen3 (14B)||GPU T4 miễn phí|Qwen3_(14B)-Alpaca.ipynb
U055|chat|alpaca|Qwen2 (7B)||GPU T4 miễn phí|Qwen2_(7B)-Alpaca.ipynb
U056|chat|moe|TinyQwen3 MoE||GPU T4 miễn phí|TinyQwen3_MoE.ipynb
U057|chat|chatml|Mistral v0.3 (7B)|||https://colab.research.google.com/drive/15F1xyn8497_dUbxZP4zWmPZ3PJx1Oymv
U058|chat|conv|Inkling 2 Mini (26B)||GPU A100|Inkling_2_Mini_(26B)-Conversational.ipynb
U059|chat|conv|Muse Glimmer (30B)||GPU T4 miễn phí|Muse_Glimmer_(30B)-Conversational.ipynb
U060|chat|code|Qwen2.5 Coder (7B)||GPU A100|CodeForces-cot-Finetune_for_Reasoning_on_CodeForces.ipynb
U061|rl|grpo-kernel|gpt-oss (20B)||GPU T4 miễn phí|gpt-oss-(20B)-GRPO.ipynb
U062|rl|grpo-dapo|Qwen3 (4B) Base|vLLM|GPU T4 miễn phí|Qwen3_(4B)-GRPO.ipynb
U063|rl|ppo|Llama 3.2 (1B)||GPU T4 miễn phí|Llama3.2_(1B)-PPO.ipynb
U064|rl|sudoku|Gemma 4 (E2B)||GPU T4 miễn phí|Gemma4_(E2B)_Reinforcement_Learning_Sudoku_Game.ipynb
U065|rl|grpo-kernel|Gemma 4 (E2B)||GPU T4 miễn phí|Gemma4_(E2B)_GRPO.ipynb
U066|rl|game-2048|Gemma 4 (E2B)||GPU T4 miễn phí|Gemma4_(E2B)_Reinforcement_Learning_2048_Game.ipynb
U067|rl|dpo|Gemma 4 (E4B)||GPU T4 miễn phí|Gemma4_(E4B)-DPO.ipynb
U068|rl|grpo-deepscaler|Muse Glimmer (30B)|||Muse_Glimmer_(30B)-GRPO.ipynb
U069|rl|grpo-gsm8k|Llama 3.1 (8B)|vLLM|GPU T4 miễn phí|Llama3.1_(8B)-GRPO.ipynb
U070|rl|sudoku|Qwen2.5 (1.5B) Instruct|NeMo Gym|GPU T4 miễn phí|NeMo-Gym-Sudoku.ipynb
U071|rl|multienv|Qwen2.5 (1.5B) Instruct|NeMo Gym|GPU T4 miễn phí|NeMo-Gym-Multi-Environment.ipynb
U072|rl|game-2048|gpt-oss (20B)|BF16||gpt_oss_(20B)_Reinforcement_Learning_2048_Game_BF16.ipynb
U073|rl|minesweeper|gpt-oss (20B)|BF16||gpt_oss_(20B)_Reinforcement_Learning_GRPO_Minesweeper_Game_BF16.ipynb
U074|rl|grpo-kernel|gpt-oss (20B)|BF16|GPU A100|gpt_oss_(20B)_GRPO_BF16.ipynb
U075|rl|grpo-dapo|Qwen3 (8B)|FP8, vLLM|GPU L4|Qwen3_8B_FP8_GRPO.ipynb
U076|rl|orpo|Llama 3 (8B)||GPU T4 miễn phí|Llama3_(8B)-ORPO.ipynb
U077|rl|wordle|Gemma 3 (1B)|OpenEnv, vLLM|GPU A100|Openenv_wordle_grpo.ipynb
U078|rl|vision-math|Qwen2.5-VL (7B)|vLLM|GPU T4 miễn phí|Qwen2_5_7B_VL_GRPO.ipynb
U079|rl|dpo|Zephyr (7B)||GPU T4 miễn phí|Zephyr_(7B)-DPO.ipynb
U080|rl|game-2048|gpt-oss (20B)|OpenEnv, BF16||OpenEnv_gpt_oss_(20B)_Reinforcement_Learning_2048_Game_BF16.ipynb
U081|rl|game-2048|gpt-oss (20B)||GPU A100|gpt_oss_(20B)_Reinforcement_Learning_2048_Game.ipynb
U082|rl|game-2048|gpt-oss (20B)|OpenEnv|GPU T4 miễn phí|OpenEnv_gpt_oss_(20B)_Reinforcement_Learning_2048_Game.ipynb
U083|rl|game-2048|gpt-oss (20B)||DGX Spark|gpt_oss_(20B)_Reinforcement_Learning_2048_Game_DGX_Spark.ipynb
U084|rl|grpo-gsm8k|Inkling 2 Mini (26B)||GPU A100|Inkling_2_Mini_(26B)-GRPO.ipynb
U085|rl|grpo-kernel|gpt-oss (20B)||GPU A100|gpt-oss-(20B)_A100-GRPO.ipynb
U086|rl|grpo-gsm8k|Qwen2.5 (3B)|vLLM|GPU T4 miễn phí|Qwen2.5_(3B)-GRPO.ipynb
U087|rl|grpo-dapo|Llama 3.2 (1B)|FP8, vLLM|GPU L4|Llama_FP8_GRPO.ipynb
U088|rl|vision-math|Qwen3-VL (8B)||GPU T4 miễn phí|Qwen3_VL_(8B)-Vision-GRPO.ipynb
U089|rl|grpo-gsm8k|Mistral v0.3 (7B)|vLLM|GPU T4 miễn phí|Mistral_v0.3_(7B)-GRPO.ipynb
U090|rl|vision-math|Qwen3.5 (4B)||GPU T4 miễn phí|Qwen3_5_(4B)_Vision_GRPO.ipynb
U091|rl|vision-math|Gemma 3 (4B)||GPU T4 miễn phí|Gemma3_(4B)-Vision-GRPO.ipynb
U092|rl|grpo-gsm8k|Phi-4 (14B)|vLLM|GPU T4 miễn phí|Phi_4_(14B)-GRPO.ipynb
U093|rl|grpo-gsm8k|Gemma 3 (1B)||GPU T4 miễn phí|Gemma3_(1B)-GRPO.ipynb
U094|rl|grpo-dapo|DeepSeek-R1-0528 Qwen3 (8B)|vLLM|GPU T4 miễn phí|DeepSeek_R1_0528_Qwen3_(8B)_GRPO.ipynb
U095|rl|grpo-dapo|LFM2.5 (1.2B)||GPU L4|LFM2.5_(1.2B)-GRPO.ipynb
U096|rl|grpo-tools|Qwen3 (4B) Instruct|vLLM|GPU T4 miễn phí|Qwen3_(4B)-GRPO-Tool_Use.ipynb
U097|rl|sudoku|Ministral 3 (3B)||GPU T4 miễn phí|Ministral_3_(3B)_Reinforcement_Learning_Sudoku_Game.ipynb
U098|rl|grpo-gsm8k|Llama 3.2 (3B)|Advanced, vLLM|GPU A100|Advanced_Llama3_1_(3B)_GRPO_LoRA.ipynb
U099|rl|grpo-gsm8k|Llama 3.2 (3B)|Advanced, vLLM|GPU T4 miễn phí|Advanced_Llama3_2_(3B)_GRPO_LoRA.ipynb
U100|rl|kto|Qwen2.5 (1.5B) Instruct|||https://colab.research.google.com/drive/1MRgGtLWuZX4ypSfGguFgC-IblTvO2ivM
U101|vision|vision|Gemma 4 (E2B)||GPU T4 miễn phí|Gemma4_(E2B)-Vision.ipynb
U102|vision|vision|Qwen3.5 (4B)||GPU T4 miễn phí|Qwen3_5_(4B)_Vision.ipynb
U103|vision|vision|Qwen3.5 (2B)||GPU T4 miễn phí|Qwen3_5_(2B)_Vision.ipynb
U104|vision|vision|Qwen3-VL (8B)||GPU T4 miễn phí|Qwen3_VL_(8B)-Vision.ipynb
U105|vision|vision|Gemma 3 (4B)||GPU T4 miễn phí|Gemma3_(4B)-Vision.ipynb
U106|vision|vision|Ministral 3 (3B)||GPU T4 miễn phí|Ministral_3_VL_(3B)_Vision.ipynb
U107|vision|vision|Gemma 4 (31B)||GPU A100|Gemma4_(31B)-Vision.ipynb
U108|vision|vision|Gemma 4 (E4B)||GPU L4|Gemma4_(E4B)-Vision.ipynb
U109|vision|vision|Gemma 4 (26B-A4B)||GPU A100|Gemma4_(26B_A4B)-Vision.ipynb
U110|vision|vision|Gemma 4 (12B)||GPU A100|Gemma4_(12B)_Vision.ipynb
U111|vision|vision|Muse Glimmer (30B)||GPU A100|Muse_Glimmer_(30B)-Vision.ipynb
U112|vision|multimodal|Muse Glimmer (30B)||GPU A100|Muse_Glimmer_(30B)-Multimodal.ipynb
U113|vision|vision|Qwen2.5-VL (7B)||GPU T4 miễn phí|Qwen2.5_VL_(7B)-Vision.ipynb
U114|vision|vision|ERNIE 4.5 VL (28B-A3B)||GPU A100|ERNIE_4_5_VL_28B_A3B_PT_Vision.ipynb
U115|vision|decision|Qwen3.5 (4B)||GPU T4 miễn phí|Qwen3_5_(4B)-Decision.ipynb
U116|vision|vision|Qwen3.5 (0.8B)||GPU T4 miễn phí|Qwen3_5_(0_8B)_Vision.ipynb
U117|vision|vision|Qwen2-VL (7B)||GPU T4 miễn phí|Qwen2_VL_(7B)-Vision.ipynb
U118|vision|vision|Llama 3.2 Vision (11B)||GPU T4 miễn phí|Llama3.2_(11B)-Vision.ipynb
U119|vision|vision|Pixtral (12B)||GPU T4 miễn phí|Pixtral_(12B)-Vision.ipynb
U120|vision|vision|LFM2.5-VL (1.6B)||GPU L4|LFM2.5_VL_(1.6B)-Vision.ipynb
U121|vision|vision|Gemma 3n (E4B)||GPU T4 miễn phí|Gemma3N_(4B)-Vision.ipynb
U122|vision|multimodal|Gemma 3n (E4B)||GPU T4 miễn phí|Gemma3N_(4B)-Conversational.ipynb
U123|vision|ocr|DeepSeek-OCR (3B)||GPU T4 miễn phí|Deepseek_OCR_(3B).ipynb
U124|vision|ocr-eval-set|DeepSeek-OCR (3B)||GPU A100|Deepseek_OCR_(3B)-Evaluation.ipynb
U125|vision|ocr-eval|DeepSeek-OCR (3B)||GPU T4 miễn phí|Deepseek_OCR_(3B)-Eval.ipynb
U126|vision|ocr|DeepSeek-OCR 2 (3B)||GPU T4 miễn phí|Deepseek_OCR_2_(3B).ipynb
U127|vision|ocr|PaddleOCR (1B)||GPU T4 miễn phí|Paddle_OCR_(1B)_Vision.ipynb
U128|speech|tts|Orpheus TTS (3B)||GPU T4 miễn phí|Orpheus_(3B)-TTS.ipynb
U129|speech|tts|Spark-TTS (0.5B)||GPU T4 miễn phí|Spark_TTS_(0_5B).ipynb
U130|speech|tts|Llasa TTS (1B)||GPU T4 miễn phí|Llasa_TTS_(1B).ipynb
U131|speech|tts|OmniVoice (0.6B)||GPU T4 miễn phí|OmniVoice_(0.6B)-TTS.ipynb
U132|speech|tts|Llasa TTS (3B)||GPU T4 miễn phí|Llasa_TTS_(3B).ipynb
U133|speech|tts|Sesame CSM (1B)||GPU T4 miễn phí|Sesame_CSM_(1B)-TTS.ipynb
U134|speech|tts|OuteTTS (1B)||GPU T4 miễn phí|Oute_TTS_(1B).ipynb
U135|speech|stt|Whisper Large||GPU T4 miễn phí|Whisper.ipynb
U136|speech|audio|Gemma 3n (E4B)||GPU T4 miễn phí|Gemma3N_(4B)-Audio.ipynb
U137|speech|audio|Gemma 4 (E4B)||GPU T4 miễn phí|Gemma4_(E4B)-Audio.ipynb
U138|speech|audio|Gemma 4 (E2B)||GPU T4 miễn phí|Gemma4_(E2B)-Audio.ipynb
U139|speech|audio|Gemma 4 (12B)||GPU A100|Gemma4_(12B)_Audio.ipynb
U140|embed|embed|Qwen3-Embedding (0.6B)||GPU T4 miễn phí|Qwen3_Embedding_(0_6B).ipynb
U141|embed|embed|EmbeddingGemma (300M)||GPU T4 miễn phí|EmbeddingGemma_(300M).ipynb
U142|embed|search-multi|EmbeddingGemma 2 (300M)||GPU T4 miễn phí|EmbeddingGemma2_(300M)-Multimodal_Search.ipynb
U143|embed|classify|ModernBERT||GPU T4 miễn phí|ModernBert.ipynb
U144|embed|embed|Qwen3-Embedding (4B)||GPU T4 miễn phí|Qwen3_Embedding_(4B).ipynb
U145|embed|classify|ModernBERT Large||GPU T4 miễn phí|bert_classification.ipynb
U146|embed|embed|BGE-M3||GPU T4 miễn phí|BGE_M3.ipynb
U147|embed|embed-image|EmbeddingGemma 2 (300M)||GPU T4 miễn phí|EmbeddingGemma2_(300M)-Image_Text.ipynb
U148|embed|embed|EmbeddingGemma 2 (300M)||GPU T4 miễn phí|EmbeddingGemma2_(300M).ipynb
U149|embed|embed-audio|EmbeddingGemma 2 (300M)||GPU T4 miễn phí|EmbeddingGemma2_(300M)-Audio.ipynb
U150|embed|embed|all-MiniLM-L6-v2||GPU T4 miễn phí|All_MiniLM_L6_v2.ipynb
U151|embed|classify|Qwen3 (1.7B)||GPU T4 miễn phí|Qwen3_(1.7B)-Classification.ipynb
U152|embed|classify|Llama 3.1 (8B)|||https://colab.research.google.com/github/timothelaborie/text_classification_scripts/blob/main/unsloth_classification.ipynb
U153|tools|tools|Qwen2.5 Coder (1.5B)||GPU T4 miễn phí|Qwen2.5_Coder_(1.5B)-Tool_Calling.ipynb
U154|tools|tools|Qwen3 (4B)||GPU T4 miễn phí|Qwen3_(4B)-Tool_Calling.ipynb
U155|tools|tools-multi|FunctionGemma (270M)||GPU T4 miễn phí|FunctionGemma_(270M)-Multi-Turn-Tool-Calling.ipynb
U156|tools|mobile|FunctionGemma (270M)||GPU T4 miễn phí|FunctionGemma_(270M)-Mobile-Actions.ipynb
U157|tools|lmstudio|FunctionGemma (270M)||GPU T4 miễn phí|FunctionGemma_(270M)-LMStudio.ipynb
U158|tools|tools-reason|FunctionGemma (270M)||GPU T4 miễn phí|FunctionGemma_(270M).ipynb
U159|deploy|studio|Unsloth Studio||GPU T4 miễn phí|Unsloth_Studio.ipynb
U160|deploy|inference|gpt-oss (20B)|MXFP4|GPU T4 miễn phí|GPT_OSS_MXFP4_(20B)-Inference.ipynb
U161|deploy|inference|gpt-oss (20B)|bitsandbytes|GPU T4 miễn phí|GPT_OSS_BNB_(20B)-Inference.ipynb
U162|deploy|phone|Gemma 3 (270M)||GPU T4 miễn phí|Gemma3_(270M)_Phone_Deployment.ipynb
U163|deploy|inference|Gemma 3n (E2B)|SGLang|GPU A100|Gemma3N_(2B)-Inference.ipynb
U164|deploy|inference|Llama 3.1 (8B)||GPU T4 miễn phí|Llama3.1_(8B)-Inference.ipynb
U165|deploy|ollama|Llama 3 (8B)||GPU T4 miễn phí|Llama3_(8B)-Ollama.ipynb
U166|deploy|executorch|Qwen3 (0.6B)||GPU T4 miễn phí|Qwen3_(0.6B)-Reasoning-Conversational-ExecuTorch.ipynb
U167|deploy|phone|Qwen3 (0.6B)||GPU T4 miễn phí|Qwen3_(0_6B)-Phone_Deployment.ipynb
U168|deploy|qat|Qwen3 (4B) Instruct||GPU T4 miễn phí|Qwen3_(4B)_Instruct-QAT.ipynb
U169|deploy|gguf|Qwen3.5 (4B)||GPU T4 miễn phí|Qwen3.5_(4B)-GGUF_Conversational.ipynb
U170|deploy|gguf|Qwen4 (35B-A3B)|UD-IQ1_S|GPU T4 miễn phí|Qwen4_(35B_A3B)-GGUF_Conversational_IQ1_S.ipynb
U171|deploy|gguf|Qwen4 (35B-A3B)|UD-IQ2_XXS|GPU T4 miễn phí|Qwen4_(35B_A3B)-GGUF_Conversational_IQ2_XXS.ipynb
U172|deploy|gguf|Qwen4 (35B-A3B)|UD-Q2_K_XL|GPU T4 High-RAM|Qwen4_(35B_A3B)-GGUF_Conversational_Q2_K_XL.ipynb
U173|deploy|gguf|Qwen4 (35B-A3B)|UD-Q3_K_XL|GPU T4 High-RAM|Qwen4_(35B_A3B)-GGUF_Conversational_Q3_K_XL.ipynb
U174|deploy|gguf|Qwen4 (35B-A3B)|UD-Q4_K_XL|GPU T4 High-RAM|Qwen4_(35B_A3B)-GGUF_Conversational_Q4_K_XL.ipynb
U175|deploy|nf4|Qwen4 (35B-A3B)||GPU L4|Qwen4_(35B_A3B)-Conversational_NF4.ipynb
U176|deploy|fp8|Qwen4 (35B-A3B)||GPU L4|Qwen4_(35B_A3B)-Conversational_FP8.ipynb
U177|deploy|bf16|Qwen4 (35B-A3B)||GPU G4|Qwen4_(35B_A3B)-Conversational_BF16.ipynb
U178|data|completion|LFM2.5 (1.2B)||GPU T4 miễn phí|LFM2.5_(1.2B)-Text_Completion.ipynb
U179|data|cpt|Mistral v0.3 (7B)||GPU T4 miễn phí|Mistral_v0.3_(7B)-CPT.ipynb
U180|data|completion|Mistral (7B)||GPU T4 miễn phí|Mistral_(7B)-Text_Completion.ipynb
U181|data|translation|LFM2.5 (1.2B)||GPU L4|LFM2.5_(1.2B)-Translation.ipynb
U182|data|distill|Qwen3 (0.6B)||GPU T4 miễn phí|Qwen3_(0.6B)-Knowledge_Distillation.ipynb
U183|data|raft|Llama 3.2 (1B)||GPU T4 miễn phí|Llama3.2_(1B)-RAFT.ipynb
U184|data|diffusion|DiffusionGemma (26B-A4B)||GPU A100|DiffusionGemma_(26B-A4B)-Sudoku.ipynb
U185|data|datasets|Llama 3.2 (3B)|||https://colab.research.google.com/drive/1njCCbE1YVal9xC83hjdo2hiGItpY_D6t
U186|data|synthetic|Llama 3.1 (8B)|||Synthetic_Data_Hackathon.ipynb
U187|data|synthetic|Llama 3.1 (8B)||GPU A100|Meta-Synthetic-Data-Llama3.1_(8B).ipynb
U188|data|synthetic|Llama 3.2 (3B)||GPU T4 miễn phí|Meta_Synthetic_Data_Llama3_2_(3B).ipynb
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, task, name, extra, gpu, source] = line.split("|");
      const { label, note } = tasks.get(task);
      const external = source.startsWith("https://");
      const github = external
        ? source.replace("https://colab.research.google.com/github/", "https://github.com/")
        : `${repo}/blob/main/nb/${source}`;
      const links = [{ kind: "colab", url: external ? source : colab + source }];
      if (github.startsWith("https://github.com/")) links.push({ kind: "code", url: github });
      return { id, group, name, note, meta: gpu, tags: [label, ...extra.split(", ").filter(Boolean)], links };
    });

  return {
    id: "unsloth",
    order: 2,
    name: "Unsloth Notebooks",
    short: "Unsloth",
    icon: "spark",
    repo,
    revision: "f26bcac",
    updated: "2026-12-11",
    groups,
    items,
  };
})());
