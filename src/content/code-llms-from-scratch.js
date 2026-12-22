"use strict";

// Mã của sách Build a Large Language Model (From Scratch), rasbt/LLMs-from-scratch (giấy phép Apache-2.0),
// đối chiếu bản a661ecd ngày 10/12/2026. Mỗi thẻ là một thư mục có mã Python hoặc notebook trong ch02 đến ch07
// và các phụ lục A, D, E. Bỏ ch01, phụ lục B, C (chỉ có văn bản), thư mục chỉ dẫn tới phụ lục D và
// submodule reasoning-from-scratch (repo riêng).
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/rasbt/LLMs-from-scratch";
  const base = `${repo}/tree/main/`;

  const groups = [
    {
      id: "text",
      name: "Chương 2: dữ liệu văn bản và tokenizer",
      about:
        "Mã đi kèm sách Build a Large Language Model (From Scratch) của Sebastian Raschka. Chương này: tách từ, BPE, embedding và data loader.",
      tracks: ["llm"],
    },
    {
      id: "attention",
      name: "Chương 3: cơ chế attention",
      about:
        "Self-attention, causal attention và multi-head attention viết từ đầu bằng PyTorch.",
      tracks: ["llm", "dl"],
    },
    {
      id: "gpt",
      name: "Chương 4: kiến trúc GPT và các biến thể attention",
      about:
        "Ráp model GPT hoàn chỉnh rồi mở rộng sang KV cache, GQA, MLA, sliding window, MoE và attention thưa.",
      tracks: ["llm", "dl"],
    },
    {
      id: "pretrain",
      name: "Chương 5: tiền huấn luyện và model mở",
      about:
        "Huấn luyện trên dữ liệu không nhãn, nạp trọng số có sẵn và viết lại Llama, Qwen, Gemma, Olmo từ đầu.",
      tracks: ["llm"],
    },
    {
      id: "classify",
      name: "Chương 6: tinh chỉnh để phân loại",
      about:
        "Biến GPT thành bộ phân loại tin nhắn rác và cảm xúc, kèm các thí nghiệm so sánh.",
      tracks: ["llm"],
    },
    {
      id: "instruct",
      name: "Chương 7: tinh chỉnh làm theo chỉ dẫn",
      about:
        "Tinh chỉnh chỉ dẫn, đánh giá bằng LLM khác, DPO và tự sinh dữ liệu chỉ dẫn.",
      tracks: ["llm"],
    },
    {
      id: "appendix",
      name: "Phụ lục: PyTorch, vòng huấn luyện và LoRA",
      about:
        "Nhập môn PyTorch, huấn luyện phân tán, warmup, cosine decay, gradient clipping và LoRA.",
      tracks: ["llm", "dl"],
    },
  ];

  // Mã|nhóm|đường dẫn trong repo|tên|mô tả.
  const items = `
L001|text|ch02/01_main-chapter-code|Working with Text Data|Mã chính chương 2: tách từ, chuyển token thành ID, embedding và data loader cửa sổ trượt.
L002|text|ch02/02_bonus_bytepair-encoder|BPE tokenizer comparison|So sánh tokenizer BPE gốc của GPT-2 với tiktoken và các bản cài đặt khác.
L003|text|ch02/03_bonus_embedding-vs-matmul|Embedding layers vs. linear layers|Cho thấy lớp embedding tương đương lớp tuyến tính nhân với vector one-hot.
L004|text|ch02/04_bonus_dataloader-intuition|Data loader intuition|Minh họa data loader cửa sổ trượt bằng chuỗi số đơn giản.
L005|text|ch02/05_bpe-from-scratch|BPE tokenizer from scratch|Tự viết thuật toán Byte Pair Encoding: học bảng gộp, mã hóa và giải mã.
L006|text|ch02/06_bonus_simple-tokenizer-v3|SimpleTokenizerV3|Tokenizer đơn giản giữ nguyên dấu cách và dấu phân tách khi mã hóa rồi giải mã.
L007|text|ch02/07_bonus_efficient-data-loader|Sliding-window data loader with Tensor.unfold|Viết lại data loader cửa sổ trượt bằng Tensor.unfold cho nhanh hơn.
L008|attention|ch03/01_main-chapter-code|Coding Attention Mechanisms|Mã chính chương 3: self-attention, causal attention và multi-head attention.
L009|attention|ch03/02_bonus_efficient-multihead-attention|Efficient multi-head attention|So sánh tốc độ nhiều cách cài đặt multi-head attention, gồm FlashAttention của PyTorch.
L010|attention|ch03/03_understanding-buffers|Understanding PyTorch buffers|Giải thích register_buffer và lý do dùng nó cho mặt nạ attention.
L011|gpt|ch04/01_main-chapter-code|Implementing a GPT Model|Mã chính chương 4: ráp các khối Transformer thành model GPT và sinh văn bản.
L012|gpt|ch04/02_performance-analysis|FLOPS analysis|Đo FLOPS của các model GPT trong chương.
L013|gpt|ch04/03_kv-cache|KV cache|Thêm KV cache để sinh văn bản nhanh hơn, kèm bản tối ưu.
L014|gpt|ch04/04_gqa|Grouped-Query Attention (GQA)|Thay multi-head attention bằng GQA và ước lượng bộ nhớ KV cache tiết kiệm được.
L015|gpt|ch04/05_mla|Multi-Head Latent Attention (MLA)|Cài đặt MLA kiểu DeepSeek, nén KV cache vào không gian ẩn.
L016|gpt|ch04/06_swa|Sliding Window Attention (SWA)|Giới hạn attention trong cửa sổ trượt để giảm bộ nhớ với ngữ cảnh dài.
L017|gpt|ch04/07_moe|Mixture of Experts (MoE)|Thay lớp feed-forward bằng nhiều expert và bộ định tuyến.
L018|gpt|ch04/08_deltanet|Gated DeltaNet|Giới thiệu Gated DeltaNet, dạng linear attention trong Qwen3-Next và Kimi Linear, kèm ước lượng bộ nhớ.
L019|gpt|ch04/09_dsa|DeepSeek Sparse Attention (DSA)|Cài đặt attention thưa của DeepSeek-V3.2, mỗi token chỉ chú ý tới một phần ngữ cảnh.
L020|gpt|ch04/10_kv-sharing|Cross-layer KV sharing|Các lớp sau dùng lại key và value của lớp trước để giảm bộ nhớ KV cache.
L021|pretrain|ch05/01_main-chapter-code|Pretraining on Unlabeled Data|Mã chính chương 5: vòng huấn luyện, đánh giá loss, chiến lược giải mã và nạp trọng số GPT-2.
L022|pretrain|ch05/02_alternative_weight_loading|Alternative weight loading|Các cách khác để nạp trọng số GPT-2: PyTorch, safetensors và Hugging Face Transformers.
L023|pretrain|ch05/03_bonus_pretraining_on_gutenberg|Pretraining on Project Gutenberg|Tiền huấn luyện GPT trên bộ sách Project Gutenberg.
L024|pretrain|ch05/05_bonus_hparam_tuning|Hyperparameter search for pretraining|Tìm siêu tham số tiền huấn luyện bằng grid search, dựa trên vòng huấn luyện của phụ lục D.
L025|pretrain|ch05/06_user_interface|Chat UI for the pretrained LLM|Giao diện Chainlit để trò chuyện với model đã tiền huấn luyện.
L026|pretrain|ch05/07_gpt_to_llama|Converting GPT to Llama|Biến GPT thành Llama 2, Llama 3 và Llama 3.2 từng bước.
L027|pretrain|ch05/08_memory_efficient_weight_loading|Memory-efficient weight loading|Nạp trọng số bằng load_state_dict mà tốn ít bộ nhớ hơn.
L028|pretrain|ch05/09_extending-tokenizers|Extending the tiktoken tokenizer|Thêm token mới vào tokenizer BPE của tiktoken và cập nhật model.
L029|pretrain|ch05/10_llm-training-speed|Faster LLM training in PyTorch|Các mẹo PyTorch để huấn luyện LLM nhanh hơn trên một GPU và nhiều GPU.
L030|pretrain|ch05/11_qwen3|Qwen3 from scratch|Viết lại Qwen3 dense và MoE từ đầu, kèm KV cache và giao diện chat.
L031|pretrain|ch05/12_gemma3|Gemma 3 270M from scratch|Viết lại Gemma 3 270M từ đầu, kèm bản có KV cache.
L032|pretrain|ch05/13_olmo3|Olmo 3 from scratch|Viết lại Olmo 3 7B và 32B từ đầu.
L033|pretrain|ch05/14_ch05_with_other_llms|Chapter 5 with other LLMs|Thay GPT-2 trong chương 5 bằng model khác như Qwen3 và Llama 3.
L034|pretrain|ch05/15_tiny-aya|Tiny Aya 3.35B from scratch|Viết lại Tiny Aya 3.35B từ đầu.
L035|pretrain|ch05/16_qwen3.5|Qwen3.5 0.8B from scratch|Viết lại Qwen3.5 0.8B từ đầu.
L036|pretrain|ch05/17_gemma4|Gemma 4 from scratch|Viết lại Gemma 4 từ đầu.
L037|pretrain|ch05/18_muon|Muon optimizer|Dùng bộ tối ưu Muon của PyTorch để huấn luyện GPT.
L038|pretrain|ch05/19_cpu_mps_differences|CPU vs. MPS discrepancies|Ví dụ những chỗ PyTorch cho kết quả khác nhau giữa CPU và GPU Apple (MPS).
L039|classify|ch06/01_main-chapter-code|Finetuning for Classification|Mã chính chương 6: tinh chỉnh GPT thành bộ phân loại tin nhắn rác.
L040|classify|ch06/02_bonus_additional-experiments|Additional classification experiments|Thí nghiệm các lựa chọn thiết kế: tinh chỉnh token đầu hay cuối, lớp cuối hay khối cuối và các lựa chọn khác.
L041|classify|ch06/03_bonus_imdb-classification|IMDb sentiment classification|Phân loại cảm xúc 50.000 bài đánh giá IMDb, so GPT-2 với BERT, RoBERTa và ModernBERT.
L042|classify|ch06/04_user_interface|Spam classifier UI|Giao diện Chainlit cho bộ phân loại tin nhắn rác dựa trên GPT.
L043|instruct|ch07/01_main-chapter-code|Finetuning to Follow Instructions|Mã chính chương 7: tinh chỉnh chỉ dẫn và chấm phản hồi bằng model khác.
L044|instruct|ch07/02_dataset-utilities|Instruction dataset utilities|Tìm mục trùng và gần trùng trong tập dữ liệu chỉ dẫn.
L045|instruct|ch07/03_model-evaluation|Evaluating instruction responses|Chấm phản hồi của model đã tinh chỉnh chỉ dẫn bằng một LLM khác.
L046|instruct|ch07/04_preference-tuning-with-dpo|Preference tuning with DPO|Tạo dữ liệu sở thích bằng Llama 3.1 qua Ollama rồi viết DPO từ đầu.
L047|instruct|ch07/05_dataset-generation|Generating instruction datasets|Tự sinh dữ liệu chỉ dẫn bằng Llama 3 qua Ollama và tinh lọc bằng reflection-tuning.
L048|instruct|ch07/06_user_interface|Instruction-tuned model UI|Giao diện Chainlit để trò chuyện với model đã tinh chỉnh chỉ dẫn.
L049|appendix|appendix-A/01_main-chapter-code|Introduction to PyTorch|Nhập môn PyTorch: tensor, autograd, vòng huấn luyện và huấn luyện phân tán DDP.
L050|appendix|appendix-D/01_main-chapter-code|Training loop extras|Thêm warmup, cosine decay và gradient clipping vào vòng huấn luyện.
L051|appendix|appendix-E/01_main-chapter-code|Parameter-efficient finetuning with LoRA|Tinh chỉnh bộ phân loại tin nhắn rác bằng LoRA thay vì cập nhật toàn bộ trọng số.
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, path, name, note] = line.split("|");
      const url = base + path.split("/").map(encodeURIComponent).join("/");
      return { id, group, name, note, meta: path, tags: [], links: [{ kind: "code", url }] };
    });

  return {
    id: "llms-from-scratch",
    order: 3,
    name: "LLMs from Scratch",
    short: "LLMs from Scratch",
    icon: "chat",
    revision: "a661ecd",
    updated: "2026-12-10",
    repo,
    groups,
    items,
  };
})());
