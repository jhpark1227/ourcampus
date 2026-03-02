import React from "react";
import ComingSoon from "components/admin/ComingSoon";

const AdminNotices: React.FC = () => (
  <ComingSoon
    icon="📢"
    title="공지사항 관리"
    features={[
      "공지 목록 조회 및 검색",
      "공지 작성 · 수정 · 삭제",
      "상단 고정(핀) 설정",
      "카테고리 분류 및 태그 관리",
      "예약 발행 · 임시저장",
    ]}
  />
);

export default AdminNotices;
