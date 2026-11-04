// Nhan phan loai binh luan dung cho UI Studio (logic phan tich nam o backend)
export type CommentLabel = "QUESTION" | "SUGGESTION" | "ISSUE" | "PRAISE" | "SPAM" | "OTHER";

export const LABEL_META: Record<CommentLabel, { name: string; color: string }> = {
  QUESTION: { name: "Câu hỏi", color: "#0EA5E9" },
  SUGGESTION: { name: "Góp ý", color: "#8B5CF6" },
  ISSUE: { name: "Vấn đề", color: "#F43F5E" },
  PRAISE: { name: "Khen ngợi", color: "#10B981" },
  SPAM: { name: "Spam", color: "#64748B" },
  OTHER: { name: "Khác", color: "#94A3B8" },
};
