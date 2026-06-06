import { useState } from "react";

const actorData = [
  {
    letter: "A",
    step: "AIM",
    viet: "Đặt Mục Tiêu",
    icon: "🎯",
    color: "#FF6B35",
    bg: "#FFF3EE",
    description: "Đọc có chủ đích — xác định rõ TẠI SAO bạn đọc trước khi bắt đầu.",
    principle: "\"Không có đích đến, mọi con đường đều đúng — và đều vô nghĩa.\"",
    mistake: "Đọc thụ động, không biết mình cần gì từ cuốn sách",
    tools: [
      {
        name: "ChatGPT / Claude",
        link: "https://chat.openai.com",
        how: "Prompt: 'Tôi đang đọc [Tên sách]. Mục tiêu của tôi là [X]. Hãy cho tôi 5 câu hỏi định hướng để đọc hiệu quả hơn.'",
        tip: "Tạo 'bản đồ câu hỏi' trước khi đọc — biến mục tiêu mơ hồ thành câu hỏi cụ thể",
        tag: "Chatbot AI"
      },
      {
        name: "Notion AI",
        link: "https://notion.so",
        how: "Tạo template 'Reading Mission': Why am I reading this? What do I want to apply? What's my deadline?",
        tip: "Lưu mục tiêu cùng file ghi chú — tránh 'quên mình đang đọc để làm gì'",
        tag: "PKM Tool"
      },
      {
        name: "Readwise Reader",
        link: "https://readwise.io/reader",
        how: "Dùng tag #goal khi highlight — đánh dấu đoạn nào liên quan trực tiếp mục tiêu ban đầu",
        tip: "Giúp lọc signal khỏi noise khi review lại",
        tag: "Reading Tool"
      }
    ]
  },
  {
    letter: "C",
    step: "COMPRESS",
    viet: "Nén Ý Tưởng",
    icon: "🗜️",
    color: "#7C3AED",
    bg: "#F5F0FF",
    description: "Tìm 1 ý chính duy nhất — nếu không tóm tắt được trong 1 câu, bạn chưa thực sự hiểu.",
    principle: "\"Mỗi cuốn sách chỉ có 1 big idea. Tất cả phần còn lại là bằng chứng và ví dụ.\"",
    mistake: "Ghi chú quá nhiều → ngập trong thông tin → không dùng được gì",
    tools: [
      {
        name: "Claude AI",
        link: "https://claude.ai",
        how: "Prompt: 'Đây là ghi chú chương X: [paste]. Hãy tóm thành 1 câu core idea + 3 bullet supporting points.'",
        tip: "Dùng để so sánh 'bản nén' của bạn vs AI — chỗ khác biệt = chỗ bạn hiểu sai hoặc bỏ sót",
        tag: "Chatbot AI"
      },
      {
        name: "Napkin AI",
        link: "https://napkin.ai",
        how: "Paste đoạn text dài → tự động tạo visual diagram/mind map từ nội dung",
        tip: "Biến 'compress' thành hình ảnh — nhớ lâu hơn 40% so với text thuần",
        tag: "Visual AI"
      },
      {
        name: "Obsidian + Smart Connections",
        link: "https://obsidian.md",
        how: "Ghi core idea vào Atomic Notes, plugin Smart Connections tự link với ghi chú liên quan cũ",
        tip: "Xây 'second brain' — mỗi big idea kết nối với kiến thức bạn đã có",
        tag: "PKM Tool"
      }
    ]
  },
  {
    letter: "T",
    step: "TEST",
    viet: "Kiểm Tra Hiểu Biết",
    icon: "🔬",
    color: "#059669",
    bg: "#ECFDF5",
    description: "Chủ động thách thức ý tưởng — đừng tin vào 'illusion of fluency' (cảm giác hiểu giả tạo).",
    principle: "\"Đọc trơn tru ≠ hiểu. Giải thích được ≠ áp dụng được.\"",
    mistake: "Đọc xong cảm thấy 'hiểu' nhưng không giải thích lại được — đây là bẫy fluency",
    tools: [
      {
        name: "ChatGPT",
        link: "https://chat.openai.com",
        how: "Prompt: 'Hãy đóng vai người phản biện. Hỏi tôi 5 câu khó về [chủ đề] để kiểm tra tôi thực sự hiểu không.'",
        tip: "Dùng kỹ thuật Feynman: giải thích cho AI như giải thích cho đứa trẻ 10 tuổi",
        tag: "Chatbot AI"
      },
      {
        name: "Anki + AnkiGPT",
        link: "https://apps.ankiweb.net",
        how: "Dùng AnkiGPT để tạo flashcard từ ghi chú → ôn tập theo spaced repetition",
        tip: "Kiến thức từ sách sẽ vào long-term memory thay vì bay mất sau 1 tuần",
        tag: "Memory Tool"
      },
      {
        name: "Perplexity AI",
        link: "https://perplexity.ai",
        how: "Tìm kiếm nghiên cứu/bằng chứng phản bác hoặc ủng hộ ý tưởng trong sách — cross-check với thực tế",
        tip: "Kiểm chứng xem tác giả có đang overgeneralize không",
        tag: "Research AI"
      }
    ]
  },
  {
    letter: "O",
    step: "OWN",
    viet: "Làm Chủ Ý Tưởng",
    icon: "✍️",
    color: "#D97706",
    bg: "#FFFBEB",
    description: "Kết nối ý tưởng mới với kinh nghiệm cá nhân — biến kiến thức của người khác thành của mình.",
    principle: "\"Kiến thức chưa được cá nhân hóa chỉ là thông tin thuê tạm.\"",
    mistake: "Copy ghi chú của người khác, đọc tóm tắt AI — hiểu bề mặt nhưng không thể dùng trong thực tế",
    tools: [
      {
        name: "Claude AI",
        link: "https://claude.ai",
        how: "Prompt: 'Ý tưởng [X] từ sách này kết nối thế nào với [kinh nghiệm/lĩnh vực của tôi]? Gợi ý cho tôi 3 analogy cá nhân.'",
        tip: "Đây là bước AI KHÔNG THỂ làm thay — bạn phải tự viết phần kết nối cá nhân",
        tag: "Chatbot AI"
      },
      {
        name: "Notion AI / Obsidian",
        link: "https://notion.so",
        how: "Viết 'My Take' section cho mỗi chapter: 'Điều này nhắc tôi về... / Tôi từng thấy điều này khi...'",
        tip: "Bài viết tóm tắt cá nhân > highlight của người khác 10 lần",
        tag: "PKM Tool"
      },
      {
        name: "Voice Memos / Otter.ai",
        link: "https://otter.ai",
        how: "Đọc to ý tưởng bằng lời của mình → Otter.ai transcript → dùng Claude để polish thành ghi chú",
        tip: "Nói to buộc não phải xử lý thông tin chủ động thay vì passive reading",
        tag: "Voice AI"
      }
    ]
  },
  {
    letter: "R",
    step: "RUN",
    viet: "Hành Động Ngay",
    icon: "🚀",
    color: "#DC2626",
    bg: "#FEF2F2",
    description: "Áp dụng trong 24–48 giờ — 'shelf knowledge' không có giá trị bằng 'street knowledge'.",
    principle: "\"Bạn không học bằng cách đọc. Bạn học bằng cách làm và phản ánh.\"",
    mistake: "Đọc xong 'để đó' chờ moment hoàn hảo → không bao giờ áp dụng",
    tools: [
      {
        name: "ChatGPT / Claude",
        link: "https://claude.ai",
        how: "Prompt: 'Tôi vừa học [concept X]. Hãy cho tôi 1 micro-experiment có thể làm trong 30 phút hôm nay.'",
        tip: "Biến insight thành action ngay lập tức — dù nhỏ",
        tag: "Chatbot AI"
      },
      {
        name: "Notion / Linear",
        link: "https://notion.so",
        how: "Tạo 'Book → Action' table: Insight | Action Item | Deadline | Status",
        tip: "Mỗi cuốn sách nên có ≥ 3 action items có deadline cụ thể",
        tag: "Project Tool"
      },
      {
        name: "Reflect AI",
        link: "https://reflect.app",
        how: "Viết daily reflection: 'Hôm nay tôi đã áp dụng [ý tưởng X] bằng cách...' → AI giúp nhận pattern",
        tip: "Tracking việc áp dụng tạo feedback loop — cải thiện liên tục",
        tag: "Reflection AI"
      }
    ]
  }
];

