import styled from "styled-components";

/* ─── Section header ─────────────────────────────────────────── */

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const SectionTitle = styled.h2`
  font-size: 15px;
  font-weight: 700;
  color: #111;
  letter-spacing: -0.01em;
`;

export const SectionLink = styled.button`
  font-size: 13px;
  color: #1fbc70;
  font-weight: 600;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  &:hover {
    text-decoration: underline;
  }
`;

/* ─── Stat cards ─────────────────────────────────────────────── */

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
`;

export const StatCard = styled.div<{ accent?: string }>`
  background-color: #ffffff;
  border-radius: 16px;
  padding: 22px 24px;
  border: 1px solid #eaeaea;
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background-color: ${({ accent }) => accent ?? "#1fbc70"};
    border-radius: 4px 0 0 4px;
  }
`;

export const StatTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const StatLabel = styled.p`
  font-size: 13px;
  font-weight: 500;
  color: #888;
`;

export const StatEmoji = styled.span`
  font-size: 20px;
`;

export const StatValue = styled.p`
  font-size: 30px;
  font-weight: 800;
  color: #111;
  letter-spacing: -0.02em;
  line-height: 1;
`;

export const StatUnit = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #aaa;
  margin-left: 2px;
`;

export const StatDiff = styled.p<{ positive?: boolean }>`
  font-size: 12px;
  color: ${({ positive }) => (positive ? "#1fbc70" : "#fc324a")};
  font-weight: 600;
`;

/* ─── Two-column layout ──────────────────────────────────────── */

export const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 20px;
  align-items: start;
`;

/* ─── Card (공통) ────────────────────────────────────────────── */

export const Card = styled.div`
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid #eaeaea;
  overflow: hidden;
`;

/* ─── Table ──────────────────────────────────────────────────── */

export const TableWrap = styled.div`
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Thead = styled.thead`
  background-color: #fafafa;
  border-bottom: 1px solid #f0f0f0;
`;

export const Th = styled.th`
  padding: 12px 20px;
  font-size: 12px;
  font-weight: 600;
  color: #888;
  text-align: left;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
`;

export const Tbody = styled.tbody``;

export const Tr = styled.tr`
  border-bottom: 1px solid #f5f5f5;
  transition: background-color 0.1s;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #fafff9;
  }
`;

export const Td = styled.td`
  padding: 14px 20px;
  font-size: 14px;
  color: #333;
  vertical-align: middle;
`;

export const UserCell = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #f0fdf7;
  border: 1.5px solid #c6f0dc;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex-shrink: 0;
`;

export const UserName = styled.span`
  font-weight: 600;
  color: #111;
`;

/* ─── Status badge ───────────────────────────────────────────── */

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  진행중: { bg: "#f0fdf7", color: "#1fbc70" },
  완료: { bg: "#f0f4ff", color: "#4f6ef7" },
  취소: { bg: "#fff0f2", color: "#fc324a" },
  대기: { bg: "#fffbeb", color: "#f59e0b" },
};

export const StatusBadge = styled.span<{ status: string }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background-color: ${({ status }) => STATUS_COLORS[status]?.bg ?? "#f5f5f5"};
  color: ${({ status }) => STATUS_COLORS[status]?.color ?? "#888"};
`;

/* ─── Popular facilities ─────────────────────────────────────── */

export const FacilityList = styled.div`
  padding: 8px 0;
`;

export const FacilityItem = styled.div`
  padding: 14px 20px;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
`;

export const FacilityTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`;

export const FacilityName = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #222;
`;

export const FacilityCount = styled.span`
  font-size: 12px;
  color: #888;
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background-color: #f0f0f0;
  border-radius: 999px;
  overflow: hidden;
`;

export const ProgressFill = styled.div<{ percent: number; color?: string }>`
  height: 100%;
  width: ${({ percent }) => percent}%;
  background-color: ${({ color }) => color ?? "#1fbc70"};
  border-radius: 999px;
  transition: width 0.5s ease;
`;

/* ─── Card header padding ────────────────────────────────────── */

export const CardPad = styled.div`
  padding: 20px 20px 12px;
`;
