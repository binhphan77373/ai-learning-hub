"use strict";

// Toàn bộ mục có mã nguồn trong 500 AI Agents Projects (ashishpatel26, giấy phép MIT), đối chiếu bản e48f78c
// ngày 06/11/2026: 21 agent trong agents/, 3 bài của crewai_mcp_course/ và 112 dòng trong các bảng của README.
// Tên dự án giữ nguyên như trong repo. Bản tiếng Anh của mô tả nằm trong content-en.js.
//
// Liên kết đã đổi so với README vì upstream dời hoặc xóa tệp (kiểm tra ngày 12/12/2026):
// - Agno: permalink c8a3cb7, commit cuối trước đợt tái cấu trúc cookbook ngày 16/12/2025.
// - LangGraph: permalink 1f1d032, commit cuối trước khi notebook rời docs/docs/tutorials ngày 08/07/2025.
// - AI Health Assistant: permalink e437c73, trước khi repo đổi tên và thành framework octochains.
// - Ba repo đổi chủ sở hữu hoặc tên được trỏ thẳng tới địa chỉ mới; trang FSM của AutoGen trỏ thẳng bản 0.2.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/ashishpatel26/500-AI-Agents-Projects";

  const groups = [
    {
      id: "runnable",
      name: "Agent chạy được trong repo",
      about:
        "Mỗi thư mục trong agents/ có agent.py, requirements.txt và .env.example. Cài thư viện, điền khóa API vào .env rồi chạy python agent.py.",
      tracks: ["agents"],
    },
    {
      id: "course",
      name: "Khóa CrewAI và MCP",
      about: "Ba bài học nối agent CrewAI với máy chủ FastMCP, từ một agent đơn lẻ đến quy trình nhiều agent.",
      tracks: ["agents"],
    },
    {
      id: "industry",
      name: "Dự án theo ngành",
      about:
        "Dự án độc lập của cộng đồng. Mã nằm ở repo riêng của từng tác giả nên mức hoàn thiện và giấy phép khác nhau.",
      tracks: ["agents"],
    },
    {
      id: "crewai",
      name: "Ví dụ CrewAI",
      about: "Crew chia vai trò và flow tự động hóa nghiệp vụ trong kho crewAI-examples chính thức.",
      tracks: ["agents"],
    },
    {
      id: "autogen",
      name: "Notebook AutoGen",
      about:
        "Notebook AutoGen 0.2 về sinh và chạy mã, chat nhóm, chat nối tiếp và lồng nhau, công cụ, agent đa phương thức và đánh giá. Tài liệu 0.2 đã được lưu trữ, API khác với các bản AutoGen mới.",
      tracks: ["agents"],
    },
    {
      id: "agno",
      name: "Agent mẫu Agno",
      about:
        "Agent đơn dùng công cụ trong cookbook của Agno. Cookbook đã được sắp xếp lại vào tháng 12/2025 nên liên kết trỏ tới bản trước đợt thay đổi đó.",
      tracks: ["agents"],
    },
    {
      id: "langgraph",
      name: "Hướng dẫn LangGraph",
      about:
        "Notebook về RAG, hệ nhiều agent, reflection và plan-and-execute. Tài liệu LangGraph đã chuyển sang docs.langchain.com nên liên kết trỏ tới notebook trước khi chuyển.",
      tracks: ["agents"],
    },
  ];

  const domains = new Map([
    ["software", "Phát triển phần mềm"],
    ["data", "Dữ liệu, SQL và RAG"],
    ["patterns", "Mẫu thiết kế agent"],
    ["evaluation", "Đánh giá và giám sát"],
    ["education", "Giáo dục và nghiên cứu"],
    ["support", "Chăm sóc khách hàng"],
    ["commerce", "Bán hàng và marketing"],
    ["media", "Truyền thông và giải trí"],
    ["productivity", "Năng suất và đời sống"],
    ["hr", "Nhân sự và tuyển dụng"],
    ["finance", "Tài chính và bất động sản"],
    ["health", "Y tế"],
    ["legal", "Pháp lý"],
    ["security", "Bảo mật và quyền riêng tư"],
    ["travel", "Du lịch và lưu trú"],
    ["logistics", "Vận tải và chuỗi cung ứng"],
    ["industry", "Sản xuất, năng lượng và nông nghiệp"],
    ["multimodal", "Âm thanh và hình ảnh"],
  ]);

  // id|nhóm|lĩnh vực|framework|cấp độ|tên|mô tả|liên kết mã
  const items = `
A001|runnable|education|LangGraph|Trung cấp|Web Research Agent|Tìm kiếm web theo một chủ đề rồi tổng hợp thành báo cáo nghiên cứu có cấu trúc.|${repo}/tree/main/agents/01-web-research-agent
A002|runnable|software|LangChain|Nền tảng|Code Review Agent|Rà soát mã để tìm lỗi, vấn đề bảo mật, điểm nghẽn hiệu năng và chỗ vi phạm quy ước viết mã.|${repo}/tree/main/agents/02-code-review-agent
A003|runnable|data|LlamaIndex|Nền tảng|PDF Q&A Agent|Nạp một tệp PDF rồi trả lời câu hỏi về nội dung, có nhớ lịch sử hội thoại.|${repo}/tree/main/agents/03-pdf-qa-agent
A004|runnable|data|LangChain|Trung cấp|SQL Query Agent|Trả lời câu hỏi bằng ngôn ngữ tự nhiên về cơ sở dữ liệu SQL bằng cách sinh rồi chạy truy vấn.|${repo}/tree/main/agents/04-sql-query-agent
A005|runnable|productivity|CrewAI|Nền tảng|Email Drafting Agent|Hệ hai agent CrewAI soạn email công việc từ bối cảnh cho trước.|${repo}/tree/main/agents/05-email-drafting-agent
A006|runnable|media|LangChain|Nền tảng|News Summarizer Agent|Lấy tin tức theo chủ đề bất kỳ và viết bản tin tóm tắt có cấu trúc, nêu các chủ đề chính.|${repo}/tree/main/agents/06-news-summarizer-agent
A007|runnable|software|LangChain|Trung cấp|GitHub Issue Triager|Tự động phân loại issue GitHub theo mức nghiêm trọng, nhóm vấn đề và gợi ý nơi chuyển xử lý.|${repo}/tree/main/agents/07-github-issue-triager
A008|runnable|data|LangChain|Trung cấp|Data Analysis Agent|Hỏi đáp trên dữ liệu CSV hoặc Excel bằng ngôn ngữ tự nhiên, phía sau dùng pandas.|${repo}/tree/main/agents/08-data-analysis-agent
A009|runnable|hr|LangChain|Nền tảng|Resume Parser Agent|Chuyển CV thành JSON có cấu trúc và chấm mức phù hợp của ứng viên với mô tả công việc.|${repo}/tree/main/agents/09-resume-parser-agent
A010|runnable|productivity|LangChain|Nền tảng|Meeting Notes Agent|Biến bản ghi lời cuộc họp thành biên bản có cấu trúc, gồm việc cần làm và các quyết định.|${repo}/tree/main/agents/10-meeting-notes-agent
A011|runnable|finance|LangChain|Trung cấp|Stock Research Agent|Lấy chỉ số cơ bản của cổ phiếu theo thời gian thực và viết phân tích đầu tư.|${repo}/tree/main/agents/11-stock-research-agent
A012|runnable|travel|CrewAI|Trung cấp|Travel Planner Agent|Hệ nhiều agent CrewAI lập lịch trình du lịch theo sở thích, kèm kế hoạch ngân sách.|${repo}/tree/main/agents/12-travel-planner-agent
A013|runnable|support|LangGraph|Nâng cao|Customer Support Agent|Agent hỗ trợ khách hàng dùng RAG, chuyển yêu cầu lên người phụ trách khi cần, xây bằng LangGraph.|${repo}/tree/main/agents/13-customer-support-agent
A014|runnable|commerce|CrewAI|Nền tảng|Social Media Content Agent|Viết nội dung tối ưu cho từng nền tảng Twitter, LinkedIn và Instagram.|${repo}/tree/main/agents/14-social-media-agent
A015|runnable|software|LangChain|Trung cấp|Unit Test Generator Agent|Sinh bộ test pytest đầy đủ từ mã Python.|${repo}/tree/main/agents/15-unit-test-generator
A016|runnable|software|LangChain|Trung cấp|Documentation Writer Agent|Viết README và docstring cho các module Python.|${repo}/tree/main/agents/16-documentation-writer
A017|runnable|productivity|LangChain|Nền tảng|Recipe Recommendation Agent|Gợi ý món ăn từ nguyên liệu sẵn có, kèm cách nấu và thông tin dinh dưỡng.|${repo}/tree/main/agents/17-recipe-agent
A018|runnable|hr|CrewAI|Trung cấp|Job Application Agent|Từ mô tả công việc và hồ sơ ứng viên, viết thư xin việc, chuẩn bị phỏng vấn và ước khoảng lương.|${repo}/tree/main/agents/18-job-application-agent
A019|runnable|commerce|LangGraph|Nâng cao|Competitive Analysis Agent|Agent LangGraph nhiều bước phân tích toàn cảnh đối thủ cạnh tranh.|${repo}/tree/main/agents/19-competitive-analysis-agent
A020|runnable|patterns|LangChain|Nâng cao|Multi-Agent Debate System|Hai agent tranh luận về một chủ đề bất kỳ, một agent giám khảo chấm kết quả.|${repo}/tree/main/agents/20-multi-agent-debate
A021|runnable|security||Nền tảng|PII Sanitization Agent|Xóa thông tin định danh cá nhân khỏi văn bản trước khi gửi tới LLM hoặc API bên ngoài bằng API TrustBoost. Chặn yêu cầu khi gặp lỗi, hỗ trợ nhiều ngôn ngữ và lưu bằng chứng trên blockchain.|${repo}/tree/main/agents/21-pii-sanitization-agent
A022|course|patterns|CrewAI|Nền tảng|Lesson 1: Setting up CrewAI with MCP Server Access|Cài gói, đặt biến môi trường, tạo một agent CrewAI cơ bản và chạy tác vụ đơn giản.|${repo}/tree/main/crewai_mcp_course/lesson_01
A023|course|patterns|CrewAI|Nền tảng|Lesson 2: Integrating MCP Server with CrewAI|Tạo công cụ truy cập máy chủ FastMCP, cấu hình xác thực và kết nối, dùng dữ liệu từ máy chủ trong tác vụ của agent và xử lý lỗi.|${repo}/tree/main/crewai_mcp_course/lesson_02
A024|course|patterns|CrewAI|Nền tảng|Lesson 3: Advanced CrewAI Patterns with MCP Server|Quy trình nhiều agent theo cấp bậc: agent nghiên cứu, agent viết và agent rà soát chia sẻ dữ liệu qua máy chủ MCP, có bước kiểm tra chất lượng.|${repo}/tree/main/crewai_mcp_course/lesson_03
A025|industry|health|||HIA (Health Insights Agent)|Phân tích báo cáo xét nghiệm và đưa ra nhận định về sức khỏe.|https://github.com/harshhh28/hia
A026|industry|health|||AI Health Assistant|Chẩn đoán và theo dõi bệnh dựa trên dữ liệu bệnh nhân.|https://github.com/ahmadvh/octochains/tree/e437c736996bcbf4a352c10efa1fd8318ac52900
A027|industry|finance|||Automated Trading Bot|Tự động giao dịch cổ phiếu dựa trên phân tích thị trường theo thời gian thực.|https://github.com/MingyuJ666/Stockagent
A028|industry|finance|||Agent Wallet SDK|SDK ví hợp đồng thông minh không lưu ký cho AI agent, có giới hạn chi tiêu bắt buộc.|https://github.com/up2itnow0822/agent-wallet-sdk
A029|industry|education|||Virtual AI Tutor|Gia sư ảo cá nhân hóa nội dung học cho từng người.|https://github.com/hqanhh/EduGPT
A030|industry|support|||24/7 AI Chatbot|Trả lời câu hỏi của khách hàng suốt ngày đêm.|https://github.com/NirDiamant/GenAI_Agents/blob/main/all_agents_tutorials/customer_support_agent_langgraph.ipynb
A031|industry|commerce|||Product Recommendation Agent|Gợi ý sản phẩm dựa trên sở thích và lịch sử của người dùng.|https://github.com/microsoft/RecAI
A032|industry|logistics|||Self-Driving Delivery Agent|Tối ưu lộ trình và tự hành đi giao hàng.|https://github.com/sled-group/driVLMe
A033|industry|industry|||Factory Process Monitoring Agent|Giám sát dây chuyền sản xuất và kiểm soát chất lượng.|https://github.com/yuchenxia/llm4ias
A034|industry|finance|||Property Pricing Agent|Phân tích xu hướng thị trường để định giá bất động sản.|https://github.com/AleksNeStu/ai-real-estate-assistant
A035|industry|industry|||Smart Farming Assistant|Đánh giá sức khỏe cây trồng và dự đoán năng suất.|https://github.com/mohammed97ashraf/LLM_Agri_Bot
A036|industry|industry|||Energy Demand Forecasting Agent|Dự báo nhu cầu năng lượng để tối ưu vận hành lưới điện.|https://github.com/yecchen/MIRAI
A037|industry|media|||Content Personalization Agent|Gợi ý nội dung giải trí theo sở thích từng người.|https://github.com/crosleythomas/MirrorGPT
A038|industry|legal|||Legal Document Review Assistant|Tự động rà soát tài liệu pháp lý và đánh dấu các điều khoản chính.|https://github.com/firica/legalai
A039|industry|hr|||Recruitment Recommendation Agent|Gợi ý ứng viên phù hợp nhất cho vị trí đang tuyển.|https://github.com/sentient-engineering/jobber
A040|industry|travel|||Virtual Travel Assistant|Lập lịch trình du lịch theo sở thích.|https://github.com/nirbar1985/ai-travel-agent
A041|industry|media|||AI Game Companion Agent|Hỗ trợ người chơi theo thời gian thực để tăng trải nghiệm chơi game.|https://github.com/onjas-6/LLM-agent-game
A042|industry|security|||Real-Time Threat Detection Agent|Phát hiện mối đe dọa và giảm thiểu tấn công.|https://github.com/NVISOsecurity/cyber-security-llm-agents
A043|industry|commerce|||E-commerce Personal Shopper Agent|Giúp khách tìm được sản phẩm hợp ý.|https://github.com/Hoanganhvu123/ShoppingGPT
A044|industry|logistics|||Logistics Optimization Agent|Lập lộ trình giao hàng hiệu quả và quản lý tồn kho.|https://github.com/microsoft/OptiGuide
A045|industry|security|||Vibe Hacking Agent|Dịch vụ red team tự động gồm nhiều agent để kiểm thử xâm nhập.|https://github.com/BitterSecurity/Decepticon
A046|industry|security|||Agent Memory Guard|Phát hiện và chặn tấn công đầu độc bộ nhớ của AI agent (OWASP ASI06).|https://github.com/OWASP/www-project-agent-memory-guard
A047|industry|software|||Citadel|Điều phối nhóm agent Claude Code bằng hook vòng đời, skill, quản lý chiến dịch và kiến trúc rút kinh nghiệm từ postmortem.|https://github.com/SethGammon/Citadel
A048|industry|health|||MediSuite-AI-Agent|Tự động hóa quy trình yêu cầu bồi thường giữa bệnh viện và bảo hiểm.|https://github.com/ahmedmansour5/MediSuite-Ai-Agent
A049|industry|health|||Lina Egyptian Medical Chatbot|Chatbot trợ lý y tế cho người dùng Ai Cập.|https://github.com/dina-khalid/Lina-Egyptian-Medical-Chatbot
A050|industry|hr|||NextRole (AI Career Assistant)|Hệ nhiều agent chỉnh CV theo mô tả công việc, soạn tài liệu chuẩn bị phỏng vấn và một thẻ tóm tắt dùng trong ngày phỏng vấn.|https://github.com/tam159/next-role
A051|industry|security|||PII Sanitization Agent|Che email, số điện thoại, số căn cước, tài khoản ngân hàng và khóa API trong văn bản trước khi gửi tới LLM.|https://github.com/teodorofodocrispin-cmyk/TrustBoost-PII-Sanitizer
A052|crewai|productivity|CrewAI||Email Auto Responder Flow|Tự động trả lời email theo tiêu chí đặt trước.|https://github.com/crewAIInc/crewAI-examples/tree/main/flows/email_auto_responder_flow
A053|crewai|productivity|CrewAI||Meeting Assistant Flow|Sắp xếp cuộc họp, lên lịch và chuẩn bị chương trình họp.|https://github.com/crewAIInc/crewAI-examples/tree/main/flows/meeting_assistant_flow
A054|crewai|hr|CrewAI||Self Evaluation Loop Flow|Hỗ trợ tự đánh giá trong kỳ đánh giá hiệu suất.|https://github.com/crewAIInc/crewAI-examples/tree/main/flows/self_evaluation_loop_flow
A055|crewai|commerce|CrewAI||Lead Score Flow|Chấm điểm khách hàng tiềm năng để ưu tiên liên hệ.|https://github.com/crewAIInc/crewAI-examples/tree/main/flows/lead-score-flow
A056|crewai|commerce|CrewAI||Marketing Strategy Generator|Xây chiến lược marketing từ phân tích xu hướng thị trường.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/marketing_strategy
A057|crewai|hr|CrewAI||Job Posting Generator|Viết tin tuyển dụng từ yêu cầu của vị trí.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/job-posting
A058|crewai|hr|CrewAI||Recruitment Workflow|Tự động hóa các bước trong quy trình tuyển dụng.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/recruitment
A059|crewai|hr|CrewAI||Match Profile to Positions|Ghép hồ sơ ứng viên với các vị trí phù hợp.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/match_profile_to_positions
A060|crewai|commerce|CrewAI||Instagram Post Generator|Tạo và lên lịch bài đăng Instagram.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/instagram_post
A061|crewai|software|CrewAI||Landing Page Generator|Tự động tạo landing page cho website.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/landing_page_generator
A062|crewai|software|CrewAI||Game Builder Crew|Tự động hóa một số khâu khi phát triển game.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/game-builder-crew
A063|crewai|finance|CrewAI||Stock Analysis Tool|Bộ công cụ phân tích dữ liệu thị trường chứng khoán.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/stock_analysis
A064|crewai|travel|CrewAI||Trip Planner|Lập lịch trình cho chuyến đi.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/trip_planner
A065|crewai|travel|CrewAI||Surprise Trip Planner|Lên kế hoạch chuyến đi bất ngờ theo sở thích của người dùng.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/surprise_trip
A066|crewai|media|CrewAI||Write a Book with Flows|Hỗ trợ viết sách theo quy trình có cấu trúc.|https://github.com/crewAIInc/crewAI-examples/tree/main/flows/write_a_book_with_flows
A067|crewai|media|CrewAI||Screenplay Writer|Hỗ trợ viết kịch bản phim theo mẫu và hướng dẫn.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/screenplay_writer
A068|crewai|software|CrewAI||Markdown Validator|Kiểm tra định dạng của tệp Markdown.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/markdown_validator
A069|crewai|data|CrewAI||Meta Quest Knowledge|Quản lý kiến thức về Meta Quest để tra cứu thông tin.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/meta_quest_knowledge
A070|crewai|patterns|CrewAI||NVIDIA Models Integration|Đưa mô hình AI của NVIDIA vào quy trình làm việc.|https://github.com/crewAIInc/crewAI-examples/tree/main/integrations/nvidia_models
A071|crewai|productivity|CrewAI||Prep for a Meeting|Chuẩn bị tài liệu và chương trình cho cuộc họp.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/prep-for-a-meeting
A072|crewai|software|CrewAI||Starter Template|Mẫu khởi đầu cho dự án CrewAI mới.|https://github.com/crewAIInc/crewAI-examples/tree/main/crews/starter_template
A073|crewai|patterns|CrewAI||CrewAI + LangGraph Integration|Kết hợp CrewAI với LangGraph trong cùng một quy trình.|https://github.com/crewAIInc/crewAI-examples/tree/main/integrations/CrewAI-LangGraph
A074|autogen|software|AutoGen||Automated Task Solving with Code Gen, Execution & Debugging|Giải tác vụ tự động bằng cách sinh mã, chạy mã và sửa lỗi.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_auto_feedback_from_code_execution/
A075|autogen|software|AutoGen||Code Generation and Q&A with Retrieval Augmented Agents|Sinh mã và trả lời câu hỏi bằng agent có bước truy xuất tài liệu.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_RetrieveChat/
A076|autogen|software|AutoGen||Code Generation and Q&A with Qdrant-based Retrieval|Sinh mã và hỏi đáp với bước truy xuất dùng cơ sở dữ liệu vector Qdrant.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_RetrieveChat_qdrant/
A077|autogen|patterns|AutoGen||Group Chat (3 members, 1 manager)|Ba agent cùng giải một tác vụ trong cuộc chat nhóm có một agent quản lý.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat/
A078|autogen|data|AutoGen||Data Visualization by Group Chat|Nhiều agent phối hợp để vẽ biểu đồ dữ liệu.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_vis/
A079|autogen|patterns|AutoGen||Complex Task Solving by Group Chat (6 members)|Sáu agent cùng giải một tác vụ phức tạp.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_research/
A080|autogen|patterns|AutoGen||Task Solving with Coding & Planning Agents|Kết hợp agent lập kế hoạch và agent viết mã để giải tác vụ.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_planning.ipynb
A081|autogen|patterns|AutoGen||Task Solving with Graph Transition Paths|Giải tác vụ theo các đường chuyển định sẵn trong đồ thị, quy định agent nào được nói sau agent nào.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_finite_state_machine/
A082|autogen|patterns|AutoGen||SocietyOfMindAgent Inner-Monologue|Mô phỏng độc thoại nội tâm bằng một cuộc chat nhóm ẩn bên trong agent.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_society_of_mind/
A083|autogen|patterns|AutoGen||Group Chat with Custom Speaker Selection|Tự viết hàm chọn agent nói tiếp trong chat nhóm.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_customized/
A084|autogen|patterns|AutoGen||Sequential Task-Solving (single initiating agent)|Giải chuỗi tác vụ nối tiếp, mọi cuộc chat do cùng một agent khởi tạo.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_multi_task_chats/
A085|autogen|patterns|AutoGen||Async Sequential Task-Solving|Giải chuỗi tác vụ nối tiếp theo kiểu bất đồng bộ.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_multi_task_async_chats/
A086|autogen|patterns|AutoGen||Sequential Chats with Different Initiating Agents|Chuỗi cuộc chat nối tiếp, mỗi cuộc do một agent khác khởi tạo.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchats_sequential_chats/
A087|autogen|patterns|AutoGen||Solving Complex Tasks with Nested Chats|Dùng chat lồng nhau để chia nhỏ và giải bài toán phức tạp.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nestedchat/
A088|autogen|patterns|AutoGen||Sequence of Nested Chats|Giải tác vụ bằng một chuỗi chat lồng nhau chạy lần lượt.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nested_sequential_chats/
A089|autogen|logistics|AutoGen||OptiGuide Supply Chain with Nested Chats|Tối ưu chuỗi cung ứng với OptiGuide bằng chat lồng nhau.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nestedchat_optiguide/
A090|autogen|media|AutoGen||Conversational Chess with Nested Chats|Chơi cờ vua bằng hội thoại, dùng chat lồng nhau để gọi công cụ.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nested_chats_chess/
A091|autogen|data|AutoGen||Web Search: Solve Tasks Requiring Web Info|Tìm kiếm web để lấy thông tin cần cho tác vụ.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_web_info.ipynb
A092|autogen|patterns|AutoGen||Use Provided Tools as Functions|Đăng ký công cụ có sẵn thành hàm để agent gọi, ví dụ máy tính quy đổi tiền tệ.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_function_call_currency_calculator/
A093|autogen|data|AutoGen||RAG Group Chat|Chat nhóm có agent truy xuất tài liệu để tăng căn cứ cho câu trả lời.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_RAG/
A094|autogen|multimodal|AutoGen||Agent Chat with Whisper|Agent chép lời và dịch video bằng Whisper.|https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_video_transcript_translate_with_whisper/
A095|autogen|data|AutoGen||SQL: Natural Language to SQL Query|Chuyển câu hỏi bằng ngôn ngữ tự nhiên thành truy vấn SQL.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_sql_spider.ipynb
A096|autogen|multimodal|AutoGen||Multimodal Agent with DALLE and GPT-4V|Agent đa phương thức kết hợp DALL-E để tạo ảnh và GPT-4V để đọc ảnh.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_dalle_and_gpt4v.ipynb
A097|autogen|multimodal|AutoGen||Multimodal Agent with Llava|Hội thoại đa phương thức với mô hình LLaVA.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_lmm_llava.ipynb
A098|autogen|multimodal|AutoGen||Multimodal Agent with GPT-4V|Dùng GPT-4V để agent vừa xem ảnh vừa hội thoại.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_lmm_gpt-4v.ipynb
A099|autogen|evaluation|AutoGen||AgentEval: Multi-Agent Assessment System|Dùng hệ nhiều agent để đánh giá mức hữu ích của ứng dụng LLM.|https://github.com/microsoft/autogen/blob/0.2/notebook/agenteval_cq_math.ipynb
A100|autogen|evaluation|AutoGen||Track LLM Calls and Errors using AgentOps|Theo dõi lượt gọi LLM, việc dùng công cụ và lỗi bằng AgentOps.|https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_agentops.ipynb
A101|autogen|patterns|AutoGen||Auto Build Multi-agent System with AgentBuilder|Tự động dựng hệ nhiều agent cho một tác vụ bằng AgentBuilder.|https://github.com/microsoft/autogen/blob/0.2/notebook/autobuild_basic.ipynb
A102|agno|software|Agno||Support Agent|Trả lời câu hỏi, giải thích và đưa ví dụ mã về framework Agno theo thời gian thực.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/agno_support_agent.py
A103|agno|media|Agno||YouTube Agent|Phân tích video YouTube: tóm tắt, đánh mốc thời gian và nêu chủ đề chính.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/youtube_agent.py
A104|agno|finance|Agno||Finance Agent (Thinking)|Cập nhật thông tin cổ phiếu, khuyến nghị của chuyên viên phân tích và phân tích tài chính chuyên sâu.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/thinking_finance_agent.py
A105|agno|education|Agno||Study Partner|Tìm tài liệu, trả lời câu hỏi và lập kế hoạch học tập.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/study_partner.py
A106|agno|commerce|Agno||Shopping Partner Agent|Gợi ý sản phẩm từ Amazon và Flipkart theo sở thích người dùng.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/shopping_partner.py
A107|agno|education|Agno||Research Scholar Agent|Tìm kiếm học thuật nâng cao, phân tích công bố và viết báo cáo có cấu trúc.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/research_agent_exa.py
A108|agno|media|Agno||Research Agent|Điều tra chuyên sâu và viết báo cáo theo phong cách New York Times.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/research_agent.py
A109|agno|productivity|Agno||Recipe Creator|Tạo công thức nấu ăn theo nguyên liệu sẵn có và khẩu vị.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/recipe_creator.py
A110|agno|finance|Agno||Financial Reasoning Agent|Phân tích cổ phiếu bằng Claude 3.5 Sonnet với dữ liệu Yahoo Finance.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/reasoning_finance_agent.py
A111|agno|software|Agno||Readme Generator Agent|Viết README chất lượng cho repo GitHub.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/readme_generator.py
A112|agno|media|Agno||Movie Recommendation Agent|Gợi ý phim theo sở thích, dùng Exa và GPT-4o.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/movie_recommedation.py
A113|agno|media|Agno||Media Trend Analysis Agent|Phân tích xu hướng mới nổi và người có ảnh hưởng trên các nền tảng số.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/media_trend_analysis_agent.py
A114|agno|legal|Agno||Legal Document Analysis Agent|Phân tích tài liệu pháp lý dạng PDF bằng vector embedding và đưa ra nhận định.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/legal_consultant.py
A115|agno|data|Agno||DeepKnowledge|Tìm nhiều vòng trong kho tri thức và suy luận sâu trước khi trả lời.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/deep_knowledge.py
A116|agno|media|Agno||Book Recommendation Agent|Gợi ý sách dựa trên dữ liệu văn học và sở thích người đọc.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/book_recommendation.py
A117|agno|travel|Agno||MCP Airbnb Agent|Tìm chỗ ở trên Airbnb qua MCP với Llama 4.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/airbnb_mcp.py
A118|agno|software|Agno||Agno Assist Agent|Agent GPT-4o hỏi đáp về framework Agno bằng tìm kiếm lai.|https://github.com/agno-agi/agno/blob/c8a3cb7acb8ee78e341f1310c0e2ace02b8d0b71/cookbook/examples/agents/agno_assist.py
A119|langgraph|evaluation|LangGraph||Chatbot Simulation Evaluation|Mô phỏng người dùng trò chuyện với chatbot để đánh giá chất lượng.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/chatbot-simulation-evaluation/agent-simulation-evaluation.ipynb
A120|langgraph|patterns|LangGraph||Information Gathering via Prompting|Quy trình LangGraph dùng prompt để thu thập thông tin từ người dùng.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/chatbots/information-gather-prompting.ipynb
A121|langgraph|software|LangGraph||Code Assistant with LangGraph|Trợ lý viết mã có kiểm tra lỗi và sửa lặp lại đến khi mã chạy được.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/code_assistant/langgraph_code_assistant.ipynb
A122|langgraph|support|LangGraph||Customer Support Agent|Agent dạng đồ thị xử lý yêu cầu của khách hàng.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/customer-support/customer-support.ipynb
A123|langgraph|data|LangGraph||Extraction with Retries|Trích xuất dữ liệu có cơ chế thử lại khi đầu ra không đạt.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/extraction/retries.ipynb
A124|langgraph|patterns|LangGraph||Multi-Agent Workflow (Supervisor)|Agent giám sát điều phối nhiều agent chuyên trách.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/multi_agent/agent_supervisor.ipynb
A125|langgraph|patterns|LangGraph||Hierarchical Agent Teams|Agent giám sát cấp cao giao việc cho các nhóm agent con chuyên trách.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/multi_agent/hierarchical_agent_teams.ipynb
A126|langgraph|patterns|LangGraph||Multi-Agent Collaboration|Nhiều agent chuyên trách cùng làm một tác vụ phức tạp.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/multi_agent/multi-agent-collaboration.ipynb
A127|langgraph|patterns|LangGraph||Plan-and-Execute Agent|Agent lập kế hoạch nhiều bước rồi thực hiện lần lượt từng bước.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/plan-and-execute/plan-and-execute.ipynb
A128|langgraph|data|LangGraph||SQL Agent|Agent trả lời câu hỏi về cơ sở dữ liệu SQL.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/sql-agent.ipynb
A129|langgraph|patterns|LangGraph||Reflection Agent|Agent tự phê bình và sửa lại đầu ra của chính mình.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/reflection/reflection.ipynb
A130|langgraph|patterns|LangGraph||Reflexion Agent|Agent rút kinh nghiệm từ các hành động trước để cải thiện qua từng vòng.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/reflexion/reflexion.ipynb
A131|langgraph|data|LangGraph||Adaptive RAG|RAG đổi cách truy xuất theo độ phức tạp của câu hỏi.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/rag/langgraph_adaptive_rag.ipynb
A132|langgraph|data|LangGraph||Agentic RAG|Agent chọn cách truy xuất phù hợp trước khi sinh câu trả lời.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/rag/langgraph_agentic_rag.ipynb
A133|langgraph|data|LangGraph||Corrective RAG (CRAG)|Chấm và lọc tài liệu truy xuất được trước khi sinh câu trả lời.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/rag/langgraph_crag.ipynb
A134|langgraph|data|LangGraph||Self-RAG|Tự đánh giá câu trả lời và truy xuất thêm khi cần.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/rag/langgraph_self_rag.ipynb
A135|langgraph|data|LangGraph||Adaptive RAG (Local)|Adaptive RAG chạy bằng mô hình cục bộ, dùng được khi không có mạng.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/rag/langgraph_adaptive_rag_local.ipynb
A136|langgraph|data|LangGraph||Self-RAG (Local)|Self-RAG dùng mô hình và nguồn dữ liệu cục bộ.|https://github.com/langchain-ai/langgraph/blob/1f1d032430a29800709929890cebf445615ab0c0/docs/docs/tutorials/rag/langgraph_self_rag_local.ipynb
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, domain, framework, stage, name, note, url] = line.split("|");
      const tags = framework ? [framework] : [];
      return { id, group, name, note, meta: domains.get(domain), tags, stage, links: [{ kind: "code", url }] };
    });

  return {
    id: "agents",
    order: 1,
    name: "500 AI Agents Projects",
    short: "AI Agents",
    icon: "agent",
    revision: "e48f78c",
    updated: "2026-11-06",
    repo,
    groups,
    items,
  };
})());