const warnings = [
  {
    icon: "⚠️",
    title: "Bẫy AI Summary",
    desc: "Đọc tóm tắt AI tạo cảm giác hiểu nhưng là 'kiến thức ảo' — não không xử lý sâu, không nhớ lâu, không dùng được.",
    color: "#DC2626"
  },
  {
    icon: "🧠",
    title: "Illusion of Fluency",
    desc: "Khi đọc trôi chảy, não tự hiểu đó là hiểu biết thực sự. Thực tế: bạn chỉ nhận ra thông tin, chưa sở hữu nó.",
    color: "#D97706"
  },
  {
    icon: "🤖",
    title: "AI là Thinking Partner, không phải shortcut",
    desc: "Dùng AI để đặt câu hỏi, kiểm tra hiểu biết, kết nối ý tưởng — KHÔNG phải để đọc thay và copy ghi chú của AI.",
    color: "#7C3AED"
  }
];

const aiEcosystem = [
  { category: "💬 Chatbot AI", tools: ["Claude AI", "ChatGPT", "Gemini"], use: "Đặt câu hỏi, kiểm tra, kết nối ý tưởng" },
  { category: "🔍 Research AI", tools: ["Perplexity AI", "Elicit", "Consensus"], use: "Cross-check, tìm bằng chứng, verify" },
  { category: "📝 PKM Tool", tools: ["Notion AI", "Obsidian", "Logseq"], use: "Lưu trữ, kết nối, build second brain" },
  { category: "🧠 Memory Tool", tools: ["Anki + AnkiGPT", "Readwise", "RemNote"], use: "Spaced repetition, nhớ dài hạn" },
  { category: "🎨 Visual AI", tools: ["Napkin AI", "Whimsical AI", "Miro AI"], use: "Mind map, diagram, visual notes" },
  { category: "🎤 Voice AI", tools: ["Otter.ai", "Fireflies", "Voice Memos"], use: "Ghi âm, transcript, voice note" },
];

