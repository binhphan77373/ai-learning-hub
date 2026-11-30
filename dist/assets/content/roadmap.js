"use strict";

window.ROADMAP = (() => {
  const tracks = [
    ["intro", "Nhập môn AI", "Khái niệm, lịch sử, cách đặt bài toán và đạo đức AI", "graduation", "blue"],
    ["base", "Nền tảng", "Python, Git, Linux, SQL, API và dữ liệu", "terminal", "blue"],
    ["math", "Toán cho AI", "Đại số tuyến tính, xác suất, thống kê, tối ưu và lý thuyết học", "math", "indigo"],
    ["classic", "AI cổ điển", "Tìm kiếm, lập kế hoạch, trò chơi, tiến hóa và suy luận", "chess", "violet"],
    ["ml", "Machine Learning", "Mô hình bảng, đánh giá, giải thích và bất định", "scatter", "blue"],
    ["dl", "Deep Learning", "PyTorch, backpropagation, kiến trúc mới và huấn luyện quy mô lớn", "brain", "indigo"],
    ["cv", "Computer Vision", "Ảnh, video, hình học 3D, NeRF và edge", "camera", "violet"],
    ["robot", "Robotics & ROS 2", "Điều khiển, SLAM, motion planning, xe tự hành và robot learning", "robot", "mint"],
    ["llm", "NLP & LLM", "NLP, gọi API mô hình, Transformer, fine-tuning và inference", "chat", "blue"],
    ["rag", "Search & RAG", "Truy hồi, embedding, reranking, trích dẫn và đánh giá", "search", "mint"],
    ["agents", "AI Agents & MCP", "Tool calling, MCP, agent trình duyệt và đánh giá", "agent", "violet"],
    ["gen", "GenAI đa phương thức", "Diffusion, flow matching, video và vision-language", "spark", "violet"],
    ["rl", "Reinforcement Learning", "MDP, deep RL, MCTS, đa tác tử và model-based", "game", "mint"],
    ["applied", "AI ứng dụng", "Time series, recommender, nhân quả và tối ưu quyết định", "chart", "blue"],
    ["ops", "AI Engineering & MLOps", "API, CI/CD, LLMOps, monitoring và Responsible AI", "rocket", "indigo"],
    ["research", "Nghiên cứu AI", "Đọc paper, tái lập, viết bài và thiết kế benchmark", "microscope", "mint"],
    ["data", "Data Engineering cho AI", "SQL, Parquet, pipeline, dữ liệu luồng và gán nhãn", "database", "blue"],
    ["sys", "AI Systems & Edge", "Profiling, kernel GPU, quantization, serving và TinyML", "chip", "indigo"],
    ["audio", "Speech & Audio AI", "Chép lời, tách người nói, tổng hợp giọng, voice agent và xử lý âm thanh", "wave", "violet"],
    ["graph", "Graph ML & Knowledge Graph", "Mạng, GNN, đồ thị tri thức và GraphRAG", "graph", "mint"],
    ["safety", "AI Evaluation & Safety", "Đánh giá, công bằng, alignment, diễn giải và pháp lý", "scale", "indigo"],
    ["sec", "Bảo mật AI", "Prompt injection, adversarial ML, tấn công dữ liệu và red teaming", "shield", "indigo"],
    ["sci", "AI cho khoa học", "PDE, phân tử, protein, thời tiết và tối ưu thí nghiệm", "dna", "mint"],
    ["domain", "AI theo lĩnh vực", "Y tế, tài chính, thương mại, viễn thám và văn bản pháp lý", "briefcase", "blue"],
  ].map(([id, name, description, icon, tone]) => ({ id, name, description, icon, tone }));

  const resources = [];
  function sources(origin, raw) {
    for (const line of raw.trim().split("\n")) {
      const [id, track, kind, name, url, note = ""] = line.split("|");
      resources.push({ id, track, kind, name, url, note, origin });
    }
  }
  sources(
    "Nguồn ban đầu",
    `
gallerydiamond|ml|Repo|AI Project Gallery — Diamond Price Prediction|https://github.com/KalyanM45/Diamond-Price-Prediction|Xem bố cục từ tiền xử lý, huấn luyện đến dự đoán. Dùng P36 để tự lập baseline và kiểm tra độ lệch ở nhóm kim cương ít gặp.
gallerymovie|applied|Repo|AI Project Gallery — Movie Recommendation System|https://github.com/KalyanM45/End-to-End-Movie-Recommendation-System|Xem app và cách biểu diễn danh sách phim. Đo chất lượng trên split theo thời gian nếu dùng làm ví dụ trình bày P32.
gallerypdf|rag|Repo|AI Project Gallery — DocGenius|https://github.com/KalyanM45/DocGenius-Revolutionizing-PDFs-with-AI|Xem ứng dụng hỏi đáp PDF. Khi làm P06, bổ sung tập câu hỏi giữ riêng, trích dẫn có thể đối chiếu và ca thiếu bằng chứng.
genpdfcode|rag|Repo|Gen AI Experiments — mã RAG hỏi đáp tài liệu|https://github.com/buildfastwithai/gen-ai-experiments/blob/main/apps/chat-with-pdf-or-webpage/rag_pipeline.py|Đọc cách nối retrieval với model trả lời. Dùng tài liệu mẫu cục bộ khi thử cải tiến theo P19.
genquizcode|gen|Repo|Gen AI Experiments — mã Educhain Question Generator|https://github.com/buildfastwithai/gen-ai-experiments/blob/main/apps/educhain-qna-generator/app.py|Dùng cấu trúc form và sinh câu hỏi làm ví dụ. P35 bổ sung đầu vào từ đoạn tài liệu, schema đáp án có dẫn chứng và bộ kiểm tra.
gentoolcode|agents|Repo|Gen AI Experiments — FunctionGemma tools.py|https://github.com/buildfastwithai/gen-ai-experiments/blob/main/apps/function-gemma-tool-calling/tools.py|Tham khảo cách định nghĩa hàm cho model gọi. Trong P31, dùng truy vấn danh mục giả lập và bộ kiểm tra tham số.
ragsplitcode|rag|Notebook|RAG Techniques — Semantic Chunking|https://github.com/NirDiamant/RAG_Techniques/blob/main/all_rag_techniques/semantic_chunking.ipynb|Giữ nguyên corpus, qrels và ngân sách ngữ cảnh. So kiểu chia theo ngữ nghĩa với fixed-size trước khi thử reranking.
rasbtbatch|llm|Notebook|LLMs-from-scratch — Chương 2, DataLoader|https://github.com/rasbt/LLMs-from-scratch/blob/main/ch02/01_main-chapter-code/dataloader.ipynb|Kiểm tra token IDs, cửa sổ và nhãn dịch một token trước khi chạy vòng lặp train.
rasbtgpt|llm|Notebook|LLMs-from-scratch — Chương 4, dựng GPT|https://github.com/rasbt/LLMs-from-scratch/blob/main/ch04/01_main-chapter-code/ch04.ipynb|Xem cấu trúc decoder, residual, normalization và đầu ra logits. Dùng tiếp chương 5 để huấn luyện.
rasbtinstruct|llm|Notebook|LLMs-from-scratch — Chương 7, instruction fine-tuning|https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb|Đọc định dạng mẫu instruction, loss và cách đối chiếu đầu ra. Dùng ví dụ để thiết kế thí nghiệm LoRA ở P07.
labpumpkin|ml|Notebook|Microsoft ML for Beginners — Linear Regression notebook|https://github.com/microsoft/ML-For-Beginners/blob/main/2-Regression/3-Linear/notebook.ipynb|Dùng notebook để xem bước làm sạch giá và tạo mô hình tuyến tính. Khi làm P26, tự thay cách chia bằng mốc thời gian cố định.
labpumpkindata|ml|Dataset|US Pumpkins — dữ liệu của bài hồi quy Microsoft|https://github.com/microsoft/ML-For-Beginners/blob/main/2-Regression/data/US-pumpkins.csv|Kiểm tra cột ngày, thành phố, đơn vị đóng gói và khoảng giá trước khi tạo nhãn. Chỉ so giá đã thống nhất đơn vị.
labgpttrain|llm|Notebook|LLMs from Scratch — chương 5, vòng lặp huấn luyện GPT|https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/ch05.ipynb|Xem tạo batch, tính loss, training loop và checkpoint. Thu nhỏ số lớp, chiều dài chuỗi và số bước để thử nhanh.
labgpttext|llm|Dataset|The Verdict — văn bản ví dụ trong chương 2|https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/ch02/01_main-chapter-code/the-verdict.txt|Văn bản nhỏ để kiểm tra tokenization, cửa sổ ngữ cảnh và vòng lặp train. Dùng tập lớn hơn nếu muốn đánh giá khả năng khái quát.
labekfcode|robot|Repo|PythonRobotics — mã Extended Kalman Filter Localization|https://github.com/AtsushiSakai/PythonRobotics/blob/master/Localization/extended_kalman_filter/extended_kalman_filter.py|Xem motion model, predict và update. Giữ seed để dùng cùng quỹ đạo và nhiễu khi so với odometry.
labroboread|robot|Repo|RoboVision ROS2 — cấu trúc package và hướng dẫn chạy|https://github.com/ARTenshi/robovision_ros2/blob/main/README.md|Đọc cấu trúc package robovision và interfaces trước khi mô hình hóa node, thông điệp và luồng dữ liệu của demo mô phỏng riêng.
labreceipt|cv|Repo|Hands-On AI Engineering — Receipt and Expense Tracker|https://github.com/Sumanth077/Hands-On-AI-Engineering/blob/main/OCR/receipt_expense_tracker/README.md|Dùng preprocessor và extractor làm mẫu tách tầng xử lý ảnh và trích trường JSON. Thử trên ảnh hóa đơn giả lập khi làm bài.
labsimplerag|rag|Notebook|RAG Techniques — Simple RAG notebook|https://github.com/NirDiamant/RAG_Techniques/blob/main/all_rag_techniques/simple_rag.ipynb|Dùng làm baseline đọc tài liệu, tạo chunk, lưu vector và trả về ứng viên. Chạy cùng bộ câu hỏi trước khi thêm reranker.
labrerank|rag|Notebook|RAG Techniques — Reranking notebook|https://github.com/NirDiamant/RAG_Techniques/blob/main/all_rag_techniques/reranking.ipynb|Giữ danh sách ứng viên cố định, chạy lại với và không reranker. Ghi top-k, metric và độ trễ theo truy vấn.
labcontext|rag|Notebook|RAG Techniques — Contextual Chunk Headers|https://github.com/NirDiamant/RAG_Techniques/blob/main/all_rag_techniques/contextual_chunk_headers.ipynb|Thử thêm tiêu đề và ngữ cảnh trước bước lập chỉ mục, rồi so lại trên cùng tập nhãn bằng chứng.
labagenttool|agents|Notebook|Microsoft AI Agents for Beginners — Python tool-use notebook|https://github.com/microsoft/ai-agents-for-beginners/blob/main/04-tool-use/code_samples/04-python-agent-framework.ipynb|Tham khảo cách khai hàm, mô tả tham số và trả kết quả. Trong P31, thay tool mẫu bằng ba hàm chỉ đọc dữ liệu giả lập.
labthinking|research|Notebook|GenAI Agents — Thinking Budgets From Scratch|https://github.com/NirDiamant/GenAI_Agents/blob/main/all_agents_tutorials/thinking_budgets_from_scratch.ipynb|Dùng ví dụ bài toán có đáp án và so ngân sách suy luận, phép kiểm tra kết quả và thử lại. Chỉ kết luận trong phạm vi bộ thử.
labmadetrain|ops|Repo|Made With ML — mã huấn luyện phân loại chủ đề|https://github.com/GokuMohandas/Made-With-ML/blob/main/madewithml/train.py|Theo luồng nạp dữ liệu, cấu hình, huấn luyện và ghi kết quả trước khi đóng gói API cho P12.
ragnotion|rag|Hướng dẫn|Tổng hợp về RAG — ghi chú tiếng Việt|https://spiffy-attention-05a.notion.site/T-ng-h-p-v-RAG-220e1a3b0e448002b18aea461f59f01d|Đọc mục 4.1 để nắm luồng retrieve rồi generate. Đọc 4.2.1 cho baseline và 4.2.5 cho hybrid. Xem mục 4.4 khi đọc luồng code minh họa.
vinijarecs|applied|Bài viết|Vinija’s Notes — LLMs trong recommender systems|https://vinija.ai/recsys/LLM/|Bản tổng hợp nghiên cứu về mô hình sinh và LLM cho hệ gợi ý. Dùng để tìm paper rồi kiểm tra thiết kế benchmark trong bài gốc.
secondbrain|rag|Khóa học|Decoding AI — Second Brain AI Assistant|https://github.com/itsdecodingai/second-brain-ai-assistant-course|Đọc Course Outline, kiến trúc và phần retrieval/evaluation. Fine-tuning, agent và triển khai từ xa là phần mở rộng cho dự án P19.
ragtech|rag|Notebook|Nir Diamant — RAG Techniques|https://github.com/NirDiamant/RAG_Techniques|Chạy Simple RAG để có baseline. Sau đó chọn Contextual Chunk Headers hoặc Relevant Segment Extraction để so sánh từng thay đổi.
archgallery|llm|Danh mục|Sebastian Raschka — LLM Architecture Gallery|https://sebastianraschka.com/llm-architecture-gallery/|Chọn hai kiến trúc và so sánh kiểu attention, số KV heads, kiểu feed-forward và thông số MoE. Kiểm tra cùng cấu hình khi phân tích chi phí.
pyresearch|cv|Notebook|PyResearch Notebooks|https://github.com/pyresearch/notebooks|Kho notebook Python và computer vision để thử nhanh. Đọc yêu cầu dữ liệu, phiên bản thư viện và metric trước khi đối chiếu kết quả.
aiinterview|ops|Bài tập|AI Interview Questions theo vai trò|https://github.com/aakriti1318/interview_questions|Dùng để tự giải thích quyết định về dữ liệu, mô hình và hệ thống sau khi đã làm một dự án.
projectgallery|applied|Repo|AI Project Gallery — Kalyan M|https://github.com/KalyanM45/AI-Project-Gallery|Danh mục dẫn tới các repo dự án riêng. Mở P36 để thực hành hồi quy giá kim cương, P32 để tham khảo gợi ý phim và P06 để xem hỏi đáp PDF.
genexperiments|gen|Notebook|Build Fast with AI — Gen AI Experiments|https://github.com/buildfastwithai/gen-ai-experiments|Kho app và notebook GenAI. Trên roadmap, ví dụ hỏi đáp tài liệu, tool calling và sinh câu hỏi lần lượt gắn với P19, P31 và P35.
mlresources|ml|Danh mục|ML Resources|https://ml-resources.vercel.app/|Danh mục theo nhóm paper, blog, Deep Learning, ML/Data Analysis, RL và GPU. Dùng để tìm một nguồn đọc thêm khi đã chọn chủ đề.
csvideo|base|Danh mục|Computer Science Video Courses|https://github.com/Developer-Y/cs-video-courses|Danh mục chọn khóa CS, thuật toán và hệ thống.
penpaper|math|Bài tập|Pen and Paper Exercises in Machine Learning|https://arxiv.org/abs/2206.13446|Bài tập của Michael U. Gutmann về đại số, tối ưu, đồ thị xác suất và suy luận.
mathdeep|math|Sách|Algebra, Topology, Differential Calculus, and Optimization Theory|https://www.cis.upenn.edu/~jean/math-deep.pdf|Tài liệu tra cứu nâng cao của Gallier và Quaintance.
dlmath|math|Sách|Deep Learning: A Mathematical Introduction|https://deeplearningmath.org/contents/chap1|Dùng phần ký hiệu, tối ưu, đạo hàm và backpropagation.
karpathy|dl|Khóa học|Neural Networks: Zero to Hero|https://github.com/karpathy/nn-zero-to-hero|Micrograd, makemore, backpropagation và GPT.
hftransform|llm|Công cụ|Hugging Face Transformers|https://github.com/huggingface/transformers|Thư viện mô hình, tokenizer và pipeline.
fastbook|dl|Sách|fastai — Deep Learning for Coders|https://github.com/fastai/fastbook|Học bằng notebook và mô hình chạy được.
d2l|dl|Sách|Dive into Deep Learning|https://d2l.ai/|Sách tương tác về ML, CNN, attention và nhiều nhánh DL.
udl|dl|Sách|Understanding Deep Learning|https://udlbook.github.io/udlbook/|Dùng hình vẽ và bài tập để đi sâu kiến trúc và tối ưu.
madewithml|ops|Khóa học|Made With ML|https://madewithml.com/|ML engineering từ dữ liệu, kiểm thử đến triển khai và giám sát.
chipdesign|ops|Danh mục|Machine Learning Systems Design|https://github.com/chiphuyen/machine-learning-systems-design|Tài liệu môn học và các chủ đề thiết kế hệ thống ML.
chipaie|ops|Sách|AI Engineering — Chip Huyen|https://www.oreilly.com/library/view/ai-engineering/9781098166298/|Xây dựng ứng dụng với foundation model. Nội dung đầy đủ có thể cần quyền truy cập.
genaiguide|gen|Danh mục|Awesome Generative AI Guide|https://github.com/aishwaryanr/awesome-generative-ai-guide|Kho đọc thêm theo topic.
aieng|llm|Khóa học|AI Engineering Course — Amit Shekhar|https://github.com/amitshekhariitbhu/ai-engineering-course|Nguồn bổ sung từ ML, Transformer đến RAG, agents và inference.
robovision|robot|Repo|RoboVision ROS2|https://github.com/ARTenshi/robovision_ros2|Repo tham khảo tích hợp thị giác và ROS 2. Kiểm tra môi trường theo README.
pyrobot|robot|Repo|PythonRobotics|https://github.com/AtsushiSakai/PythonRobotics|Chạy ví dụ A*, EKF localization và occupancy grid. Đối chiếu quỹ đạo, sai số pose và giả định cảm biến.
mlsys|ops|Sách|Machine Learning Systems — Harvard CS249r|https://mlsysbook.ai/|Sách hệ thống ML và repo đồng hành harvard-edge/cs249r_book.
unslothnb|llm|Notebook|Unsloth notebooks|https://github.com/unslothai/notebooks|Chọn notebook theo model, tác vụ và VRAM thực tế.
unslothguide|llm|Hướng dẫn|Unsloth fine-tuning guide|https://unsloth.ai/docs/get-started/fine-tuning-llms-guide|Điểm bắt đầu cho LoRA và QLoRA. Yêu cầu bộ nhớ tùy cấu hình.
airoad|base|Danh mục|AI-ML Roadmap from Scratch|https://github.com/aadi1011/AI-ML-Roadmap-from-scratch|Roadmap tham khảo để tìm tài liệu bổ sung.
llmcourse|llm|Danh mục|LLM Course — Maxime Labonne|https://github.com/mlabonne/llm-course|Chia hướng học thành LLM Scientist và LLM Engineer.
handsaieng|ops|Repo|Hands-On AI Engineering|https://github.com/Sumanth077/Hands-On-AI-Engineering|Ví dụ AI engineering để đọc thêm.
microsoftml|ml|Khóa học|ML for Beginners — Microsoft|https://github.com/microsoft/ML-For-Beginners|Bài thực hành ML cổ điển và dữ liệu.
msagents|agents|Khóa học|AI Agents for Beginners — Microsoft|https://github.com/microsoft/ai-agents-for-beginners|Khóa thực hành thiết kế agents.
genagents|agents|Repo|GenAI Agents — Nir Diamant|https://github.com/nirdiamant/GenAI_Agents|Ví dụ workflow, bộ nhớ và multi-agent.
anagents|agents|Bài viết|Building Effective Agents — Anthropic|https://www.anthropic.com/research/building-effective-agents|Các mẫu workflow, routing, agent và tiêu chí lựa chọn.
karpathyintro|llm|Video|Intro to Large Language Models — Karpathy|https://www.youtube.com/watch?v=zjkBMFhNj_g|Tổng quan về vòng đời và cách dùng LLM.
vidscratch|llm|Video|LLMs from Scratch|https://www.youtube.com/watch?v=9vM4p9NN0Ts|Video trong danh sách gốc.
vidstanfordagent|agents|Video|Agentic AI Overview|https://www.youtube.com/watch?v=kJLiOGle3Lw|Video trong danh sách gốc.
videvalagent|agents|Video|Building and Evaluating Agents|https://www.youtube.com/watch?v=d5EltXhbcfA|Video trong danh sách gốc.
videffective|agents|Video|Building Effective Agents|https://www.youtube.com/watch?v=D7_ipDqhtwk|Video trong danh sách gốc.
vidmcp|agents|Video|Building Agents with MCP|https://www.youtube.com/watch?v=kQmXtrmQ5Zg|Video trong danh sách gốc.
vidagent|agents|Video|Building an Agent from Scratch|https://www.youtube.com/watch?v=xzXdLRUyjUg|Video trong danh sách gốc.
philo|agents|Video|Philo Agents|https://www.youtube.com/playlist?list=PLacQJwuclt_sV-tfZmpT1Ov6jldHl30NR|Playlist trong danh sách gốc.
promptguide|llm|Hướng dẫn|Prompt Engineering Guide|https://www.promptingguide.ai/|Kỹ thuật prompt và các bài đọc đi kèm.
handsllm|llm|Sách|Hands-On Large Language Models|https://github.com/HandsOnLLM/Hands-On-Large-Language-Models|Notebook đồng hành với sách của Jay Alammar và Maarten Grootendorst.
buildllm|llm|Sách|Build a Large Language Model (From Scratch)|https://github.com/rasbt/LLMs-from-scratch|Làm chương 2 về dữ liệu, chương 3 về attention, chương 4 để dựng GPT và chương 5 để huấn luyện. Chương 6–7 chuyển sang fine-tuning.
llmhandbook|llm|Sách|LLM Engineer’s Handbook|https://github.com/PacktPublishing/LLM-Engineers-Handbook|Mã nguồn đồng hành với sách.
openagents|agents|Hướng dẫn|A Practical Guide to Building Agents — OpenAI|https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf|Thiết kế công cụ, orchestration và guardrails.
googleagent|agents|Hướng dẫn|Agents — Google|https://www.kaggle.com/whitepaper-agents|Whitepaper về mô hình, công cụ và orchestration.
googlecomp|agents|Hướng dẫn|Agents Companion — Google|https://www.kaggle.com/whitepaper-agent-companion|Chủ đề nâng cao về kiểm thử, chất lượng và vận hành.
claudecoding|agents|Hướng dẫn|Claude Code: Best practices for agentic coding|https://www.anthropic.com/engineering/claude-code-best-practices|Thực hành agentic coding.
react|agents|Paper|ReAct: Synergizing Reasoning and Acting|https://arxiv.org/abs/2210.03629|Xen kẽ quyết định và hành động trong môi trường có công cụ.
generativeagents|agents|Paper|Generative Agents|https://arxiv.org/abs/2304.03442|Memory, reflection và planning trong mô phỏng.
toolformer|agents|Paper|Toolformer|https://arxiv.org/abs/2302.04761|Cách mô hình học sử dụng công cụ.
cot|llm|Paper|Chain-of-Thought Prompting|https://arxiv.org/abs/2201.11903|Paper gốc về few-shot chain-of-thought.
tot|agents|Paper|Tree of Thoughts|https://arxiv.org/abs/2305.10601|Thử nghiệm mở rộng không gian tìm kiếm.
reflexion|agents|Paper|Reflexion|https://arxiv.org/abs/2303.11366|Phản hồi bằng ngôn ngữ giữa các lần thử.
ragsurvey|rag|Paper|Retrieval-Augmented Generation for LLMs: A Survey|https://arxiv.org/abs/2312.10997|Bản đồ các thành phần và hướng nghiên cứu RAG.
hfagents|agents|Khóa học|Hugging Face Agents Course|https://huggingface.co/learn/agents-course/unit0/introduction|Khóa thực hành về tool use, agents và đánh giá.
rerankerblog|rag|Bài viết|When the Reranker Becomes the Decision Layer|https://levelup.gitconnected.com/when-the-reranker-becomes-the-decision-layer-de7309e5efd7|Case study về hybrid RAG và reranking. Dùng để đặt giả thuyết rồi tự kiểm thử.
aivietnam|rag|Hướng dẫn|RAG Tutorial — AI VIET NAM|https://tutorial.aivietnam.edu.vn/pdf/48|Trang đọc PDF tiếng Việt. Có thể cần đăng nhập.
uwaterloo|research|Khóa học|CS 886: Recent Advances on Foundation Models|https://cs.uwaterloo.ca/~wenhuche/teaching/cs886/|Syllabus seminar về foundation models, dùng để chọn paper.
llmhub|llm|Danh mục|LLM Resource Hub|https://llmresourceshub.vercel.app/|Trang tổng hợp người dùng cung cấp.
vnml|ml|Video|Machine Learning Andrew Ng Tiếng Việt|https://www.youtube.com/playlist?list=PLagFRWn9pjyC2TtHnosqQyvGEnP155MdL|Playlist tiếng Việt trong danh sách gốc.
bestml|ops|Danh mục|Best-of Machine Learning with Python|https://github.com/lukasmasuch/best-of-ml-python|Danh mục công cụ ML Python.
fastapi|ops|Công cụ|FastAPI|https://github.com/fastapi/fastapi|API phục vụ dự đoán hoặc ứng dụng AI.
vllm|ops|Công cụ|vLLM|https://github.com/vllm-project/vllm|Serving LLM và benchmark thông lượng.
ollama|llm|Công cụ|Ollama|https://github.com/ollama/ollama|Chạy model cục bộ theo yêu cầu phần cứng.
pydantic|ops|Công cụ|Pydantic|https://github.com/pydantic/pydantic|Validation cấu hình và schema dữ liệu.
flash|ops|Công cụ|FlashAttention|https://github.com/Dao-AILab/flash-attention|Triển khai attention tối ưu I/O. Kiểm tra ma trận tương thích.
uv|base|Công cụ|uv|https://github.com/astral-sh/uv|Quản lý môi trường và phụ thuộc Python.
unsloth|llm|Công cụ|Unsloth|https://github.com/unslothai/unsloth|Workflow fine-tuning cho model được hỗ trợ.
faiss|rag|Công cụ|FAISS|https://github.com/facebookresearch/faiss|Tìm kiếm vector và so sánh các chỉ mục ANN.
torch|dl|Công cụ|PyTorch|https://github.com/pytorch/pytorch|Tensor, autograd, huấn luyện và profiling.
ruff|base|Công cụ|Ruff|https://github.com/astral-sh/ruff|Lint và format Python.
exo|ops|Công cụ|exo|https://github.com/exo-explore/exo|Thử nghiệm inference phân tán trên thiết bị tương thích.
sbert|rag|Công cụ|Sentence Transformers|https://github.com/huggingface/sentence-transformers|Embedding, semantic search và cross-encoder reranking.
litellm|ops|Công cụ|LiteLLM|https://github.com/BerriAI/litellm|API/gateway hỗ trợ nhiều nhà cung cấp model.
fastmcp|agents|Công cụ|FastMCP|https://github.com/AI-App/JLowin.FastMCP|Framework Python cho MCP server và client.
duckdb|base|Công cụ|DuckDB|https://github.com/duckdb/duckdb|Truy vấn CSV, Parquet và dataframe bằng SQL.
langchain|agents|Công cụ|LangChain|https://github.com/langchain-ai/langchain|Thư viện thành phần cho ứng dụng LLM và agents.
drive1|llm|Bài tập|Generative AI Interview Q & A|https://drive.google.com/file/d/13lNEIEI0Vw7gt2SS_hknHXXeGXEvERHI/view|Bộ câu hỏi để ôn Transformer, embedding, RAG, prompt và fine-tuning.
drive2|math|Sách|Linear Algebra for Data Science — Kang & Cho|https://drive.google.com/file/d/1pLrhXT_wBeQNJegbkVbC2fll9z_ykXzD/view|Đọc phần ma trận, không gian vector, phép chiếu và phân rã ma trận.
drive3|rag|Hướng dẫn|Hướng dẫn LlamaIndex — AI VIET NAM AIO 2024|https://drive.google.com/file/d/1sFXQQBOmEYXW-CIOyduJ0l0TVAbaVMKd/view|Tài liệu tiếng Việt về nodes, index, ingestion pipeline, truy vấn và đánh giá.
docs1|llm|Ghi chú|LLM Notes|https://docs.google.com/document/d/1K7ahLiopilE0TxpkRcrrzgUPTcjZq0aY_5J797_0o98/edit?tab=t.0|Ghi chú ôn backprop, Transformer, LLM và RAG. Đối chiếu chi tiết với tài liệu gốc.
dmls|ops|Sách|Designing Machine Learning Systems — Chip Huyen|https://github.com/chiphuyen/dmls-book|Tóm tắt và nguồn đồng hành với sách.
agentbook|agents|Sách|AI Agents: The Definitive Guide — Nicole Koenigstein|https://www.oreilly.com/library/view/ai-agents-the/0642572247775/|Sách thiết kế và xây dựng agent. Có thể cần quyền truy cập.
albada|agents|Sách|Building Applications with AI Agents — Michael Albada|https://www.oreilly.com/library/view/building-applications-with/9781098176495/|Mẫu xây phần mềm và quy trình với agent. Có thể cần quyền truy cập.
stratis|agents|Sách|AI Agents with MCP — Kyle Stratis|https://www.oreilly.com/library/view/ai-agents-with/9798341639546/|Sách thực hành thiết kế agent và tích hợp MCP. Có thể cần quyền truy cập.
llmopsclass|ops|Khóa học|LLMOps — DeepLearning.AI|https://www.deeplearning.ai/short-courses/llmops/|Các thành phần của pipeline LLMOps.
evalagentclass|agents|Khóa học|Evaluating AI Agents — DeepLearning.AI|https://www.deeplearning.ai/short-courses/evaluating-ai-agents/|Dựng bộ đánh giá và phân tích traces.
computeruse|agents|Khóa học|Building Toward Computer Use — DeepLearning.AI và Anthropic|https://www.deeplearning.ai/short-courses/building-towards-computer-use-with-anthropic/|Ví dụ sử dụng computer-use trong tác vụ đã cho phép.
browseragents|agents|Khóa học|Building AI Browser Agents — DeepLearning.AI|https://www.deeplearning.ai/courses/building-ai-browser-agents|Thiết kế thao tác trình duyệt cho tác vụ web hợp lệ.
multicrew|agents|Khóa học|Multi AI Agent Systems with crewAI — DeepLearning.AI|https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/|Các mẫu phối hợp theo vai trò.
crewadv|agents|Khóa học|Practical Multi AI Agents and Advanced Use Cases — DeepLearning.AI|https://www.deeplearning.ai/short-courses/practical-multi-ai-agents-and-advanced-use-cases-with-crewai/|Các dự án minh họa phối hợp nhiều agent.
accuracy|llm|Khóa học|Improving Accuracy of LLM Applications — DeepLearning.AI|https://www.deeplearning.ai/short-courses/improving-accuracy-of-llm-applications/|Thực hành đo và cải thiện độ chính xác của ứng dụng LLM.
autogen|agents|Khóa học|AI Agentic Design Patterns with AutoGen — DeepLearning.AI|https://www.deeplearning.ai/short-courses/ai-agentic-design-patterns-with-autogen/|Mẫu lập kế hoạch và phối hợp agent.
gradientascent|research|Newsletter|Gradient Ascent|https://newsletter.artofsaience.com|Bản tin để theo dõi và chọn chủ đề đọc thêm.
decodingml|ops|Newsletter|Decoding ML|https://decodingml.substack.com/|Bài viết về kỹ thuật xây dựng hệ thống ML.
deepfocus|research|Newsletter|Deep (Learning) Focus|https://cameronrwolfe.substack.com/|Bài viết phân tích các chủ đề deep learning.
neosage|llm|Newsletter|NeoSage|https://blog.neosage.io/|Blog trong danh sách nguồn ban đầu.
jam|llm|Newsletter|Jam with AI|https://jamwithai.substack.com/|Bản tin về ứng dụng và engineering AI.
datahustle|applied|Newsletter|Data Hustle|https://thedatahustle.substack.com/|Bản tin về dữ liệu và AI.
`,
  );
  sources(
    "Bổ sung",
    `
diamondsdata|ml|Dataset|ggplot2 — Diamonds dataset|https://ggplot2.tidyverse.org/reference/diamonds.html|Tra ý nghĩa carat, cut, color, clarity và giá. Giữ một split và nhóm carat đã xác định trước rồi báo MAE theo nhóm.
practicepr|ml|Notebook|scikit-learn — Precision–Recall example|https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html|Dùng dữ liệu có nhãn để vẽ đường precision–recall. Chọn điểm quyết định trên dev rồi đánh giá lại trên test.
practicetransfer|dl|Hướng dẫn|PyTorch — Transfer Learning for Computer Vision|https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html|So fine-tuning với dùng bộ trích đặc trưng cố định. Giữ riêng nguồn ảnh giữa train và test khi áp dụng.
practiceseed|dl|Hướng dẫn|PyTorch — Reproducibility|https://docs.pytorch.org/docs/stable/notes/randomness.html|Ghi seed, môi trường và nguồn tính ngẫu nhiên. Dùng cùng runtime khi so sánh và báo biến động qua seed.
practicelora|llm|Hướng dẫn|Hugging Face PEFT — LoRA|https://huggingface.co/docs/peft/main/package_reference/lora|Xem LoraConfig, nhóm module áp dụng adapter và cách tải đúng adapter với base model.
practiceforecast|applied|Notebook|scikit-learn — Lagged features for time series|https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html|Đọc cách tạo lag và thử đánh giá theo thời gian. Khóa horizon trước khi so mô hình.
practiceforecastmetric|applied|Sách|Forecasting: Principles and Practice — Forecast accuracy|https://otexts.com/fpp3/accuracy.html|Chọn thước đo phù hợp dữ liệu có giá trị nhỏ hoặc có nhiều chuỗi. Đo lỗi trên phần dữ liệu giữ riêng.
practicewhisper|audio|Repo|Whisper — mã transcribe.py|https://github.com/openai/whisper/blob/main/whisper/transcribe.py|Xem luồng chia đoạn, decode và xử lý timestamp. So đầu ra giữa hai cách cắt trước khi thêm diarization.
practicelibrispeech|audio|Dataset|OpenSLR — LibriSpeech|https://www.openslr.org/12|Corpus đọc thành tiếng có transcript. Chọn tập con cho ASR. Dùng dữ liệu có nhãn người nói chồng lấn riêng để đo diarization.
fleursvi|audio|Dataset|Google — FLEURS tiếng Việt|https://huggingface.co/datasets/google/fleurs|Dùng cấu hình vi_vn và split có sẵn để đánh giá lời đọc tiếng Việt. Giấy phép CC BY 4.0.
amimeetings|audio|Dataset|AMI Meeting Corpus|https://huggingface.co/datasets/edinburghcstr/ami|Dùng bản ghi cùng một cuộc họp và các mốc begin_time, end_time, speaker_id tương ứng. Đối chiếu nhãn trước khi chấm đoạn chồng giọng.
musan|audio|Dataset|OpenSLR — MUSAN|https://www.openslr.org/17/|Có nhạc, giọng nói và nhiễu. Chọn tệp từ nhóm noise để tạo bài thử trộn nhiễu ở SNR cố định.
practicestrict|cv|Hướng dẫn|Pydantic — Strict Mode|https://pydantic.dev/docs/validation/latest/concepts/strict_mode/|Kiểm tra những trường số và định dạng bắt buộc. Khai báo rõ khi nào cho phép giá trị null và test trường hợp coercion.
practicegptcode|llm|Repo|LLMs from Scratch — gpt_train.py|https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/gpt_train.py|Xem mã train dạng script sau khi thử notebook. Thu nhỏ cấu hình để thử checkpoint và data loader trên tài nguyên hiện có.
practicerecleak|applied|Paper|A Critical Study on Data Leakage in Recommender System Offline Evaluation|https://arxiv.org/abs/2010.11060|Đọc vai trò của mốc thời gian toàn cục và chỉ dùng tương tác có sẵn tại thời điểm gợi ý.
practicecross|rag|Hướng dẫn|Sentence Transformers — Cross-Encoder usage|https://www.sbert.net/docs/cross_encoder/usage/usage.html|So sánh chấm cặp query và tài liệu trên tập ứng viên đã lưu. Ghi kích thước batch và số cặp mỗi truy vấn.
practiceonnxprofile|sys|Hướng dẫn|ONNX Runtime — Profiling tools|https://onnxruntime.ai/docs/performance/tune-performance/profiling-tools.html|Tách chi phí kernel, I/O và bản thân model. Chỉ so cùng thiết bị, shape và chế độ luồng.
practiceapi|ops|Hướng dẫn|FastAPI — Testing Dependencies with Overrides|https://fastapi.tiangolo.com/advanced/testing-dependencies/|Thay model hoặc loader bằng fixture để kiểm tra validation, dự đoán và rollback mà không phụ thuộc dịch vụ ngoài.
practicesdpa|sys|Hướng dẫn|PyTorch — scaled_dot_product_attention API|https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html|Kiểm tra mask, dropout, causal và backend được chọn. Chạy parity trước khi đo hiệu năng.
practicemodelcard|ops|Hướng dẫn|Hugging Face Hub — Model Cards|https://huggingface.co/docs/hub/main/model-cards|Ghi mục đích sử dụng, dữ liệu, giới hạn và kết quả để người khác tái lập hoặc đánh giá phạm vi.
practiceeval|research|Hướng dẫn|Hugging Face Evaluate — Model evaluation considerations|https://huggingface.co/docs/evaluate/main/en/considerations|Chọn metric theo tác vụ, ghi cách gán nhãn, độ bất định và giới hạn trước khi diễn giải kết quả.
labcvsplit|ml|Hướng dẫn|scikit-learn — So sánh các cách chia cross-validation|https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html|Xem TimeSeriesSplit và GroupKFold. Chọn chiều chia phù hợp với thứ thực sự sẽ mới khi triển khai.
labekfdocs|robot|Hướng dẫn|PythonRobotics — EKF Localization|https://atsushisakai.github.io/PythonRobotics/modules/2_localization/extended_kalman_filter_localization_files/extended_kalman_filter_localization.html|Đọc mô hình chuyển động, quan sát và Jacobian. Dùng làm chuẩn đối chiếu khi đổi mức nhiễu.
labcord|cv|Dataset|CORD — dữ liệu và schema trích xuất hóa đơn|https://github.com/clovaai/cord|Đọc annotation trường, vùng chữ và thứ tự đọc. Có thể dùng schema để gán nhãn hóa đơn giả lập.
labpaddleocr|cv|Repo|PaddleOCR — OCR và phân tích tài liệu|https://github.com/PaddlePaddle/PaddleOCR|Chọn một OCR pipeline làm baseline đọc chữ. Tách lỗi OCR khỏi lỗi ánh xạ trường và chuẩn hóa số.
labirqrels|rag|Dataset|ir_datasets — BEIR và qrels|https://ir-datasets.com/beir.html|Chọn tập con SciFact. Dùng cùng query ID, document ID và nhãn relevance giữa các lần chạy.
labsberteval|rag|Hướng dẫn|Sentence Transformers — Information Retrieval Evaluation|https://www.sbert.net/docs/package_reference/sentence_transformer/evaluation.html|Xem cách truyền queries, corpus và relevant_docs, cùng Recall và nDCG theo k.
labduckparquet|data|Hướng dẫn|DuckDB — Querying Parquet Files|https://duckdb.org/docs/stable/guides/file_formats/query_parquet|Làm ví dụ chọn cột, lọc và đọc nhóm tệp. Trong P31, chỉ chạy truy vấn được ứng dụng định nghĩa, với tham số từ schema.
labmovielens|applied|Dataset|TensorFlow Datasets — MovieLens|https://www.tensorflow.org/datasets/catalog/movielens|Chọn 100k-ratings có timestamp, user ID và movie ID. Giữ lại các mốc thời gian làm train, dev và test trước khi tạo ứng viên.
labtfrretrieve|applied|Notebook|TensorFlow Recommenders — Recommending movies retrieval|https://www.tensorflow.org/recommenders/examples/basic_retrieval|Dùng MovieLens và xây two-tower. Khi làm P32, thay cách chia trong tutorial bằng split theo thời gian.
labtfrrank|applied|Notebook|TensorFlow Recommenders — Recommending movies ranking|https://www.tensorflow.org/recommenders/examples/basic_ranking|Mở phần ranking model. Đo reranking trên cùng tập ứng viên và giữ các item ngoài catalog train thành nhóm riêng.
labsdpa|sys|Hướng dẫn|PyTorch — Scaled Dot Product Attention tutorial|https://docs.pytorch.org/tutorials/intermediate/scaled_dot_product_attention_tutorial.html|So output, kiểu mask, dtype và backend khả dụng trước khi đo độ trễ hoặc bộ nhớ.
labtorchbench|sys|Hướng dẫn|PyTorch Benchmark tutorial|https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html|Dùng warm-up, lặp phép đo và tách chi phí khởi tạo. So backend trên cùng phần cứng và shape.
labfastapitest|ops|Hướng dẫn|FastAPI — Testing với TestClient|https://fastapi.tiangolo.com/tutorial/testing/|Viết test cho schema và các trường thiếu. Đối chiếu dự đoán qua API với dự đoán trực tiếp của cùng model.
contextretrieval|rag|Bài viết|Anthropic — Contextual Retrieval|https://www.anthropic.com/research/contextual-retrieval|Xem quy trình thêm ngữ cảnh cho chunk trước lexical/dense indexing, rồi đo lại trên bộ câu hỏi của mình.
gqapaper|llm|Paper|GQA — Grouped-Query Attention|https://arxiv.org/abs/2305.13245|So sánh MHA, MQA và GQA, đặc biệt số nhóm KV và kết quả về chất lượng/độ trễ.
mixtral|llm|Paper|Mixtral of Experts|https://arxiv.org/abs/2401.04088|Đọc sparse feed-forward, routing và cách phân biệt tổng số tham số với số tham số hoạt động.
p5|applied|Paper|P5 — Recommendation as Language Processing|https://arxiv.org/abs/2203.13366|Nghiên cứu gốc về biểu diễn nhiều bài toán gợi ý dưới dạng text-to-text. Đọc thiết lập dữ liệu và đánh giá theo tác vụ.
algomit|base|Khóa học|MIT 6.006 — Introduction to Algorithms|https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/|Đọc hashing, sorting, graph search và asymptotic complexity.
scipylinalg|math|Hướng dẫn|SciPy — Linear Algebra|https://docs.scipy.org/doc/scipy/tutorial/linalg.html|Dùng solve, least squares và phân rã để so với nghịch đảo ma trận.
cpsat|classic|Hướng dẫn|OR-Tools — CP-SAT Solver|https://developers.google.com/optimization/cp/cp_solver|Biểu diễn biến nguyên, ràng buộc và objective. Kiểm tra trạng thái solver.
simclr|dl|Paper|A Simple Framework for Contrastive Learning of Visual Representations|https://arxiv.org/abs/2002.05709|Hai view của ảnh, projection head và so sánh downstream.
layoutlm|cv|Hướng dẫn|Hugging Face — LayoutLMv3|https://huggingface.co/docs/transformers/model_doc/layoutlmv3|Processor dùng token, bounding boxes và pixel. Thử baseline OCR trước.
roscpp|robot|Hướng dẫn|ROS 2 Jazzy — Publisher và Subscriber C++|https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Writing-A-Simple-Cpp-Publisher-And-Subscriber.html|Thực hành rclcpp, topic, package và launch.
rosqos|robot|Hướng dẫn|ROS 2 Jazzy — Quality of Service|https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html|So sánh reliability, history, depth và compatibility.
lostmiddle|llm|Paper|Lost in the Middle|https://arxiv.org/abs/2307.03172|Kiểm tra hiệu ứng vị trí thông tin trong ngữ cảnh dài trên kiến trúc cụ thể.
irbook|rag|Sách|Introduction to Information Retrieval|https://www.cis.uni-muenchen.de/publikationen/introduction-to-information-retrieval.html|Trang giới thiệu sách của nhóm tác giả, có đường dẫn đến tài liệu về indexing, scoring và đánh giá truy hồi.
irlecture|rag|Video|Stanford CS224U — Classical Information Retrieval|https://www.youtube.com/watch?v=e8zKKDMAze8|Bài giảng về biểu diễn văn bản và baseline truy hồi cổ điển.
bandits|rl|Sách|Bandit Algorithms — Lattimore & Szepesvári|https://tor-lattimore.com/downloads/book/book.pdf|Đọc regret, UCB và contextual bandits sau khi nắm xác suất.
arrow|data|Hướng dẫn|Apache Arrow — Python|https://arrow.apache.org/docs/python/index.html|Schema, Table, Parquet và dữ liệu dạng cột.
parquet|data|Hướng dẫn|DuckDB — Parquet|https://duckdb.org/docs/stable/data/parquet/overview.html|Thử column pruning, filter pushdown và truy vấn nhiều tệp.
dbtinc|data|Hướng dẫn|dbt — Incremental models|https://docs.getdbt.com/docs/build/incremental-models|Điều kiện incremental, unique key và cách backfill.
sparkSql|data|Hướng dẫn|Apache Spark — SQL and DataFrames|https://spark.apache.org/docs/latest/sql-programming-guide.html|Tìm hiểu physical plan, shuffle, partition và SQL API.
iceberg|data|Hướng dẫn|Apache Iceberg — Table evolution|https://iceberg.apache.org/docs/latest/evolution/|Schema evolution, partition evolution và đổi layout dữ liệu.
tfdv|data|Hướng dẫn|TensorFlow Data Validation|https://www.tensorflow.org/tfx/data_validation/get_started|So sánh schema, thống kê, anomalies và skew.
feast|data|Hướng dẫn|Feast — Point-in-time joins|https://docs.feast.dev/getting-started/concepts/point-in-time-joins|Dùng timestamp của sự kiện để chọn feature đã biết tại thời điểm đó.
cuda|sys|Hướng dẫn|NVIDIA — CUDA Programming Guide|https://docs.nvidia.com/cuda/cuda-programming-guide/index.html|Tập trung vào mô hình bộ nhớ, kernel launch và truyền dữ liệu host–device.
nsight|sys|Hướng dẫn|NVIDIA — Nsight Systems User Guide|https://docs.nvidia.com/nsight-systems/UserGuide/|Đọc timeline GPU/CPU để nhận ra idle time, overhead và copy.
torchcompile|sys|Hướng dẫn|PyTorch — torch.compile tutorial|https://docs.pytorch.org/tutorials/intermediate/torch_compile_tutorial.html|So sánh eager với compile, warm-up, graph breaks và dynamic shapes.
onnxquant|sys|Hướng dẫn|ONNX Runtime — Model quantization|https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html|Phân biệt static/dynamic quantization, dữ liệu calibration và cách tìm lớp gây sai lệch.
executorch|sys|Hướng dẫn|PyTorch — ExecuTorch|https://docs.pytorch.org/executorch/stable/index.html|Export model, chọn backend và chạy ví dụ trên thiết bị mục tiêu.
mlperf|sys|Benchmark|MLCommons — MLPerf Inference|https://docs.mlcommons.org/inference/|Hiểu cách định nghĩa workload, kịch bản inference và mục tiêu độ trễ.
wav2vec|audio|Paper|wav2vec 2.0|https://arxiv.org/abs/2006.11477|Biểu diễn tự giám sát và fine-tuning ASR.
whisperpaper|audio|Paper|Whisper — Robust Speech Recognition via Large-Scale Weak Supervision|https://arxiv.org/abs/2212.04356|Đọc kiến trúc encoder–decoder đa ngôn ngữ, token điều khiển tác vụ và timestamp.
conformer|audio|Paper|Conformer|https://arxiv.org/abs/2005.08100|Đọc cách kết hợp convolution và attention trong encoder nhận dạng giọng nói.
rnnt|audio|Paper|Sequence Transduction with Recurrent Neural Networks|https://arxiv.org/abs/1211.3711|Đọc mục tiêu RNN-T và cách mô hình hóa phân bố trên các chuỗi đầu ra có độ dài thay đổi.
whisperfinetune|audio|Hướng dẫn|Hugging Face — Fine-Tune Whisper for Multilingual ASR|https://huggingface.co/blog/fine-tune-whisper|Tham khảo preprocessing, padding, collator và đánh giá cho mô hình encoder–decoder.
specaugment|audio|Paper|SpecAugment|https://arxiv.org/abs/1904.08779|Đọc time masking và frequency masking trên đặc trưng âm thanh. Giữ tập test gốc khi thử augmentation.
jiwer|audio|Công cụ|JiWER|https://github.com/jitsi/jiwer|Tính WER/CER, thống kê thay thế, chèn và bỏ.
pyaudio|audio|Repo|pyannote.audio|https://github.com/pyannote/pyannote-audio|Diarization và vùng giọng nói chồng lấn. Kiểm tra quyền truy cập model.
pyannoteeval|audio|Hướng dẫn|pyannote.metrics — Diarization|https://pyannote.github.io/pyannote-metrics/reference.html#diarization|Định nghĩa DER, các thành phần lỗi, vùng chấm điểm, collar và cách chấm đoạn chồng giọng.
speecht5|audio|Hướng dẫn|Hugging Face — SpeechT5|https://huggingface.co/docs/transformers/model_doc/speecht5|Đọc quy trình sinh mel và vocoder. Dùng giọng mẫu được cấp phép.
vits|audio|Paper|VITS — End-to-End Text-to-Speech|https://arxiv.org/abs/2106.06103|Đọc mô hình TTS đầu cuối, cơ chế căn chỉnh và mô hình hóa độ dài phát âm.
mmsttsvi|audio|Model card|Meta — MMS-TTS tiếng Việt|https://huggingface.co/facebook/mms-tts-vie|Checkpoint tiếng Việt kiến trúc VITS để làm đối chứng. Model card ghi giấy phép CC BY-NC 4.0.
ttsmos|audio|Tiêu chuẩn|ITU-T P.800.2 — Mean Opinion Score|https://www.itu.int/itu-t/recommendations/rec.aspx?id=12973|Xem thông tin cần công bố cùng MOS, gồm quy trình chấm và điều kiện thử.
cs224w|graph|Khóa học|Stanford CS224W — Machine Learning with Graphs|https://web.stanford.edu/class/cs224w/|Học graph features, embedding, message passing và tham chiếu bài giảng.
sage|graph|Paper|GraphSAGE|https://snap.stanford.edu/graphsage/|Inductive node embeddings và neighbor sampling.
ogb|graph|Dataset|Open Graph Benchmark|https://ogb.stanford.edu/|Đọc split, evaluator và metric cho node hoặc link prediction.
rdf|graph|Hướng dẫn|W3C — RDF 1.1 Primer|https://www.w3.org/TR/rdf11-primer/|Biểu diễn triple, URI, literal và provenance.
sparql|graph|Hướng dẫn|W3C — SPARQL 1.1 Query Language|https://www.w3.org/TR/sparql11-query/|Đọc basic graph patterns, FILTER và property paths.
graphrag|graph|Hướng dẫn|Microsoft GraphRAG Documentation|https://microsoft.github.io/graphrag/|Xem indexing, local search, global search và chi phí xây đồ thị.
helm|safety|Paper|Holistic Evaluation of Language Models|https://arxiv.org/abs/2211.09110|Dùng cùng scenario và nhiều metric để công khai đánh đổi.
fairlearn|safety|Hướng dẫn|Fairlearn — User Guide|https://fairlearn.org/main/user_guide/index.html|Chọn nhóm đánh giá, đọc MetricFrame và diễn giải sai số theo lát cắt.
opacus|safety|Hướng dẫn|Opacus — Differential Privacy|https://opacus.ai/|Khai báo ngân sách epsilon, delta và ghi ảnh hưởng lên utility.
nistplay|safety|Hướng dẫn|NIST AI RMF Playbook|https://airc.nist.gov/airmf-resources/playbook/|Tham chiếu hành động theo Govern, Map, Measure và Manage.
mitpy|base|Khóa học|MIT 6.0001 — Python và tư duy lập trình|https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/|Xem hàm, testing và debugging. Làm bài tập trước khi xem lời giải. Ví dụ dùng Python đời cũ.
shell|base|Khóa học|Software Carpentry — The Unix Shell|https://swcarpentry.github.io/shell-novice/|Thực hành paths, pipes, redirect và shell scripts.
essence|math|Video|3Blue1Brown — Essence of Linear Algebra|https://www.3blue1brown.com/topics/linear-algebra|Xem biến đổi tuyến tính, dot product, eigenvectors. Đối chiếu từng ví dụ bằng NumPy.
pitfalls|ml|Hướng dẫn|scikit-learn — Common pitfalls|https://scikit-learn.org/stable/common_pitfalls.html|Ví dụ preprocessing không nhất quán, data leakage và đặt transformer trong pipeline.
crossval|ml|Hướng dẫn|scikit-learn — Cross-validation|https://scikit-learn.org/stable/modules/cross_validation.html|Đọc nhóm splitter theo i.i.d., group và time series.
calibration|ml|Hướng dẫn|scikit-learn — Probability calibration|https://scikit-learn.org/stable/modules/calibration.html|Reliability diagram, calibration và cách giữ dữ liệu đánh giá riêng.
svmguide|ml|Hướng dẫn|scikit-learn — Support Vector Machines|https://scikit-learn.org/stable/modules/svm.html|Đọc về kernel RBF, C và gamma. Chuẩn hóa bằng pipeline.
opencvsrc|cv|Repo|OpenCV — Ví dụ và mã nguồn tutorial Python|https://github.com/opencv/opencv/tree/4.x/doc/py_tutorials|Nguồn gốc các ví dụ Python. Xem thư mục py_imgproc và py_calib3d.
visionnotes|cv|Khóa học|Stanford CS231n — Course Notes|https://cs231n.github.io/|Đọc image classification, optimization, neural networks và convolution.
cs231a|cv|Khóa học|Stanford CS231A — 3D Vision|https://web.stanford.edu/class/cs231a/syllabus.html|Xếp thứ tự camera models, calibration, epipolar geometry và reconstruction.
gazros|robot|Hướng dẫn|Gazebo Harmonic — Installing Gazebo with ROS|https://gazebosim.org/docs/harmonic/ros_installation/|Kiểm tra cặp phiên bản Gazebo/ROS và cài bridge tương ứng.
navsetup|robot|Hướng dẫn|Nav2 — First-Time Robot Setup|https://docs.nav2.org/jazzy/configuration_and_development/first_time_robot_setup_guide/|Chuẩn bị TF, odometry, sensor và footprint trước khi cấu hình planner.
tokquick|llm|Hướng dẫn|Hugging Face Tokenizers — Quicktour|https://huggingface.co/docs/tokenizers/quicktour|Thực hành train BPE, normalize, tokenize và xem offset.
pyserini|rag|Repo|Pyserini — Sparse & Dense Retrieval|https://github.com/castorini/pyserini|Tái lập baseline BM25 và dense retrieval với cùng dữ liệu.
ragmetrics|rag|Hướng dẫn|Ragas — Danh mục metric|https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/|Chọn metric theo tầng retrieval hoặc generation rồi kiểm tra với nhãn người.
mcpguide|agents|Hướng dẫn|MCP — Security Best Practices|https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices|Tham khảo giới hạn quyền, xác thực và đồng thuận khi gọi công cụ.
nistaigen|ops|Hướng dẫn|NIST AI 600-1 — Generative AI Profile|https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence|Gắn nguy cơ GenAI với biện pháp đo lường và quản trị trong bối cảnh hệ thống.
mlrules|ops|Hướng dẫn|Google — Rules of Machine Learning|https://developers.google.com/machine-learning/guides/rules-of-ml|Bắt đầu từ baseline và instrumentation. Đọc mục training-serving skew khi thiết kế dữ liệu.
airbest|ops|Hướng dẫn|Apache Airflow — Best Practices|https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html|Đọc phần ghi có thể lặp lại và tránh dùng dữ liệu phụ thuộc thời điểm chạy.
ddp|dl|Hướng dẫn|PyTorch — Distributed Overview|https://docs.pytorch.org/tutorials/beginner/dist_overview.html|Đọc lựa chọn DDP, FSDP và chiến lược song song sau khi đã profile một GPU.
audiofeat|gen|Hướng dẫn|Torchaudio — Audio Feature Extractions|https://docs.pytorch.org/audio/stable/tutorials/audio_feature_extractions_tutorial.html|Quan sát waveform, spectrogram, mel filter bank và tham số biến đổi.
rlprecipice|rl|Paper|Deep Reinforcement Learning at the Edge of the Statistical Precipice|https://arxiv.org/abs/2108.13264|Đọc cách báo bất định khi so sánh các thuật toán RL trên số seed nhỏ.
rlmatters|research|Paper|Deep Reinforcement Learning That Matters|https://arxiv.org/abs/1709.06560|Ví dụ thực nghiệm về ảnh hưởng của seed, triển khai và siêu tham số.
rolling|applied|Sách|Forecasting: Principles and Practice — Time-series cross-validation|https://otexts.com/fpp3/tscv.html|Dùng rolling origin và dự báo nhiều bước đúng với môi trường thực tế.
llamaindex|rag|Hướng dẫn|LlamaIndex Documentation|https://developers.llamaindex.ai/python/framework/|Cách dựng ingestion, index, query và đánh giá pipeline.
fastcourse|dl|Khóa học|Practical Deep Learning for Coders|https://course.fast.ai/|Bài giảng và notebook theo cách học từ ví dụ chạy được.
python|base|Hướng dẫn|The Python Tutorial|https://docs.python.org/3/tutorial/|Functions, modules, lỗi và môi trường ảo.
git|base|Sách|Pro Git|https://git-scm.com/book/en/v2|Git Basics và Git Branching.
numpy|base|Hướng dẫn|NumPy Quickstart|https://numpy.org/doc/stable/user/quickstart.html|Shapes, broadcasting và vector hóa.
pandas|base|Hướng dẫn|pandas Getting Started|https://pandas.pydata.org/docs/getting_started/index.html|Làm sạch, join, groupby và xử lý dữ liệu thiếu.
mml|math|Sách|Mathematics for Machine Learning|https://mml-book.github.io/|Chương 2–7 cho đại số, đạo hàm, xác suất và tối ưu.
mitla|math|Khóa học|MIT OCW 18.06 Linear Algebra|https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/|Trực giác về vector, phép chiếu, eigenvalue và SVD.
mitprob|math|Khóa học|MIT OCW Introduction to Probability|https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/|Xác suất có điều kiện, biến ngẫu nhiên và luật số lớn.
cs50ai|classic|Khóa học|CS50’s Introduction to AI with Python|https://cs50.harvard.edu/ai/|Search, knowledge, uncertainty, optimization và learning.
cs188|classic|Khóa học|Berkeley CS188 — Introduction to AI|https://inst.eecs.berkeley.edu/~cs188/|Thuật toán tìm kiếm, MDP và suy luận.
isl|ml|Sách|An Introduction to Statistical Learning|https://www.statlearning.com/|Chọn bản Python và làm các lab trên mô hình bảng.
sklearn|ml|Hướng dẫn|scikit-learn User Guide|https://scikit-learn.org/stable/user_guide.html|Pipeline, model selection, metrics và calibration.
stanfordml|ml|Khóa học|Stanford CS229 — Machine Learning|https://ai.stanford.edu/stanford-ai-courses/|Trang Stanford tổng hợp video các lớp AI, gồm CS229.
xgb|ml|Hướng dẫn|XGBoost Documentation|https://xgboost.readthedocs.io/|Gradient boosting và ví dụ.
torchbasics|dl|Hướng dẫn|PyTorch — Learn the Basics|https://pytorch.org/tutorials/beginner/basics/intro.html|Tensors, DataLoader, autograd, training loop và checkpoint.
mitdl|dl|Khóa học|MIT 6.S191 — Introduction to Deep Learning|https://introtodeeplearning.com/|Bài giảng và lab tổng quan DL.
opencv|cv|Hướng dẫn|OpenCV-Python Tutorials 4.12|https://docs.opencv.org/4.12.0/d6/d00/tutorial_py_root.html|Mở Image Processing để học lọc, threshold và morphology. Phần Camera Calibration and 3D Reconstruction có calibration và pose.
cs231n|cv|Khóa học|Stanford CS231n — Deep Learning for Computer Vision|https://cs231n.stanford.edu/|Phân loại, kiến trúc CV, bài tập và tài liệu.
coco|cv|Dataset|COCO Dataset|https://cocodataset.org/|Dữ liệu và đánh giá detection, segmentation, keypoints.
ultra|cv|Hướng dẫn|Ultralytics Docs|https://docs.ultralytics.com/|Ví dụ train và benchmark detection.
segment|cv|Paper|Segment Anything|https://arxiv.org/abs/2304.02643|Promptable segmentation.
svision|cv|Sách|Computer Vision: Algorithms and Applications — Szeliski|https://szeliski.org/Book/|Hình học đa ảnh, feature matching, motion và reconstruction.
colmap|cv|Hướng dẫn|COLMAP Documentation|https://colmap.github.io/|Structure from motion và 3D reconstruction.
modernrobot|robot|Sách|Modern Robotics — Lynch & Park|https://modernrobotics.northwestern.edu/|Rigid transformations, kinematics, dynamics và motion planning.
ros|robot|Hướng dẫn|ROS 2 Jazzy Tutorials|https://docs.ros.org/en/jazzy/Tutorials.html|ROS graph, nodes, topics, services, actions, tf2 và URDF.
gazebo|robot|Hướng dẫn|Gazebo Harmonic Tutorials|https://gazebosim.org/docs/harmonic/tutorials/|World, sensor, model và mô phỏng.
nav2|robot|Hướng dẫn|Nav2 Documentation|https://docs.nav2.org/|Navigation stack, localization, planner và controller.
moveit|robot|Hướng dẫn|MoveIt 2 Tutorials|https://moveit.picknik.ai/main/doc/tutorials/tutorials.html|Planning scene, motion planning và manipulation.
under|robot|Khóa học|MIT Underactuated Robotics|https://underactuated.csail.mit.edu/|Mô hình động lực, điều khiển và trajectory optimization.
lerobot|robot|Hướng dẫn|Hugging Face LeRobot|https://huggingface.co/docs/lerobot/index|Dữ liệu demonstration, policy và mô phỏng.
manip|robot|Khóa học|MIT Robotic Manipulation|https://manipulation.csail.mit.edu/|Perception, manipulation và closed-loop control.
cs224n|llm|Khóa học|Stanford CS224N — NLP with Deep Learning|https://web.stanford.edu/class/cs224n/|Embeddings, ngôn ngữ, attention và Transformer.
cs336|llm|Khóa học|Stanford CS336 — Language Modeling from Scratch|https://stanford-cs336.github.io/spring2025/|Tokenizer, architecture, systems, scaling và data.
hfllm|llm|Khóa học|Hugging Face LLM Course|https://huggingface.co/learn/llm-course/chapter1/1|Tokenizer, Transformers, Datasets và fine-tuning.
attn|dl|Paper|Attention Is All You Need|https://arxiv.org/abs/1706.03762|Transformer gốc, attention và positional encoding.
lora|llm|Paper|LoRA: Low-Rank Adaptation of Large Language Models|https://arxiv.org/abs/2106.09685|Phương pháp adapter low-rank.
peft|llm|Hướng dẫn|Hugging Face PEFT|https://huggingface.co/docs/peft/index|Adapter LoRA và quản lý checkpoint.
trl|llm|Hướng dẫn|Hugging Face TRL|https://huggingface.co/docs/trl/index|SFT, DPO, GRPO và các workflow hậu huấn luyện.
lm_eval|llm|Công cụ|EleutherAI Language Model Evaluation Harness|https://github.com/EleutherAI/lm-evaluation-harness|Tái lập cách đánh giá model với task đã cấu hình.
ragpaper|rag|Paper|Retrieval-Augmented Generation — Lewis et al.|https://arxiv.org/abs/2005.11401|Paper gốc về kết hợp truy hồi và sinh văn bản.
rerank|rag|Hướng dẫn|Sentence Transformers — Retrieve & Re-Rank|https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html|Bi-encoder cho candidate retrieval và cross-encoder cho reranking.
beir|rag|Dataset|BEIR|https://github.com/beir-cellar/beir|Benchmark cho information retrieval.
qdrant|rag|Hướng dẫn|Qdrant Documentation|https://qdrant.tech/documentation/|Vector index, metadata filtering và hybrid query.
pgvector|rag|Công cụ|pgvector|https://github.com/pgvector/pgvector|Vector search trong PostgreSQL.
ragas|rag|Hướng dẫn|Ragas Documentation|https://docs.ragas.io/|Gợi ý metric RAG và cách dựng tập đánh giá.
mcp|agents|Hướng dẫn|Model Context Protocol|https://modelcontextprotocol.io/docs/getting-started/intro|Protocol và các thành phần MCP.
langgraph|agents|Hướng dẫn|LangGraph Documentation|https://docs.langchain.com/oss/python/langgraph/overview|State graph, checkpoint và human-in-the-loop.
fsdl|ops|Khóa học|Full Stack Deep Learning|https://fullstackdeeplearning.com/course/2022/|Quy trình xây dựng sản phẩm DL.
fsdlllm|ops|Khóa học|Full Stack LLM Bootcamp|https://fullstackdeeplearning.com/llm-bootcamp/|Ứng dụng LLM, UX, LLMOps và triển khai.
mlflow|ops|Hướng dẫn|MLflow Documentation|https://mlflow.org/docs/latest/|Tracking, registry và đánh giá.
docker|ops|Hướng dẫn|Docker Get Started|https://docs.docker.com/get-started/|Container, images và quy trình build.
dvc|ops|Hướng dẫn|DVC Documentation|https://dvc.org/doc|Version dữ liệu, pipeline và tái lập.
airflow|ops|Hướng dẫn|Apache Airflow Documentation|https://airflow.apache.org/docs/|Orchestration lịch chạy và pipeline batch.
onnx|ops|Hướng dẫn|ONNX Runtime Tutorials|https://onnxruntime.ai/docs/tutorials/|Triển khai model ngoài framework training.
vllmdocs|ops|Hướng dẫn|vLLM Documentation|https://docs.vllm.ai/|Batching, serving, metrics và benchmark.
otel|ops|Hướng dẫn|OpenTelemetry Documentation|https://opentelemetry.io/docs/|Traces, metrics và logs.
nist|ops|Hướng dẫn|NIST AI Risk Management Framework|https://www.nist.gov/itl/ai-risk-management-framework|Govern, map, measure và manage.
modelcards|ops|Paper|Model Cards for Model Reporting|https://arxiv.org/abs/1810.03993|Tài liệu mục đích, giới hạn và báo cáo theo nhóm.
diff|gen|Khóa học|Hugging Face Diffusion Course|https://huggingface.co/learn/diffusion-course/unit0/1|DDPM và text-to-image.
diffpaper|gen|Paper|Denoising Diffusion Probabilistic Models|https://arxiv.org/abs/2006.11239|Forward diffusion, reverse process và objective.
clip|gen|Paper|Learning Transferable Visual Models from Natural Language Supervision|https://arxiv.org/abs/2103.00020|CLIP và contrastive image-text pretraining.
audio|gen|Khóa học|Hugging Face Audio Course|https://huggingface.co/learn/audio-course/chapter0/introduction|Âm thanh, speech recognition và TTS.
whisper|gen|Repo|Whisper|https://github.com/openai/whisper|Speech recognition và transcription.
sutton|rl|Sách|Reinforcement Learning: An Introduction|http://incompleteideas.net/book/the-book-2nd.html|Tabular RL, value functions và policy gradient.
spin|rl|Khóa học|Spinning Up in Deep RL|https://spinningup.openai.com/en/latest/|Nền tảng policy gradient và thuật toán deep RL.
cs285|rl|Khóa học|Berkeley CS285 — Deep Reinforcement Learning|https://rail.eecs.berkeley.edu/deeprlcourse/|Deep RL, offline RL, imitation và model-based RL.
gym|rl|Hướng dẫn|Gymnasium Documentation|https://gymnasium.farama.org/|Môi trường và vòng lặp reset/step.
sb3|rl|Hướng dẫn|Stable-Baselines3|https://stable-baselines3.readthedocs.io/|Baseline PPO, DQN, SAC và callback đánh giá.
forecast|applied|Sách|Forecasting: Principles and Practice|https://otexts.com/fpp3/|Baselines, rolling evaluation và forecast intervals.
tfr|applied|Hướng dẫn|TensorFlow Recommenders|https://www.tensorflow.org/recommenders|Retrieval, ranking và recommender evaluation.
pyg|applied|Hướng dẫn|PyTorch Geometric|https://pytorch-geometric.readthedocs.io/en/latest/|Graph representation và message passing.
causal|applied|Sách|Causal Inference: What If|https://miguelhernan.org/whatifbook|Giả định nhân quả, confounding và thiết kế so sánh.
pyro|classic|Hướng dẫn|Pyro Tutorials|https://pyro.ai/examples/|Mô hình Bayes và suy luận xấp xỉ.
neurips|research|Hướng dẫn|NeurIPS Paper Checklist|https://neurips.cc/public/guides/PaperChecklist|Tái lập, công khai giới hạn và minh bạch thực nghiệm.
`,
  );
  sources(
    "Bổ sung",
    `
elementsai|intro|Khóa học|Elements of AI — University of Helsinki|https://www.elementsofai.com/|Khóa nhập môn không cần lập trình về khái niệm AI, học máy và tác động xã hội.
aima|intro|Sách|Artificial Intelligence: A Modern Approach — Russell & Norvig|https://aima.cs.berkeley.edu/|Giáo trình tổng quan về tác tử, tìm kiếm, suy luận, học và đạo đức AI, có mục lục và mã nguồn.
mlcrash|intro|Khóa học|Google — Machine Learning Crash Course|https://developers.google.com/machine-learning/crash-course|Bài học ngắn về cách đặt bài toán, dữ liệu, mô hình tuyến tính và đánh giá.
aiforeveryone|intro|Khóa học|AI For Everyone — DeepLearning.AI|https://www.coursera.org/learn/ai-for-everyone|Khóa không cần lập trình về những gì AI làm được, quy trình dự án và tác động tới tổ chức.
aiindex|intro|Báo cáo|Stanford HAI — AI Index Report|https://hai.stanford.edu/ai-index|Số liệu hằng năm về nghiên cứu, mô hình, chi phí, đầu tư và chính sách AI.
oecdai|intro|Hướng dẫn|OECD AI Principles|https://oecd.ai/en/ai-principles|Nguyên tắc về AI đáng tin cậy được nhiều quốc gia tham chiếu.
ethicsai|intro|Khóa học|Ethics of AI — University of Helsinki|https://ethics-of-ai.mooc.fi/|Khóa học miễn phí về trách nhiệm, minh bạch, công bằng và quyền con người khi dùng AI.
owaspllm|sec|Hướng dẫn|OWASP Top 10 for LLM Applications|https://genai.owasp.org/llm-top-10/|Các rủi ro chính của ứng dụng LLM: prompt injection, rò rỉ dữ liệu, quyền quá rộng và xử lý đầu ra thiếu an toàn.
owaspml|sec|Hướng dẫn|OWASP Machine Learning Security Top 10|https://owasp.org/projects/machine-learning-security-top-ten|Các nhóm tấn công vào hệ thống ML: đầu độc dữ liệu, đánh cắp mô hình, suy luận thành viên và chuỗi cung ứng.
atlas|sec|Danh mục|MITRE ATLAS|https://atlas.mitre.org/|Ma trận chiến thuật và kỹ thuật tấn công hệ thống AI kèm case study có thật.
nistaml|sec|Hướng dẫn|NIST AI 100-2 — Adversarial Machine Learning: A Taxonomy|https://csrc.nist.gov/pubs/ai/100/2/e2025/final|Phân loại tấn công và biện pháp giảm thiểu cho AI dự đoán lẫn AI tạo sinh.
injectpaper|sec|Paper|Indirect Prompt Injection — Greshake et al.|https://arxiv.org/abs/2302.12173|Tấn công qua dữ liệu mà ứng dụng LLM đọc vào như trang web, email và tài liệu.
garak|sec|Công cụ|garak — LLM vulnerability scanner|https://github.com/NVIDIA/garak|Quét tự động lỗi jailbreak, prompt injection và rò rỉ dữ liệu trên mô hình.
pyrit|sec|Công cụ|PyRIT — Python Risk Identification Tool|https://github.com/Azure/PyRIT|Khung tự động hóa red teaming cho hệ thống AI tạo sinh.
fgsm|sec|Paper|Explaining and Harnessing Adversarial Examples|https://arxiv.org/abs/1412.6572|Giới thiệu FGSM và adversarial training.
madry|sec|Paper|Towards Deep Learning Models Resistant to Adversarial Attacks|https://arxiv.org/abs/1706.06083|PGD và cách đánh giá độ bền theo bài toán min–max.
art|sec|Công cụ|Adversarial Robustness Toolbox|https://github.com/Trusted-AI/adversarial-robustness-toolbox|Thư viện tấn công và phòng thủ: evasion, poisoning, extraction và inference.
membership|sec|Paper|Membership Inference Attacks against Machine Learning Models|https://arxiv.org/abs/1610.05820|Đo khả năng đoán một bản ghi có nằm trong tập huấn luyện hay không.
badnets|sec|Paper|BadNets — Backdoor trong mô hình học sâu|https://arxiv.org/abs/1708.06733|Cấy backdoor qua dữ liệu huấn luyện và kích hoạt bằng trigger.
safetensors|sec|Hướng dẫn|Hugging Face — safetensors|https://huggingface.co/docs/safetensors/index|Định dạng lưu trọng số không thực thi mã, dùng thay cho pickle.
slsa|sec|Hướng dẫn|SLSA — Supply-chain Levels for Software Artifacts|https://slsa.dev/|Khung bảo đảm nguồn gốc và tính toàn vẹn của artifact phần mềm.
dmol|sci|Sách|Deep Learning for Molecules and Materials — Andrew White|https://dmol.pub/|Sách mở có notebook về biểu diễn phân tử, GNN, tính đẳng biến và mô hình sinh.
rdkit|sci|Hướng dẫn|RDKit Documentation|https://www.rdkit.org/docs/|Đọc SMILES, tính descriptor, fingerprint và scaffold.
tdc|sci|Dataset|Therapeutics Data Commons|https://tdcommons.ai/|Bộ dữ liệu và cách chia chuẩn cho bài toán thuốc và phân tử.
pinn|sci|Paper|Physics Informed Deep Learning (Part I)|https://arxiv.org/abs/1711.10561|Đưa phương trình vi phân vào hàm mất mát của mạng nơ-ron.
fno|sci|Paper|Fourier Neural Operator for Parametric PDEs|https://arxiv.org/abs/2010.08895|Học ánh xạ giữa các hàm để giải họ PDE ở nhiều độ phân giải.
deepxde|sci|Công cụ|DeepXDE|https://deepxde.readthedocs.io/|Thư viện PINN với ví dụ PDE, điều kiện biên và bài toán ngược.
alphafold|sci|Repo|AlphaFold — Google DeepMind|https://github.com/google-deepmind/alphafold|Mã nguồn dự đoán cấu trúc protein và cách đọc chỉ số tin cậy pLDDT, PAE.
esm|sci|Hướng dẫn|Hugging Face — ESM protein language models|https://huggingface.co/docs/transformers/model_doc/esm|Dùng ESM-2 để lấy embedding chuỗi protein và fine-tune cho tác vụ dự đoán.
graphcast|sci|Paper|GraphCast: Learning skillful medium-range global weather forecasting|https://arxiv.org/abs/2212.12794|Mô hình GNN dự báo thời tiết toàn cầu đến 10 ngày.
wb2|sci|Benchmark|WeatherBench 2|https://arxiv.org/abs/2308.15560|Khung đánh giá mô hình dự báo thời tiết với baseline và metric chuẩn.
xarray|sci|Hướng dẫn|xarray Documentation|https://docs.xarray.dev/|Làm việc với dữ liệu lưới nhiều chiều như NetCDF và Zarr.
botorch|sci|Công cụ|BoTorch — Bayesian Optimization in PyTorch|https://botorch.org/|Tối ưu Bayes với acquisition function và thí nghiệm nhiều mục tiêu.
monai|domain|Notebook|MONAI Tutorials — ảnh y khoa|https://github.com/Project-MONAI/tutorials|Notebook ảnh y khoa: đọc DICOM và NIfTI, transform 3D, segmentation và metric.
mlhealth|domain|Khóa học|MIT 6.S897 — Machine Learning for Healthcare|https://ocw.mit.edu/courses/6-s897-machine-learning-for-healthcare-spring-2019/|Bài giảng về dữ liệu lâm sàng, ảnh y khoa, đánh giá và triển khai trong bệnh viện.
fraudbook|domain|Sách|Reproducible Machine Learning for Credit Card Fraud Detection|https://fraud-detection-handbook.github.io/fraud-detection-handbook/|Sách mở về dữ liệu giao dịch mô phỏng, chia theo thời gian, metric và mô hình phát hiện gian lận.
ltr|domain|Hướng dẫn|XGBoost — Learning to Rank|https://xgboost.readthedocs.io/en/stable/tutorials/learning_to_rank.html|Huấn luyện LambdaMART, nhóm theo truy vấn và đánh giá nDCG.
torchgeo|domain|Công cụ|TorchGeo|https://docs.torchgeo.org/|Dataset, sampler theo không gian và mô hình pretrained cho ảnh vệ tinh.
rasterio|domain|Hướng dẫn|Rasterio Documentation|https://rasterio.readthedocs.io/|Đọc raster, hệ tọa độ, cắt tile và chuyển hệ chiếu.
lifelines|domain|Công cụ|lifelines — Survival analysis in Python|https://lifelines.readthedocs.io/|Kaplan–Meier, mô hình Cox và dữ liệu bị kiểm duyệt.
underthesea|llm|Công cụ|Underthesea — Vietnamese NLP Toolkit|https://github.com/undertheseanlp/underthesea|Tách từ, gán nhãn từ loại, NER và phân loại văn bản tiếng Việt.
phobert|llm|Repo|PhoBERT — VinAI Research|https://github.com/VinAIResearch/PhoBERT|Mô hình ngôn ngữ tiền huấn luyện cho tiếng Việt, cần tách từ trước khi mã hóa.
boyd|math|Sách|Convex Optimization — Boyd & Vandenberghe|https://web.stanford.edu/~boyd/cvxbook/|Sách và slide miễn phí về tập lồi, đối ngẫu, KKT và thuật toán.
cvxpy|math|Công cụ|CVXPY|https://www.cvxpy.org/|Mô hình hóa bài toán tối ưu lồi bằng Python và kiểm tra tính lồi theo quy tắc DCP.
mohri|math|Sách|Foundations of Machine Learning — Mohri, Rostamizadeh & Talwalkar|https://cs.nyu.edu/~mohri/mlbook/|Sách về PAC, Rademacher complexity, VC dimension và giới hạn tổng quát hóa.
mcs|math|Khóa học|MIT 6.042J — Mathematics for Computer Science|https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/|Chứng minh, quy nạp, tổ hợp, đồ thị và xác suất rời rạc.
openintro|math|Sách|OpenIntro Statistics|https://www.openintro.org/book/os/|Sách mở về suy luận thống kê, kiểm định và hồi quy.
statsmodels|math|Công cụ|statsmodels|https://www.statsmodels.org/stable/index.html|Hồi quy, kiểm định giả thuyết và mô hình thống kê có báo cáo suy luận.
planningdomains|classic|Công cụ|Planning.Domains|http://planning.domains/|Kho domain PDDL và solver trực tuyến để thử lập kế hoạch cổ điển.
upf|classic|Công cụ|Unified Planning Framework|https://github.com/aiplan4eu/unified-planning|Thư viện Python mô tả bài toán lập kế hoạch và gọi nhiều planner.
cleveralgo|classic|Sách|Clever Algorithms: Nature-Inspired Programming Recipes — Jason Brownlee|https://cleveralgorithms.com/|Sách mở mô tả và có mã mẫu cho thuật toán di truyền, simulated annealing, tabu search và tối ưu bầy đàn.
deap|classic|Công cụ|DEAP — Distributed Evolutionary Algorithms in Python|https://deap.readthedocs.io/|Dựng thuật toán tiến hóa với toán tử chọn lọc, lai ghép và đột biến.
pymoo|classic|Công cụ|pymoo — Multi-objective Optimization|https://pymoo.org/|NSGA-II, Pareto front và chỉ số đánh giá tối ưu đa mục tiêu.
cmaes|classic|Paper|The CMA Evolution Strategy: A Tutorial|https://arxiv.org/abs/1604.00772|Hướng dẫn CMA-ES cho tối ưu liên tục không cần gradient.
masbook|classic|Sách|Multiagent Systems — Shoham & Leyton-Brown|http://www.masfoundations.org/|Sách mở về lý thuyết trò chơi, cơ chế đấu giá và học trong hệ đa tác tử.
openspiel|classic|Công cụ|OpenSpiel — Google DeepMind|https://github.com/google-deepmind/open_spiel|Môi trường và thuật toán cho trò chơi: minimax, MCTS, CFR và tự chơi.
prolog|classic|Khóa học|Learn Prolog Now!|https://lpn.swi-prolog.org/|Lập trình logic với fact, rule, unification và backtracking.
neurosym|classic|Paper|Neurosymbolic AI: The 3rd Wave|https://arxiv.org/abs/2012.05876|Tổng quan cách kết hợp học sâu với suy luận ký hiệu.
deepproblog|classic|Paper|DeepProbLog: Neural Probabilistic Logic Programming|https://arxiv.org/abs/1805.10872|Kết hợp mạng nơ-ron với lập trình logic xác suất.
sklsemi|ml|Hướng dẫn|scikit-learn — Semi-supervised learning|https://scikit-learn.org/stable/modules/semi_supervised.html|Self-training, label propagation và label spreading.
modal|ml|Công cụ|modAL — Active learning|https://github.com/modAL-python/modAL|Vòng lặp active learning với uncertainty sampling và query-by-committee.
snorkel|ml|Paper|Snorkel: Rapid Training Data Creation with Weak Supervision|https://arxiv.org/abs/1711.10160|Viết labeling function và học mô hình nhãn từ nhiều nguồn yếu.
cleanlab|ml|Công cụ|cleanlab|https://docs.cleanlab.ai/|Tìm nhãn sai và dữ liệu bất thường bằng confident learning.
optuna|ml|Công cụ|Optuna|https://optuna.readthedocs.io/|Tối ưu siêu tham số với TPE, pruning và so sánh các lần thử.
autogluon|ml|Công cụ|AutoGluon|https://auto.gluon.ai/|AutoML cho dữ liệu bảng, văn bản, ảnh và chuỗi thời gian.
molnar|ml|Sách|Interpretable Machine Learning — Christoph Molnar|https://christophm.github.io/interpretable-ml-book/|Sách mở về PDP, ICE, LIME, SHAP và giới hạn của từng phương pháp.
shap|ml|Công cụ|SHAP|https://shap.readthedocs.io/|Tính và trực quan hóa giá trị Shapley cho mô hình cây, tuyến tính và học sâu.
dice|ml|Công cụ|DiCE — Counterfactual explanations|https://github.com/interpretml/DiCE|Sinh giải thích phản thực tế có ràng buộc khả thi.
conformal|ml|Paper|A Gentle Introduction to Conformal Prediction|https://arxiv.org/abs/2107.07511|Dự đoán dạng khoảng hoặc tập với bảo đảm coverage, kèm ví dụ code.
mapie|ml|Công cụ|MAPIE|https://mapie.readthedocs.io/|Conformal prediction cho hồi quy, phân loại và chuỗi thời gian theo API scikit-learn.
river|ml|Công cụ|River — Online machine learning|https://riverml.xyz/|Học tăng dần trên luồng dữ liệu và phát hiện drift.
avalanche|ml|Công cụ|Avalanche — Continual learning|https://avalanche.continualai.org/|Benchmark và chiến lược học liên tục như replay và regularization.
clsurvey|ml|Paper|A Comprehensive Survey of Continual Learning|https://arxiv.org/abs/2302.00487|Tổng quan lý thuyết, phương pháp và ứng dụng của học liên tục.
sklmanifold|ml|Hướng dẫn|scikit-learn — Manifold learning|https://scikit-learn.org/stable/modules/manifold.html|Isomap, LLE, t-SNE và so sánh trên dữ liệu mẫu.
umap|ml|Công cụ|UMAP|https://umap-learn.readthedocs.io/|Giảm chiều phi tuyến với tham số n_neighbors và min_dist.
tsne|ml|Bài viết|How to Use t-SNE Effectively — Distill|https://distill.pub/2016/misread-tsne/|Ví dụ tương tác về perplexity và các cách đọc sai biểu đồ t-SNE.
gpml|ml|Sách|Gaussian Processes for Machine Learning — Rasmussen & Williams|https://gaussianprocess.org/gpml/|Giáo trình Gaussian process: kernel, marginal likelihood và phân loại.
pymc|ml|Công cụ|PyMC|https://www.pymc.io/|Lập trình xác suất, MCMC và kiểm tra posterior cho mô hình Bayes.
s4|dl|Paper|Efficiently Modeling Long Sequences with Structured State Spaces|https://arxiv.org/abs/2111.00396|S4 và nền tảng của mô hình không gian trạng thái cho chuỗi dài.
mamba|dl|Paper|Mamba: Linear-Time Sequence Modeling with Selective State Spaces|https://arxiv.org/abs/2312.00752|SSM có chọn lọc với độ phức tạp tuyến tính theo độ dài chuỗi.
rwkv|dl|Paper|RWKV: Reinventing RNNs for the Transformer Era|https://arxiv.org/abs/2305.13048|Huấn luyện song song như Transformer, suy luận tuần tự như RNN.
kd|dl|Paper|Distilling the Knowledge in a Neural Network|https://arxiv.org/abs/1503.02531|Chưng cất tri thức bằng soft target và nhiệt độ.
lottery|dl|Paper|The Lottery Ticket Hypothesis|https://arxiv.org/abs/1803.03635|Mạng con thưa có thể huấn luyện đạt chất lượng gần mạng đầy đủ.
torchprune|dl|Hướng dẫn|PyTorch — Pruning Tutorial|https://docs.pytorch.org/tutorials/intermediate/pruning_tutorial.html|Pruning theo độ lớn, có cấu trúc và toàn cục.
maml|dl|Paper|Model-Agnostic Meta-Learning|https://arxiv.org/abs/1703.03400|Học điểm khởi tạo để thích nghi nhanh với tác vụ mới.
protonets|dl|Paper|Prototypical Networks for Few-shot Learning|https://arxiv.org/abs/1703.05175|Phân loại few-shot bằng khoảng cách tới prototype của lớp.
gdl|dl|Paper|Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges|https://arxiv.org/abs/2104.13478|Khung thống nhất các kiến trúc học sâu theo tính đối xứng.
e3nn|dl|Công cụ|e3nn|https://docs.e3nn.org/|Mạng nơ-ron đẳng biến E(3) cho dữ liệu 3D.
zero|dl|Paper|ZeRO: Memory Optimizations Toward Training Trillion Parameter Models|https://arxiv.org/abs/1910.02054|Chia trạng thái optimizer, gradient và tham số giữa các GPU.
megatron|dl|Paper|Megatron-LM|https://arxiv.org/abs/1909.08053|Song song tensor trong lớp Transformer.
fsdp|dl|Hướng dẫn|PyTorch — Getting Started with FSDP|https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html|Fully Sharded Data Parallel và cách bọc mô hình.
ultrascale|dl|Sách|The Ultra-Scale Playbook — Hugging Face|https://huggingface.co/spaces/nanotron/ultrascale-playbook|Hướng dẫn trực quan về data, tensor, pipeline parallelism và chi phí giao tiếp.
nerf|cv|Paper|NeRF: Representing Scenes as Neural Radiance Fields|https://arxiv.org/abs/2003.08934|Tổng hợp góc nhìn mới bằng volume rendering.
gsplat|cv|Paper|3D Gaussian Splatting for Real-Time Radiance Field Rendering|https://arxiv.org/abs/2308.04079|Biểu diễn cảnh bằng Gaussian 3D và render thời gian thực.
nerfstudio|cv|Công cụ|Nerfstudio|https://docs.nerf.studio/|Huấn luyện và so sánh NeRF, Gaussian splatting trên dữ liệu tự chụp.
dinov2|cv|Paper|DINOv2: Learning Robust Visual Features without Supervision|https://arxiv.org/abs/2304.07193|Đặc trưng ảnh tự giám sát dùng cho nhiều tác vụ qua linear probe.
owlvit|cv|Paper|Simple Open-Vocabulary Object Detection with Vision Transformers|https://arxiv.org/abs/2205.06230|Phát hiện vật thể theo truy vấn văn bản.
videomae|cv|Paper|VideoMAE|https://arxiv.org/abs/2203.12602|Tiền huấn luyện video bằng masked autoencoder.
hfvideo|cv|Hướng dẫn|Hugging Face — Video classification|https://huggingface.co/docs/transformers/tasks/video_classification|Fine-tune mô hình video và lấy mẫu khung hình.
ompl|robot|Công cụ|OMPL — Open Motion Planning Library|https://ompl.kavrakilab.org/|RRT, PRM và các planner lấy mẫu cho không gian cấu hình.
carla|robot|Hướng dẫn|CARLA Simulator Documentation|https://carla.readthedocs.io/|Mô phỏng xe tự hành: cảm biến, giao thông, kịch bản và đánh giá.
nuscenes|robot|Dataset|nuScenes|https://www.nuscenes.org/|Dữ liệu lái xe đa cảm biến cho detection, tracking và dự đoán quỹ đạo.
mujoco|robot|Hướng dẫn|MuJoCo Documentation|https://mujoco.readthedocs.io/|Mô phỏng vật lý cho robot, tiếp xúc và điều khiển.
hftokencls|llm|Hướng dẫn|Hugging Face — Token classification|https://huggingface.co/docs/transformers/tasks/token_classification|Fine-tune NER, căn nhãn với subword và tính seqeval.
spacy|llm|Hướng dẫn|spaCy Usage Documentation|https://spacy.io/usage|Pipeline NER, so khớp theo luật và huấn luyện mô hình gán nhãn.
hftranslation|llm|Hướng dẫn|Hugging Face — Translation|https://huggingface.co/docs/transformers/tasks/translation|Fine-tune mô hình seq2seq cho dịch máy.
hfsummarization|llm|Hướng dẫn|Hugging Face — Summarization|https://huggingface.co/docs/transformers/tasks/summarization|Fine-tune tóm tắt và đánh giá bằng ROUGE.
sacrebleu|llm|Công cụ|sacreBLEU|https://github.com/mjpost/sacrebleu|Tính BLEU và chrF có thể tái lập.
comet|llm|Công cụ|COMET — Unbabel|https://github.com/Unbabel/COMET|Metric dịch máy dựa trên mô hình, tương quan tốt hơn với đánh giá người.
selfconsistency|llm|Paper|Self-Consistency Improves Chain of Thought Reasoning|https://arxiv.org/abs/2203.11171|Lấy mẫu nhiều chuỗi suy luận rồi bỏ phiếu theo đáp án.
verifystep|llm|Paper|Let's Verify Step by Step|https://arxiv.org/abs/2305.20050|So sánh process reward với outcome reward cho bài toán toán học.
r1|llm|Paper|DeepSeek-R1|https://arxiv.org/abs/2501.12948|Huấn luyện khả năng suy luận bằng RL và chưng cất sang mô hình nhỏ.
ttc|llm|Paper|Scaling LLM Test-Time Compute Optimally|https://arxiv.org/abs/2408.03314|Đánh đổi giữa tính toán lúc suy luận và kích thước mô hình.
selfinstruct|llm|Paper|Self-Instruct|https://arxiv.org/abs/2212.10560|Sinh dữ liệu instruction từ chính mô hình và lọc chất lượng.
distilabel|llm|Công cụ|distilabel — Argilla|https://github.com/argilla-io/distilabel|Pipeline sinh và chấm dữ liệu tổng hợp bằng LLM.
llamacpp|llm|Công cụ|llama.cpp|https://github.com/ggml-org/llama.cpp|Chạy LLM định dạng GGUF trên CPU và GPU phổ thông với nhiều mức lượng tử hóa.
gptq|llm|Paper|GPTQ|https://arxiv.org/abs/2210.17323|Lượng tử hóa sau huấn luyện cho LLM xuống 3–4 bit.
awq|llm|Paper|AWQ: Activation-aware Weight Quantization|https://arxiv.org/abs/2306.00978|Giữ kênh trọng số quan trọng theo activation khi lượng tử hóa.
bnb|llm|Hướng dẫn|bitsandbytes|https://huggingface.co/docs/bitsandbytes/index|Nạp mô hình 8-bit hoặc 4-bit và dùng QLoRA trong Transformers.
codex|llm|Paper|Evaluating Large Language Models Trained on Code|https://arxiv.org/abs/2107.03374|HumanEval và metric pass@k dựa trên chạy kiểm thử.
swebench|llm|Benchmark|SWE-bench|https://www.swebench.com/|Đánh giá khả năng sửa issue thật trong repo Python bằng test.
sbtrain|rag|Hướng dẫn|Sentence Transformers — Training Overview|https://sbert.net/docs/sentence_transformer/training_overview.html|Huấn luyện embedding với loss contrastive, hard negative và evaluator.
mteb|rag|Benchmark|MTEB — Massive Text Embedding Benchmark|https://github.com/embeddings-benchmark/mteb|Đánh giá embedding trên retrieval, clustering và classification theo ngôn ngữ.
colbert|rag|Paper|ColBERT|https://arxiv.org/abs/2004.12832|Late interaction: so khớp từng token giữa truy vấn và tài liệu.
selfrag|rag|Paper|Self-RAG|https://arxiv.org/abs/2310.11511|Mô hình tự quyết khi nào truy hồi và tự đánh giá đoạn trả lời.
ircot|rag|Paper|Interleaving Retrieval with Chain-of-Thought Reasoning|https://arxiv.org/abs/2212.10509|Xen kẽ truy hồi và suy luận cho câu hỏi nhiều bước.
webarena|agents|Benchmark|WebArena|https://arxiv.org/abs/2307.13854|Môi trường web tự host để đánh giá agent trên tác vụ thực tế.
osworld|agents|Benchmark|OSWorld|https://arxiv.org/abs/2404.07972|Đánh giá agent điều khiển hệ điều hành qua ảnh màn hình và thao tác.
playwright|agents|Công cụ|Playwright for Python|https://playwright.dev/python/|Điều khiển trình duyệt, chờ phần tử và ghi trace.
dspy|agents|Công cụ|DSPy|https://dspy.ai/|Viết chương trình LLM bằng module và tối ưu prompt, ví dụ theo metric.
flowmatching|gen|Paper|Flow Matching for Generative Modeling|https://arxiv.org/abs/2210.02747|Huấn luyện continuous normalizing flow bằng hồi quy trường vận tốc.
fmguide|gen|Paper|Flow Matching Guide and Code|https://arxiv.org/abs/2412.06264|Hướng dẫn đầy đủ về flow matching kèm mã nguồn.
realnvp|gen|Paper|Density estimation using Real NVP|https://arxiv.org/abs/1605.08803|Normalizing flow với coupling layer khả nghịch.
videodiff|gen|Paper|Video Diffusion Models|https://arxiv.org/abs/2204.03458|Mở rộng diffusion sang video với kiến trúc không gian–thời gian.
svd|gen|Paper|Stable Video Diffusion|https://arxiv.org/abs/2311.15127|Huấn luyện mô hình video latent và vai trò của tuyển chọn dữ liệu.
dreambooth|gen|Paper|DreamBooth|https://arxiv.org/abs/2208.12242|Cá nhân hóa mô hình text-to-image bằng vài ảnh.
controlnet|gen|Paper|Adding Conditional Control to Text-to-Image Diffusion Models|https://arxiv.org/abs/2302.05543|ControlNet: điều kiện hóa diffusion bằng cạnh, pose và depth.
difftrain|gen|Hướng dẫn|Diffusers — Training overview|https://huggingface.co/docs/diffusers/training/overview|Script huấn luyện LoRA, DreamBooth và ControlNet trong Diffusers.
alphazero|rl|Paper|Mastering Chess and Shogi by Self-Play (AlphaZero)|https://arxiv.org/abs/1712.01815|MCTS kết hợp mạng policy và value huấn luyện bằng tự chơi.
muzero|rl|Paper|MuZero|https://arxiv.org/abs/1911.08265|Lập kế hoạch với mô hình học được, không cần biết luật chơi.
marlbook|rl|Sách|Multi-Agent Reinforcement Learning: Foundations and Modern Approaches|https://www.marl-book.com/|Sách mở về Markov game, CTDE và thuật toán MARL.
pettingzoo|rl|Hướng dẫn|PettingZoo|https://pettingzoo.farama.org/|API môi trường đa tác tử tương tự Gymnasium.
worldmodels|rl|Paper|World Models|https://arxiv.org/abs/1803.10122|Học mô hình thế giới rồi huấn luyện policy bên trong mô hình.
dreamerv3|rl|Paper|DreamerV3|https://arxiv.org/abs/2301.04104|Model-based RL dùng một bộ siêu tham số cho nhiều miền.
darts|applied|Công cụ|Darts — Time series in Python|https://unit8co.github.io/darts/|Mô hình dự báo cổ điển và học sâu với backtesting thống nhất.
chronos|applied|Paper|Chronos: Learning the Language of Time Series|https://arxiv.org/abs/2403.07815|Mô hình nền tảng cho dự báo chuỗi thời gian zero-shot.
dowhy|applied|Công cụ|DoWhy|https://www.pywhy.org/dowhy/|Mô hình hóa giả định nhân quả, ước lượng và kiểm tra phản bác.
econml|applied|Công cụ|EconML|https://github.com/py-why/EconML|Ước lượng hiệu ứng không đồng nhất: double ML, meta-learner và causal forest.
ortoolslp|applied|Hướng dẫn|OR-Tools — Linear Optimization|https://developers.google.com/optimization/lp|Quy hoạch tuyến tính và nguyên hỗn hợp với solver miễn phí.
gradio|ops|Hướng dẫn|Gradio Quickstart|https://www.gradio.app/guides/quickstart|Dựng giao diện demo cho mô hình với streaming và chia sẻ.
streamlit|ops|Hướng dẫn|Streamlit Documentation|https://docs.streamlit.io/|Ứng dụng dữ liệu tương tác bằng Python, có cache và state.
langfuse|ops|Công cụ|Langfuse Documentation|https://langfuse.com/docs|Trace, quản lý prompt, dataset và đánh giá cho ứng dụng LLM.
nemoguard|ops|Công cụ|NeMo Guardrails|https://github.com/NVIDIA-NeMo/Guardrails|Ràng buộc hội thoại và kiểm tra đầu vào, đầu ra cho ứng dụng LLM.
codecarbon|ops|Công cụ|CodeCarbon|https://github.com/mlco2/codecarbon|Ước lượng điện năng và phát thải khi chạy mã ML.
energynlp|ops|Paper|Energy and Policy Considerations for Deep Learning in NLP|https://arxiv.org/abs/1906.02243|Chi phí năng lượng và phát thải của huấn luyện mô hình NLP.
writepaper|research|Bài viết|How to Write a Great Research Paper — Simon Peyton Jones|https://www.microsoft.com/en-us/research/academic-program/write-great-research-paper/|Bảy gợi ý viết paper: nêu ý chính, đóng góp và đặt related work hợp lý.
datasheets|research|Paper|Datasheets for Datasets|https://arxiv.org/abs/1803.09010|Mẫu tài liệu hóa nguồn gốc, thành phần và giới hạn của bộ dữ liệu.
benchlottery|research|Paper|The Benchmark Lottery|https://arxiv.org/abs/2107.07002|Kết luận phụ thuộc vào lựa chọn benchmark như thế nào.
opensourceguide|research|Hướng dẫn|Open Source Guides|https://opensource.guide/|Cách đóng góp, viết issue, pull request và duy trì dự án mã nguồn mở.
hfhub|research|Hướng dẫn|Hugging Face Hub Documentation|https://huggingface.co/docs/hub/index|Model card, dataset card, giấy phép và phiên bản trên Hub.
choosealicense|research|Hướng dẫn|Choose a License|https://choosealicense.com/|So sánh các giấy phép mã nguồn mở phổ biến.
kafka|data|Hướng dẫn|Apache Kafka Documentation|https://kafka.apache.org/documentation/|Topic, partition, consumer group và bảo đảm giao nhận.
flink|data|Hướng dẫn|Apache Flink Documentation|https://nightlies.apache.org/flink/flink-docs-stable/|Xử lý luồng có trạng thái, window và event time.
labelstudio|data|Công cụ|Label Studio Documentation|https://labelstud.io/guide/|Thiết kế giao diện gán nhãn cho văn bản, ảnh, âm thanh và xuất dữ liệu.
confident|data|Paper|Confident Learning: Estimating Uncertainty in Dataset Labels|https://arxiv.org/abs/1911.00068|Ước lượng nhiễu nhãn và tìm mẫu bị gán sai.
rfc9309|data|Hướng dẫn|RFC 9309 — Robots Exclusion Protocol|https://www.rfc-editor.org/rfc/rfc9309.html|Chuẩn robots.txt cho crawler.
commoncrawl|data|Dataset|Common Crawl|https://commoncrawl.org/|Kho dữ liệu web mở, cần đọc điều khoản và lọc trước khi dùng.
triton|sys|Hướng dẫn|Triton Tutorials|https://triton-lang.org/main/getting-started/tutorials/index.html|Viết kernel GPU bằng Python: vector add, softmax và matmul.
gpumode|sys|Khóa học|GPU MODE Lectures|https://github.com/gpu-mode/lectures|Bài giảng về CUDA, Triton, profiling và tối ưu kernel cho ML.
pagedattn|sys|Paper|Efficient Memory Management for LLM Serving with PagedAttention|https://arxiv.org/abs/2309.06180|Quản lý KV cache theo trang, nền tảng của vLLM.
specdec|sys|Paper|Fast Inference from Transformers via Speculative Decoding|https://arxiv.org/abs/2211.17192|Dùng mô hình nháp để tăng tốc giải mã mà giữ phân phối đầu ra.
litertmicro|sys|Hướng dẫn|LiteRT for Microcontrollers|https://developers.google.com/edge/litert/microcontrollers/overview|Chạy mô hình nhỏ trên vi điều khiển có bộ nhớ hạn chế.
edgeimpulse|sys|Hướng dẫn|Edge Impulse Documentation|https://docs.edgeimpulse.com/|Thu dữ liệu cảm biến, huấn luyện và triển khai mô hình lên thiết bị nhúng.
pipecat|audio|Công cụ|Pipecat|https://github.com/pipecat-ai/pipecat|Khung voice agent thời gian thực: STT, LLM, TTS và turn-taking.
livekitagents|audio|Công cụ|LiveKit Agents|https://github.com/livekit/agents|Agent giọng nói qua WebRTC với phát hiện lượt nói.
voicepipeline|audio|Hướng dẫn|Pipecat — Pipeline & Frame Processing|https://docs.pipecat.ai/pipecat/learn/pipeline|Theo dõi audio frame, transcript, tín hiệu điều khiển và thứ tự các tầng của pipeline.
voiceturns|audio|Hướng dẫn|LiveKit — Turn Detection & Interruptions|https://docs.livekit.io/agents/logic/turns/|Đọc cách xử lý khoảng dừng, tín hiệu kết thúc lượt nói, ngắt lời và ngắt nhầm.
voicetraces|audio|Hướng dẫn|LiveKit — Session Traces and Metrics|https://docs.livekit.io/reference/agents/session-traces/|Đối chiếu thời gian chốt lượt, STT, token đầu tiên, byte audio đầu tiên và lúc bắt đầu phát câu trả lời.
sherpaonnx|audio|Repo|sherpa-onnx|https://github.com/k2-fsa/sherpa-onnx|Xem ví dụ ASR offline và streaming, trạng thái luồng và endpointing trên CPU.
moshi|audio|Paper|Moshi — Speech-Text Foundation Model for Real-Time Dialogue|https://arxiv.org/abs/2410.00037|Ví dụ mô hình hội thoại speech-to-speech dùng audio token và xử lý hai luồng nói đồng thời.
esc50|audio|Dataset|ESC-50|https://github.com/karolpiczak/ESC-50|50 lớp âm thanh môi trường, chia sẵn 5 fold.
panns|audio|Paper|PANNs: Large-Scale Pretrained Audio Neural Networks|https://arxiv.org/abs/1912.10211|Mô hình pretrained trên AudioSet cho audio tagging.
librosa|audio|Công cụ|librosa|https://librosa.org/doc/latest/index.html|Phân tích âm nhạc: beat, tempo, chroma và onset.
fmp|audio|Notebook|FMP Notebooks — Fundamentals of Music Processing|https://www.audiolabs-erlangen.de/resources/MIR/FMP/C0/C0.html|Notebook đi kèm sách của Meinard Müller về xử lý tín hiệu âm nhạc.
dns|audio|Repo|Microsoft — Deep Noise Suppression Challenge|https://github.com/microsoft/DNS-Challenge|Tham khảo cách mô phỏng bản ghi nhiễu, đánh giá khử nhiễu và chuẩn bị tập nghe thử.
sisdr|audio|Paper|SDR – Half-Baked or Well Done?|https://arxiv.org/abs/1811.02508|Đọc định nghĩa SI-SDR và cách dùng tín hiệu sạch tham chiếu để chấm kết quả tách nguồn.
clap|audio|Repo|LAION — CLAP|https://github.com/LAION-AI/CLAP|Mã thực hành embedding âm thanh và văn bản để tìm kiếm theo mô tả hoặc phân loại zero-shot.
encodec|audio|Paper|EnCodec — High Fidelity Neural Audio Compression|https://arxiv.org/abs/2210.13438|Đọc cách codec học biểu diễn rời rạc của waveform và khôi phục âm thanh từ token.
audiocraft|audio|Repo|Meta — AudioCraft|https://github.com/facebookresearch/audiocraft|Thử AudioGen cho âm thanh môi trường hoặc MusicGen cho nhạc. Mã MIT và trọng số CC BY-NC 4.0 có điều kiện sử dụng riêng.
fleurspaper|audio|Paper|Google — FLEURS|https://arxiv.org/abs/2205.12446|Bộ lời đọc song song cho 102 ngôn ngữ dùng để đánh giá ASR, nhận diện ngôn ngữ, dịch và truy hồi.
commonvoiceasr|audio|Dataset|Mozilla — Common Voice Scripted và Spontaneous|https://community.mozilladatacollective.com/commonvoice-27/|Đối chiếu lời đọc và lời nói tự phát theo câu hỏi mở. Ghi đúng bản phát hành và locale.
voxpopuli|audio|Paper|VoxPopuli|https://arxiv.org/abs/2101.00390|Dữ liệu phát biểu tại Nghị viện châu Âu, có 16 ngôn ngữ được chép lời trong tài liệu gốc.
superbmultilingual|audio|Paper|ML-SUPERB|https://arxiv.org/abs/2305.10615|So biểu diễn speech dưới recipe huấn luyện head cho ASR hoặc nhận diện ngôn ngữ.
mlcslm|audio|Paper|MLC-SLM Challenge 2026|https://arxiv.org/abs/2609.27514|Ví dụ benchmark hội thoại nhiều ngôn ngữ, chấm cả diarization và lời chép theo người nói.
unicodegrapheme|audio|Tiêu chuẩn|Unicode UAX #29 — Text Segmentation|https://unicode.org/reports/tr29/|Định nghĩa cụm ký tự mở rộng và trình bày khi cần điều chỉnh quy tắc phân đoạn theo ngôn ngữ.
werbootstrap|audio|Paper|Statistical Testing on ASR Performance via Blockwise Bootstrap|https://www.isca-archive.org/interspeech_2020/liu20c_interspeech.html|Dùng bootstrap theo khối để tính đến sự phụ thuộc giữa các đoạn chung nguồn.
ctcpaper|audio|Paper|Connectionist Temporal Classification|https://www.cs.toronto.edu/~graves/icml_2006.pdf|Đọc giả định và cách tính xác suất chuỗi với blank và các đường căn chỉnh.
meeteval|audio|Paper|MeetEval|https://arxiv.org/abs/2307.11394|Công cụ đánh giá lời chép cuộc họp bằng cpWER và tcpWER cùng các thước đo liên quan.
whisperstream|audio|Paper|Turning Whisper into Real-Time Transcription System|https://aclanthology.org/2023.ijcnlp-demo.3/|Ví dụ tái suy luận cửa sổ và xác nhận tiền tố bằng LocalAgreement.
duplexbench|audio|Paper|Full-Duplex-Bench v1.5|https://arxiv.org/abs/2507.23159|Mô tả bốn tình huống chồng lời với hành vi hội thoại mong đợi.
voicebench|audio|Paper|VoiceBench|https://aclanthology.org/2026.tacl-1.18/|Đánh giá voice assistant theo nội dung yêu cầu, người nói và điều kiện ghi âm.
f5tts|audio|Paper|F5-TTS|https://aclanthology.org/2025.acl-long.313/|Đọc cách áp dụng flow matching cho tổng hợp giọng theo văn bản.
mintbench|audio|Paper|MINT-Bench|https://arxiv.org/abs/2604.17958|Ví dụ chấm TTS đa ngôn ngữ theo độ đúng nội dung, tuân thủ hướng dẫn và chất lượng cảm nhận.
p808|audio|Tiêu chuẩn|ITU-T P.808 — Subjective Evaluation of Speech Quality|https://www.itu.int/rec/T-REC-P.808|Quy trình đánh giá chất lượng tiếng nói với người nghe từ xa.
dcaseaudio|audio|Benchmark|DCASE — Sound Event Detection|https://dcase.community/challenge2024/task-sound-event-detection-with-heterogeneous-training-dataset-and-potentially-missing-labels|Xem khác biệt giao thức chấm nhãn mạnh, yếu và nhãn mềm theo tập dữ liệu.
mirbeat|audio|Hướng dẫn|mir_eval — Beat Tracking Metrics|https://mir-eval.readthedocs.io/stable/api/beat.html|Định nghĩa F-measure với cửa sổ dung sai ghép beat được khai báo.
fadaudio|audio|Paper|Adapting Fréchet Audio Distance for Generative Music Evaluation|https://arxiv.org/abs/2311.01616|Đối chiếu ảnh hưởng của số mẫu, tập tham chiếu và embedding tới FAD.
rotate|graph|Paper|RotatE: Knowledge Graph Embedding by Relational Rotation|https://arxiv.org/abs/1902.10197|Biểu diễn quan hệ như phép quay trong không gian phức.
pykeen|graph|Công cụ|PyKEEN|https://pykeen.readthedocs.io/|Huấn luyện và đánh giá mô hình embedding đồ thị tri thức.
watermarkllm|safety|Paper|A Watermark for Large Language Models|https://arxiv.org/abs/2301.10226|Watermark văn bản bằng danh sách token xanh và kiểm định thống kê.
c2pa|safety|Hướng dẫn|C2PA — Content Credentials|https://c2pa.org/|Chuẩn ghi nguồn gốc và lịch sử chỉnh sửa của nội dung số.
faceforensics|safety|Dataset|FaceForensics++|https://arxiv.org/abs/1901.08971|Bộ dữ liệu và benchmark phát hiện video khuôn mặt bị chỉnh sửa.
instructgpt|safety|Paper|Training language models to follow instructions with human feedback|https://arxiv.org/abs/2203.02155|Quy trình SFT, reward model và PPO trong RLHF.
constitutional|safety|Paper|Constitutional AI: Harmlessness from AI Feedback|https://arxiv.org/abs/2212.08073|Huấn luyện bằng bộ nguyên tắc và phản hồi từ AI.
concrete|safety|Paper|Concrete Problems in AI Safety|https://arxiv.org/abs/1606.06565|Reward hacking, tác dụng phụ, khám phá an toàn và dịch chuyển phân phối.
dpo|safety|Paper|Direct Preference Optimization|https://arxiv.org/abs/2305.18290|Tối ưu theo cặp ưa thích mà không cần reward model riêng.
circuits|safety|Bài viết|A Mathematical Framework for Transformer Circuits|https://transformer-circuits.pub/2021/framework/index.html|Cách đọc residual stream, attention head và mạch trong Transformer.
monosemantic|safety|Bài viết|Towards Monosemanticity|https://transformer-circuits.pub/2023/monosemantic-features|Dùng sparse autoencoder tách đặc trưng dễ diễn giải.
tlens|safety|Công cụ|TransformerLens|https://github.com/TransformerLensOrg/TransformerLens|Hook activation, activation patching và phân tích mạch.
euaiact|safety|Hướng dẫn|EU AI Act — Regulation (EU) 2024/1689|https://eur-lex.europa.eu/eli/reg/2024/1689/oj|Văn bản luật AI của EU: hệ thống rủi ro cao, nghĩa vụ minh bạch và mô hình đa dụng.
missing|base|Khóa học|MIT — The Missing Semester of Your CS Education|https://missing.csail.mit.edu/|Shell, Git, SSH, tmux và debug cho công việc trên máy chủ.
httpx|base|Hướng dẫn|HTTPX Documentation|https://www.python-httpx.org/|Gọi HTTP đồng bộ và bất đồng bộ, timeout, retry và streaming.
mdnhttp|base|Hướng dẫn|MDN — An overview of HTTP|https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview|Request, response, method, status code, header và cache.
opencvcalib|cv|Hướng dẫn|OpenCV — Camera Calibration|https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html|Hiệu chuẩn intrinsic với bảng checkerboard, hệ số méo và khử méo ảnh.
charuco|cv|Hướng dẫn|OpenCV — Detection of ChArUco Boards|https://docs.opencv.org/4.x/df/d4a/tutorial_charuco_detection.html|Bảng ChArUco cho hiệu chuẩn chính xác cả khi bảng bị che một phần.
kalibr|robot|Công cụ|Kalibr — ETH Zurich ASL|https://github.com/ethz-asl/kalibr|Hiệu chuẩn nhiều camera, camera–IMU và thông số nội của IMU.
lidarcam|robot|Công cụ|direct_visual_lidar_calibration|https://github.com/koide3/direct_visual_lidar_calibration|Hiệu chuẩn LiDAR–camera không cần bảng mục tiêu, hỗ trợ ROS 2.
handeye|robot|Hướng dẫn|OpenCV — calib3d và calibrateHandEye|https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html|Tài liệu module calib3d, gồm hàm calibrateHandEye cho eye-in-hand và eye-to-hand.
gtsam|robot|Công cụ|GTSAM|https://gtsam.org/|Factor graph cho SLAM và hợp nhất cảm biến, có IMU preintegration.
robotloc|robot|Công cụ|robot_localization|https://github.com/cra-ros-pkg/robot_localization|EKF và UKF hợp nhất odometry, IMU và GPS trong ROS.
vinsfusion|robot|Repo|VINS-Fusion|https://github.com/HKUST-Aerial-Robotics/VINS-Fusion|Visual-inertial odometry đơn và stereo, có thể ghép thêm GPS.
open3d|cv|Công cụ|Open3D Documentation|https://www.open3d.org/docs/release/|Xử lý point cloud, đăng ký ICP và tái dựng bề mặt bằng Python.
pcl|cv|Hướng dẫn|PCL — Point Cloud Library Tutorials|https://pcl.readthedocs.io/projects/tutorials/en/latest/|Lọc, phân đoạn, phân cụm và đăng ký point cloud bằng C++.
openpcdet|cv|Công cụ|OpenPCDet|https://github.com/open-mmlab/OpenPCDet|Bộ công cụ phát hiện vật thể 3D từ LiDAR: PointPillars, CenterPoint và nhiều mô hình khác.
pointpillars|cv|Paper|PointPillars: Fast Encoders for Object Detection from Point Clouds|https://arxiv.org/abs/1812.05784|Mã hóa point cloud thành cột để phát hiện 3D nhanh bằng mạng 2D.
centerpoint|cv|Paper|Center-based 3D Object Detection and Tracking|https://arxiv.org/abs/2006.11275|CenterPoint: phát hiện và theo dõi vật thể 3D dựa trên tâm.
bevfusion|cv|Paper|BEVFusion: Multi-Task Multi-Sensor Fusion with Unified BEV Representation|https://arxiv.org/abs/2205.13542|Hợp nhất camera và LiDAR trên không gian nhìn từ trên xuống.
tensorrt|sys|Hướng dẫn|NVIDIA TensorRT Documentation|https://docs.nvidia.com/deeplearning/tensorrt/latest/index.html|Xây engine từ ONNX, chọn FP16 hoặc INT8, dynamic shape và trtexec.
jetson|sys|Hướng dẫn|NVIDIA Jetson — Getting Started|https://developer.nvidia.com/embedded/learn/getting-started-jetson|Cài đặt và chạy mô hình đầu tiên trên các bộ Jetson.
isaacros|robot|Hướng dẫn|NVIDIA Isaac ROS|https://nvidia-isaac-ros.github.io/|Gói ROS 2 tăng tốc bằng GPU: NITROS, DNN inference và visual SLAM.
isaacsim|robot|Hướng dẫn|NVIDIA Isaac Sim Documentation|https://docs.isaacsim.omniverse.nvidia.com/latest/index.html|Mô phỏng robot và cảm biến chân thực, sinh dữ liệu tổng hợp.
ros2concepts|robot|Hướng dẫn|ROS 2 Humble — Concepts|https://docs.ros.org/en/humble/Concepts.html|Khái niệm cốt lõi: node, DDS, QoS, executor, lifecycle và composition.
ros2control|robot|Hướng dẫn|ros2_control Documentation|https://control.ros.org/|Khung điều khiển phần cứng và bộ điều khiển cho robot trong ROS 2.
microros|robot|Hướng dẫn|micro-ROS|https://micro.ros.org/|Đưa ROS 2 lên vi điều khiển.
ros2distros|robot|Hướng dẫn|ROS 2 — Distributions|https://docs.ros.org/en/rolling/Releases.html|Thời hạn hỗ trợ của các bản phân phối, gồm Humble, Jazzy và các bản đã hết hỗ trợ như Foxy.
saycan|robot|Paper|Do As I Can, Not As I Say: Grounding Language in Robotic Affordances|https://arxiv.org/abs/2204.01691|SayCan: LLM chọn kỹ năng dựa trên khả năng thực hiện của robot.
codeaspolicies|robot|Paper|Code as Policies|https://arxiv.org/abs/2209.07753|LLM sinh mã điều khiển robot từ lệnh tự nhiên.
rt2|robot|Paper|RT-2: Vision-Language-Action Models|https://arxiv.org/abs/2307.15818|Huấn luyện mô hình vision-language xuất trực tiếp hành động robot.
openvla|robot|Paper|OpenVLA: An Open-Source Vision-Language-Action Model|https://arxiv.org/abs/2406.09246|Mô hình VLA mã nguồn mở và cách fine-tune cho robot mới.
pi0|robot|Paper|π0: A Vision-Language-Action Flow Model for General Robot Control|https://arxiv.org/abs/2410.24164|VLA dùng flow matching để sinh chuỗi hành động liên tục.
`,
  );
  sources(
    "Cần kiểm tra",
    `
mcpshort|agents|Khóa học|MCP with Anthropic|https://lnkd.in/geffcwdq|Liên kết rút gọn từ danh sách gốc. Chưa xác minh được đích cuối.
pineconeshort|rag|Khóa học|Building Vector Databases with Pinecone|https://lnkd.in/gCS4sd7Y|Liên kết rút gọn từ danh sách gốc. Dùng tài liệu FAISS hoặc Qdrant ở RA01 để thực hành ngay.
vectorclass|rag|Khóa học|Vector Databases from Embeddings to Apps|https://lnkd.in/gm9HR6_2|Liên kết rút gọn từ danh sách gốc. Chưa xác minh được đích cuối.
memoryclass|agents|Khóa học|Agent Memory|https://lnkd.in/gNFpC542|Liên kết rút gọn từ danh sách gốc. Có thể đọc LangGraph Documentation ở AG03.
ragevalclass|rag|Khóa học|Building and Evaluating RAG Apps|https://lnkd.in/g2qC9-mh|Liên kết rút gọn từ danh sách gốc. Có thể dùng Ragas Documentation ở RA04.
instagram|base|Liên kết|Bài viết Instagram|https://www.instagram.com/p/DcOWjFJj1eH/|Chưa xác minh được nội dung.
`,
  );

  sources(
    "Bổ sung",
    `
openaiquick|llm|Hướng dẫn|OpenAI API Quickstart|https://developers.openai.com/api/docs/quickstart|Tạo API key, đặt OPENAI_API_KEY và gửi yêu cầu đầu tiên qua Responses API bằng SDK hoặc cURL.
openaistream|llm|Hướng dẫn|OpenAI — Streaming API responses|https://developers.openai.com/api/docs/guides/streaming-responses|Đọc các sự kiện SSE, ghép phần văn bản nhận được và xử lý khi luồng kết thúc hoặc báo lỗi.
claudeapi|llm|Hướng dẫn|Claude API — Messages|https://platform.claude.com/docs/en/api/overview|Xem endpoint /v1/messages, các header xác thực và cách đọc khối nội dung trong phản hồi.
geminiapi|llm|Hướng dẫn|Gemini API — Getting started|https://aistudio.google.com/docs/get-started|Đặt GEMINI_API_KEY và gửi yêu cầu sinh văn bản bằng Google Gen AI SDK hoặc REST.
ollamachat|llm|Hướng dẫn|Ollama API — Generate a chat message|https://docs.ollama.com/api/chat|Gọi /api/chat trên máy cá nhân và thử cả phản hồi JSON lẫn luồng NDJSON.
vllmapi|llm|Hướng dẫn|vLLM — OpenAI-Compatible Server|https://docs.vllm.ai/en/stable/serving/online_serving/|Đổi base_url của OpenAI SDK để gọi endpoint Chat Completions do vLLM phục vụ. Kiểm tra tính năng được hỗ trợ với model đang chạy.
openharness|agents|Bài viết|Harness engineering — OpenAI|https://openai.com/index/harness-engineering/|Case study về cách viết tài liệu trong repo, kiểm tra kiến trúc và cho agent quan sát kết quả chạy khi làm việc với mã nguồn.
anlongharness|agents|Bài viết|Effective harnesses for long-running agents — Anthropic|https://www.anthropic.com/research/effective-harnesses-for-long-running-agents|Xem cách khởi tạo môi trường, lưu tiến độ ngoài context và xác nhận kết quả trước khi bàn giao sang phiên tiếp theo.
ancontext|agents|Bài viết|Effective context engineering for AI agents — Anthropic|https://www.anthropic.com/research/effective-context-engineering-for-ai-agents|Đọc các phần về lấy ngữ cảnh khi cần, compaction và ghi chú giữa các phiên.
anagenteval|safety|Bài viết|Demystifying evals for AI agents — Anthropic|https://www.anthropic.com/research/demystifying-evals-for-ai-agents|Phân biệt tác vụ, lần chạy, bản ghi thực thi, trạng thái đầu ra và bộ chấm.
inspecteval|safety|Hướng dẫn|Inspect AI — UK AI Security Institute|https://inspect.aisi.org.uk/|Dùng tutorial để thiết lập dataset, solver, scorer và đọc log của bộ đánh giá.
otelgenai|ops|Repo|OpenTelemetry GenAI semantic conventions|https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/README.md|Tham khảo tên span và thuộc tính cho agent, lần gọi mô hình và công cụ. Kiểm tra trạng thái ổn định của từng quy ước trước khi dựa vào schema.
mcpspec|agents|Tiêu chuẩn|Model Context Protocol — Specification|https://modelcontextprotocol.io/specification/|Đọc cấu trúc client/server và cách server quảng bá tools, resources và prompts.
agentsspec|agents|Tiêu chuẩn|Agent Skills — Specification|https://agentskills.io/specification|Đọc cấu trúc SKILL.md và cách một skill cung cấp hướng dẫn, tài liệu hoặc script cho agent.
a2aspec|agents|Tiêu chuẩn|Agent2Agent Protocol — Specification|https://a2a-protocol.org/latest/specification/|Xem Agent Card, message, task và artifact khi hai agent ở hai dịch vụ trao đổi công việc.
skillsbench|research|Paper|SkillsBench|https://arxiv.org/abs/2602.12670|Xem cách so sánh cùng tác vụ có và không có skill. Dùng kết quả nghiên cứu để đặt giả thuyết cho tập tác vụ riêng.
vllmservebench|sys|Hướng dẫn|vLLM — Online serving benchmark|https://docs.vllm.ai/en/latest/cli/bench/serve/|Chọn workload và dùng ngưỡng TTFT, TPOT hoặc độ trễ đầu cuối để tính goodput.
mmtemplates|gen|Hướng dẫn|Transformers — Multimodal chat templates|https://huggingface.co/docs/transformers/chat_templating_multimodal|Xem cách processor đóng gói ảnh và văn bản rồi kiểm tra đúng định dạng input của từng model.
ocrbench2|cv|Paper|OCRBench v2|https://arxiv.org/abs/2501.00321|Xem cách tách bài toán đọc chữ, định vị văn bản và suy luận trên tài liệu.
smolvla|robot|Hướng dẫn|LeRobot — SmolVLA|https://huggingface.co/docs/lerobot/smolvla|Xem cấu hình policy nhận quan sát và chỉ dẫn để dự đoán chuỗi hành động robot.
lerobotevalsim|robot|Bài viết|Generalist Robot Policy Evaluation in Simulation — NVIDIA và LeRobot|https://huggingface.co/blog/nvidia/generalist-robotpolicy-eval-isaaclab-arena-lerobot|Xem cách nối policy với bộ tác vụ mô phỏng để đo tỷ lệ hoàn thành theo kịch bản.
pypackaging|base|Hướng dẫn|Python Packaging User Guide — Packaging Python Projects|https://packaging.python.org/en/latest/tutorials/packaging-projects/|Xem cấu trúc gói, pyproject.toml và cách tạo wheel để thử cài đặt trong môi trường sạch.
scipyconjugate|math|Hướng dẫn|SciPy — Conjugate gradient|https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.linalg.cg.html|Đọc điều kiện cho ma trận đối xứng xác định dương, tiêu chí hội tụ và kết quả trả về khi chưa hội tụ.
z3guide|classic|Hướng dẫn|Programming Z3|https://theory.stanford.edu/~nikolaj/programmingz3.html|Xem cách khai báo biến Boolean và biến nguyên, giải ràng buộc bằng Solver và truy vết ràng buộc bằng unsat core.
imbalancecv|ml|Hướng dẫn|imbalanced-learn — Common pitfalls|https://imbalanced-learn.org/stable/common_pitfalls.html|So sánh resampling trước khi chia với resampling bên trong pipeline theo từng fold.
torchcheckpoint|dl|Hướng dẫn|PyTorch — Saving and Loading Models|https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html|Đọc cách lưu checkpoint gồm trạng thái mô hình và optimizer. Bổ sung trạng thái scheduler và RNG khi thực hành nối tiếp huấn luyện.
keypointrcnn|cv|Hướng dẫn|Torchvision — Keypoint R-CNN|https://docs.pytorch.org/vision/stable/models/keypoint_rcnn.html|Xem định dạng box, keypoint và cờ khả kiến khi dùng mô hình dự đoán tư thế người.
nav2behavior|robot|Hướng dẫn|Nav2 — Behavior Tree Walkthrough|https://docs.nav2.org/jazzy/getting_started/nav2_behavior_trees/detailed_behavior_tree_walkthrough/detailed_behavior_tree_walkthrough/|Đọc cây điều hướng mẫu, điều kiện thử lại và nhánh phục hồi trong Nav2.
hfchattemplate|llm|Hướng dẫn|Transformers — Chat templates|https://huggingface.co/docs/transformers/en/chat_templating|Xem cách tokenizer định dạng vai trò, token điều khiển và phần mở đầu lượt trả lời của từng model.
agentstream|agents|Hướng dẫn|LangGraph — Streaming|https://docs.langchain.com/oss/python/langgraph/streaming|Dùng updates để theo dõi thay đổi trạng thái và custom để phát tiến độ từ các bước trong workflow.
ssespec|agents|Tiêu chuẩn|HTML Living Standard — Server-sent events|https://html.spec.whatwg.org/multipage/server-sent-events.html|Xem định dạng event, trường id và cách EventSource gửi Last-Event-ID khi kết nối lại.
colpali|gen|Paper|ColPali — Efficient Document Retrieval with Vision Language Models|https://arxiv.org/abs/2407.01449|Xem cách dùng ảnh toàn trang cho truy hồi tài liệu và đối chiếu đánh giá với hệ dựa trên OCR.
iqlpaper|rl|Paper|Offline Reinforcement Learning with Implicit Q-Learning|https://arxiv.org/abs/2110.06169|Đọc thiết lập dữ liệu cố định, hàm value và cách IQL trích xuất policy từ trajectory có sẵn.
hierforecast|applied|Hướng dẫn|HierarchicalForecast — Reconciliation Methods|https://nixtlaverse.nixtla.io/hierarchicalforecast/methods.html|Đọc cách biểu diễn phân cấp, bottom-up và đối soát MinT để các dự báo cộng lại nhất quán.
ginpaper|graph|Paper|How Powerful are Graph Neural Networks?|https://arxiv.org/abs/1810.00826|Đọc cách GIN tổng hợp láng giềng và biểu diễn toàn đồ thị để phân loại.
k8sprobes|ops|Hướng dẫn|Kubernetes — Configure Liveness, Readiness and Startup Probes|https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/|Đọc sự khác nhau giữa startup, readiness và liveness trước khi cấu hình probe cho dịch vụ nạp model.
prismasearch|research|Hướng dẫn|PRISMA-S — Reporting literature searches|https://www.prisma-statement.org/prisma-search|Dùng các mục về nguồn tìm kiếm, truy vấn đầy đủ và ngày tìm để ghi lại cách tìm tài liệu.
debeziumpostgres|data|Hướng dẫn|Debezium — PostgreSQL Connector|https://debezium.io/documentation/reference/stable/connectors/postgresql.html|Đọc snapshot ban đầu, logical decoding từ WAL và cấu trúc sự kiện tạo, cập nhật hoặc xóa.
nsightroofline|sys|Hướng dẫn|NVIDIA Nsight Compute — Roofline Charts|https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html#roofline-charts|Xem cách biểu diễn thông lượng tính toán, cường độ tính toán và các trần băng thông.
humanaievidence|safety|Paper|Comparing Zealous and Restrained AI Recommendations in a Real-World Human-AI Collaboration Task|https://arxiv.org/abs/2410.11860|Xem cách so hiệu suất gán nhãn khi làm thủ công và khi dùng gợi ý AI với mức precision và recall khác nhau.
nistincident|sec|Hướng dẫn|NIST SP 800-61 Rev. 3 — Incident Response Recommendations|https://csrc.nist.gov/pubs/sp/800/61/r3/final|Xem cách gắn phát hiện, ứng phó và phục hồi sự cố với quản lý rủi ro.
wbcrps|sci|Hướng dẫn|WeatherBench 2 — CRPS Metrics|https://weatherbench2.readthedocs.io/en/latest/_autosummary/weatherbench2.metrics.CRPS.html|Xem cách WeatherBench 2 tính CRPS cho dự báo tổ hợp trên tập quan trắc.
eiaload|domain|Dataset|U.S. EIA — Hourly Electric Grid Monitor|https://www.eia.gov/electricity/930-content/about.html|Xem biến tải theo giờ, vùng cân bằng điện và quy ước thời gian của dữ liệu EIA-930.
skimputation|ml|Hướng dẫn|scikit-learn — Imputation of Missing Values|https://scikit-learn.org/stable/modules/impute.html|Xem cách điền giá trị thiếu, thêm chỉ báo thiếu và dùng chúng trong Pipeline.
trainrecipe|dl|Bài viết|Andrej Karpathy — A Recipe for Training Neural Networks|https://karpathy.github.io/2019/04/25/recipe/|Dùng các bước kiểm tra dữ liệu, xây baseline và thử overfit một mẫu nhỏ để tìm lỗi huấn luyện.
openvisionapi|llm|Hướng dẫn|OpenAI API — Images and vision|https://developers.openai.com/api/docs/guides/images-vision|Đọc cách đưa ảnh và câu hỏi vào cùng request và các tùy chọn kích thước ảnh được hỗ trợ.
ollamavision|llm|Hướng dẫn|Ollama — Vision|https://docs.ollama.com/capabilities/vision|Xem cách gửi ảnh trong trường images tới model cục bộ có hỗ trợ thị giác.
multilinguale5|rag|Công cụ|Multilingual E5 — Model card|https://huggingface.co/intfloat/multilingual-e5-base|Xem tiền tố query và passage dùng khi tạo embedding cho truy vấn và tài liệu.
diffinpaint|gen|Hướng dẫn|Diffusers — Inpainting|https://huggingface.co/docs/diffusers/using-diffusers/inpaint|Xem cách truyền ảnh, mặt nạ và prompt vào pipeline chỉnh sửa ảnh.
otelpropagate|ops|Hướng dẫn|OpenTelemetry — Python Context Propagation|https://opentelemetry.io/docs/languages/python/propagation/|Xem cách truyền trace context qua HTTP để nối span giữa các dịch vụ Python.
iceberghistory|data|Hướng dẫn|Apache Iceberg — Spark Queries|https://iceberg.apache.org/docs/latest/spark-queries/|Đọc cách liệt kê snapshot và truy vấn bảng theo snapshot ID.
opensttapi|audio|Hướng dẫn|OpenAI API — Speech to text|https://developers.openai.com/api/docs/guides/speech-to-text|Xem cách gửi tệp âm thanh tới endpoint chép lời và chọn kiểu phản hồi model hỗ trợ.
openttsapi|audio|Hướng dẫn|OpenAI API — Text to speech|https://developers.openai.com/api/docs/guides/text-to-speech|Xem cách tạo tệp âm thanh từ văn bản với giọng có sẵn và chọn định dạng đầu ra.
openfunctionapi|agents|Hướng dẫn|OpenAI API — Function calling|https://developers.openai.com/api/docs/guides/function-calling|Xem cách khai báo hàm, đọc tham số và trả kết quả thực thi với đúng call_id.
`,
  );

  const modules = [];
  function lessons(track, raw) {
    for (const line of raw.trim().split("\n")) {
      const [id, name, stage, prereq, skills, tools, practice, result, refs] = line.split("|");
      modules.push({
        id,
        track,
        name,
        stage,
        prereq: prereq ? prereq.split(" ") : [],
        skills,
        tools,
        practice,
        result,
        refs: refs.split(" "),
      });
    }
  }
  lessons(
    "intro",
    `
IN01|Bản đồ AI: khái niệm, lịch sử và các hướng chính|Nền tảng||AI hẹp và tổng quát, tác tử, AI ký hiệu và học máy, quan hệ ML–DL–GenAI, các mùa đông AI, mốc lịch sử|Elements of AI, AIMA|Vẽ sơ đồ quan hệ giữa AI, học máy, học sâu và AI tạo sinh. Gắn 10 ứng dụng quen thuộc vào sơ đồ.|Giải thích mỗi ứng dụng nhận đầu vào gì, trả đầu ra gì và thuộc kiểu học nào.|elementsai aima aiindex
IN02|Đặt bài toán AI: dữ liệu, mô hình và cách đo|Nền tảng|IN01|Học có giám sát, không giám sát, tăng cường và tự giám sát, dữ liệu huấn luyện, metric, baseline, khi nào không nên dùng AI|Google ML Crash Course|Chọn 3 bài toán thực tế và viết phiếu mô tả đầu vào, nhãn, metric, baseline và rủi ro khi sai.|Phiếu chỉ ra được bài toán nào giải bằng quy tắc là đủ và bài toán nào cần dữ liệu có nhãn.|mlcrash aiforeveryone isl
IN03|Dùng công cụ AI hiệu quả và kiểm chứng đầu ra|Nền tảng|IN01|Prompt rõ ràng, cung cấp ngữ cảnh, ảo giác, kiểm chứng nguồn, quyền riêng tư dữ liệu, bản quyền|Chatbot LLM, công cụ tìm kiếm|Giao cùng một tác vụ tóm tắt và tra cứu cho hai công cụ AI. Đối chiếu từng khẳng định với nguồn gốc.|Có bảng ghi khẳng định đúng, sai, không kiểm chứng được và quy tắc về dữ liệu không được đưa vào công cụ.|promptguide aiforeveryone elementsai
IN04|Đạo đức AI và tác động xã hội|Nền tảng|IN01|Thiên lệch, quyền riêng tư, minh bạch, trách nhiệm giải trình, việc làm, thông tin sai lệch, môi trường|OECD AI Principles|Phân tích một sự cố AI đã được báo chí đưa tin: ai bị ảnh hưởng, nguyên nhân kỹ thuật và lỗ hổng quy trình.|Nêu được ít nhất ba biện pháp kỹ thuật hoặc quản trị có thể ngăn sự cố và giới hạn của từng biện pháp.|oecdai ethicsai elementsai
IN05|Vai trò nghề AI, portfolio và phỏng vấn|Trung cấp|IN02|Data scientist, ML engineer, AI engineer, research scientist, MLOps, portfolio dự án, giải thích quyết định kỹ thuật|GitHub, README, model card|Chọn một vai trò và viết bản đồ kỹ năng. Trình bày lại một dự án theo bài toán, dữ liệu, mô hình, đánh giá và giới hạn.|README đủ để người lạ chạy lại, có metric so với baseline và trả lời được 10 câu hỏi phỏng vấn liên quan.|aiinterview projectgallery modelcards
IN06|Đọc báo cáo đánh giá mô hình|Nền tảng|IN02|Model card, mục đích sử dụng, tỷ lệ lỗi, cỡ mẫu, lỗi theo nhóm, giám sát của con người|Google Sheets, LibreOffice Calc|So hai báo cáo giả lập cho bộ lọc thư rác. Tính tỷ lệ chặn nhầm và bỏ sót từ bảng số đếm, rồi xem kết quả trên từng nhóm ngôn ngữ.|Chọn mô hình cho một phạm vi sử dụng cụ thể. Ghi cỡ từng nhóm, trường hợp cần thêm dữ liệu và thư cần người xem lại.|modelcards
`,
  );
  lessons(
    "base",
    `
PY01|Python thực hành|Nền tảng||Hàm, collection, file, exception, type hint|Python, pytest|Viết CLI đọc CSV, lọc và xuất báo cáo.|Chạy bằng một lệnh và kiểm thử file thiếu, rỗng, sai định dạng.|python csvideo
PY02|Git, terminal và môi trường|Nền tảng||Shell, Git branch, dependency locking, README|Git, Conda hoặc uv, Ruff|Tạo repo, môi trường và script thiết lập.|Người khác clone và chạy từ môi trường sạch theo README.|git uv ruff
PY03|NumPy và pandas|Nền tảng|PY01|Vector hóa, broadcasting, missing values, join|NumPy, pandas|Làm sạch hai bảng và viết hàm chuẩn hóa dạng vector.|Test shape và kiểu dữ liệu. Giải thích cách xử lý thiếu và trùng.|numpy pandas
PY04|SQL, dữ liệu và trực quan hóa|Nền tảng|PY03|JOIN, window function, Parquet, EDA|DuckDB, Matplotlib|Truy vấn dữ liệu công khai và tạo báo cáo EDA.|Tái tạo 3 chỉ số bằng SQL và đối chiếu bằng pandas.|duckdb pandas
PY05|Kỹ năng phần mềm cho AI|Trung cấp|PY01 PY02|Cấu trúc module, tests, logging, idempotency|pytest, Ruff, GitHub Actions|Tách notebook thành pipeline CLI có cấu hình.|CI kiểm tra schema, đầu vào lỗi và một lần chạy smoke test.|madewithml ruff
PY06|Cấu trúc dữ liệu, thuật toán và độ phức tạp|Trung cấp|PY01|Array, dict/hash, stack, queue, heap, sorting, Big-O|Python, heapq, timeit|Tính top-k trên luồng dữ liệu bằng heap. So với sắp xếp toàn bộ và đo theo kích thước đầu vào.|Ước lượng thời gian và bộ nhớ, thử trường hợp dữ liệu trùng và k vượt kích thước.|algomit python
PY07|Linux, SSH và làm việc trên máy chủ|Trung cấp|PY02|Tiến trình, quyền tệp, biến môi trường, SSH key, tmux, cron, giám sát GPU bằng nvidia-smi|Bash, SSH, tmux|Thiết lập kết nối SSH bằng khóa, chạy job dài trong tmux và ghi log khi máy cục bộ ngắt kết nối.|Job tiếp tục sau khi ngắt SSH, log có thời điểm và tài nguyên sử dụng, không lưu mật khẩu trong script.|missing shell
PY08|HTTP, API và gọi dịch vụ AI|Trung cấp|PY01|Request và response, mã trạng thái, JSON, xác thực bằng token, giới hạn tốc độ, retry có backoff, gọi bất đồng bộ|HTTPX, FastAPI|Viết client gọi một API công khai có giới hạn tốc độ, thêm timeout, retry và cache.|Test với lỗi mạng giả lập, mã 429 và phản hồi sai định dạng mà chương trình không treo.|httpx mdnhttp fastapi
PY09|Đóng gói và cài thử chương trình Python|Trung cấp|PY05|Cấu trúc src, pyproject.toml, phụ thuộc, entry point, wheel, cài đặt trong môi trường sạch|Python, pip, build, venv|Đóng gói chương trình xử lý CSV từ PY05 thành wheel và khai báo lệnh CLI trong project.scripts. Cài wheel vào venv mới rồi chạy từ ngoài thư mục mã nguồn.|Kiểm tra lệnh --help, đầu ra với CSV mẫu và mã thoát khi thiếu tệp. Chạy lại các bước cài đặt chỉ với wheel và phụ thuộc đã khai báo.|pypackaging
`,
  );
  lessons(
    "math",
    `
MA01|Đại số tuyến tính|Nền tảng|PY03|Vector, ma trận, norm, projection, eigenvalue, SVD|NumPy, SciPy|Tính SVD và nén ảnh theo số thành phần.|Giải thích shape, sai số tái tạo và ảnh hưởng của hạng ma trận.|mml mitla penpaper drive2
MA02|Xác suất và thống kê|Nền tảng|PY03|Bayes, kỳ vọng, phương sai, phân phối, bootstrap|NumPy, SciPy|Ước lượng khoảng tin cậy bằng bootstrap và mô phỏng Bayes.|Giải thích giả định lấy mẫu và kiểm tra với dữ liệu mô phỏng.|mml mitprob
MA03|Đạo hàm và tối ưu|Nền tảng|MA01|Gradient, chain rule, gradient descent, SGD|NumPy, Matplotlib|Tự viết gradient descent cho hồi quy tuyến tính.|Đối chiếu gradient với sai phân hữu hạn trên nhiều điểm.|dlmath penpaper
MA04|Thông tin và toán nâng cao|Nâng cao|MA02 MA03|Entropy, cross-entropy, KL, convexity|NumPy, SciPy|Tính KL và so sánh đường loss dưới các learning rate.|Giải thích vì sao KL bất đối xứng và vai trò của giả định lồi.|udl mml mathdeep
MA05|Tính toán số ổn định|Trung cấp|MA01 MA03|Condition number, floating-point, least squares, log-sum-exp, gradient checking|NumPy, SciPy|Giải least squares trên ma trận gần suy biến bằng hai phương pháp. Cài softmax ổn định với giá trị lớn.|Đo residual, độ nhạy với nhiễu và kiểm tra kết quả hữu hạn.|scipylinalg mml udl
MA06|Tối ưu lồi và tối ưu có ràng buộc|Nâng cao|MA03|Tập lồi, hàm lồi, nhân tử Lagrange, điều kiện KKT, đối ngẫu, gradient chiếu|CVXPY, NumPy|Giải SVM dạng đối ngẫu và một bài toán phân bổ có ràng buộc bằng CVXPY. Kiểm tra điều kiện KKT tại nghiệm.|Báo giá trị tối ưu, khoảng cách đối ngẫu và giải thích ràng buộc nào đang hoạt động.|boyd cvxpy mml
MA07|Lý thuyết học thống kê|Nâng cao|MA02 ML02|ERM, PAC, VC dimension, bias–variance, giới hạn tổng quát hóa, góc nhìn lý thuyết về regularization|NumPy, scikit-learn|Mô phỏng sai số train và test theo độ phức tạp mô hình và kích thước mẫu.|Giải thích đồ thị bằng bias–variance và nêu điều kiện khiến giới hạn lý thuyết quá lỏng so với thực nghiệm.|mohri isl
MA08|Toán rời rạc và lý thuyết đồ thị|Trung cấp|PY01|Mệnh đề và chứng minh, quy nạp, tổ hợp, quan hệ, đồ thị, cây, xác suất rời rạc|Python, NetworkX|Cài các thuật toán đồ thị cơ bản và tự chứng minh tính đúng của BFS trên đồ thị nhỏ.|Viết được chứng minh quy nạp ngắn và kiểm tra kết quả bằng test trên đồ thị ngẫu nhiên.|mcs algomit
MA09|Thống kê suy luận và kiểm định giả thuyết|Trung cấp|MA02|Ước lượng, khoảng tin cậy, kiểm định t và chi bình phương, p-value, cỡ mẫu, so sánh nhiều lần, suy luận trong hồi quy|statsmodels, SciPy|Kiểm định chênh lệch giữa hai nhóm trên dữ liệu công khai và lặp lại bằng bootstrap.|Báo giả định của từng kiểm định, khoảng tin cậy, cỡ hiệu ứng và hiệu chỉnh khi so sánh nhiều lần.|openintro statsmodels mitprob
MA10|Ma trận thưa và giải hệ tuyến tính lặp|Trung cấp|MA05|Lưu trữ CSR, số phần tử khác 0, ma trận đối xứng xác định dương, conjugate gradient, phần dư tương đối|NumPy, SciPy|Tạo hệ từ toán tử Laplace rời rạc với biên Dirichlet và chọn trước nghiệm x để tính vế phải. So giải hệ đặc với conjugate gradient trên CSR ở vài kích thước nhỏ.|Báo sai số nghiệm, phần dư tương đối, số vòng lặp và bộ nhớ lưu ma trận. Ghi rõ khi solver đạt giới hạn vòng lặp.|scipyconjugate
`,
  );
  lessons(
    "classic",
    `
AI01|Search và lập kế hoạch|Nền tảng|PY01|BFS, Dijkstra, A*, heuristic, constraint satisfaction|Python, NetworkX|Giải mê cung bằng BFS, Dijkstra và A*.|So sánh chi phí đường đi và số trạng thái mở rộng.|cs50ai cs188
AI02|Logic, CSP và suy luận|Trung cấp|AI01|Logic mệnh đề, backtracking, arc consistency, minimax|Python|Giải Sudoku bằng ràng buộc và viết minimax cho tic-tac-toe.|Test nghiệm hợp lệ, bài vô nghiệm và terminal state.|cs50ai cs188
AI03|Mô hình đồ thị xác suất|Nâng cao|MA02|Bayesian network, HMM, Viterbi, belief propagation|NumPy, Pyro|Giải mã chuỗi trạng thái ẩn và viết suy luận cho mạng nhỏ.|Đối chiếu likelihood và chuỗi với liệt kê toàn bộ trên ca nhỏ.|penpaper pyro
AI04|MCMC và variational inference|Nâng cao|AI03 MA03|Sampling, posterior, ELBO, predictive checks|Pyro, NumPy|So sánh MCMC và variational inference trên mô hình Bayes nhỏ.|Báo cáo sai khác posterior, runtime và chẩn đoán hội tụ.|penpaper pyro
AI05|Tối ưu tổ hợp với constraint programming|Nâng cao|AI02 PY06|Constraint satisfaction, biến nguyên, objective, scheduling, infeasibility|OR-Tools CP-SAT|Lập lịch phòng học mô phỏng có ràng buộc thời gian và sức chứa. So sánh với heuristic đơn giản.|Kiểm tra tính hợp lệ, chi phí lịch, trường hợp vô nghiệm và thời gian chạy.|cpsat cs50ai
AI06|Lập kế hoạch tự động: STRIPS, PDDL và HTN|Nâng cao|AI01 AI02|Trạng thái và hành động, STRIPS, PDDL, heuristic lập kế hoạch, kế hoạch phân cấp HTN, lập lịch|PDDL, Unified Planning Framework|Mô tả bài toán robot giao hàng bằng PDDL và giải bằng hai planner. Đổi mục tiêu để xem kế hoạch thay đổi.|Kế hoạch hợp lệ khi kiểm tra từng bước, báo độ dài kế hoạch và trường hợp không có lời giải.|planningdomains upf aima
AI07|Thuật toán tiến hóa và metaheuristic|Trung cấp|AI01|Thuật toán di truyền, simulated annealing, tabu search, CMA-ES, tối ưu đa mục tiêu và Pareto front|DEAP, pymoo, NumPy|Giải bài toán người du lịch và một hàm liên tục khó bằng thuật toán di truyền, simulated annealing và CMA-ES.|So chất lượng nghiệm theo số lần đánh giá hàm trên nhiều seed và vẽ Pareto front cho bài toán hai mục tiêu.|cleveralgo deap pymoo cmaes
AI08|Lý thuyết trò chơi và hệ đa tác tử|Nâng cao|AI02 MA02|Trò chơi dạng chuẩn, cân bằng Nash, chiến lược hỗn hợp, trò chơi dạng mở rộng, đấu giá, thiết kế cơ chế, CFR|OpenSpiel, NumPy|Tìm cân bằng Nash của vài trò chơi ma trận. Chạy CFR cho Kuhn poker và đo exploitability.|Báo chiến lược tìm được, exploitability theo vòng lặp và giải thích vì sao cân bằng không luôn tối ưu cho tập thể.|masbook openspiel
AI09|Biểu diễn tri thức, lập trình logic và hệ chuyên gia|Trung cấp|AI02|Logic vị từ, luật suy diễn, suy diễn tiến và lùi, ontology, hệ chuyên gia, logic mờ|SWI-Prolog, Python|Viết hệ chuyên gia nhỏ bằng Prolog để chẩn đoán lỗi thiết bị giả lập. So với cây quyết định học từ dữ liệu.|Truy vết được chuỗi suy diễn cho từng kết luận và chỉ ra giới hạn khi luật mâu thuẫn hoặc thiếu.|prolog aima cs50ai
AI10|Neuro-symbolic AI|Nâng cao|AI09 DL02|Kết hợp mạng nơ-ron với logic, ràng buộc ký hiệu, lập trình logic xác suất, suy luận có thể giải thích|PyTorch, DeepProbLog|Huấn luyện mô hình nhận chữ số rồi suy luận phép cộng theo luật. So với mạng học trực tiếp nhãn tổng.|Báo độ chính xác khi ít dữ liệu và khả năng khái quát sang số có nhiều chữ số hơn.|neurosym deepproblog
AI11|Giải ràng buộc SAT và SMT|Trung cấp|AI02|Khả thỏa Boolean, ràng buộc số nguyên, SAT và SMT, mô hình nghiệm, unsat core|Python, Z3|Mã hóa việc chọn học phần có tiên quyết và giới hạn tín chỉ. Kiểm tra nghiệm bằng liệt kê trên một ca nhỏ, rồi thêm yêu cầu mâu thuẫn.|Test ca có nghiệm, ca vô nghiệm và giới hạn tín chỉ vừa đủ. Ánh xạ unsat core về các quy tắc gốc gây mâu thuẫn trong ví dụ.|z3guide
`,
  );
  lessons(
    "ml",
    `
ML01|Quy trình ML và baseline|Nền tảng|PY04 MA02|Target, train/val/test, leakage, dummy baseline|scikit-learn, pandas|Đặt bài toán bảng, tạo split và model dummy.|Nêu rõ đơn vị split, metric chính và quy tắc giữ test set.|sklearn isl
ML02|Hồi quy và phân loại tuyến tính|Nền tảng|ML01 MA03|Linear/logistic regression, Ridge, Lasso, metric|scikit-learn, NumPy|So sánh logistic regression và baseline trên dữ liệu mất cân bằng.|Báo PR-AUC, confusion matrix và lý do chọn threshold bằng validation.|isl stanfordml vnml
ML03|Cây quyết định và boosting|Trung cấp|ML02|Decision tree, Random Forest, gradient boosting|scikit-learn, XGBoost|So sánh cây, random forest và boosting trên cùng split.|Kết quả có baseline, variance qua folds và runtime.|isl xgb
ML04|Pipeline và đánh giá mô hình|Trung cấp|ML03|Feature engineering, cross-validation, tuning, calibration|ColumnTransformer, scikit-learn|Đóng gói preprocessing và model vào pipeline, chọn ngưỡng.|Fit preprocessing theo fold. Báo metric theo nhóm và reliability curve.|pitfalls crossval calibration
ML05|Clustering, PCA và anomaly|Trung cấp|MA01 ML01|K-means, DBSCAN, PCA, isolation forest|scikit-learn|Tìm cụm và điểm bất thường trên hai bộ dữ liệu khác nhau.|Kiểm tra độ nhạy scaling, seed và tham số. Nêu giới hạn silhouette.|isl sklearn microsoftml
ML06|Phân tích lỗi và giải thích|Trung cấp|ML04|Error slicing, permutation importance, drift ban đầu|scikit-learn, pandas|Viết model report gồm checklist dữ liệu và các nhóm lỗi.|Gắn 3 loại lỗi với hướng cải thiện có thể kiểm thử.|isl calibration modelcards
ML07|kNN, Naive Bayes và SVM|Trung cấp|ML02|Khoảng cách, generative classification, margin, kernel RBF, scaling|scikit-learn|Chạy ba họ mô hình trên một bộ dữ liệu nhỏ. Chuẩn hóa trong pipeline và tune bằng cùng cross-validation.|Báo chênh lệch giữa fold, thời gian và ảnh hưởng của scaling tới kNN và SVM.|isl svmguide sklearn
ML08|Thiết kế tập dữ liệu và split|Trung cấp|ML01|Đơn vị dự đoán, dữ liệu lặp, split theo nhóm hoặc thời gian, nhãn chậm|scikit-learn, DuckDB|Tạo hai cách chia cho dữ liệu có nhiều bản ghi trên một thực thể hoặc có timestamp.|Giải thích split nào gần tình huống triển khai hơn, chứng minh preprocessing chỉ fit trên train.|crossval pitfalls mlrules
ML09|Dịch chuyển phân phối và độ tin cậy|Nâng cao|ML06 MA02|Covariate shift, label shift, calibration, uncertainty, abstention|scikit-learn, NumPy|Tạo nhóm test có đặc trưng thay đổi. So sánh phân loại ở nhiều ngưỡng với chính sách chuyển ca khó sang kiểm tra tay.|Báo calibration theo nhóm, coverage so với error rate và giả định về sự dịch chuyển.|calibration mlrules dmls
ML10|Học bán giám sát, active learning và weak supervision|Nâng cao|ML04 ML08|Pseudo-label, self-training, label propagation, uncertainty sampling, labeling function, nhãn nhiễu|scikit-learn, modAL, Snorkel, cleanlab|Giữ lại 5% nhãn của một bộ dữ liệu. So supervised, self-training và active learning với cùng ngân sách gán nhãn.|Báo đường cong chất lượng theo số nhãn, tỷ lệ nhãn sai tìm được và chi phí gán nhãn ước tính.|sklsemi modal snorkel cleanlab
ML11|Tối ưu siêu tham số và AutoML|Trung cấp|ML04|Grid và random search, tối ưu Bayes với TPE, early stopping, Hyperband, nested cross-validation, ngân sách tính toán|Optuna, AutoGluon, scikit-learn|Tune cùng một mô hình bằng random search và Optuna với cùng số lần thử. So với một baseline AutoML.|Báo chất lượng trên test giữ riêng, độ biến thiên qua seed và chứng minh không tune trên test.|optuna autogluon crossval
ML12|Giải thích mô hình: SHAP, LIME và counterfactual|Trung cấp|ML06|Giải thích cục bộ và toàn cục, PDP và ICE, SHAP, LIME, counterfactual, giới hạn khi đặc trưng tương quan|SHAP, DiCE, scikit-learn|Giải thích một mô hình boosting bằng SHAP và PDP. Sinh counterfactual khả thi cho vài trường hợp bị từ chối.|Kiểm tra độ ổn định của giải thích qua seed, nêu trường hợp giải thích gây hiểu nhầm và đối chiếu với permutation importance.|molnar shap dice
ML13|Conformal prediction và định lượng bất định|Nâng cao|ML09|Split conformal, bảo đảm coverage, conformalized quantile regression, tập dự đoán thích nghi, dịch chuyển phân phối|MAPIE, scikit-learn|Tạo khoảng dự đoán cho hồi quy và tập dự đoán cho phân loại ở mức coverage 90%.|Báo coverage thực tế, độ rộng khoảng theo nhóm và coverage khi dữ liệu test bị dịch chuyển.|conformal mapie calibration
ML14|Học trực tuyến và học liên tục|Nâng cao|ML09 DL03|Học tăng dần, concept drift, phát hiện drift, quên thảm khốc, replay, regularization kiểu EWC|River, Avalanche, PyTorch|Huấn luyện tăng dần trên luồng dữ liệu có drift. Huấn luyện mạng trên chuỗi tác vụ và đo mức quên.|Báo chất lượng theo luồng dữ liệu, độ trễ phát hiện drift và độ chính xác trung bình trên các tác vụ cũ.|river avalanche clsurvey
ML15|Giảm chiều phi tuyến và trực quan hóa embedding|Trung cấp|ML05|t-SNE, UMAP, perplexity, n_neighbors, bảo toàn cấu trúc cục bộ và toàn cục, cách đọc sai biểu đồ|scikit-learn, UMAP|Trực quan hóa embedding văn bản hoặc ảnh bằng PCA, t-SNE và UMAP với nhiều tham số.|Giải thích biểu đồ cho phép kết luận điều gì, kiểm tra độ ổn định qua seed và không suy diễn từ khoảng cách giữa các cụm.|tsne umap sklmanifold
ML16|Mô hình Bayes và Gaussian process|Nâng cao|MA02 ML02|Prior và posterior, hồi quy tuyến tính Bayes, Gaussian process, kernel, marginal likelihood, dự đoán kèm bất định|PyMC, scikit-learn|Khớp hồi quy Bayes và Gaussian process trên dữ liệu ít mẫu. So khoảng dự đoán với mô hình dự đoán điểm.|Báo log-likelihood trên test, coverage của khoảng dự đoán và ảnh hưởng của lựa chọn kernel.|gpml pymc mml
ML17|Học với lớp hiếm và chọn ngưỡng|Trung cấp|ML04|Tỷ lệ lớp, class weight, resampling theo fold, precision–recall, average precision, ngưỡng theo chi phí|scikit-learn, imbalanced-learn|So logistic regression mặc định, class weight và oversampling trên dữ liệu lớp hiếm. Chọn ngưỡng trên validation theo recall mục tiêu và giữ nguyên tỷ lệ lớp ở test.|Báo average precision và precision, recall tại ngưỡng đã khóa. Kiểm tra resampling chỉ chạy trên phần train của mỗi fold.|imbalancecv
ML18|Xử lý dữ liệu thiếu trong pipeline ML|Trung cấp|ML04|Kiểu thiếu dữ liệu, điền giá trị theo cột, chỉ báo thiếu, fit theo fold, kiểm tra tăng tỷ lệ thiếu|scikit-learn, pandas|Tạo hai kịch bản thiếu dữ liệu trên tập bảng. Một kịch bản xóa ngẫu nhiên, kịch bản kia làm dữ liệu thiếu theo một biến quan sát được. So median imputation có và không có chỉ báo thiếu.|Báo metric trên nhóm đủ và thiếu dữ liệu, rồi tăng tỷ lệ thiếu ở tập test. Kiểm tra thống kê điền giá trị chỉ được học từ phần train của mỗi fold.|skimputation
`,
  );
  lessons(
    "dl",
    `
DL01|Neural network và backprop|Nền tảng|MA03 ML02|Perceptron, MLP, activation, cross-entropy, autodiff|NumPy, micrograd|Tự cài MLP nhỏ và train trên dữ liệu tổng hợp.|Đối chiếu gradient với sai phân và PyTorch.|karpathy udl docs1
DL02|PyTorch training loop|Trung cấp|DL01|Tensor, autograd, DataLoader, GPU, checkpoint|PyTorch|Train classifier nhỏ với train/validation loop và checkpoint.|Có thể overfit một batch, lưu/tải model và chạy inference tái lập.|torchbasics fastbook
DL03|Tối ưu và regularization|Trung cấp|DL02|SGD, AdamW, learning rate, dropout, initialization, normalization|PyTorch|Ablation 3 cấu hình trên cùng split và seeds.|Vẽ đường loss và giải thích overfit hoặc vấn đề tối ưu.|udl d2l
DL04|CNN và transfer learning|Trung cấp|DL02|Convolution, pooling, receptive field, residual, augmentation|PyTorch, torchvision|So sánh CNN nhỏ với model pretrained trên bộ ảnh nhỏ.|Báo macro-F1 và xem ví dụ lỗi theo lớp trên test.|d2l fastbook cs231n
DL05|Sequence, attention và Transformer|Trung cấp|DL02 MA01|RNN/LSTM, embeddings, masked attention, positional encoding|PyTorch|Cài scaled dot-product attention và causal mask.|Test shape và kiểm tra token trước giữ đầu ra khi token tương lai đổi.|attn karpathy d2l
DL06|Huấn luyện hiệu quả|Nâng cao|DL03|Mixed precision, gradient accumulation, profiling|PyTorch Profiler|Benchmark cùng kiến trúc với 2 cấu hình huấn luyện.|Báo thời gian, peak memory và thay đổi metric ở cùng workload.|torchbasics mlsys
DL07|Huấn luyện phân tán|Nâng cao|DL06|DDP, gradient synchronization, sharding, scaling efficiency, I/O|PyTorch Distributed|Chạy thử DDP trên CPU hoặc nhiều GPU nếu có. So sánh với single-process cùng effective batch.|Báo tốc độ, đồng bộ gradient, chi phí giao tiếp và điều kiện để tái lập.|ddp mlsys
DL08|Self-supervised learning và transfer|Nâng cao|DL03 DL04|Contrastive objectives, augmentation pairs, pretrained representation, linear probe|PyTorch, torchvision|So sánh encoder pretrained với train từ đầu. Cố định số nhãn và dùng linear probe để đo biểu diễn.|Báo metric theo lượng nhãn, seed, lựa chọn augmentation và tổng thời gian train.|simclr udl
DL09|Kiến trúc chuỗi ngoài Transformer: SSM và Mamba|Nâng cao|DL05|Mô hình không gian trạng thái, S4, selective scan, linear attention, RWKV, độ phức tạp theo độ dài chuỗi|PyTorch|Cài một lớp SSM đơn giản và so với attention trên tác vụ chuỗi dài tổng hợp.|Báo chất lượng, bộ nhớ và tốc độ theo độ dài chuỗi, giải thích nơi mỗi kiến trúc mạnh hơn.|s4 mamba rwkv
DL10|Chưng cất tri thức, pruning và nén mô hình|Nâng cao|DL03|Soft target, nhiệt độ, pruning theo độ lớn và có cấu trúc, lottery ticket, phân rã hạng thấp|PyTorch|Chưng cất một mô hình lớn sang mô hình nhỏ và prune thêm 50% trọng số.|Báo chất lượng, số tham số, kích thước file và latency so với mô hình gốc trên cùng phần cứng.|kd lottery torchprune
DL11|Meta-learning và few-shot learning|Nâng cao|DL03|Huấn luyện theo episode, prototypical network, MAML, so sánh với fine-tuning và in-context learning|PyTorch|Huấn luyện prototypical network cho phân loại 5-way 1-shot và so với fine-tune mô hình pretrained.|Báo độ chính xác trung bình kèm khoảng tin cậy trên nhiều episode test có lớp chưa thấy.|protonets maml
DL12|Geometric deep learning và mạng đẳng biến|Nâng cao|DL04 MA01|Đối xứng, bất biến và đẳng biến, group convolution, mạng trên đồ thị và tập hợp, mạng đẳng biến E(3)|PyTorch, e3nn|Huấn luyện mạng thường và mạng đẳng biến phép quay trên dữ liệu điểm, rồi thử tập test bị quay.|Báo chất lượng trên dữ liệu bị quay, số tham số và giải thích vì sao ràng buộc đối xứng giúp tiết kiệm dữ liệu.|gdl e3nn
DL13|Song song hóa mô hình lớn: FSDP, tensor và pipeline|Nâng cao|DL07|ZeRO và FSDP, tensor parallelism, pipeline parallelism, activation checkpointing, chi phí giao tiếp|PyTorch FSDP, torchrun|Huấn luyện một Transformer nhỏ với DDP và FSDP. Đo bộ nhớ đỉnh trên mỗi thiết bị.|Báo bộ nhớ, thông lượng và giải thích khi nào nên dùng tensor hoặc pipeline parallelism.|ultrascale fsdp zero megatron
DL14|Khôi phục huấn luyện từ checkpoint|Trung cấp|DL03|Model và optimizer state, scheduler, epoch, trạng thái RNG, thứ tự batch, khả năng tái lập|PyTorch|Huấn luyện MLP nhỏ trên CPU. Dừng ở cuối một epoch rồi chạy tiếp từ checkpoint với cùng thiết lập và thứ tự batch như lần chạy liền mạch.|So loss và learning rate sau khi khôi phục. Dùng một ca cố ý bỏ trạng thái scheduler hoặc bộ sinh số ngẫu nhiên để kiểm tra phép so phát hiện sai lệch.|torchcheckpoint practiceseed
DL15|Chẩn đoán lỗi huấn luyện mạng nơ-ron|Trung cấp|DL03|Overfit một batch, nhãn và shape, loss ban đầu, gradient norm, NaN, thí nghiệm sửa một lỗi mỗi lần|PyTorch, TensorBoard|Train MLP nhỏ đến khi học được một batch. Sau đó tạo riêng từng ca lỗi như freeze nhầm lớp hoặc learning rate quá cao, rồi ghi nhận tín hiệu chẩn đoán.|Ghi loss, gradient norm và điều kiện đầu tiên xuất hiện sai lệch. Sau khi sửa, chạy lại baseline trên cùng batch và seed.|trainrecipe
`,
  );
  lessons(
    "cv",
    `
CV01|Xử lý ảnh với OpenCV|Nền tảng|PY03|Resize, màu, histogram, filter, morphology, edges|OpenCV, NumPy|Tiền xử lý ảnh tài liệu và phát hiện biên.|Có bộ ảnh minh họa trước/sau và test với ánh sáng khác nhau.|opencv svision
CV02|Image classification|Trung cấp|CV01 DL04|Transfer learning, ViT, dataset split, augment|torchvision, PyTorch|Xây classifier ảnh cho 3–5 lớp.|Báo macro-F1, lỗi theo lớp và kết quả trên split theo nguồn ảnh.|cs231n fastbook
CV03|Object detection|Trung cấp|CV02|Bounding boxes, IoU, NMS, mAP, YOLO, DETR|COCO, Ultralytics, PyTorch|Fine-tune detector nhỏ trên tập ảnh được cấp phép.|Báo AP theo lớp, kích thước vật và latency ảnh đơn.|coco ultra cs231n
CV04|Semantic và instance segmentation|Trung cấp|CV02|U-Net, mask, Dice, mIoU, promptable segmentation|PyTorch, OpenCV|Huấn luyện phân vùng với ground truth có sẵn.|Báo Dice/mIoU và kiểm tra chất lượng biên trực quan.|cs231n segment coco
CV05|Video, tracking và pose|Nâng cao|CV03|Optical flow, data association, Kalman, keypoints|OpenCV, PyTorch|Theo dõi vật thể trong clip công khai đã gán nhãn.|Đo ID switches và FPS, mô tả lỗi khi đối tượng che khuất.|opencv svision coco
CV06|Hình học 3D và camera|Nâng cao|CV01 MA01|Intrinsics, extrinsics, homography, PnP, stereo, SfM|OpenCV, COLMAP|Hiệu chuẩn camera và tái dựng cảnh tĩnh nhỏ.|Báo reprojection error và phân tích sai lệch theo góc nhìn.|cs231a svision opencv colmap
CV07|Triển khai vision trên edge|Nâng cao|CV03 OP02|ONNX, quantization, preprocessing parity, memory|ONNX Runtime, OpenCV|Xuất model và benchmark trên CPU hoặc thiết bị sẵn có.|So sánh kích thước, p95 latency và sai lệch đầu ra với PyTorch.|onnx mlsys
CV08|Annotation, dữ liệu và đánh giá vision|Trung cấp|CV02|Quy tắc gán nhãn, group split, chất lượng annotation, AP theo cỡ vật thể và lỗi theo bối cảnh|COCO API, OpenCV|Kiểm tra 50 ảnh đã gán nhãn, tách theo video hoặc phiên chụp và phân tích lỗi theo bối cảnh.|Báo lỗi nhãn, false positives, hiệu năng theo lát cắt và lặp lại được trên test.|coco cs231n visionnotes
CV09|OCR và hiểu bố cục tài liệu|Nâng cao|CV01 CV02 LM01|Deskew, text detection, OCR, bounding boxes, reading order, layout-aware extraction|OpenCV, Transformers, OCR engine|Trích trường từ hóa đơn mẫu giả lập. So sánh OCR + rule với model nhìn bố cục.|Báo CER, field-level F1, lỗi theo bố cục và tỷ lệ bbox bị lệch.|opencv layoutlm
CV10|Độ sâu, pose và point cloud|Nâng cao|CV06|Stereo depth, triangulation, camera pose, 3D point clouds, registration|OpenCV, COLMAP, NumPy|Tạo point cloud từ cặp ảnh hoặc RGB-D công khai. Ước lượng pose và thử thay đổi baseline camera.|Báo sai số độ sâu theo khoảng cách, góc chụp và reprojection error.|cs231a svision colmap
CV11|NeRF và 3D Gaussian Splatting|Nâng cao|CV06 DL03|Volume rendering, positional encoding, tổng hợp góc nhìn mới, Gaussian splatting, PSNR, SSIM và LPIPS|Nerfstudio, COLMAP|Chụp một vật thể từ nhiều góc, ước lượng camera bằng COLMAP rồi huấn luyện NeRF và Gaussian splatting.|Báo PSNR và SSIM trên ảnh giữ riêng, tốc độ render và lỗi ở vùng ít góc chụp.|nerf gsplat nerfstudio colmap
CV12|Mô hình nền tảng thị giác và nhận dạng từ vựng mở|Nâng cao|CV03 GE03|ViT, đặc trưng tự giám sát DINOv2, CLIP zero-shot, phát hiện theo truy vấn văn bản, phân vùng theo prompt|Transformers, PyTorch|So linear probe trên DINOv2 với fine-tune CNN. Thử phát hiện vật thể theo mô tả chữ trên ảnh chưa gán nhãn.|Báo độ chính xác theo số nhãn, lỗi khi mô tả mơ hồ và lỗi ở lớp hiếm.|dinov2 owlvit clip segment
CV13|Hiểu video và nhận dạng hành động|Nâng cao|CV05 DL05|Lấy mẫu khung hình, 3D CNN, video transformer, nhận dạng hành động, định vị hành động theo thời gian|Transformers, PyTorch, OpenCV|Fine-tune mô hình video trên tập hành động nhỏ có giấy phép và thử các cách lấy mẫu khung hình.|Báo top-1 theo lớp, chi phí tính toán theo số khung hình và lỗi giữa các hành động giống nhau.|videomae hfvideo
CV14|Hiệu chuẩn camera: intrinsic, méo ảnh và stereo|Nâng cao|CV06|Mô hình pinhole, ma trận intrinsic, méo radial và tangential, mô hình fisheye, bảng hiệu chuẩn checkerboard và ChArUco, reprojection error, hiệu chuẩn và rectification stereo|OpenCV calib3d, Kalibr, ROS 2 camera_calibration|Hiệu chuẩn một camera bằng bảng ChArUco, so mô hình pinhole với fisheye, rồi hiệu chuẩn cặp stereo và rectify ảnh.|Báo reprojection error theo từng ảnh, độ phủ của bảng trên khung hình và kiểm tra đường epipolar nằm ngang sau khi rectify.|opencvcalib charuco kalibr
CV15|Xử lý point cloud với Open3D và PCL|Nâng cao|CV10|Đọc và hiển thị point cloud, voxel downsampling, lọc nhiễu, ước lượng pháp tuyến, phân đoạn mặt phẳng bằng RANSAC, phân cụm Euclidean, đăng ký ICP, tái dựng bề mặt|Open3D, PCL, ROS 2|Từ point cloud RGB-D hoặc LiDAR công khai: lọc nhiễu, tách mặt sàn bằng RANSAC, phân cụm vật thể và ghép hai lần quét bằng ICP.|Báo số điểm sau từng bước, sai số đăng ký ICP, thời gian xử lý mỗi khung và ảnh hưởng của kích thước voxel.|open3d pcl
CV16|Nhận dạng 3D từ LiDAR và biểu diễn BEV|Nâng cao|CV15 CV03|Voxel và pillar, PointPillars, CenterPoint, phân vùng point cloud, biểu diễn BEV, hợp nhất camera–LiDAR, mAP và NDS|OpenPCDet, nuScenes devkit, PyTorch|Chạy hoặc huấn luyện PointPillars trên tập con nuScenes, so với CenterPoint và phân tích lỗi theo khoảng cách.|Báo mAP và NDS theo lớp, chất lượng theo khoảng cách và mật độ điểm, cùng tốc độ suy luận.|openpcdet pointpillars centerpoint bevfusion
CV17|Trích xuất có bằng chứng và từ chối khi thiếu trường|Nâng cao|CV09 LM03|JSON schema, vùng bằng chứng, chuẩn hóa đơn vị, field-level F1, precision ở nhiều độ phủ|Pydantic, OCR engine, Python|Gán nhãn hóa đơn giả lập có nhiều bố cục, ảnh mờ và trường cố tình bị bỏ trống. So OCR có rule với một model có thể trích trường.|Đo exact match theo trường và tỷ lệ điền sai trường thiếu, giữ mẫu bố cục mới trong test và kiểm tra bằng chứng cho trường ngày, tiền và đơn vị.|labreceipt labcord labpaddleocr
CV18|Ước lượng tư thế người từ ảnh 2D|Nâng cao|CV03|Keypoint, khả kiến, mô hình top-down, OKS, AP cho keypoint, lỗi khi che khuất|Torchvision, pycocotools|Chạy Keypoint R-CNN đã huấn luyện sẵn trên tập con COCO val có nhãn keypoint. Hiển thị khớp dự đoán trên người có kích thước và độ che khuất khác nhau.|Báo OKS-AP trên tập con cố định. Tính sai số vị trí riêng cho khớp nhìn thấy và khớp bị che nhưng có nhãn, ghi rõ số mẫu mỗi nhóm.|keypointrcnn coco
`,
  );
  lessons(
    "robot",
    `
RB01|Động học và hệ tọa độ|Nền tảng|MA01 PY01|SE(2)/SE(3), pose, quaternions, FK/IK, Jacobian|NumPy, PythonRobotics|Mô phỏng robot vi sai và tay máy phẳng 2 khớp.|Kiểm thử transform nghịch đảo và đối chiếu FK với IK.|modernrobot pyrobot
RB02|Điều khiển và động lực học|Trung cấp|RB01 MA03|Feedback, PID, dynamics, LQR/MPC nhập môn|Python, simulator|Điều khiển robot bám quỹ đạo trong mô phỏng.|Đo settling time, sai số bám và phản ứng khi có nhiễu.|modernrobot under
RB03|ROS 2, tf2 và mô phỏng|Trung cấp|RB01 PY02|Node, topics, services/actions, QoS, tf2, URDF, rosbag|ROS 2 Jazzy, Gazebo Harmonic, RViz|Khai báo robot, đưa sensor lên topics và phát lại rosbag.|Kiểm tra TF tree, timestamp và phát lại cùng đầu ra.|ros gazros gazebo
RB04|Localization, SLAM và navigation|Nâng cao|RB02 RB03 AI01|Odometry, EKF, occupancy grid, SLAM, A*, planner/controller|Nav2, Gazebo, PythonRobotics|Map môi trường mô phỏng và chạy robot đến 10 vị trí.|Ghi success rate, lỗi pose, va chạm mô phỏng và thời gian.|nav2 pyrobot ros
RB05|Robot perception|Nâng cao|RB03 CV06 CV03|RGB-D, point cloud, frame transforms, sensor fusion|OpenCV, ROS 2, RViz|Chiếu detection sang tọa độ robot trên dữ liệu mô phỏng.|Đo sai số vị trí và kiểm tra đồng bộ timestamp, extrinsics.|robovision manip opencv
RB06|Manipulation với MoveIt 2|Nâng cao|RB02 RB03|Planning scene, IK, collision checking, grasp và pick-place|MoveIt 2, ROS 2, Gazebo|Lập kế hoạch gắp-đặt vật trong mô phỏng.|Báo success rate, độ chính xác cuối và tình huống planner thất bại.|moveit manip modernrobot
RB07|Robot learning và sim-to-real|Nâng cao|RB06 RL04|Imitation, behavior cloning, domain randomization, VLA|LeRobot, simulator|Train policy mô phỏng từ demonstration và thử điều kiện mới.|Đánh giá trên cảnh giữ riêng, báo lỗi policy và giới hạn transfer.|lerobot cs285 manip
RB08|Cảm biến và hợp nhất trạng thái|Nâng cao|RB03 MA02|Encoder, IMU, LiDAR, RGB-D, nhiễu, timestamp, frame và EKF|ROS 2, rosbag, PythonRobotics|Thêm nhiễu vào cảm biến robot mô phỏng. So sánh odometry riêng và ước lượng hợp nhất.|Báo sai số, độ trễ và hành vi khi một sensor mất mẫu hoặc lệch thời gian.|ros pyrobot navsetup
RB09|ROS 2 C++, QoS và đo latency|Nâng cao|RB03 PY06|rclcpp, QoS, callbacks, sensor rate, timestamps, latency budget|ROS 2 Jazzy, C++, rosbag|Viết node C++ đọc sensor mô phỏng. Phát lại rosbag ở hai tốc độ và thử hai cấu hình QoS.|Đo message loss, p95 latency, jitter và hành vi khi subscriber chậm.|roscpp rosqos ros
RB10|Motion planning lấy mẫu: RRT và PRM|Nâng cao|RB01 AI01|Không gian cấu hình, kiểm tra va chạm, RRT, RRT*, PRM, làm mượt quỹ đạo|OMPL, PythonRobotics|Lập kế hoạch cho tay máy phẳng nhiều khớp trong môi trường có vật cản bằng RRT và PRM.|Báo tỷ lệ tìm được đường, độ dài quỹ đạo và số mẫu cần dùng.|ompl pyrobot modernrobot
RB11|Xe tự hành: nhận thức, dự đoán và lập kế hoạch|Nâng cao|RB04 RB05|Kiến trúc hệ tự hành, hợp nhất cảm biến, biểu diễn BEV, dự đoán quỹ đạo, lập kế hoạch hành vi, kịch bản an toàn|CARLA, nuScenes devkit, ROS 2|Chạy xe trong CARLA trên lộ trình có giao lộ và người đi bộ mô phỏng. Đánh giá dự đoán quỹ đạo trên dữ liệu nuScenes.|Báo tỷ lệ hoàn thành lộ trình, số vi phạm luật mô phỏng và ADE, FDE của dự đoán quỹ đạo.|carla nuscenes
RB12|Mô phỏng vật lý với MuJoCo|Trung cấp|RB02|Mô hình MJCF, tiếp xúc và ma sát, bước tích phân, điều khiển mô-men, ngẫu nhiên hóa tham số vật lý|MuJoCo, Python|Dựng con lắc và tay máy đơn giản, điều khiển bám quỹ đạo và thử thay đổi ma sát.|Báo sai số bám, độ ổn định theo bước tích phân và ảnh hưởng của tham số vật lý.|mujoco under
RB13|Hiệu chuẩn đa cảm biến: LiDAR–camera, nhiều camera, độ sâu và hand–eye|Nâng cao|CV14 RB05|Extrinsic giữa các cảm biến, hiệu chuẩn LiDAR–camera có và không có bảng mục tiêu, hệ nhiều camera, sai số của camera độ sâu, bài toán AX = XB cho eye-in-hand và eye-to-hand, bù lệch thời gian|Kalibr, OpenCV calibrateHandEye, direct_visual_lidar_calibration, ROS 2|Ước lượng extrinsic LiDAR–camera trên dữ liệu mẫu, hiệu chuẩn hai camera và chạy hiệu chuẩn hand–eye cho tay máy trong mô phỏng.|Chiếu point cloud lên ảnh với sai số đo được, báo sai số xoay và tịnh tiến của hand–eye trên các tư thế giữ riêng.|kalibr lidarcam handeye
RB14|Hợp nhất cảm biến: camera, LiDAR, IMU và radar|Nâng cao|RB08 RB13|Đồng bộ thời gian, EKF và UKF, particle filter, IMU preintegration, visual-inertial và LiDAR-inertial odometry, factor graph, radar và vận tốc Doppler, hợp nhất sớm, muộn và trên BEV|GTSAM, robot_localization, VINS-Fusion, ROS 2|Chạy odometry chỉ từ camera, rồi thêm IMU và so với LiDAR-inertial trên bộ dữ liệu công khai. Ghép phát hiện từ camera với cụm LiDAR và vận tốc radar để theo dõi vật thể.|Báo ATE và RPE của odometry, chỉ số theo dõi đa đối tượng so với từng cảm biến riêng và hành vi khi một cảm biến mất tín hiệu.|gtsam robotloc vinsfusion nuscenes
RB15|NVIDIA Isaac ROS và tăng tốc perception trên GPU|Nâng cao|SY09 RB03|NITROS và truyền dữ liệu zero-copy, gói Isaac ROS cho suy luận DNN, AprilTag và visual SLAM, tích hợp TensorRT, đo độ trễ toàn đường ống, Isaac Sim|Isaac ROS, ROS 2 Humble, Isaac Sim|Dựng đường ống camera, detector TensorRT và theo dõi vật thể bằng Isaac ROS, so với các node ROS 2 chạy trên CPU.|Báo độ trễ từng node và toàn đường ống, FPS, mức dùng GPU và hành vi khi tải tăng.|isaacros isaacsim tensorrt
RB16|ROS 2 nâng cao: DDS, executor, lifecycle và composition|Nâng cao|RB09|RMW và DDS, discovery, executor và callback group, lifecycle node, composition và giao tiếp nội tiến trình, launch và parameter, ros2_control, micro-ROS, bảo mật SROS2, chọn bản phân phối LTS|ROS 2 Humble hoặc Jazzy, ros2_control, rclcpp|Chuyển một hệ nhiều node sang component chạy chung tiến trình, thêm lifecycle cho driver cảm biến và cấu hình executor đa luồng.|Đo độ trễ và CPU trước và sau composition, kiểm tra chuyển trạng thái lifecycle và hành vi khi một node lỗi.|ros2concepts ros2control microros ros2distros
RB17|Bộ não robot: LLM, VLM và vision-language-action|Nâng cao|RB07 GE03|LLM lập kế hoạch nhiệm vụ, sinh mã điều khiển, VLM để nhận dạng và grounding, mô hình VLA, ràng buộc an toàn và kiểm tra hành động, đánh giá trong mô phỏng|LeRobot, Transformers, ROS 2, simulator|Dùng LLM sinh chuỗi hành động có cấu trúc từ lệnh tự nhiên, kiểm tra với API kỹ năng của robot mô phỏng và dùng VLM định vị vật thể được nhắc tới.|Báo tỷ lệ hoàn thành nhiệm vụ, số hành động bị chặn vì vi phạm ràng buộc và lỗi grounding theo loại vật thể.|saycan codeaspolicies rt2 openvla
RB18|Điều phối điều hướng bằng behavior tree|Nâng cao|RB04|Sequence, fallback, trạng thái action, timeout, phục hồi có giới hạn, hủy mục tiêu|ROS 2, Nav2, Gazebo|Chạy robot mô phỏng tới một chuỗi waypoint. Thử đường thông, đích bị chặn và lệnh hủy khi robot đang di chuyển.|Kiểm tra kết quả action ở từng kịch bản, số lần thử lại và việc dừng chuyển động khi hủy. Báo tỷ lệ hoàn thành trên các điểm đến cố định.|nav2behavior nav2
`,
  );
  lessons(
    "llm",
    `
LM01|NLP, tokenization và embeddings|Nền tảng|ML02 PY03|Unicode, TF-IDF, subword BPE, embeddings, tiếng Việt|Hugging Face Tokenizers, scikit-learn|So sánh TF-IDF với embeddings trên phân loại văn bản tiếng Việt.|Đo macro-F1 và mô tả lỗi với từ hiếm, dấu và độ dài khác nhau.|cs224n hfllm handsllm
LM02|Transformer và GPT từ đầu|Trung cấp|LM01 DL05|Causal LM, decoding, temperature, top-p, perplexity|PyTorch, Transformers|Train mini-GPT trên corpus nhỏ và thử nhiều cách decoding.|Báo validation perplexity và kiểm tra causal mask.|karpathy buildllm attn
LM03|Sử dụng LLM và structured output|Trung cấp|LM01 LM16|Prompt, few-shot, JSON schema, context budget, streaming|Transformers, Ollama, Pydantic|Xây bộ trích xuất trường từ phản hồi khách hàng giả lập.|Test schema, input rỗng, fallback và trường không có trong văn bản.|hfllm promptguide ollama
LM04|Fine-tuning với LoRA/QLoRA|Nâng cao|LM02 LM03|Instruction data, SFT, LoRA, quantization, data leakage|PEFT, TRL, Unsloth|Tinh chỉnh model nhỏ trên dữ liệu được cấp phép, so với prompt baseline.|Dùng tập test giữ riêng và báo chất lượng, peak VRAM và thời gian.|lora peft unslothguide unslothnb
LM05|Pretraining và post-training|Nâng cao|LM02 DL06|Data dedup, tokenizer, scaling, SFT, DPO, RLHF, GRPO|PyTorch, TRL|Pretrain model đồ chơi hoặc chạy DPO trên tập preference nhỏ.|Nêu objective, so với baseline và phân tích chất lượng tập preference.|cs336 trl
LM06|Đánh giá và inference LLM|Nâng cao|LM03|Golden set, context length, TTFT, tokens/s, quantization|lm-eval, Ollama, vLLM|Benchmark hai model hoặc hai mức quantization trên cùng tập dữ liệu.|Báo quality, TTFT p95, throughput và bộ nhớ theo môi trường.|lm_eval vllmdocs fsdlllm drive1
LM07|NLP đa ngôn ngữ và đánh giá tiếng Việt|Nâng cao|LM01 LM03|Unicode NFC/NFD, subword fragmentation, code-switching, macro-F1, slices|Hugging Face Tokenizers, pytest|Tạo tập đánh giá gồm dấu tiếng Việt, từ mượn, viết tắt và văn bản lẫn tiếng Anh.|Báo token fertility, metric theo lát cắt và đối chiếu lỗi chuẩn hóa.|tokquick cs224n helm
LM08|Ngữ cảnh dài và phép thử vị trí bằng chứng|Nâng cao|LM02 LM03|Context budget, position effects, truncation, distraction, retrieval baseline|Hugging Face, Ollama, Python|Với cùng câu hỏi, đặt bằng chứng ở đầu, giữa hoặc cuối tài liệu. Thử tóm lược hay retrieval làm baseline.|Báo chất lượng theo độ dài và vị trí, p95 latency và số token được gửi.|lostmiddle cs336 hfllm
LM09|Đọc kiến trúc LLM hiện đại|Nâng cao|LM02|Decoder block, RMSNorm, RoPE, MHA/GQA/MQA, dense FFN, sparse MoE, KV cache|PyTorch, Hugging Face Transformers, LLM Architecture Gallery|Vẽ lại decoder GPT, đọc config của hai model trong gallery rồi so sánh số query/KV heads và số expert được kích hoạt. Tính dung lượng KV ở cùng batch, context và dtype.|Giải thích vai trò số KV heads, phân biệt tham số tổng với tham số hoạt động và ghi các giả định khi ước lượng chi phí.|archgallery buildllm gqapaper mixtral
LM10|Gán nhãn chuỗi và trích xuất thông tin|Trung cấp|LM01|POS, NER, nhãn BIO, căn nhãn với subword, trích xuất quan hệ, span F1|Hugging Face Transformers, spaCy, Underthesea|Fine-tune NER tiếng Việt và so với công cụ có sẵn. Thử trích quan hệ giữa các thực thể trong văn bản mẫu.|Báo span F1 theo loại thực thể, lỗi biên thực thể và lỗi do tách từ.|hftokencls spacy underthesea phobert
LM11|Dịch máy, tóm tắt và đánh giá văn bản sinh|Trung cấp|LM01 DL05|Seq2seq, beam search, BLEU, chrF, ROUGE, COMET, tính trung thực của bản tóm tắt, đánh giá người|Transformers, sacreBLEU, COMET|Dùng hoặc fine-tune mô hình dịch Anh–Việt, đánh giá bằng nhiều metric và một nhóm câu chấm tay.|Báo tương quan giữa metric tự động và điểm người chấm, kèm ví dụ metric cao nhưng sai nghĩa.|hftranslation hfsummarization sacrebleu comet
LM12|Suy luận của LLM và tính toán lúc suy luận|Nâng cao|LM03 LM05|Chain-of-thought, self-consistency, verifier, process reward và outcome reward, mô hình suy luận huấn luyện bằng RL, ngân sách token|Transformers, vLLM|So trả lời trực tiếp, chain-of-thought và self-consistency trên bộ bài toán có đáp án kiểm tra được.|Báo độ chính xác theo số token sinh ra, chi phí trên mỗi câu đúng và các lỗi lập luận điển hình.|cot selfconsistency verifystep r1 ttc
LM13|Dữ liệu tổng hợp và chưng cất từ LLM|Nâng cao|LM04|Self-Instruct, sinh dữ liệu có ràng buộc, lọc và loại trùng, nhiễm bẩn benchmark, điều khoản sử dụng, chưng cất sang mô hình nhỏ|distilabel, TRL|Sinh tập instruction cho một miền hẹp, lọc bằng quy tắc và mô hình chấm rồi fine-tune mô hình nhỏ.|So với mô hình huấn luyện trên dữ liệu thật, kiểm tra trùng lặp với tập test và ghi rõ nguồn sinh dữ liệu.|selfinstruct distilabel trl
LM14|Lượng tử hóa và chạy LLM cục bộ|Trung cấp|LM03|GGUF, llama.cpp, GPTQ, AWQ, 4-bit và 8-bit, đánh đổi giữa chất lượng và bộ nhớ|llama.cpp, Ollama, bitsandbytes|Chạy cùng một mô hình ở nhiều mức lượng tử hóa trên máy cá nhân và đo trên bộ câu hỏi cố định.|Báo chất lượng, bộ nhớ, tokens/s và mức lượng tử hóa bắt đầu làm giảm chất lượng rõ rệt.|llamacpp gptq awq bnb
LM15|LLM cho lập trình và agent sửa mã|Nâng cao|LM06 AG01|Sinh mã, pass@k, đánh giá bằng chạy test, sandbox, ngữ cảnh ở mức repo, agent sửa lỗi theo issue|Docker, pytest, SWE-bench|Đánh giá một mô hình trên bộ bài lập trình có test ẩn, rồi cho agent sửa một lỗi thật trong repo nhỏ.|Báo pass@1 và pass@k, tỷ lệ bản vá qua test và các bản vá làm hỏng test khác.|codex swebench claudecoding
LM16|Gọi LLM qua API cloud và local|Trung cấp|PY08|REST và SDK Python, API key trên máy chủ, model ID, lịch sử hội thoại, streaming, timeout, rate limit, token usage|cURL, HTTPX, OpenAI SDK, Anthropic SDK, Google Gen AI SDK, Ollama, vLLM|Gửi một prompt tóm tắt tiếng Việt tới API cloud hoặc Ollama cục bộ. Thử phản hồi đầy đủ rồi streaming. Nếu có cả hai môi trường, chạy cùng tập prompt để so sánh.|Viết client đọc model ID và API key từ biến môi trường. Ghi số token và độ trễ. Mô phỏng 401, 429 và timeout. Chỉ retry lỗi tạm thời với số lần giới hạn.|openaiquick claudeapi geminiapi ollamachat vllmapi openaistream httpx
LM17|Chat template và lịch sử hội thoại|Trung cấp|LM03|Vai trò trong hội thoại, token điều khiển, generation prompt, ngân sách token, cắt lịch sử theo lượt|Hugging Face Transformers, Python|Đưa cùng hội thoại tiếng Việt nhiều lượt qua chat template của hai tokenizer. Đếm token, đặt ngân sách nhỏ và bỏ các lượt cũ theo cặp hỏi đáp.|Kiểm tra thứ tự vai trò, token kết thúc, ngân sách sau khi cắt và khả năng giữ thông tin cần thiết. Kiểm tra phiên mới bắt đầu với lịch sử trống.|hfchattemplate
LM18|Gọi LLM với ảnh và văn bản|Trung cấp|LM16|Đầu vào ảnh và văn bản, URL và Base64, kiểu tệp, kích thước ảnh, giới hạn request, model hỗ trợ thị giác|Python, OpenAI SDK, Ollama|Tạo vài ảnh thẻ sản phẩm giả lập và đặt câu hỏi về giá hoặc màu. Gửi ảnh kèm prompt tới một API thị giác, rồi so ảnh gốc với ảnh giảm kích thước.|Báo độ đúng theo nhóm ảnh, thời gian phản hồi và lượng token nếu API cung cấp. Kiểm thử tệp sai định dạng, ảnh thiếu và ảnh quá cỡ trong client.|openvisionapi ollamavision
`,
  );
  lessons(
    "rag",
    `
RA01|Search, embeddings và chunking|Trung cấp|LM01|BM25, cosine, chunking, metadata, vector index|Sentence Transformers, FAISS hoặc pgvector|Index một bộ tài liệu công khai theo heading và fixed size.|Đo Recall@k trên query gán nhãn và kiểm tra chunk mất ngữ cảnh.|ragpaper beir sbert aivietnam
RA02|Hybrid search và reranking|Nâng cao|RA01|Sparse+dense, RRF, cross-encoder, MRR, nDCG|Sentence Transformers, Qdrant, FAISS|So sánh BM25, dense, hybrid và hybrid + reranker.|Giữ tập câu hỏi cố định và báo nDCG@10, Recall@k và p95 latency.|rerank rerankerblog beir
RA03|RAG có trích dẫn|Nâng cao|RA01 LM03|Prompt grounding, trích dẫn, abstention, context budget|LLM, FAISS hoặc pgvector|Xây trợ lý hỏi đáp cho tập tài liệu công khai.|Test câu có đáp án và ngoài phạm vi. Mỗi trích dẫn mở đúng đoạn.|ragpaper aivietnam llamaindex drive3
RA04|Đánh giá và vận hành RAG|Nâng cao|RA02 RA03|Citation precision, faithfulness, index refresh, access filtering|Ragas, pytest, OpenTelemetry|Tạo 50 câu hỏi đã gán nhãn và so sánh 2 pipeline.|Đo retrieval và generation riêng. Báo chi phí, latency và lỗi theo nhóm.|ragmetrics rerank fsdlllm
RA05|Ingestion và cập nhật chỉ mục|Nâng cao|RA04|ID tài liệu và phiên bản, metadata, quyền truy cập, ghi đè/xóa, re-index và citation mapping|LlamaIndex, pgvector, pytest|Thêm, sửa và xóa tài liệu mẫu. Test bài toán truy hồi theo quyền và nội dung đã bị xóa.|Báo độ trễ cập nhật, các truy vấn không còn trả bản cũ và trích dẫn vẫn trỏ đúng phiên bản.|llamaindex pgvector ragmetrics
RA06|Phân tích truy vấn và relevance judgments|Nâng cao|RA02|Inverted index, query reformulation, intent slices, hard negatives, annotation agreement|Pyserini, Sentence Transformers|Tạo bộ truy vấn gồm mã sản phẩm, từ đồng nghĩa và câu mơ hồ. Chấm qrels trước khi thử query rewriting.|Báo Recall@k và nDCG theo nhóm truy vấn, chênh lệch latency và ví dụ rewriting làm giảm chất lượng.|irlecture irbook pyserini beir
RA07|Contextual RAG và truy hồi đoạn cha|Nâng cao|RA04 RA06|Contextual chunk headers, parent–child retrieval, cửa sổ lân cận, context budget, ablation|Python, Sentence Transformers, FAISS hoặc pgvector|Giữ corpus, qrels và retriever cố định. So baseline chunk thường với chunk có tiêu đề/ngữ cảnh và phương án lấy đoạn cha. Ánh xạ cả hai kết quả về cùng ID bằng chứng.|Báo Recall@k, nDCG@10, độ đúng trích dẫn, số token ngữ cảnh và p95 latency. Phân tích nhóm truy vấn hưởng lợi hoặc giảm chất lượng.|ragtech contextretrieval secondbrain
RA08|Huấn luyện embedding và reranker cho miền riêng|Nâng cao|RA06 DL03|Contrastive loss, hard negative, in-batch negative, late interaction, đánh giá theo qrels, thích nghi miền|Sentence Transformers, MTEB|Fine-tune embedding trên cặp truy vấn–đoạn của miền riêng và so với mô hình gốc.|Báo Recall@k và nDCG@10 trên qrels giữ riêng, kiểm tra không rò truy vấn test vào dữ liệu huấn luyện.|sbtrain mteb colbert
RA09|Agentic RAG và truy hồi nhiều bước|Nâng cao|RA04 AG01|Tách câu hỏi, truy hồi lặp, định tuyến nguồn, tự đánh giá đoạn trả lời, dừng khi đủ bằng chứng|LangGraph, Python|So RAG một lượt với vòng truy hồi nhiều bước trên câu hỏi cần nối nhiều tài liệu.|Báo độ đúng theo số bước, số lần gọi truy hồi, độ đúng trích dẫn và các vòng lặp không hội tụ.|selfrag ircot langgraph
RA10|Benchmark chỉ mục vector có lọc|Nâng cao|RA01 PY04|Tìm láng giềng chính xác và gần đúng, HNSW, ef_search, lọc metadata, độ chọn lọc, kích thước chỉ mục|PostgreSQL, pgvector, Python|So exact cosine search và HNSW trên cùng tập embedding, truy vấn và bộ lọc metadata. Thử hai giá trị ef_search và các bộ lọc trả về nhiều hoặc ít tài liệu.|Báo Recall@k so với exact top-k trong tập đã lọc, p95 và dung lượng chỉ mục. Tách các truy vấn có dưới k tài liệu hợp lệ khỏi lỗi trả thiếu do ANN.|pgvector
RA11|Truy hồi tài liệu Việt–Anh|Nâng cao|RA06 LM07|Truy vấn xuyên ngôn ngữ, chuẩn hóa Unicode, câu không dấu, tên riêng, embedding đa ngôn ngữ, relevance judgment|Python, Sentence Transformers, pgvector|Tạo câu hỏi tiếng Việt có tài liệu liên quan bằng tiếng Việt hoặc tiếng Anh. Giữ nhãn relevance cố định rồi so BM25, dense retrieval đa ngôn ngữ và truy vấn dịch sang tiếng Anh.|Báo Recall@k và nDCG@k theo ngôn ngữ tài liệu và lát cắt có dấu, không dấu, tên riêng. Kiểm tra bản dịch truy vấn có làm mất mã hoặc tên sản phẩm hay không.|multilinguale5
`,
  );
  lessons(
    "agents",
    `
AG01|Tool calling và workflow|Trung cấp|LM03|JSON Schema của tool, function_call và call_id, thực thi trong ứng dụng, phản hồi tool, routing, state machine, retry có giới hạn, giới hạn số bước|Pydantic, Python, LangGraph tùy chọn|Khai báo một hàm đọc danh mục giả lập. Kiểm tra tham số trước khi gọi hàm trong ứng dụng, gửi kết quả về model với đúng call_id và so với route cố định.|Kiểm thử tham số sai, mã không có trong danh mục và timeout. Kiểm tra mỗi kết quả khớp đúng lần gọi hàm và workflow dừng khi hết số bước.|openfunctionapi anagents hfagents openagents
AG02|MCP và tích hợp công cụ|Trung cấp|AG01|Client/server, tools, resources, prompts, schema, quyền hạn|MCP SDK, FastMCP|Tạo MCP server tra cứu bộ dữ liệu công khai đã tải về.|Test contract và công cụ chỉ đọc từ thư mục được cấu hình.|mcp fastmcp msagents
AG03|State, memory và phê duyệt|Nâng cao|AG01|Checkpoint, TTL, human-in-the-loop, idempotent actions|LangGraph, SQLite|Dựng agent tạo ticket nháp trên API giả lập có bước phê duyệt.|Khôi phục sau restart và retry không tạo ticket trùng.|langgraph anagents generativeagents
AG04|Agent evaluation và quan sát|Nâng cao|AG03|Task success, tool accuracy, traces, cost, time budget|pytest, OpenTelemetry, LangGraph|Chạy tập tác vụ chuẩn với lỗi mô phỏng trên tool.|Báo success rate, số lần gọi tool, latency và các ca cần can thiệp.|hfagents openagents otel
AG05|Planning và multi-agent|Nâng cao|AG04|ReAct, planner/executor, delegation, memory và handoff|Python, LangGraph|So sánh workflow, single-agent và 2 agent trên tác vụ tổng hợp báo cáo.|Cùng bộ thử, chất lượng rubric, chi phí và số lần bàn giao.|react tot reflexion genagents
AG06|Quyền công cụ và vận hành an toàn|Nâng cao|AG02 AG04|Phạm vi quyền, giới hạn tác vụ, phê duyệt thao tác ghi, che dữ liệu trong traces|MCP, pytest, API giả lập|Dựng agent đọc dữ liệu công khai và chỉ tạo ticket nháp sau phê duyệt. Kiểm thử vai trò bằng dữ liệu giả lập.|Thao tác ngoài quyền bị từ chối, phê duyệt được ghi và dữ liệu cá nhân giả lập không xuất hiện trong log.|mcpguide openagents nistaigen
AG07|Workflow bất đồng bộ và khôi phục lỗi|Nâng cao|AG03 AG04|Async tools, checkpoints, backpressure, idempotency keys, retry budget|Python asyncio, SQLite, LangGraph|Dựng workflow tổng hợp báo cáo từ API giả lập có rate limit và call chậm. Lưu checkpoint giữa các bước.|Khôi phục giữa chừng, đo p95, giới hạn concurrency và kiểm tra side effect không bị ghi trùng.|langgraph anagents otel
AG08|Agent điều khiển trình duyệt và máy tính|Nâng cao|AG04|Không gian hành động, DOM và accessibility tree, ảnh màn hình, xác nhận thao tác, sandbox, WebArena và OSWorld|Playwright, Docker|Dựng agent hoàn thành tác vụ trên một web app tự host. Bắt buộc xác nhận trước mọi thao tác ghi.|Báo tỷ lệ hoàn thành, số bước, lỗi chọn phần tử và chứng minh agent không thao tác ngoài sandbox.|webarena osworld playwright computeruse
AG09|Tối ưu chương trình LLM với DSPy|Nâng cao|AG04 LM06|Chữ ký module, pipeline nhiều bước, metric, tối ưu prompt và ví dụ few-shot, tránh overfit tập phát triển|DSPy, Python|Viết pipeline hỏi đáp nhiều bước bằng DSPy và tối ưu theo metric trên tập dev.|So với prompt viết tay trên tập test giữ riêng, báo chi phí tối ưu và độ ổn định qua seed.|dspy
AG10|Agent harness và tác vụ chạy dài|Nâng cao|AG06 AG07|Vòng lặp thực thi, model adapter, registry công cụ và schema, ngân sách token và thời gian, điều kiện dừng, checkpoint và phục hồi|Python, Pydantic, SQLite, pytest|Làm harness tối thiểu cho tác vụ đối chiếu tài liệu với công cụ giả lập chỉ đọc. Ngắt giữa lượt và tiếp tục từ checkpoint.|Chứng minh harness dừng khi hết ngân sách, phục hồi đúng bước và ghi rõ nguyên nhân kết thúc trong trace.|anlongharness openharness
AG11|Context engineering và bộ nhớ agent|Nâng cao|AG10 LM08|Ngân sách context, truy hồi khi cần, compaction, bộ nhớ bền có schema, nguồn và phiên bản|Tokenizer, SQLite, JSON|Tạo tác vụ nhiều lượt trên bộ ghi chú giả lập. So lịch sử nguyên vẹn với context nén có ID nguồn và trạng thái công việc.|Đo độ chính xác của dữ kiện sau khi nén, tỷ lệ dẫn chứng đúng, số token và lỗi khi đọc ghi chú đã cũ.|ancontext anlongharness
AG12|Tích hợp agent với MCP, Agent Skills và A2A|Nâng cao|AG02 AG06|MCP cho tài nguyên và công cụ, SKILL.md cho hướng dẫn tái sử dụng, A2A cho trao đổi tác vụ giữa dịch vụ agent|MCP SDK, Markdown, fixture HTTP|Cho agent tra cứu danh mục giả qua MCP chỉ đọc, dùng một skill để thống nhất cách đối chiếu, rồi thử bàn giao bằng hai dịch vụ giả lập A2A.|So cùng tác vụ có và không có skill. Kiểm tra Agent Card, trạng thái bàn giao, schema kết quả và giới hạn quyền.|mcpspec agentsspec a2aspec skillsbench
AG13|Luồng tiến độ và hủy tác vụ agent|Nâng cao|AG07|Sự kiện tiến độ, trạng thái kết thúc, SSE, ID sự kiện, kết nối lại, hủy tác vụ|Python asyncio, FastAPI, EventSource|Dùng workflow đọc danh mục giả lập nhiều bước. Phát tiến độ cho client, ngắt và nối lại kết nối, rồi thử hủy khi một bước còn đang chờ.|Kiểm tra client khôi phục đúng thứ tự sau khi nối lại, bỏ qua sự kiện lặp và nhận đúng một trạng thái kết thúc. Xác nhận bước đang chờ dừng sau khi hủy.|agentstream ssespec
`,
  );
  lessons(
    "gen",
    `
GE01|Generative modeling|Trung cấp|DL03 MA02|Autoencoder, VAE, GAN, likelihood, latent space|PyTorch|Train autoencoder hoặc VAE trên ảnh nhỏ.|So sánh reconstruction với baseline và minh họa latent interpolation.|udl d2l
GE02|Diffusion và tạo ảnh|Nâng cao|GE01|Noise schedule, denoising, conditioning, classifier-free guidance|Diffusers, PyTorch|Train DDPM đồ chơi hoặc thử tham số một pipeline pretrained.|Giữ prompt và seed cố định để so sánh tốc độ và chất lượng.|diff diffpaper genexperiments
GE03|Vision-language và tài liệu đa phương thức|Nâng cao|CV02 LM03|CLIP, image-text retrieval, OCR, VLM, multimodal QA|Transformers, OpenCV|Tìm ảnh bằng chữ hoặc hỏi đáp tài liệu có bảng và hình.|Báo Recall@k hoặc độ đúng câu trả lời theo loại tài liệu.|clip hftransform uwaterloo
GE04|Audio, speech và TTS|Trung cấp|DL02 PY03|Sampling, spectrogram, ASR, WER/CER, text-to-speech|Whisper, Hugging Face Audio|Chép lời âm thanh có giấy phép và benchmark trên nhiễu mô phỏng.|Báo WER/CER theo nhóm, đo thời gian thực thi và đọc lỗi tiếng Việt.|audio whisper
GE05|Đánh giá mô hình đa phương thức|Nâng cao|GE03|Grounding, OCR, biểu đồ, negative pairs, metric theo nhóm, human review|Hugging Face Transformers, Python|Tạo tập câu hỏi từ bảng, biểu đồ và ảnh. Kiểm tra đáp án khi ảnh thay đổi còn câu hỏi giữ cố định.|Báo kết quả theo loại dữ liệu, lỗi trích xuất và độ nhất quán giữa người chấm.|clip helm modelcards
GE06|Flow matching, normalizing flow và mô hình năng lượng|Nâng cao|GE01 MA03|Đổi biến, coupling layer, continuous normalizing flow, flow matching, rectified flow, energy-based model|PyTorch|Huấn luyện normalizing flow và flow matching trên dữ liệu 2D tổng hợp, so số bước lấy mẫu.|Báo log-likelihood khi tính được, chất lượng mẫu theo số bước và tốc độ lấy mẫu.|realnvp flowmatching fmguide
GE07|Sinh video và mô hình thế giới|Nâng cao|GE02|Diffusion không gian–thời gian, latent video, tính nhất quán theo thời gian, điều kiện hóa bằng ảnh hoặc chữ, đánh giá FVD|Diffusers, PyTorch|Chạy pipeline sinh video pretrained với prompt và seed cố định, thay số khung hình và số bước khử nhiễu.|Đánh giá theo rubric về nhất quán chuyển động, tốc độ sinh và các lỗi đặc trưng như vật thể biến dạng.|videodiff svd diff
GE08|Tùy biến mô hình sinh ảnh: LoRA, DreamBooth, ControlNet|Nâng cao|GE02|Cá nhân hóa bằng vài ảnh, LoRA cho diffusion, điều kiện cạnh–pose–depth, overfit và rò danh tính, đồng thuận khi dùng ảnh người|Diffusers, PEFT|Huấn luyện LoRA trên vài ảnh đồ vật tự chụp và dùng ControlNet giữ bố cục theo ảnh cạnh.|So mẫu trước và sau tùy biến với prompt cố định, kiểm tra overfit và chỉ dùng ảnh có quyền.|dreambooth controlnet difftrain
GE09|RAG trên tài liệu có bảng và biểu đồ|Nâng cao|GE03 RA03|OCR và truy hồi văn bản, embedding ảnh trang, truy hồi bằng chứng, trích dẫn theo trang, đánh giá theo loại câu hỏi|ColPali, Transformers, Python|Dùng một tập PDF công khai hoặc tự tạo có đoạn văn, bảng và biểu đồ. So OCR kết hợp truy hồi văn bản với embedding ảnh trên cùng câu hỏi có nhãn trang bằng chứng.|Báo Recall@k của trang bằng chứng, độ đúng câu trả lời, trích dẫn đúng trang và độ trễ. Tách câu hỏi tra văn bản khỏi câu cần đọc bảng hoặc biểu đồ.|colpali
GE10|Chỉnh sửa ảnh bằng mặt nạ|Nâng cao|GE02|Inpainting, quy ước mặt nạ, seed, vùng biên, ghép lại vùng ngoài mặt nạ, kiểm tra bám prompt|Diffusers, Pillow, NumPy|Chọn ảnh đồ vật có quyền sử dụng. Tô mặt nạ quanh một vật thể, dùng cùng prompt và seed để so hai kích thước mặt nạ.|Đo tỷ lệ pixel thay đổi ngoài mặt nạ trước và sau khi ghép vùng giữ lại. Chấm riêng vùng biên và xem thay đổi trong mặt nạ có đáp ứng prompt không.|diffinpaint
`,
  );
  lessons(
    "rl",
    `
RL01|MDP và tabular RL|Nền tảng|MA02 PY01|Reward, return, Bellman, DP, Monte Carlo, TD, exploration|NumPy, Gymnasium|Giải GridWorld bằng value iteration và Q-learning.|So sánh return theo seed và đối chiếu chính sách tối ưu.|sutton gym
RL02|Deep Q-learning|Trung cấp|RL01 DL02|DQN, replay buffer, target network, epsilon-greedy|PyTorch, Gymnasium|Train DQN trên CartPole và chạy random baseline.|Báo mean và variance qua nhiều seed trên tập episode đánh giá.|cs285 sb3
RL03|Policy gradient và actor–critic|Nâng cao|RL02|REINFORCE, advantages, PPO, SAC|Spinning Up, Stable-Baselines3|So sánh PPO với một baseline trên simulator.|So sánh theo số tương tác môi trường và ghi metric tách train/eval.|spin sb3 cs285
RL04|Imitation, offline RL và model-based RL|Nâng cao|RL03|Behavior cloning, distribution shift, offline evaluation, dynamics model|Gymnasium, PyTorch|Huấn luyện behavior cloning và kiểm tra nhiễu trạng thái.|Phân tích covariate shift trên trajectory giữ riêng và nhiều seeds.|cs285 lerobot
RL05|Multi-armed bandits và contextual bandits|Nâng cao|RL01 MA02|Cumulative regret, exploration, UCB, Thompson sampling, contexts|Python, NumPy|Mô phỏng 3 bandit policies trên môi trường có reward khác nhau và thay đổi theo thời gian.|So sánh regret qua nhiều seed, thời gian adaptation và giả định feedback.|bandits sutton
RL06|MCTS và tự chơi: AlphaZero, MuZero|Nâng cao|AI02 RL03|UCT, cây tìm kiếm Monte Carlo, mạng policy và value, tự chơi, lập kế hoạch với mô hình học được|OpenSpiel, PyTorch|Cài MCTS cho một trò chơi nhỏ, sau đó thêm mạng policy và value huấn luyện bằng tự chơi.|Báo tỷ lệ thắng trước minimax và MCTS thuần theo số mô phỏng mỗi nước đi.|alphazero muzero openspiel
RL07|Học tăng cường đa tác tử|Nâng cao|RL03 AI08|Markov game, học độc lập, huấn luyện tập trung và thực thi phân tán, hợp tác và cạnh tranh, tự chơi|PettingZoo, PyTorch|Huấn luyện tác tử độc lập và tác tử chia sẻ critic trên một môi trường hợp tác của PettingZoo.|Báo phần thưởng nhóm qua nhiều seed, độ ổn định khi đổi đối tác và các trường hợp không hội tụ.|marlbook pettingzoo
RL08|Model-based RL và world model|Nâng cao|RL04|Mô hình động lực học, lập kế hoạch trong không gian ẩn, model bias, Dreamer, so sánh với model-free|PyTorch, Gymnasium|Học mô hình động lực học cho một môi trường điều khiển nhỏ và dùng nó để lập kế hoạch hoặc huấn luyện policy.|So hiệu quả mẫu với PPO theo số tương tác môi trường và phân tích sai số mô hình theo hạn dự đoán.|worldmodels dreamerv3 cs285
RL09|Offline RL trên dữ liệu tương tác cố định|Nâng cao|RL04|Trajectory có sẵn, behavior policy, action coverage, behavior cloning, implicit Q-learning, đánh giá theo seed|Gymnasium, PyTorch|Thu trajectory từ một policy trong môi trường mô phỏng. Huấn luyện behavior cloning và IQL bằng cùng dữ liệu đã chia theo episode, rồi đánh giá trên các seed mô phỏng giữ riêng.|Báo return qua các seed, đối chiếu với policy thu dữ liệu và phân tích trạng thái có ít hành động đại diện. Ghi rõ tương tác nào dùng để thu dữ liệu và tương tác nào dành cho đánh giá.|iqlpaper
`,
  );
  lessons(
    "applied",
    `
AP01|Time series forecasting|Trung cấp|ML04|Seasonality, naïve baseline, backtesting, prediction intervals|statsmodels, pandas|Dự báo nhu cầu theo tuần bằng rolling-origin evaluation.|Báo MAE/MASE so với seasonal naïve và coverage của khoảng dự báo.|rolling forecast sklearn
AP02|Recommendation systems|Nâng cao|ML04 DL02|Collaborative filtering, two-tower, ranking, cold start|TensorFlow Recommenders, FAISS|Xây recommender với popularity baseline trên dữ liệu công khai.|Báo Recall@k, nDCG@k và kết quả cold-start theo split thời gian.|tfr faiss
AP03|Graph ML và GNN|Nâng cao|DL02 MA01|Graph features, message passing, GCN, link prediction|PyTorch Geometric|So sánh GCN với MLP trên node classification.|Kiểm tra split và phạm vi cạnh nhìn thấy để tránh leakage.|pyg d2l
AP04|Causal inference và thử nghiệm|Nâng cao|MA02 ML04|Confounding, DAG, A/B testing, treatment effect, uncertainty|Python, statsmodels|Mô phỏng confounder và so sánh estimate thô với adjustment.|Nêu rõ estimand và giả định, báo khoảng tin cậy và độ nhạy.|causal
AP05|Anomaly detection và dữ liệu luồng|Trung cấp|ML05 AP01|Seasonal baseline, streaming, drift, thresholding, event metrics|pandas, scikit-learn, DuckDB|Phát hiện bất thường trên chuỗi thời gian có sự kiện gán nhãn.|Báo false alarms/day, độ trễ phát hiện và hiệu quả theo loại sự kiện.|forecast sklearn duckdb
AP06|Thiết kế A/B test cho sản phẩm AI|Nâng cao|AP04|Randomization unit, power, effect size, guardrail metric, repeated looks|Python, statsmodels|Mô phỏng A/B test đo chất lượng và p95 latency. Thử phân nhóm theo người dùng và theo lượt gọi.|Khai báo metric chính, khoảng tin cậy, dừng thử nghiệm và trường hợp kết quả chưa đủ bằng chứng.|causal mlrules
AP07|Dùng LLM trong hệ thống gợi ý|Nâng cao|AP02 LM03|Item text embeddings, candidate retrieval, constrained reranking, cold-start, hallucinated items|Sentence Transformers, FAISS, scikit-learn, model nhỏ hoặc LLM API|Chia tương tác theo thời gian. So popularity hoặc two-tower với embedding mô tả item. Thử LLM xếp hạng lại cùng danh sách ứng viên và giới hạn đầu ra vào ID có thật.|Báo Recall@k, nDCG@k trên cùng ứng viên khi đo reranking, chỉ số cold-start, item ngoài catalog và latency.|vinijarecs p5 tfr sbert
AP08|Dự báo chuỗi thời gian bằng deep learning và mô hình nền tảng|Nâng cao|AP01 DL05|Mô hình toàn cục, N-BEATS, Temporal Fusion Transformer, dự báo xác suất, mô hình nền tảng zero-shot|Darts, PyTorch|So seasonal naïve, mô hình thống kê, mô hình học sâu và một mô hình nền tảng zero-shot trên cùng backtest.|Báo MASE, CRPS hoặc coverage theo horizon và chỉ ra chuỗi nào mô hình phức tạp không thắng baseline.|darts chronos forecast
AP09|Causal ML: uplift và hiệu ứng không đồng nhất|Nâng cao|AP04 ML04|Meta-learner S, T và X, double machine learning, causal forest, uplift modeling, kiểm tra giả định|DoWhy, EconML|Mô phỏng chiến dịch có hiệu ứng khác nhau theo nhóm khách hàng và ước lượng uplift bằng nhiều phương pháp.|So ước lượng với hiệu ứng thật của dữ liệu mô phỏng, báo đường uplift và kết quả kiểm tra phản bác.|dowhy econml causal
AP10|Tối ưu hóa ra quyết định kết hợp dự đoán|Nâng cao|MA06 ML04|Quy hoạch tuyến tính và nguyên, mô hình hóa ràng buộc, dự đoán rồi tối ưu, học hướng quyết định, phân tích độ nhạy|OR-Tools, CVXPY, scikit-learn|Dự đoán nhu cầu rồi tối ưu tồn kho có ràng buộc ngân sách và sức chứa.|So chi phí quyết định khi dùng dự đoán điểm, dự đoán có bất định và thông tin hoàn hảo.|ortoolslp cvxpy forecast
AP11|Đánh giá hệ gợi ý theo thời điểm|Nâng cao|AP02 ML08|Global temporal split, item availability, cold start, retrieval recall, ranking nDCG và coverage|TensorFlow Recommenders, pandas|Chia MovieLens theo mốc toàn cục. Lập ứng viên từ item đã xuất hiện trong train và so popularity với two-tower. Dùng cùng candidate set để thử reranker.|Báo Recall@K, nDCG@K, coverage và lỗi theo nhóm người dùng hoặc item mới, kể cả tỷ lệ test item chưa có trong catalog train.|labmovielens labtfrretrieve labtfrrank
AP12|Dự báo phân cấp và đối soát|Nâng cao|AP01|Chuỗi thành phần và tổng, ma trận cộng gộp, dự báo bottom-up, MinT, nhất quán theo cấp, rolling-origin|pandas, statsmodels, HierarchicalForecast|Tạo phân cấp nhu cầu theo mặt hàng và nhóm sản phẩm. So dự báo độc lập, bottom-up và MinT trên cùng mốc backtest. Ước lượng phần dư cho MinT chỉ từ dữ liệu trước mỗi mốc.|Báo MASE theo từng cấp và hạn dự báo, cùng độ lệch giữa tổng dự báo cấp dưới và dự báo cấp trên. Ghi cách xử lý chuỗi có mẫu số MASE bằng 0.|hierforecast
`,
  );
  lessons(
    "ops",
    `
OP01|Tracking, dữ liệu và tái lập|Trung cấp|ML04 PY05|Data version, experiment tracking, model registry, metadata|MLflow, DVC|Ghi 3 thí nghiệm, version dữ liệu và truy xuất model qua ID.|Reproduce metric trong dung sai và truy ngược code/data/model.|madewithml mlflow dvc
OP02|Model serving và CI/CD|Trung cấp|ML04 PY05|REST, validation, container, smoke test, rollback|FastAPI, Pydantic, Docker|Deploy cục bộ API inference có health check và test tự động.|Image chạy từ môi trường sạch và có lệnh rollback về version trước.|fastapi pydantic docker fsdl
OP03|Data pipelines và monitoring|Nâng cao|OP01 OP02|Batch/online, orchestration, data quality, drift, SLO|Airflow, MLflow, OpenTelemetry|Chạy pipeline batch lặp lại và dashboard lỗi/latency.|Giả lập data drift, replay job và chứng minh không ghi trùng.|airflow otel madewithml
OP04|LLM serving và GPU systems|Nâng cao|LM06 OP02|KV cache, continuous batching, throughput, GPU memory, gateway|vLLM, LiteLLM, PyTorch Profiler|Load test một model nhỏ ở các mức concurrency.|Báo TTFT p95, tokens/s, peak VRAM và cấu hình tái lập.|vllmdocs mlsys flash
OP05|Responsible AI và quản trị|Trung cấp|ML06|Privacy, data license, fairness, model cards, giám sát|NIST AI RMF, model cards|Viết model card và bảng rủi ro cho một dự án của bạn.|Có giới hạn sử dụng, metric theo nhóm, chính sách giữ dữ liệu và người xử lý sự cố.|nist nistaigen modelcards
OP06|Thiết kế hệ thống và cloud|Nâng cao|OP03|Batch vs online, feature store, canary, cost, SLO, DLQ|Docker, MLflow, dịch vụ đám mây tùy chọn|Vẽ kiến trúc và mô phỏng canary + rollback với phiên bản model khác.|Định nghĩa budget, tiêu chí rollback và minh chứng qua load test.|dmls mlsys fsdl
OP07|Dữ liệu nhất quán giữa train và serving|Nâng cao|OP03 ML08|Point-in-time join, freshness, schema contract, training-serving skew, backfill|DuckDB, pytest, Airflow|Tạo feature sự kiện có timestamp, chạy lại hai lần và thử với nhãn đến muộn.|Kiểm thử feature chỉ dùng dữ liệu đã biết tại thời điểm dự đoán và kết quả backfill lặp lại được.|mlrules airbest dmls
OP08|Độ tin cậy và chi phí của dịch vụ AI|Nâng cao|OP03 OP06|Workload, latency budget, queueing, load shedding, fallback, cost per request|FastAPI, OpenTelemetry, vLLM|Tạo bộ tải đại diện cho request ngắn và dài. Đo queueing, retry và fallback ở các mức concurrency.|Đề xuất ngưỡng tải có căn cứ, báo p95/p99, error rate và chi phí trên đơn vị tác vụ.|mlsys otel mlperf
OP09|Demo và giao diện cho ứng dụng AI|Trung cấp|PY05|Giao diện tương tác, streaming đầu ra, thu phản hồi người dùng, chia sẻ demo, giới hạn tải|Gradio, Streamlit|Dựng demo cho một mô hình đã có, hiển thị đầu ra streaming và thu nút đánh giá đúng hoặc sai.|Demo chạy từ môi trường sạch, xử lý đầu vào lỗi và lưu phản hồi kèm phiên bản mô hình.|gradio streamlit fastapi
OP10|LLMOps: trace, quản lý prompt và guardrails|Nâng cao|OP03 LM06|Phiên bản prompt, trace từng bước, đánh giá trực tuyến, dataset hồi quy, guardrails đầu vào và đầu ra, theo dõi chi phí|Langfuse, OpenTelemetry, NeMo Guardrails|Gắn trace và quản lý prompt cho một ứng dụng LLM. Thêm bộ test hồi quy chạy mỗi khi đổi prompt.|Mỗi thay đổi prompt có kết quả eval trước khi phát hành, trace hiển thị chi phí và lỗi theo bước.|langfuse otel nemoguard llmopsclass
OP11|Năng lượng, chi phí và tác động môi trường của AI|Trung cấp|OP02 DL02|Đo điện năng, phát thải theo nguồn điện, chi phí tính toán, hiệu quả mô hình, báo cáo minh bạch|CodeCarbon, PyTorch Profiler|Đo điện năng khi huấn luyện và suy luận với hai cấu hình mô hình.|Báo năng lượng cho mỗi lần huấn luyện và mỗi dự đoán, kèm giả định về hệ số phát thải.|codecarbon energynlp mlsys
OP12|Triển khai inference trên Kubernetes|Nâng cao|OP02|Deployment, Service, startup probe, readiness probe, liveness probe, rolling update, rollback|FastAPI, Kubernetes, kind, kubectl|Dùng kind để triển khai API phân loại với hai replica. Tạo độ trễ nạp model, gửi tải liên tục khi rolling update và thử rollback về image cũ.|Xác nhận Pod chưa sẵn sàng không nhận request qua Service. Báo p95 và tỷ lệ lỗi trong rollout, rồi kiểm tra phiên bản trả về sau rollback.|k8sprobes
OP13|Theo dõi một yêu cầu inference qua nhiều dịch vụ|Nâng cao|OP02|Trace context, span, instrumentation HTTP, histogram độ trễ, thuộc tính metric, phân loại lỗi|FastAPI, OpenTelemetry, Jaeger|Tách API inference thành một API nhận yêu cầu và một worker giả lập qua HTTP. Ghi span theo từng chặng rồi thử phản hồi bình thường, worker chậm và timeout.|Kiểm tra hai dịch vụ cùng trace ID. Báo p95 và tỷ lệ timeout từ số đo, rồi tìm span chậm có liên quan. Không đưa request ID vào nhãn metric.|otelpropagate otel
`,
  );
  lessons(
    "research",
    `
RE01|Đọc paper và thiết kế thí nghiệm|Trung cấp|DL03 ML06|Giả thuyết, baseline, leakage, ablation, uncertainty|arXiv, Git, notebook|Tóm tắt một paper và thiết kế thí nghiệm kiểm tra một kết luận.|Mô tả biến độc lập, đối chứng, metric và điều kiện thất bại.|uwaterloo neurips
RE02|Tái lập và viết báo cáo|Nâng cao|RE01 OP01|Seed, reproducibility, error bars, held-out evaluation, reporting|MLflow, PyTorch, Git|Tái lập một kết quả trên dữ liệu nhỏ và chạy một ablation.|Công bố cấu hình, bảng so sánh, sai khác và giới hạn.|neurips mlsys
RE03|Thống kê thực nghiệm và kiểm tra độ nhạy|Nâng cao|RE02 MA02|Paired bootstrap, seed variability, uncertainty, effect size, sensitivity|NumPy, SciPy, MLflow|Chạy lại một thí nghiệm có hai mô hình trên cùng seed hoặc mẫu test. Tính độ bất định cho chênh lệch.|Ghi đơn vị lấy mẫu, cách báo kết quả âm và điều kiện đảo chiều kết luận.|rlprecipice rlmatters neurips
RE04|Viết paper, phản biện và trình bày kết quả|Nâng cao|RE02|Cấu trúc bài báo, đóng góp chính, hình và bảng, related work, phản biện, trả lời phản biện, poster và bài nói|LaTeX, Git|Viết bản thảo ngắn cho kết quả đã tái lập và phản biện chéo một bản thảo khác theo checklist.|Bản thảo nêu rõ đóng góp và giới hạn, có phần trả lời từng ý phản biện.|writepaper neurips
RE05|Thiết kế benchmark và tài liệu hóa bộ dữ liệu|Nâng cao|RE03|Tính hợp lệ của phép đo, nhiễm bẩn dữ liệu, overfit leaderboard, datasheet, giấy phép và đồng thuận|Python, Hugging Face Datasets|Thiết kế một benchmark nhỏ cho một tác vụ, viết datasheet và kiểm tra nhiễm bẩn với dữ liệu huấn luyện công khai.|Datasheet đủ các mục nguồn gốc, thành phần, giới hạn và quy trình kiểm tra trùng lặp.|datasheets benchlottery helm
RE06|Đóng góp mã nguồn mở và chia sẻ nghiên cứu|Trung cấp|PY05 RE01|Đọc codebase lớn, issue và pull request, giấy phép, model card, dataset card, phát hành trên Hugging Face Hub|Git, GitHub, Hugging Face Hub|Tái hiện một lỗi trong thư viện mã nguồn mở và gửi pull request có test. Đăng một mô hình kèm model card.|Pull request có test tái hiện lỗi, model card nêu dữ liệu, metric và giới hạn sử dụng.|opensourceguide hfhub choosealicense
RE07|Ngân sách suy luận và kiểm tra đáp án|Nâng cao|RE05 AG04|Token budget, bounded retry, verification, paired evaluation, cost–quality trade-off|Python, notebook, bộ câu hỏi giả lập|Trên bài toán có đáp án chính xác, so một lần gọi với một lần thử lại có điều kiện. Dùng cùng model, câu hỏi giữ riêng và công thức chấm.|Báo exact match, lượt gọi, token và p95 latency theo độ khó. Tách ca sửa được bằng retry khỏi lỗi định nghĩa bài toán.|labthinking helm labtorchbench
RE08|Tổng quan tài liệu có thể tái lập|Trung cấp|RE01|Câu hỏi tổng quan, truy vấn và ngày tìm, tiêu chí nhận và loại, khử trùng, bảng bằng chứng|OpenAlex, Zotero, CSV|Chọn một câu hỏi hẹp về AI. Ghi truy vấn và ngày tìm trên hai nguồn, gộp bản trùng theo DOI hoặc tiêu đề, rồi lập bảng tóm tắt bài được chọn.|Ghi số bài ở từng vòng và lý do loại ở vòng đọc toàn văn. Đối chiếu dataset, baseline và metric trước khi tổng hợp kết luận.|prismasearch
`,
  );

  lessons(
    "data",
    `
DE01|Dữ liệu cột, schema và Parquet|Trung cấp|PY04|Arrow, Parquet, partition, predicate pushdown, schema evolution|DuckDB, PyArrow|Đọc một bộ dữ liệu CSV và Parquet có cùng nội dung. Thử projection và filter theo partition.|Báo số byte đọc, thời gian và kiểm tra thay đổi schema có chủ đích.|arrow parquet
DE02|Mô hình dữ liệu và biến đổi incremental|Trung cấp|DE01|Grain, khóa, dedup, incremental load, idempotency, late events|dbt, DuckDB|Tạo bảng sự kiện và bảng feature cập nhật tăng dần. Chạy lại sau khi thêm dữ liệu đến muộn.|Đối chiếu với full rebuild và kiểm tra ghi trùng hoặc mất bản ghi.|dbtinc airbest
DE03|Chất lượng dữ liệu và feature theo thời điểm|Nâng cao|DE02 ML08|Data contract, point-in-time join, training-serving skew, freshness|Feast, Great Expectations hoặc TFDV, DuckDB|Dựng feature nhìn lại 7 ngày từ dữ liệu sự kiện. Thử với nhãn tới muộn và timestamp thiếu.|Test không dùng dữ liệu tương lai và phát hiện lỗi schema trước khi train.|feast tfdv mlrules
DE04|Batch phân tán và catalog dữ liệu|Nâng cao|DE02|Spark SQL, shuffle, partition pruning, schema evolution, lineage|Spark, Iceberg hoặc Parquet|So sánh hai join plan và layout partition trên dữ liệu mô phỏng.|Dùng physical plan để giải thích shuffle, skew và kích thước đầu ra.|sparkSql iceberg parquet
DE05|Pipeline chạy lại và kiểm thử vận hành|Nâng cao|DE03 OP02|Orchestration, checkpoint, backfill, lineage, versioning and rollback|Airflow, DuckDB, DVC|Đặt pipeline lịch chạy, cố ý làm hỏng một bước trên dữ liệu mô phỏng rồi khôi phục từ checkpoint.|Chạy lại tạo cùng dữ liệu, có log nguồn và báo dữ liệu chậm hoặc thiếu.|airbest dvc feast
DE06|Dữ liệu luồng với Kafka và Flink|Nâng cao|DE02|Topic, partition, consumer group, exactly-once, event time, window, sự kiện đến muộn|Apache Kafka, Apache Flink|Phát luồng sự kiện mô phỏng vào Kafka và tính đặc trưng theo cửa sổ thời gian.|Kết quả cửa sổ khớp với tính lại theo lô, xử lý đúng sự kiện đến muộn và khi consumer khởi động lại.|kafka flink
DE07|Gán nhãn dữ liệu và chất lượng nhãn|Trung cấp|ML08|Hướng dẫn gán nhãn, độ đồng thuận giữa người gán, kappa, kiểm duyệt nhãn, nhãn nhiễu, confident learning|Label Studio, cleanlab|Viết hướng dẫn gán nhãn, cho hai người gán cùng mẫu và đo độ đồng thuận. Tìm nhãn sai bằng cleanlab.|Báo kappa theo lớp, các điểm hướng dẫn gây bất đồng và tỷ lệ nhãn sai được xác nhận lại.|labelstudio cleanlab confident
DE08|Thu thập dữ liệu web và quản trị dữ liệu|Trung cấp|PY04|robots.txt, điều khoản sử dụng, giấy phép, thông tin cá nhân, loại trùng, tài liệu hóa nguồn dữ liệu|Python, HTTPX, DuckDB|Thu thập một bộ văn bản công khai có tôn trọng robots.txt, lọc trùng và loại thông tin cá nhân.|Có datasheet ghi nguồn, giấy phép, quy tắc lọc và số bản ghi bị loại ở từng bước.|rfc9309 datasheets commoncrawl
DE09|Đồng bộ dữ liệu bằng change data capture|Nâng cao|DE06|Snapshot ban đầu, WAL, logical replication, sự kiện cập nhật và xóa, offset, phát lại idempotent|PostgreSQL, Debezium, Kafka, DuckDB|Đồng bộ một bảng PostgreSQL giả lập sang DuckDB bằng Debezium. Chèn, cập nhật và xóa theo khóa, khởi động lại consumer rồi phát lại một số sự kiện.|So trạng thái đích theo khóa với full rebuild sau khi consumer bắt kịp. Báo lag và số sự kiện giao lại. Kiểm tra bản ghi đã xóa không xuất hiện lại khi phát lại sự kiện đã xử lý.|debeziumpostgres
DE10|Phiên bản bảng bằng snapshot Iceberg|Nâng cao|DE04|Snapshot ID, metadata table, time travel, schema evolution, kiểm tra dữ liệu qua phiên bản|Apache Iceberg, Spark SQL|Tạo bảng sự kiện mô phỏng, lưu snapshot sau lần nạp đầu và sau lần nạp bổ sung. Thêm cột có thể null rồi truy vấn bản cũ và bản hiện tại.|Đối chiếu số dòng và bản ghi theo khóa ở từng snapshot. Ghi snapshot ID để chạy lại báo cáo và kiểm tra dữ liệu cũ đọc được sau khi đổi schema.|iceberghistory iceberg
`,
  );
  lessons(
    "sys",
    `
SY01|Đo bottleneck CPU, GPU và I/O|Trung cấp|DL02 PY06|Warm-up, wall time, GPU synchronization, transfer, host/device memory|PyTorch Profiler, Nsight hoặc CPU profiler|Đo từng phần đọc dữ liệu, preprocessing, copy và inference của một model nhỏ.|Ghi workload, version, batch size và chứng minh bước chiếm thời gian bằng trace.|cuda nsight mlsys
SY02|Tối ưu graph, compiler và bộ nhớ|Nâng cao|SY01 DL06|torch.compile, operator fusion, graph breaks, static/dynamic shape|PyTorch, ONNX Runtime|So sánh eager với compile ở hai shape. Tách lần chạy đầu khỏi steady state.|Báo speedup, bộ nhớ, warm-up và sai khác đầu ra.|torchcompile onnx
SY03|Quantization và triển khai phần cứng hạn chế|Nâng cao|SY01 OP02|FP16, INT8, PTQ, QAT, calibration, operator support|ONNX Runtime, ExecuTorch|Lượng tử hóa classifier, thử static/dynamic tùy loại model và runtime.|Báo chất lượng, kích thước, latency, bộ nhớ và lý do chọn dữ liệu calibration.|onnxquant executorch
SY04|Serving LLM theo workload|Nâng cao|SY01 LM06 OP02|KV cache, continuous batching, prefill/decode, throughput, p95/p99|vLLM, nhịp tải mô phỏng|So sánh request ngắn, dài và burst. Dùng mô hình nhỏ trên tài nguyên hiện có.|Báo TTFT, time per output token, GPU memory, goodput và chất lượng.|vllmdocs mlperf mlsys
SY05|Edge deployment và benchmark thiết bị|Nâng cao|SY02 SY03|Backend, memory footprint, battery/thermal, fallback, reproducibility|ExecuTorch, ONNX Runtime, CPU hoặc edge device|Export một model nhỏ và chạy trên thiết bị mục tiêu hoặc CPU giới hạn tài nguyên.|Báo latency trong tải dài, tiết kiệm bộ nhớ, chất lượng và khả năng rollback.|executorch mlperf onnxquant
SY06|Lập trình GPU với CUDA và Triton|Nâng cao|SY01|Thread, block, warp, phân cấp bộ nhớ, coalescing, tiling, kernel Triton, đo hiệu năng|CUDA, Triton, PyTorch|Viết kernel cộng vector, softmax và nhân ma trận bằng Triton rồi so với PyTorch.|Báo thông lượng, tỷ lệ băng thông bộ nhớ đạt được và kiểm tra kết quả số học khớp.|triton cuda gpumode
SY07|Tăng tốc giải mã LLM: KV cache, PagedAttention, speculative decoding|Nâng cao|SY04|KV cache, prefix caching, PagedAttention, speculative decoding, lượng tử hóa KV, đánh đổi độ trễ và thông lượng|vLLM, Transformers|Bật lần lượt prefix caching và speculative decoding trên cùng workload và đo từng thay đổi.|Báo TTFT, độ trễ mỗi token, thông lượng và kiểm tra đầu ra không đổi khi dùng speculative decoding.|pagedattn specdec vllmdocs
SY08|TinyML trên vi điều khiển|Nâng cao|SY03|Ngân sách bộ nhớ vài trăm KB, lượng tử hóa int8, keyword spotting, đặc trưng âm thanh nhẹ, tiêu thụ năng lượng|LiteRT for Microcontrollers, Edge Impulse|Huấn luyện mô hình nhận dạng từ khóa nhỏ và triển khai lên vi điều khiển hoặc trình mô phỏng.|Báo độ chính xác, kích thước mô hình, RAM sử dụng và độ trễ trên thiết bị.|litertmicro edgeimpulse
SY09|TensorRT và suy luận trên Jetson|Nâng cao|SY03 CV07|Xây engine từ ONNX, FP16 và INT8 với dữ liệu calibration, dynamic shape, plugin, trtexec và profiling, chế độ năng lượng của Jetson|TensorRT, ONNX Runtime, Jetson|Chuyển một detector sang TensorRT ở FP32, FP16 và INT8, so với ONNX Runtime trên cùng GPU hoặc Jetson.|Báo latency p95, throughput, bộ nhớ, sai lệch đầu ra và mAP sau lượng tử hóa.|tensorrt jetson onnx
SY10|Đọc mô hình roofline cho kernel|Nâng cao|SY06|FLOP/s, arithmetic intensity, byte truyền qua DRAM, trần băng thông và tính toán, nút thắt kernel|CUDA, Triton, NVIDIA Nsight Compute|Profile cộng vector và nhân ma trận trên cùng GPU. Đặt hai kernel lên roofline với cùng quy ước đếm FLOP và cùng cấp bộ nhớ.|Báo FLOP/s, FLOP trên mỗi byte và khoảng cách đến trần tương ứng. Dùng số đo để chọn một thay đổi kernel rồi đo lại.|nsightroofline
`,
  );
  lessons(
    "audio",
    `
AU01|Tín hiệu số và đặc trưng âm thanh|Trung cấp|PY03 MA01|PCM, sample rate, bit depth, clipping, Nyquist, resampling có lọc, STFT, log-mel, MFCC|Torchaudio, NumPy|Tạo sóng sin 10 kHz ở 48 kHz rồi hạ xuống 16 kHz bằng lấy cách mẫu và resampling có lọc. Vẽ thêm log-mel của một clip lời nói với hai độ dài cửa sổ.|Giải thích đỉnh alias ở 6 kHz, kiểm tra thời lượng sau resample và đọc đánh đổi giữa độ phân giải thời gian và tần số.|audiofeat audio
AU02|Tự động nhận dạng giọng nói|Trung cấp|AU01 DL02|wav2vec 2.0 và CTC, Whisper encoder–decoder, Conformer encoder, greedy và beam search, WER và CER|Whisper, Hugging Face, JiWER|Chạy một checkpoint đa ngôn ngữ trên ít nhất hai locale FLEURS. Chấm bản gốc và bản chuẩn hóa Unicode, dấu câu, số và tách từ theo quy tắc đã khai báo. Thêm clip im lặng để kiểm tra chữ sinh thừa.|Báo WER/CER theo locale, quy ước đơn vị và số mẫu. Tách lỗi tên riêng, số và chuyển ngôn ngữ khi có nhãn. Tổng hợp macro và micro riêng cho từng metric.|whisperpaper wav2vec conformer jiwer fleurspaper
AU03|Phân đoạn giọng và diarization|Nâng cao|AU02|VAD, speaker embedding, clustering, hoán vị nhãn người nói, đoạn chồng giọng, RTTM và DER|pyannote.audio, pyannote.metrics|Gắn nhãn ai nói lúc nào trên một đoạn họp có mốc tham chiếu. Ghép transcript theo giao thời gian và đánh dấu vùng có nhiều người nói để nghe lại.|Báo DER và ba thành phần bỏ sót, báo nhầm, nhầm người. Ghi vùng được chấm, dung sai quanh biên và cách xử lý overlap.|pyaudio pyannoteeval amimeetings
AU04|Text-to-speech và đánh giá âm thanh tổng hợp|Nâng cao|AU01 DL02|Chuẩn hóa văn bản, phoneme, thời lượng, nhịp điệu, mô hình acoustic, vocoder và TTS đầu cuối|SpeechT5, VITS, MMS-TTS|Dùng checkpoint tiếng Việt có quyền sử dụng. So cùng một bộ câu có ngày, số tiền, chữ viết tắt và tên riêng với hai cách chuẩn hóa đầu vào.|Chấm nghe mù theo độ tự nhiên và độ dễ hiểu. Báo số người chấm, lỗi phát âm theo nhóm, thời gian tới audio đầu tiên và real-time factor.|speecht5 vits mmsttsvi ttsmos
AU05|Pipeline âm thanh dài và streaming|Nâng cao|AU02 OP02|Cắt đoạn và overlap, mốc thời gian toàn cục, RNN-T, trạng thái luồng, transcript tạm và cuối, endpointing, real-time factor|Whisper, sherpa-onnx, JiWER|So cách chép mặc định của Whisper với cửa sổ có overlap trên cùng tệp dài. Sau đó phát lại âm thanh theo thời gian thực để xem một recognizer streaming cập nhật transcript.|Báo lỗi lặp hoặc mất chữ ở biên, sai số mốc so với nhãn và RTF khi xử lý tệp. Với stream, đo thời gian tới kết quả tạm đầu tiên, độ trễ chốt và số lần sửa kết quả tạm.|practicewhisper rnnt sherpaonnx jiwer
AU06|Voice agent thời gian thực|Nâng cao|AU05 AG01|Pipeline STT–LLM–TTS, speech-to-speech, WebRTC, phát hiện lượt, barge-in, hủy phát và timeout|Pipecat, LiveKit Agents|Dựng agent trả lời trên kho FAQ nhỏ. Chạy cùng kịch bản với hai cách chốt lượt. Thử khoảng dừng giữa câu, tiếng đệm, người dùng ngắt lời và lỗi dịch vụ giả lập.|Báo p50/p95 từ lúc người dùng dừng nói tới audio đầu tiên phát ở client, thời gian dừng phát khi bị ngắt, tỷ lệ ngắt nhầm và tỷ lệ tác vụ thành công.|voicepipeline voiceturns voicetraces moshi
AU07|Phân loại âm thanh và phát hiện sự kiện âm|Trung cấp|AU01 DL04|Phân loại một nhãn, audio tagging đa nhãn, sound event detection theo thời gian, log-mel, PANNs, SpecAugment|PyTorch, Torchaudio|So CNN nhỏ trên log-mel với đầu phân lớp dùng embedding PANNs bằng 5 fold có sẵn của ESC-50. Quan sát điểm khác nhau giữa nhãn cả clip và nhãn onset/offset.|Báo accuracy và macro-F1 theo fold cho ESC-50. Với tập đa nhãn, dùng mAP. Với tập có mốc sự kiện, chấm event F1 và ghi dung sai.|esc50 panns specaugment
AU08|Âm nhạc và truy hồi thông tin âm nhạc|Nâng cao|AU01|Onset, beat, tempo, chroma, hợp âm, gắn thẻ và MIDI|librosa, FMP Notebooks|Chạy beat tracking trên vài bài có chú thích nhịp. So mốc dự đoán với nhãn và nghe lại các bài có nhịp biến đổi.|Báo F-measure với dung sai đã ghi, sai số tempo và các ca nhầm nửa hoặc gấp đôi nhịp.|librosa fmp
AU09|Dữ liệu lời nói và benchmark đa ngôn ngữ|Trung cấp|AU01 ML06|Manifest, quyền sử dụng, split theo người nói hoặc phiên, kiểm soát rò rỉ, thiết bị và miền lời nói|Hugging Face Datasets, Python, JiWER|Giữ split công bố ở từng locale. Thêm một tập hội thoại theo đích sử dụng, có quyền dùng và có nhãn thiết bị, nhiễu, người nói hoặc chuyển ngôn ngữ khi có.|Kiểm tra tệp trùng, giữ bản gốc và bản chuẩn hóa, ghi số clip, tổng giây, độ phủ locale và các nhóm thiếu nhãn hoặc quá ít mẫu.|fleurspaper commonvoiceasr mlcslm musan jiwer
AU10|Fine-tuning ASR cho miền dữ liệu hẹp|Nâng cao|AU02 AU09|Audio/transcript alignment, collator và padding, augmentation, chọn checkpoint theo dev, phân tích chênh lệch theo miền|Hugging Face Transformers, PyTorch, JiWER|Chạy zero-shot rồi fine-tune cùng checkpoint trên phần train. Chọn checkpoint trên dev. So thêm một lần chạy có augmentation nếu đủ tài nguyên.|Giữ nguyên decoding và normalization. Báo WER/CER trên test trong miền và một bộ ngoài miền, thời gian huấn luyện và lỗi mới sau fine-tuning.|whisperfinetune wav2vec specaugment fleursvi
AU11|Khử nhiễu và tách nguồn âm|Nâng cao|AU01 DL04|SNR, nhiễu và tiếng vang, speech enhancement, source separation, masking phổ, SI-SDR|Torchaudio, NumPy, DNS Challenge|Trộn lời nói sạch với nhiễu ở 0, 10 và 20 dB. So tín hiệu trộn với một baseline khử nhiễu bằng mặt nạ phổ. Với tách nguồn, dùng hai nguồn sạch đã biết.|Nghe cặp trước/sau, báo SI-SDR hoặc SI-SDRi khi có tín hiệu sạch tham chiếu. Nếu dùng cho chép lời, đo WER/CER của cùng ASR trước và sau xử lý.|dns musan sisdr
AU12|Embedding và sinh âm thanh theo mô tả|Nâng cao|AU01 DL05|Audio–text embedding, truy hồi và zero-shot, neural audio codec, token rời rạc, điều kiện hóa bằng văn bản hoặc giai điệu|CLAP, EnCodec, AudioCraft|Tạo bộ truy vấn âm thanh có nhãn liên quan và so CLAP với một baseline trên cùng kho. Thử sinh âm thanh môi trường hoặc nhạc từ bộ prompt cố định.|Đo Recall@K cho truy hồi, ghi model và seed cho phần sinh. Chấm nghe độ khớp mô tả và lỗi méo, lặp hoặc đứt đoạn.|clap encodec audiocraft
AU13|Dịch lời nói và tạo phụ đề song ngữ|Nâng cao|AU02 LM11|Dịch audio trực tiếp, pipeline ASR và dịch máy, ghép đoạn, mốc thời gian, chrF, kiểm tra nghĩa|Whisper, Transformers, sacreBLEU|Dịch clip tiếng Việt sang tiếng Anh bằng checkpoint Whisper đa ngôn ngữ hỗ trợ translate. So với pipeline chép tiếng Việt rồi dịch máy và xuất hai bản SRT cùng mốc.|Báo WER cho lời chép gốc, chrF và lỗi nghĩa cho bản dịch. Kiểm tra mốc không chồng lấn và đo sai số thời gian trên các đoạn có nhãn tham chiếu.|whisper sacrebleu
AU14|Gọi API chép lời và tổng hợp giọng nói|Nâng cao|AU02 AU04 LM16|Upload âm thanh, định dạng và thời lượng, API chép lời, API tổng hợp, ghi tệp và xử lý lỗi|Python, OpenAI SDK, FFmpeg|Gửi clip tiếng Việt có bản chép chuẩn để lấy transcript. Dùng API tổng hợp với giọng có sẵn để đọc một câu trả lời mẫu và ghi tệp âm thanh.|Báo WER và thời gian xử lý của phần chép lời. Kiểm tra tệp sinh ra phát được, đọc đúng số và đơn vị, rồi thử ca tệp đầu vào lỗi.|opensttapi openttsapi
`,
  );
  lessons(
    "graph",
    `
GR01|Biểu diễn đồ thị và baseline cấu trúc|Trung cấp|AI01 PY06|Adjacency, degree, components, centrality, random walks|NetworkX, NumPy|Tính đặc trưng đồ thị nhỏ rồi so sánh baseline degree và label propagation.|Chứng minh đặc trưng chỉ dùng cấu trúc được phép thấy ở mỗi split.|cs224w ogb
GR02|Message passing và node classification|Nâng cao|GR01 DL02|GCN, GraphSAGE, neighbor sampling, inductive vs transductive|PyTorch Geometric, OGB|So sánh MLP, GCN hoặc GraphSAGE trên node classification.|Báo test metric, độ nhạy số tầng và cấu hình split/graph context.|sage pyg ogb
GR03|Link prediction và đồ thị động|Nâng cao|GR02|Edge split, negative sampling, temporal graph, leakage, ranking|PyTorch Geometric, OGB|Dự đoán link trên tập dữ liệu chuẩn, so sánh split theo thời gian và ngẫu nhiên.|Báo MRR/Hits@K theo benchmark và kiểm tra cạnh test bị lộ.|ogb cs224w
GR04|Knowledge graph, RDF và truy vấn|Trung cấp|GR01 PY04|Triples, ontology nhỏ, entity resolution, SPARQL, provenance|rdflib, SPARQL|Biểu diễn dữ liệu danh mục công khai dưới dạng triples. Trả lời câu hỏi cần nối hai quan hệ.|Test thực thể trùng tên, giá trị thiếu và đường dẫn bằng chứng.|rdf sparql
GR05|GraphRAG và đánh giá truy hồi nhiều bước|Nâng cao|GR04 RA04|Entity linking, subgraph retrieval, local/global search, citations, index cost|GraphRAG, rdflib, Python|So sánh dense RAG và graph-based retrieval trên cùng câu hỏi đa tài liệu.|Báo metric theo số bước, lỗi entity linking, độ đúng trích dẫn và chi phí index.|graphrag ragmetrics rdf
GR06|Embedding đồ thị tri thức|Nâng cao|GR03 GR04|TransE, RotatE, link prediction trên đồ thị tri thức, negative sampling, MRR và Hits@k có lọc|PyKEEN, PyTorch|Huấn luyện TransE và RotatE trên một bộ đồ thị tri thức chuẩn, so với baseline theo tần suất quan hệ.|Báo MRR và Hits@10 có lọc, phân tích quan hệ đối xứng và quan hệ một–nhiều.|rotate pykeen ogb
GR07|Phân loại toàn đồ thị và pooling|Nâng cao|GR02|Đặc trưng nút và đồ thị, pooling sum và mean, Graph Isomorphism Network, batching, bất biến theo thứ tự nút|PyTorch Geometric, NetworkX|Tạo tập đồ thị tổng hợp có hoặc thiếu một motif. So baseline theo phân bố bậc với GIN dùng sum hoặc mean pooling, giữ nhóm kích thước tương đương giữa hai lớp.|Báo macro-F1 trên đồ thị giữ riêng. Đổi thứ tự nút sau khi chia tập và kiểm tra dự đoán giữ nguyên trong dung sai số học.|ginpaper pyg
`,
  );
  lessons(
    "safety",
    `
SA01|Thiết kế đánh giá theo bối cảnh sử dụng|Trung cấp|ML06 OP05|Intended use, dataset coverage, baseline, failure taxonomy, severity rubric|Python, model cards, NIST AI RMF|Lập ma trận tình huống cho hệ thống AI mẫu và viết bộ tiêu chí chấm theo tác vụ.|Có tập test giữ riêng, cách xử lý trường hợp chưa rõ và người chịu trách nhiệm cho lỗi nghiêm trọng.|nist helm modelcards
SA02|Công bằng và chênh lệch theo nhóm|Nâng cao|SA01 ML06|Group metrics, confidence interval, threshold effects, sample size|Fairlearn, scikit-learn|Đánh giá classifier trên tập dữ liệu công khai có nhóm đã định nghĩa và thử điều chỉnh ngưỡng.|Báo độ bất định, nhóm thiếu mẫu và tác động lên cả quality chung lẫn từng nhóm.|fairlearn calibration nist
SA03|Quyền riêng tư và minimization|Nâng cao|SA01 DL02|Data minimization, retention, differential privacy, epsilon/delta, utility|Opacus, PyTorch, dữ liệu mô phỏng|Train trên dữ liệu công khai hoặc mô phỏng ở hai mức privacy budget. So sánh utility và thời gian.|Ghi rõ giả định, epsilon/delta, tập test và phạm vi bảo vệ của cơ chế.|opacus nist
SA04|Đánh giá LLM, RAG và quy trình review|Nâng cao|SA01 RA04|Rubric, judge agreement, citation faithfulness, abstention, ambiguous hoặc out-of-scope inputs|Ragas, Python, human review|Tạo câu hỏi thiếu bằng chứng, nguồn mâu thuẫn và trường hợp cần chuyển người duyệt trên dữ liệu công khai.|Báo agreement, chất lượng theo nhóm lỗi, false abstention và số ca cần người tiếp nhận.|helm ragmetrics nistaigen
SA05|Quản trị bản phát hành và kiểm soát tool|Nâng cao|SA01 AG06 OP02|Approval gates, least privilege, audit, redaction, release decisions, rollback|NIST AI RMF, MCP, test fixtures|Lập hồ sơ duyệt cho agent giả lập có quyền đọc và nhận điều kiện trước khi ghi. Test phân vai với fixture.|Ghi quyết định release, người xử lý sự cố, giới hạn log và kịch bản thu hồi quyền.|nistplay mcpguide nistaigen
SA06|Nguồn gốc nội dung, watermark và deepfake|Nâng cao|SA01 GE02|Watermark văn bản và ảnh, kiểm định thống kê, C2PA, phát hiện deepfake, giới hạn khi nội dung bị chỉnh sửa|Python, Transformers|Cài watermark cho văn bản sinh bằng danh sách token và đo khả năng phát hiện sau khi diễn đạt lại.|Báo tỷ lệ phát hiện và báo động giả theo độ dài văn bản và mức chỉnh sửa.|watermarkllm c2pa faceforensics
SA07|Alignment: RLHF, Constitutional AI và reward hacking|Nâng cao|LM05 SA01|Mô hình phần thưởng, RLHF, DPO, RLAIF và Constitutional AI, reward hacking, sycophancy, giám sát có thể mở rộng|TRL, Python|Huấn luyện reward model nhỏ từ dữ liệu ưa thích và tìm ví dụ policy khai thác điểm yếu của reward model.|Báo độ đồng thuận của reward model với nhãn giữ riêng và mô tả các kiểu reward hacking tìm được.|instructgpt constitutional dpo concrete
SA08|Mechanistic interpretability|Nâng cao|LM09|Residual stream, attention head, mạch, probing, activation patching, sparse autoencoder, đặc trưng đơn nghĩa|TransformerLens, PyTorch|Tìm head thực hiện sao chép chuỗi (induction head) trong một mô hình nhỏ bằng activation patching.|Chứng minh vai trò của head bằng can thiệp có đối chứng và nêu giới hạn của cách diễn giải.|circuits monosemantic tlens
SA09|Pháp lý và tiêu chuẩn AI|Trung cấp|SA01|Phân loại rủi ro của EU AI Act, nghĩa vụ với mô hình đa dụng, ISO/IEC 42001, NIST AI RMF, bảo vệ dữ liệu cá nhân|EU AI Act, NIST AI RMF|Phân loại rủi ro cho ba ứng dụng AI giả định và lập danh sách nghĩa vụ về tài liệu, giám sát và minh bạch.|Bảng đối chiếu nghĩa vụ với bằng chứng kỹ thuật cần có, ghi rõ phần cần chuyên gia pháp lý xác nhận.|euaiact nist oecdai nistplay
SA10|Eval harness và kiểm thử hồi quy agent|Nâng cao|AG04 SA04|Tác vụ và fixture có phiên bản, nhiều lần chạy, bộ chấm theo luật, kiểm tra trạng thái cuối, đối chiếu trace và ngưỡng phát hành|Inspect AI hoặc pytest, JSONL, OpenTelemetry|Chạy lại cùng bộ tác vụ bằng hai cấu hình. Đặt trước điều kiện đạt và chấm cả ca thiếu bằng chứng, timeout và phục hồi.|Báo số lần chạy, tỷ lệ hoàn thành theo nhóm, token và p95 latency. Dùng trace giải thích ít nhất một lỗi gọi tool và một lỗi chấm điểm.|anagenteval inspecteval otelgenai
SA11|Đánh giá tác vụ có người và AI phối hợp|Nâng cao|SA01|Human baseline, tác vụ đối chứng, cân bằng thứ tự, thời gian xử lý, tỷ lệ làm theo gợi ý sai, cách sửa kết quả|Bảng tính, Python|Thiết kế bài phân loại yêu cầu hỗ trợ giả lập để người tham gia làm một nhóm câu có AI gợi ý và một nhóm tương đương làm thủ công. Đổi thứ tự hai điều kiện giữa người tham gia.|Báo độ đúng, thời gian và tỷ lệ chấp nhận gợi ý sai trong điều kiện có AI. Ghi cỡ mẫu, số gợi ý sai đã thấy và giới hạn của kết quả.|humanaievidence
`,
  );
  lessons(
    "sec",
    `
SE01|Mô hình mối đe dọa cho hệ thống AI|Trung cấp|ML01 LM03|Tài sản cần bảo vệ, bề mặt tấn công dữ liệu–mô hình–prompt–công cụ, kẻ tấn công và mục tiêu, MITRE ATLAS, OWASP|Sơ đồ luồng dữ liệu, MITRE ATLAS|Vẽ luồng dữ liệu cho một chatbot RAG có công cụ. Liệt kê điểm vào, dữ liệu nhạy cảm và tác động nếu bị khai thác.|Bảng mối đe dọa có khả năng xảy ra, mức tác động, biện pháp và cách kiểm thử cho từng mục.|atlas owaspllm nistaml
SE02|Prompt injection, jailbreak và rò rỉ dữ liệu|Nâng cao|SE01 RA03 AG01|Injection trực tiếp và gián tiếp, jailbreak, lộ system prompt, rò rỉ qua công cụ hoặc đường dẫn, xử lý đầu ra thiếu an toàn, tách quyền|Python, garak|Dựng một trợ lý RAG đọc tài liệu có chứa chỉ dẫn độc hại. Thử tấn công, rồi thêm tách quyền, lọc đầu ra và phê duyệt thao tác ghi.|Báo tỷ lệ tấn công thành công trước và sau biện pháp, kèm các trường hợp vẫn vượt qua được.|owaspllm injectpaper garak mcpguide
SE03|Adversarial examples và độ bền mô hình|Nâng cao|DL04 MA03|Tấn công né tránh, FGSM, PGD, chuẩn nhiễu L∞ và L2, adversarial training, đánh giá độ bền đúng cách|PyTorch, Adversarial Robustness Toolbox|Tấn công classifier ảnh bằng FGSM và PGD ở nhiều mức nhiễu. Huấn luyện lại bằng adversarial training.|Báo accuracy sạch và accuracy dưới tấn công theo mức nhiễu, kiểm tra không có gradient masking.|fgsm madry art
SE04|Đầu độc dữ liệu, backdoor và tấn công quyền riêng tư|Nâng cao|SE01 DL02|Data poisoning, backdoor trigger, membership inference, model inversion, model extraction, biện pháp giảm thiểu|PyTorch, Adversarial Robustness Toolbox|Cấy backdoor vào một phần nhỏ dữ liệu huấn luyện và đo tác động. Chạy membership inference trên mô hình overfit và mô hình có regularization.|Báo tỷ lệ kích hoạt backdoor, độ chính xác trên dữ liệu sạch và AUC của membership inference theo từng cấu hình.|badnets membership art nistaml
SE05|Red teaming và kiểm thử bảo mật mô hình|Nâng cao|SE02|Kế hoạch red team, thư viện tấn công, quét tự động, phân loại mức nghiêm trọng, kiểm thử hồi quy, công bố có trách nhiệm|garak, PyRIT, pytest|Lập kế hoạch red team cho một ứng dụng LLM mẫu. Chạy quét tự động và bổ sung tấn công thủ công theo kịch bản.|Có danh sách lỗ hổng theo mức nghiêm trọng, cách tái hiện và bộ test hồi quy chạy được trong CI.|garak pyrit atlas
SE06|Chuỗi cung ứng mô hình và vận hành an toàn|Nâng cao|SE01 OP02|Rủi ro của pickle, safetensors, ghim phụ thuộc, nguồn gốc và chữ ký artifact, bí mật trong notebook, sandbox khi thực thi công cụ|safetensors, pip-audit, Docker|Kiểm tra một repo mô hình: định dạng trọng số, phụ thuộc, khóa bí mật và quyền container. Chuyển trọng số sang safetensors.|Báo các rủi ro tìm thấy, bản vá và bằng chứng mô hình nạp được mà không thực thi mã tùy ý.|safetensors slsa owaspml
SE07|Diễn tập ứng phó sự cố hệ thống AI|Nâng cao|SE01 OP02|Phân loại cảnh báo, phân vai, cô lập, thu hồi quyền, nhật ký đã che dữ liệu, phục hồi, theo dõi cải tiến|Runbook, nhật ký giả lập, bảng thời gian|Dùng bộ cảnh báo và nhật ký giả lập đã chuẩn bị về một khóa dịch vụ bị lộ. Phân vai điều phối, diễn tập thu hồi khóa và kiểm tra trạng thái dịch vụ sau phục hồi trên hệ thống mô phỏng.|Ghi mốc phát hiện, cô lập và phục hồi. Xác nhận quyền cũ đã bị thu hồi trong mô phỏng và ghi hành động cải tiến kèm người phụ trách.|nistincident
`,
  );
  lessons(
    "sci",
    `
SC01|Thiết kế thí nghiệm và tối ưu Bayes|Nâng cao|ML16|Mô hình thay thế, acquisition function, cân bằng khám phá và khai thác, tối ưu nhiều mục tiêu, thí nghiệm có nhiễu|BoTorch, GPyTorch|Tối ưu một hàm mô phỏng đắt như quy trình phản ứng giả lập bằng tối ưu Bayes và so với tìm kiếm ngẫu nhiên.|Báo giá trị tốt nhất theo số lần đánh giá trên nhiều seed và giải thích lựa chọn acquisition function.|botorch gpml
SC02|Physics-informed neural networks và neural operator|Nâng cao|DL03 MA05|Phần dư PDE, điều kiện biên, bài toán ngược, Fourier Neural Operator, neural ODE, tổng quát hóa theo độ phân giải|DeepXDE, PyTorch|Giải phương trình nhiệt một chiều bằng PINN và so với nghiệm sai phân hữu hạn. Thử bài toán ngược ước lượng hệ số.|Báo sai số so với nghiệm tham chiếu và ảnh hưởng của trọng số loss điều kiện biên.|pinn fno deepxde
SC03|Học sâu cho phân tử và vật liệu|Nâng cao|GR02|SMILES, đồ thị phân tử, fingerprint, GNN dự đoán tính chất, scaffold split, đánh giá ngoài miền|RDKit, PyTorch Geometric|Dự đoán một tính chất phân tử bằng fingerprint với random forest và bằng GNN. So split ngẫu nhiên với scaffold split.|Báo metric theo hai cách chia, giải thích vì sao scaffold split khó hơn và nêu ví dụ phân tử dự đoán sai.|dmol rdkit tdc
SC04|Protein và mô hình ngôn ngữ sinh học|Nâng cao|SC03 DL05|Chuỗi amino acid, MSA, dự đoán cấu trúc, pLDDT và PAE, protein language model, embedding chuỗi|ESM, AlphaFold, Biopython|Lấy embedding ESM cho một tập protein công khai và huấn luyện bộ phân loại chức năng đơn giản. Đọc một dự đoán cấu trúc kèm chỉ số tin cậy.|Báo metric so với baseline dựa trên thành phần amino acid, kiểm tra trùng lặp chuỗi giữa train và test.|esm alphafold dmol
SC05|Dự báo thời tiết và khí hậu bằng ML|Nâng cao|AP01 DL02|Dữ liệu tái phân tích, lưới kinh vĩ độ, baseline persistence và climatology, RMSE có trọng số vĩ độ, ACC, mô hình GNN|xarray, WeatherBench 2|Dự báo nhiệt độ một vùng từ dữ liệu lưới công khai. So mô hình đơn giản với persistence và climatology.|Báo RMSE có trọng số vĩ độ theo hạn dự báo và chỉ ra nguồn rò rỉ thời gian nếu có.|wb2 graphcast xarray
SC06|Đánh giá dự báo thời tiết xác suất|Nâng cao|SC05|Dự báo tổ hợp, climatology theo mùa, CRPS, độ bao phủ khoảng dự báo, độ rộng khoảng và hạn dự báo|xarray, NumPy, WeatherBench 2|Lấy dự báo nhiệt độ tổ hợp và quan trắc công khai cho một vùng nhỏ. So với phân bố khí hậu theo mùa ước lượng từ các năm trước trên cùng thời điểm hiệu lực.|Báo CRPS, độ bao phủ và độ rộng khoảng dự báo theo hạn. Cố định thời gian giữ riêng, đơn vị và trọng số không gian trước khi chấm.|wbcrps wb2
`,
  );
  lessons(
    "domain",
    `
DM01|AI trong y tế: ảnh y khoa và dữ liệu lâm sàng|Nâng cao|CV04 ML09|DICOM và NIfTI, chia theo bệnh nhân, nhãn nhiễu, calibration, đánh giá theo nhóm, quy định thiết bị y tế dạng phần mềm, bảo mật dữ liệu|MONAI, PyTorch|Phân vùng một cấu trúc trên bộ ảnh y khoa công khai. Chia theo bệnh nhân và đánh giá theo nguồn thiết bị.|Báo Dice theo nhóm, các ca thất bại và giới hạn sử dụng, không dùng dữ liệu bệnh nhân thật khi chưa được phép.|monai mlhealth calibration
DM02|AI trong tài chính: gian lận và rủi ro tín dụng|Nâng cao|ML04 ML09|Mất cân bằng lớp, metric theo chi phí, chia theo thời gian, concept drift, giải thích quyết định, công bằng trong cho vay|scikit-learn, XGBoost, SHAP|Dùng dữ liệu giao dịch mô phỏng để phát hiện gian lận. Chọn ngưỡng theo chi phí bỏ sót và cảnh báo nhầm.|Báo precision@k, chi phí kỳ vọng theo ngưỡng, hiệu năng theo tháng và giải thích cho từng cảnh báo.|fraudbook shap fairlearn
DM03|Tìm kiếm và cá nhân hóa trong thương mại điện tử|Nâng cao|RA06 AP02|Hiểu truy vấn, learning to rank, đặc trưng sản phẩm, phản hồi ngầm, thiên lệch vị trí, A/B test cho xếp hạng|XGBoost, Pyserini|Huấn luyện LambdaMART trên dữ liệu truy vấn–sản phẩm công khai và so với BM25.|Báo nDCG@10 theo nhóm truy vấn, phân tích thiên lệch vị trí và kế hoạch A/B test.|ltr irbook tfr
DM04|Viễn thám và AI không gian địa lý|Nâng cao|CV04|Ảnh đa phổ, hệ tọa độ, tile, chia theo vùng không gian, tự tương quan không gian, phân vùng ảnh vệ tinh|TorchGeo, Rasterio|Phân vùng lớp phủ mặt đất trên ảnh vệ tinh công khai. So cách chia ngẫu nhiên theo tile với chia theo khu vực.|Báo mIoU theo hai cách chia và giải thích chênh lệch do rò rỉ không gian.|torchgeo rasterio
DM05|Bảo trì dự đoán và AI trong sản xuất|Trung cấp|AP05|Dữ liệu cảm biến, thời gian sống còn lại, survival analysis, dữ liệu bị kiểm duyệt, chi phí cảnh báo|lifelines, pandas, scikit-learn|Dự đoán thời điểm hỏng từ dữ liệu cảm biến mô phỏng. So Kaplan–Meier, mô hình Cox và mô hình hồi quy.|Báo concordance index, độ trễ cảnh báo và chi phí theo ngưỡng bảo trì.|lifelines forecast
DM06|Văn bản hành chính và pháp lý tiếng Việt|Nâng cao|RA04 LM07|Cấu trúc văn bản pháp luật, tách điều khoản, hiệu lực và sửa đổi, trích dẫn điều luật, từ chối khi thiếu căn cứ|Underthesea, PhoBERT, LlamaIndex|Xây hỏi đáp trên một bộ văn bản công khai. Lập chỉ mục theo điều, khoản và ngày hiệu lực.|Mỗi câu trả lời dẫn đúng điều khoản, xử lý được văn bản đã hết hiệu lực và báo tỷ lệ từ chối đúng.|underthesea phobert ragmetrics
DM07|Dự báo phụ tải điện ngày tới|Trung cấp|AP01|Phụ tải theo giờ, múi giờ và giờ mùa hè, seasonal naïve, đặc trưng lịch, giờ đỉnh và công suất đỉnh|pandas, statsmodels, EIA-930|Chọn một vùng cân bằng điện trong EIA-930. So dự báo 24 giờ tới với baseline cùng giờ tuần trước bằng backtest theo thời điểm phát hành.|Báo MAE theo giờ, sai số công suất đỉnh và sai số giờ đỉnh theo ngày. Kiểm tra riêng dữ liệu ở ngày đổi giờ mùa hè nếu vùng có áp dụng.|eiaload
`,
  );

  const projects = [
    [
      "P01",
      "Dự báo rời bỏ khách hàng",
      "ml",
      "ML06 OP01",
      "Dữ liệu bảng công khai có nhãn churn.",
      "Logistic baseline, gradient boosting, pipeline và model card.",
      "PR-AUC, calibration, metric theo nhóm, không rò dữ liệu.",
      "isl sklearn",
      "practicepr",
    ],
    [
      "P02",
      "Image classifier với PyTorch",
      "dl",
      "DL03 DL04",
      "Bộ ảnh có giấy phép và split theo nguồn.",
      "Notebook EDA, script train, checkpoint và demo dự đoán.",
      "Macro-F1, 3 seed, confusion matrix và ví dụ lỗi.",
      "torchbasics fastbook practiceseed",
      "practicetransfer",
    ],
    [
      "P03",
      "Đếm sản phẩm trong video",
      "cv",
      "CV03 CV05",
      "Video vật thể công khai hoặc video tự quay không chứa người.",
      "Detector, tracker, bộ đếm và video demo có nhãn.",
      "AP, sai số đếm, FPS và ID switches.",
      "coco ultra svision",
    ],
    [
      "P04",
      "Robot kho tự hành trong mô phỏng",
      "robot",
      "RB04",
      "Gazebo với 2 bố cục kho mô phỏng.",
      "ROS 2 launch, map, Nav2 config, rosbag và video 10 nhiệm vụ.",
      "Tỷ lệ đến đích, sai số vị trí, thời gian và va chạm mô phỏng.",
      "ros nav2 pyrobot",
      "labekfdocs",
    ],
    [
      "P05",
      "Tay máy phân loại vật trong mô phỏng",
      "robot",
      "RB05 RB06",
      "RGB-D mô phỏng, vật thể có pose thật trong simulator.",
      "Vision node, TF, MoveIt planning scene và demo pick-and-place.",
      "Sai số pose, tỷ lệ gắp thành công và lỗi theo vị trí.",
      "robovision moveit manip",
      "labroboread",
    ],
    [
      "P06",
      "Trợ lý tra cứu tài liệu tiếng Việt",
      "rag",
      "RA04",
      "Tài liệu công khai và 50 câu hỏi có đáp án hoặc ngoài phạm vi.",
      "BM25, dense, reranker, API trả trích dẫn và báo cáo đánh giá.",
      "Recall@k, nDCG@10, citation precision, p95 latency và chi phí.",
      "rerank aivietnam ragas",
      "labsimplerag labrerank gallerypdf",
    ],
    [
      "P07",
      "Tinh chỉnh model ngôn ngữ nhỏ",
      "llm",
      "LM04 LM06",
      "Tập instruction công khai, tập test giữ riêng và model phù hợp máy.",
      "Adapter LoRA, prompt baseline, script chạy lại và model card.",
      "Chất lượng theo rubric, peak VRAM, latency, trường hợp suy giảm.",
      "peft unslothnb lm_eval practicemodelcard",
      "practicelora rasbtinstruct",
    ],
    [
      "P08",
      "Agent xử lý yêu cầu nội bộ giả lập",
      "agents",
      "AG02 AG04",
      "API và danh mục ticket giả lập.",
      "Workflow có trạng thái, MCP tra cứu, ticket nháp và trace.",
      "Task success, tính đúng tool/schema, p95 và retry idempotent.",
      "anagents mcp langgraph openfunctionapi",
      "labagenttool",
    ],
    [
      "P09",
      "Tìm ảnh bằng văn bản",
      "gen",
      "GE03",
      "Ảnh có giấy phép kèm mô tả và query gán nhãn.",
      "CLIP embedding, index và giao diện tìm kiếm.",
      "Recall@k, latency và lỗi query tiếng Việt.",
      "clip hftransform",
    ],
    [
      "P10",
      "Policy cho robot trong Gymnasium",
      "rl",
      "RL03",
      "Môi trường Gymnasium với seed giữ riêng cho đánh giá.",
      "Random baseline, PPO hoặc DQN, learning curves và cấu hình.",
      "Mean return, variance giữa seed và sample efficiency.",
      "gym sb3 cs285",
    ],
    [
      "P11",
      "Dự báo nhu cầu theo tuần",
      "applied",
      "AP01",
      "Chuỗi nhu cầu theo thời gian từ dữ liệu công khai.",
      "Seasonal naïve, một model ML, rolling backtest và dự báo khoảng.",
      "MASE, coverage, lỗi theo mùa và theo nhóm sản phẩm.",
      "forecast sklearn practiceforecastmetric",
      "practiceforecast",
    ],
    [
      "P12",
      "Model API có vận hành và rollback",
      "ops",
      "OP03 OP05",
      "Một model đã huấn luyện và dữ liệu test công khai.",
      "Container, CI, nhật ký, dashboard, model card và kịch bản rollback.",
      "p95, error rate, drift giả lập và thời gian rollback.",
      "madewithml mlflow otel",
      "labmadetrain labfastapitest practiceapi",
    ],
    [
      "P13",
      "Tái lập một kết quả trong paper",
      "research",
      "RE02",
      "Paper có mã hoặc đủ chi tiết và dữ liệu có quyền sử dụng.",
      "Repo tái lập, baseline, ablation và báo cáo giới hạn.",
      "Sai khác với kết quả gốc, độ ổn định theo seed và khả năng tái chạy.",
      "neurips uwaterloo",
    ],
    [
      "P14",
      "Pipeline feature theo thời điểm",
      "data",
      "DE03 DE05",
      "Dữ liệu sự kiện công khai hoặc mô phỏng có timestamp và nhãn đến muộn.",
      "Bộ biến đổi incremental, feature point-in-time, backfill và test dữ liệu.",
      "Không dùng dữ liệu tương lai, so khớp với full rebuild và báo freshness.",
      "feast dbtinc airbest",
    ],
    [
      "P15",
      "Benchmark một model trên CPU giới hạn",
      "sys",
      "SY05",
      "Classifier nhỏ và tập validation có giấy phép.",
      "Hai bản runtime, cấu hình lượng tử hóa, benchmark và hướng dẫn quay về model gốc.",
      "Macro-F1, p95, peak memory, size và sai khác đầu ra.",
      "onnxquant executorch mlperf",
      "practiceonnxprofile",
    ],
    [
      "P16",
      "Chép lời và tách người nói",
      "audio",
      "AU03 AU05",
      "Dùng tập con của ít nhất hai locale FLEURS có lời chép chuẩn và một đoạn hội thoại có nhãn người nói, mốc thời gian và vùng chồng giọng, chẳng hạn AMI.",
      "Pipeline xuất transcript JSON có mốc thời gian, phụ đề SRT và nhãn người nói. Lưu kèm manifest, cấu hình ASR và bảng lỗi có mốc để nghe lại.",
      "WER/CER theo locale và điều kiện ghi, DER kèm cấu hình chấm, sai số mốc và tỉ số thời gian xử lý trên thời lượng audio (RTF). Mở rộng sang cpWER hoặc tcpWER nếu đủ nhãn.",
      "whisperpaper pyaudio pyannoteeval jiwer meeteval",
      "practicewhisper fleurspaper amimeetings musan",
    ],
    [
      "P17",
      "Tra cứu câu hỏi nhiều bước qua knowledge graph",
      "graph",
      "GR05",
      "Tài liệu công khai có thực thể và quan hệ có thể kiểm chứng.",
      "RDF, dense baseline, graph retrieval và bộ câu hỏi gán nhãn.",
      "Tỷ lệ đúng theo số bước, citation precision, chi phí index và latency.",
      "rdf sparql graphrag",
    ],
    [
      "P18",
      "Hồ sơ đánh giá phát hành cho ứng dụng AI",
      "safety",
      "SA02 SA04",
      "Một ứng dụng AI dựa trên dữ liệu công khai hoặc mô phỏng.",
      "Test set giữ riêng, đánh giá theo nhóm, rubric người chấm và quyết định phát hành có lý do.",
      "Độ đồng thuận, lỗi nghiêm trọng, uncertainty theo lát cắt và trách nhiệm xử lý.",
      "helm fairlearn nistplay",
    ],
    [
      "P19",
      "Second Brain có trích dẫn và cập nhật ghi chú",
      "rag",
      "RA05 RA07",
      "Ghi chú Markdown giả lập hoặc tài liệu công khai có quyền sử dụng, nhiều phiên bản và khoảng 30 câu hỏi gán nhãn.",
      "CLI lập chỉ mục, hybrid retrieval, câu trả lời trích đoạn gốc, bộ kiểm thử thêm/sửa/xóa và báo cáo ablation.",
      "Recall@k, độ đúng trích dẫn, tỷ lệ từ chối sai và độ trễ, cùng kiểm tra tài liệu đã xóa không còn được truy hồi.",
      "secondbrain ragtech contextretrieval ragmetrics practiceeval",
      "labsimplerag labcontext genpdfcode ragsplitcode",
    ],
    [
      "P20",
      "Đánh giá bảo mật trợ lý RAG có công cụ",
      "sec",
      "SE02 SE05",
      "Ứng dụng RAG mẫu tự dựng, tài liệu công khai và bộ kịch bản tấn công tự viết.",
      "Mô hình mối đe dọa, kết quả quét tự động, tấn công thủ công, bản vá và bộ test hồi quy.",
      "Tỷ lệ tấn công thành công trước và sau biện pháp, mức nghiêm trọng và số trường hợp còn vượt qua.",
      "owaspllm garak injectpaper",
    ],
    [
      "P21",
      "Dự đoán tính chất phân tử theo scaffold split",
      "sci",
      "SC03",
      "Bộ dữ liệu phân tử công khai có nhãn tính chất, ví dụ từ Therapeutics Data Commons.",
      "Baseline fingerprint, mô hình GNN, hai cách chia dữ liệu và phân tích lỗi theo scaffold.",
      "Metric theo split ngẫu nhiên và scaffold split, độ biến thiên qua seed và ví dụ ngoài miền.",
      "dmol rdkit tdc",
    ],
    [
      "P22",
      "Phát hiện gian lận giao dịch theo chi phí",
      "domain",
      "DM02",
      "Dữ liệu giao dịch mô phỏng có nhãn gian lận và mốc thời gian.",
      "Pipeline chia theo thời gian, mô hình, chọn ngưỡng theo chi phí, giải thích cảnh báo và model card.",
      "Precision@k, chi phí kỳ vọng, hiệu năng theo tháng và độ ổn định của giải thích.",
      "fraudbook shap",
    ],
    [
      "P23",
      "Bản đồ ứng dụng AI quanh bạn",
      "intro",
      "IN02 IN04",
      "Năm sản phẩm hoặc dịch vụ có dùng AI mà bạn quan sát được công khai.",
      "Phiếu phân tích từng sản phẩm: bài toán, dữ liệu, kiểu học, metric, rủi ro và người bị ảnh hưởng.",
      "Phân loại đúng kiểu bài toán, chọn metric hợp lý và nêu ít nhất một rủi ro kèm cách kiểm chứng.",
      "elementsai mlcrash oecdai",
    ],
    [
      "P24",
      "Agent duyệt web trong sandbox",
      "agents",
      "AG08",
      "Web app tự host với tài khoản thử nghiệm và bộ tác vụ có tiêu chí hoàn thành.",
      "Agent, trace từng bước, cơ chế xác nhận thao tác ghi và báo cáo đánh giá.",
      "Tỷ lệ hoàn thành, số bước trung bình, lỗi chọn phần tử và số thao tác bị chặn đúng.",
      "webarena playwright osworld",
    ],
    [
      "P25",
      "Perception cho robot tự hành: hiệu chuẩn, hợp nhất và tăng tốc",
      "robot",
      "RB14 CV16 RB15",
      "Rosbag hoặc bộ dữ liệu công khai có camera, LiDAR, IMU và radar, hoặc cảnh mô phỏng trong Isaac Sim.",
      "Báo cáo hiệu chuẩn, node phát hiện và theo dõi vật thể 3D trong ROS 2, engine TensorRT và ngân sách độ trễ.",
      "Reprojection error, mAP và NDS, chỉ số theo dõi, độ trễ p95 toàn đường ống và FPS trên thiết bị đích.",
      "nuscenes isaacros openpcdet",
      "labroboread",
    ],
    [
      "P26",
      "Dự báo giá bí ngô với hồi quy tuyến tính",
      "ml",
      "ML02 ML04",
      "US-pumpkins.csv của bài Microsoft. Giữ mốc thời gian test riêng và chỉ so giá theo cùng đơn vị đóng gói.",
      "Notebook làm sạch, median theo train làm baseline, mô hình tuyến tính và bảng lỗi theo thành phố hoặc loại đóng gói.",
      "MAE theo giai đoạn và nhóm. Kiểm tra biến tổng hợp chỉ được tính từ train.",
      "labcvsplit sklearn",
      "labpumpkin labpumpkindata",
    ],
    [
      "P27",
      "Huấn luyện GPT mini từ tệp văn bản",
      "llm",
      "LM02 DL02",
      "The Verdict hoặc corpus nhỏ có quyền sử dụng. Chia văn bản trước khi tạo các cửa sổ token để tránh chồng train và validation.",
      "Tokenizer, DataLoader, decoder nhỏ, tập lệnh train/tiếp tục từ checkpoint và vài mẫu sinh văn bản.",
      "Validation loss hoặc perplexity, số tham số, token/giây và kết quả khi tải checkpoint.",
      "buildllm cs336",
      "rasbtbatch rasbtgpt labgpttrain practicegptcode labgpttext",
    ],
    [
      "P28",
      "Định vị EKF cho robot mô phỏng",
      "robot",
      "RB08",
      "Mô phỏng PythonRobotics có ground truth, odometry và phép đo vị trí có nhiễu. Đặt một đoạn mất phép đo định vị.",
      "Phiên bản đối chứng dead reckoning và EKF, đồ thị quỹ đạo, sai số theo thời gian và log tham số nhiễu.",
      "RMSE vị trí qua nhiều seed, sai số trong đoạn mất đo và độ nhạy với giả định nhiễu.",
      "pyrobot navsetup",
      "labekfcode labekfdocs",
    ],
    [
      "P29",
      "OCR hóa đơn giả lập thành JSON kiểm chứng được",
      "cv",
      "CV17",
      "Ảnh hóa đơn giả lập có nhiều bố cục, ánh sáng và trường bị thiếu. Dùng schema CORD làm gợi ý gán nhãn.",
      "Baseline OCR cộng rule, extractor xuất JSON đúng schema, vùng hoặc đoạn bằng chứng và bộ test có bố cục mới.",
      "Exact match theo trường, field-level F1, tỷ lệ điền sai trường trống, p95 latency và ví dụ lỗi.",
      "layoutlm practicestrict",
      "labreceipt labcord labpaddleocr",
    ],
    [
      "P30",
      "Benchmark hybrid search và reranking",
      "rag",
      "RA02 RA04",
      "Một split BEIR có qrels, ví dụ SciFact. Cố định corpus, truy vấn, giới hạn ứng viên và cách ánh xạ kết quả về document ID.",
      "Bốn cấu hình BM25, dense, hybrid, hybrid cộng reranking. Lưu bảng xếp hạng theo truy vấn và thời gian từng tầng.",
      "Recall@K trước reranking, nDCG@10, p95 latency, chi phí và ví dụ truy vấn bị xếp hạng xấu đi.",
      "rerank beir practicecross",
      "labsimplerag labrerank labirqrels labsberteval",
    ],
    [
      "P31",
      "Trợ lý tra cứu danh mục qua tool chỉ đọc",
      "agents",
      "AG02 AG04 PY04",
      "Danh mục sản phẩm và đơn hàng giả lập ở Parquet hoặc DuckDB. Tạo câu hỏi thường gặp có đáp án xác định.",
      "Ba truy vấn chỉ đọc do ứng dụng định nghĩa, schema tham số, bộ router cố định làm baseline và bản có LLM chọn tool.",
      "Tỷ lệ chọn đúng tool, đáp án đúng, suy giảm khi thiếu dữ liệu, p95 latency và số lượt gọi.",
      "msagents duckdb fastmcp",
      "labagenttool labduckparquet gentoolcode",
    ],
    [
      "P32",
      "Gợi ý phim hai tầng với MovieLens",
      "applied",
      "AP11",
      "MovieLens 100K có timestamp. Chia theo mốc thời gian và xác định item nào khả dụng khi dự đoán.",
      "Baseline popularity, two-tower retrieval, reranker trên cùng ứng viên và bảng lỗi theo nhóm mới/đã thấy.",
      "Recall@K, nDCG@K, catalog coverage và chất lượng cold-start.",
      "tfr vinijarecs practicerecleak",
      "labmovielens labtfrretrieve labtfrrank gallerymovie",
    ],
    [
      "P33",
      "Benchmark attention eager và SDPA",
      "sys",
      "SY01 DL05 DL06",
      "Tensor ngẫu nhiên cùng seed, shape, dtype và mask. Dùng backend math trên CPU hoặc backend phù hợp phần cứng GPU đang có.",
      "Script có warm-up, lưới kích thước chuỗi, kiểm tra output và bảng benchmark theo từng backend.",
      "Sai khác số, p50/p95 latency và bộ nhớ đỉnh nếu đo được. Ghi phiên bản runtime và backend thực sự chạy.",
      "torch flash practicesdpa",
      "labsdpa labtorchbench",
    ],
    [
      "P34",
      "Khi nào thử lại giúp LLM trả lời chính xác hơn",
      "research",
      "RE07",
      "Câu hỏi đếm, tổng hợp và lọc trên bảng giả lập có đáp án tính trước. Tách bộ phát triển và bộ test.",
      "Ba chế độ một lượt gọi, thử lại theo điều kiện và thử lại kèm bộ kiểm tra kết quả. Giữ cùng model và giới hạn gọi.",
      "Exact match theo độ khó, số lượt gọi, token, p95 latency và các ca thử lại vẫn sai.",
      "helm neurips",
      "labthinking labtorchbench",
    ],
    [
      "P35",
      "Sinh câu hỏi ôn tập có dẫn chứng từ tài liệu",
      "gen",
      "RA03 LM03",
      "Dùng vài đoạn ghi chú hoặc giáo trình công khai có quyền sử dụng và giữ riêng một số chủ đề để kiểm tra.",
      "Ứng dụng xuất câu hỏi, lựa chọn, đáp án và ID đoạn dẫn chứng theo schema. Kèm bảng kiểm tra thủ công trên cùng tập tài liệu.",
      "Tỷ lệ hợp lệ theo schema, câu có đúng một đáp án, độ đúng dẫn chứng, tỷ lệ trùng câu và lỗi theo chủ đề.",
      "genexperiments practiceeval",
      "genquizcode",
    ],
    [
      "P36",
      "Dự báo giá kim cương từ đặc trưng bảng",
      "ml",
      "ML02 ML04",
      "Dữ liệu diamonds có nhãn giá và đặc trưng như carat, cut, color và clarity. Dùng cùng dữ liệu và split khi so mô hình.",
      "Pipeline mã hóa biến phân loại, median baseline, hồi quy tuyến tính hoặc cây và script inference cho một dòng dữ liệu.",
      "MAE trên test theo nhóm carat hoặc cut, tỷ lệ hàng thiếu dữ liệu và khả năng tái chạy với cùng split.",
      "projectgallery labcvsplit",
      "gallerydiamond diamondsdata",
    ],
    [
      "P37",
      "Agent harness cho trợ lý đối chiếu tài liệu",
      "agents",
      "AG10 AG11 SA10",
      "Hai bộ hướng dẫn giả lập có ID và phiên bản. Tạo câu hỏi đối chiếu, câu có dữ kiện mâu thuẫn và câu không có đủ bằng chứng. Chuẩn bị đáp án và đoạn dẫn chứng gốc.",
      "Một bản gọi model trực tiếp, một harness có công cụ chỉ đọc, checkpoint và log, kèm eval harness chạy trên cùng bộ tác vụ.",
      "Đo độ đúng câu trả lời và dẫn chứng, số lần gọi, token và p95 latency. Kiểm thử timeout giả lập, dừng khi hết ngân sách và phục hồi từ checkpoint.",
      "openharness anlongharness ancontext anagenteval inspecteval",
    ],
    [
      "P38",
      "Voice agent tiếng Việt cho kho FAQ",
      "audio",
      "AU04 AU06",
      "Soạn FAQ có đáp án cố định và bộ câu nói thử cho các trường hợp bình thường, thiếu dữ kiện, có nhiễu, dừng giữa câu và ngắt lời. Dùng giọng tự thu hoặc được đồng thuận.",
      "Demo STT–LLM–TTS kèm script phát lại bộ thử, log mốc thời gian, cấu hình chốt lượt và ví dụ xử lý ngắt lời.",
      "Tỷ lệ trả lời đúng, tỷ lệ chốt sớm và ngắt nhầm, p50/p95 từ lúc người dùng dừng nói tới lúc audio phát ở client và thời gian dừng phát khi bị ngắt.",
      "voiceturns voicetraces mmsttsvi opensttapi openttsapi",
      "voicepipeline livekitagents",
    ],
  ].map(([id, name, track, prereq, data, deliver, evals, refs, examples = ""]) => ({
    id,
    name,
    track,
    prereq: prereq.split(" "),
    data,
    deliver,
    evals,
    refs: refs.split(" "),
    examples: examples ? examples.split(" ") : [],
  }));

  const paths = [
    {
      id: "core",
      name: "Nền tảng chung",
      icon: "layers",
      about:
        "Năm chặng theo thứ tự tiên quyết: nhập môn AI, Python và toán, Machine Learning trên dữ liệu bảng, Deep Learning với PyTorch, rồi đóng gói và đo chất lượng.",
      goals: ["IN02", "PY04", "ML06", "DL05", "OP05"],
      project: "P12",
    },
    {
      id: "mleng",
      name: "ML Engineer",
      icon: "rocket",
      about:
        "Xây mô hình có baseline, theo dõi thí nghiệm, đóng gói API và mô phỏng sự cố trước dự án cuối.",
      goals: ["AP01", "AP02", "OP06", "RE02"],
      project: "P12",
    },
    {
      id: "llmeng",
      name: "LLM & AI Engineer",
      icon: "chat",
      about:
        "Học NLP và Transformer, tạo RAG có đánh giá, sau đó triển khai workflow, MCP và serving.",
      goals: ["LM03", "RA04", "AG02", "AG04", "OP04"],
      project: "P06",
    },
    {
      id: "vision",
      name: "Computer Vision",
      icon: "camera",
      about:
        "Đi từ ảnh tĩnh đến detection, video và hình học 3D. Sau đó đo latency trên thiết bị mục tiêu.",
      goals: ["CV03", "CV04", "CV06", "CV07"],
      project: "P03",
    },
    {
      id: "speech",
      name: "Speech & Audio AI Engineer",
      icon: "wave",
      about:
        "Học tín hiệu và dữ liệu lời nói, rồi xây hệ thống ASR có mốc thời gian và nhãn người nói. Học tiếp tổng hợp giọng và xử lý lượt nói để làm voice agent tiếng Việt.",
      goals: ["AU01", "AU09", "AU02", "AU03", "AU05", "AU04", "AU06"],
      project: "P16",
    },
    {
      id: "robotics",
      name: "Robotics Engineer",
      icon: "robot",
      about:
        "Học động học và điều khiển trước. Tích hợp ROS 2, navigation, perception rồi chọn manipulation hoặc robot learning.",
      goals: ["RB03", "RB04", "RB05", "RB06"],
      project: "P05",
    },
    {
      id: "perception",
      name: "Robotics Perception Engineer",
      icon: "camera",
      about:
        "Hiệu chuẩn và hợp nhất camera, LiDAR, IMU, radar; nhận thức 2D và 3D; tăng tốc suy luận bằng TensorRT và Isaac ROS trên ROS 2; dùng LLM và VLM làm bộ não robot.",
      goals: ["RB13", "RB14", "CV16", "RB15", "RB16", "RB17"],
      project: "P25",
    },
    {
      id: "research",
      name: "AI Research",
      icon: "microscope",
      about:
        "Đào sâu toán, tái lập một bài báo theo hướng quan tâm rồi báo cáo kết quả, giả định và giới hạn.",
      goals: ["MA04", "AI04", "DL06", "RE02"],
      project: "P13",
    },
    {
      id: "dataeng",
      name: "Data Engineer cho AI",
      icon: "database",
      about:
        "Học layout dữ liệu, incremental update, feature point-in-time, kiểm thử và vận hành backfill.",
      goals: ["DE02", "DE03", "DE04", "DE05"],
      project: "P14",
    },
    {
      id: "edge",
      name: "AI Systems & Edge Engineer",
      icon: "chip",
      about:
        "Đo bottleneck, tối ưu graph, lượng tử hóa và thử triển khai trên thiết bị theo workload mục tiêu.",
      goals: ["SY01", "SY02", "SY03", "SY05"],
      project: "P15",
    },
    {
      id: "security",
      name: "AI Security Engineer",
      icon: "shield",
      about:
        "Lập mô hình mối đe dọa, kiểm thử prompt injection và độ bền mô hình, rồi đưa red teaming vào quy trình phát hành.",
      goals: ["SE02", "SE03", "SE05", "SE06"],
      project: "P20",
    },
    {
      id: "science",
      name: "AI cho khoa học",
      icon: "dna",
      about:
        "Kết hợp học máy với mô hình vật lý, dữ liệu phân tử và dự báo thời tiết, luôn so với baseline khoa học.",
      goals: ["SC01", "SC02", "SC03", "SC05"],
      project: "P21",
    },
  ];

  return { tracks, resources, modules, projects, paths };
})();