export default function ACTORSystem() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState("framework");

  const step = actorData[activeStep];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #16213E 100%)",
      minHeight: "100vh",
      color: "#E8E0D0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        padding: "2.5rem 2rem 1.5rem",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.02)",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "0.75rem", letterSpacing: "0.2em", color: "#FF6B35", marginBottom: "0.75rem", fontFamily: "monospace" }}>
          PHÂN TÍCH VIDEO • SANDEEP SWADIA • theMITmonk
        </div>
        <h1 style={{
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          fontWeight: "700",
          margin: "0 0 0.5rem",
          lineHeight: 1.2,
          letterSpacing: "-0.02em"
        }}>
          🧠 Hệ Thống Đọc Thông Minh với AI
        </h1>
        <p style={{ color: "#9CA3AF", margin: 0, fontSize: "0.95rem" }}>
          Framework <strong style={{ color: "#FF6B35" }}>ACTOR</strong> + Bộ công cụ AI tích hợp
        </p>

        {/* Tab Nav */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
          {[
            { id: "framework", label: "📋 Framework ACTOR" },
            { id: "warnings", label: "⚠️ Cảnh Báo" },
            { id: "ecosystem", label: "🔗 Hệ Thống AI" }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: "0.5rem 1.25rem",
              borderRadius: "2rem",
              border: "1px solid",
              borderColor: activeTab === tab.id ? "#FF6B35" : "rgba(255,255,255,0.15)",
              background: activeTab === tab.id ? "rgba(255,107,53,0.15)" : "transparent",
              color: activeTab === tab.id ? "#FF6B35" : "#9CA3AF",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontFamily: "inherit",
              transition: "all 0.2s"
            }}>{tab.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1.5rem 1rem" }}>

        {/* === FRAMEWORK TAB === */}
        {activeTab === "framework" && (
          <div>
            {/* Step selector */}
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
              {actorData.map((s, i) => (
                <button key={i} onClick={() => setActiveStep(i)} style={{
                  padding: "0.6rem 1rem",
                  borderRadius: "0.75rem",
                  border: `2px solid ${activeStep === i ? s.color : "rgba(255,255,255,0.1)"}`,
                  background: activeStep === i ? `${s.color}22` : "rgba(255,255,255,0.03)",
                  color: activeStep === i ? s.color : "#9CA3AF",
                  cursor: "pointer",
                  fontWeight: "700",
                  fontSize: "0.9rem",
                  fontFamily: "monospace",
                  letterSpacing: "0.05em",
                  transition: "all 0.2s"
                }}>
                  {s.letter} — {s.step}
                </button>
              ))}
            </div>

            {/* Active step card */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${step.color}44`,
              borderRadius: "1.25rem",
              padding: "1.75rem",
              marginBottom: "1.5rem"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{
                  width: "3.5rem", height: "3.5rem", borderRadius: "1rem",
                  background: step.color, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "1.5rem", flexShrink: 0
                }}>{step.icon}</div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontFamily: "monospace", color: step.color, letterSpacing: "0.15em" }}>
                    BƯỚC {actorData.indexOf(step) + 1}/5
                  </div>
                  <h2 style={{ margin: 0, fontSize: "1.4rem", letterSpacing: "-0.01em" }}>
                    {step.step} — {step.viet}
                  </h2>
                </div>
              </div>
              <p style={{ color: "#D1C4B0", margin: "0 0 0.75rem", lineHeight: 1.7, fontSize: "1rem" }}>
                {step.description}
              </p>
              <blockquote style={{
                borderLeft: `3px solid ${step.color}`,
                margin: "0 0 0.75rem 0",
                paddingLeft: "1rem",
                color: step.color,
                fontStyle: "italic",
                fontSize: "0.9rem"
              }}>
                {step.principle}
              </blockquote>
              <div style={{
                background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.2)",
                borderRadius: "0.5rem", padding: "0.6rem 1rem", fontSize: "0.85rem", color: "#FCA5A5"
              }}>
                ❌ Sai lầm thường gặp: {step.mistake}
              </div>
            </div>

            {/* Tools */}
            <h3 style={{ fontSize: "1rem", color: "#9CA3AF", letterSpacing: "0.1em", margin: "0 0 1rem", fontFamily: "monospace" }}>
              🛠️ CÔNG CỤ AI CHO BƯỚC NÀY
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {step.tools.map((tool, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "1rem",
                  padding: "1.25rem",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", gap: "0.5rem" }}>
                    <a href={tool.link} target="_blank" rel="noreferrer" style={{
                      color: "#E8E0D0", fontWeight: "700", fontSize: "1.05rem",
                      textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem"
                    }}>
                      {tool.name} <span style={{ fontSize: "0.75rem", opacity: 0.5 }}>↗</span>
                    </a>
                    <span style={{
                      padding: "0.2rem 0.6rem", borderRadius: "1rem", fontSize: "0.7rem",
                      background: `${step.color}22`, color: step.color, border: `1px solid ${step.color}44`,
                      fontFamily: "monospace", whiteSpace: "nowrap", flexShrink: 0
                    }}>{tool.tag}</span>
                  </div>
                  <div style={{ marginBottom: "0.6rem" }}>
                    <div style={{ fontSize: "0.7rem", color: "#6B7280", letterSpacing: "0.1em", fontFamily: "monospace", marginBottom: "0.3rem" }}>CÁCH DÙNG</div>
                    <p style={{ margin: 0, fontSize: "0.88rem", color: "#C4B79A", lineHeight: 1.6, fontStyle: "italic" }}>{tool.how}</p>
                  </div>
                  <div style={{
                    background: "rgba(255,255,255,0.04)", borderRadius: "0.5rem",
                    padding: "0.5rem 0.75rem", fontSize: "0.82rem", color: "#A8B5C8"
                  }}>
                    💡 {tool.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === WARNINGS TAB === */}
        {activeTab === "warnings" && (
          <div>
            <div style={{ marginBottom: "1.5rem", padding: "1rem 1.25rem", background: "rgba(255,107,53,0.08)", border: "1px solid rgba(255,107,53,0.2)", borderRadius: "1rem" }}>
              <p style={{ margin: 0, color: "#D1C4B0", lineHeight: 1.7 }}>
                Video nhấn mạnh: trong thời đại AI, <strong style={{ color: "#FF6B35" }}>mọi người đều có cùng thông tin</strong>. 
                Lợi thế không nằm ở việc có bao nhiêu thông tin, mà ở việc <strong style={{ color: "#FF6B35" }}>bạn làm gì với nó</strong>.
              </p>
            </div>
            {warnings.map((w, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${w.color}33`,
                borderRadius: "1rem",
                padding: "1.5rem",
                marginBottom: "1rem"
              }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "1.75rem", flexShrink: 0 }}>{w.icon}</span>
                  <div>
                    <h3 style={{ margin: "0 0 0.5rem", color: w.color, fontSize: "1.1rem" }}>{w.title}</h3>
                    <p style={{ margin: 0, color: "#C4B79A", lineHeight: 1.7, fontSize: "0.93rem" }}>{w.desc}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Do vs Don't */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
              <div style={{ background: "rgba(5,150,105,0.08)", border: "1px solid rgba(5,150,105,0.2)", borderRadius: "1rem", padding: "1.25rem" }}>
                <div style={{ color: "#34D399", fontWeight: "700", marginBottom: "1rem" }}>✅ DÙNG AI ĐỂ</div>
                {["Tạo câu hỏi kiểm tra hiểu biết", "Tìm counter-argument, phản biện", "Kết nối ý tưởng với kinh nghiệm cá nhân", "Tạo micro-experiment áp dụng ngay", "So sánh 'bản nén' của bạn với AI"].map((item, i) => (
                  <div key={i} style={{ fontSize: "0.85rem", color: "#A7F3D0", marginBottom: "0.5rem" }}>→ {item}</div>
                ))}
              </div>
              <div style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.2)", borderRadius: "1rem", padding: "1.25rem" }}>
                <div style={{ color: "#F87171", fontWeight: "700", marginBottom: "1rem" }}>❌ KHÔNG DÙNG AI ĐỂ</div>
                {["Đọc tóm tắt thay cho đọc sách", "Copy ghi chú của AI", "Thay thế việc suy nghĩ của bạn", "Tạo kết nối cá nhân (phải tự làm)", "Validate mà không tự verify"].map((item, i) => (
                  <div key={i} style={{ fontSize: "0.85rem", color: "#FCA5A5", marginBottom: "0.5rem" }}>→ {item}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === ECOSYSTEM TAB === */}
        {activeTab === "ecosystem" && (
          <div>
            <div style={{ marginBottom: "1.5rem", padding: "1rem 1.25rem", background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "1rem" }}>
              <p style={{ margin: 0, color: "#D1C4B0", lineHeight: 1.7, fontSize: "0.93rem" }}>
                Dưới đây là hệ thống AI được tổ chức theo <strong style={{ color: "#A78BFA" }}>vai trò trong vòng học tập</strong>, 
                tương ứng với từng bước ACTOR. Dùng kết hợp — không phải thay thế nhau.
              </p>
            </div>

            {/* Workflow diagram */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ fontSize: "0.75rem", color: "#6B7280", fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
                VÒNG HỌC TẬP TÍCH HỢP AI
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", flexWrap: "wrap" }}>
                {actorData.map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                    <div style={{
                      padding: "0.4rem 0.8rem", borderRadius: "0.5rem",
                      background: `${s.color}22`, border: `1px solid ${s.color}44`,
                      color: s.color, fontSize: "0.8rem", fontWeight: "700", fontFamily: "monospace"
                    }}>
                      {s.icon} {s.step}
                    </div>
                    {i < actorData.length - 1 && <span style={{ color: "#4B5563", fontSize: "1rem" }}>→</span>}
                  </div>
                ))}
                <span style={{ color: "#4B5563", fontSize: "1rem" }}>↩</span>
              </div>
            </div>

            {/* AI categories */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {aiEcosystem.map((cat, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "0.875rem",
                  padding: "1rem 1.25rem",
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr 2fr",
                  gap: "0.75rem",
                  alignItems: "center"
                }}>
                  <div style={{ fontWeight: "700", fontSize: "0.9rem" }}>{cat.category}</div>
                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                    {cat.tools.map((t, j) => (
                      <span key={j} style={{
                        padding: "0.2rem 0.6rem", borderRadius: "0.35rem",
                        background: "rgba(255,255,255,0.06)", fontSize: "0.78rem",
                        color: "#C4B79A", border: "1px solid rgba(255,255,255,0.08)"
                      }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "#9CA3AF" }}>{cat.use}</div>
                </div>
              ))}
            </div>

            {/* Quick start */}
            <div style={{ marginTop: "1.5rem", background: "rgba(255,107,53,0.06)", border: "1px solid rgba(255,107,53,0.2)", borderRadius: "1rem", padding: "1.25rem" }}>
              <div style={{ color: "#FF6B35", fontWeight: "700", marginBottom: "0.75rem", fontSize: "0.9rem" }}>⚡ SETUP TỐI THIỂU ĐỂ BẮT ĐẦU NGAY</div>
              {[
                ["1.", "Claude AI hoặc ChatGPT", "— Thinking partner chính cho mọi bước"],
                ["2.", "Notion hoặc Obsidian", "— Nơi lưu ghi chú + action items"],
                ["3.", "Anki", "— Nhớ dài hạn những gì quan trọng"],
                ["4.", "Readwise Reader", "— Highlight + sync về PKM tool"],
              ].map(([num, tool, desc], i) => (
                <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", fontSize: "0.88rem" }}>
                  <span style={{ color: "#FF6B35", fontFamily: "monospace", flexShrink: 0 }}>{num}</span>
                  <span style={{ color: "#E8E0D0", fontWeight: "600" }}>{tool}</span>
                  <span style={{ color: "#9CA3AF" }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.06)", textAlign: "center", fontSize: "0.75rem", color: "#4B5563", fontFamily: "monospace" }}>
          Nguồn: "This Reading System Will Make You Dangerously Smart (with AI)" — Sandeep Swadia (@theMITmonk) • Jun 2026
        </div>
      </div>
    </div>
  );
}
