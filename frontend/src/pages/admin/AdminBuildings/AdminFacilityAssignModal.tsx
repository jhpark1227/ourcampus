import React, { useState, useEffect, useRef } from "react";
import * as S from "./AdminFacilityAssignModal.styled";
import { facilityService, FacilityDetail } from "services/facilityService";
import { adminBuildingService } from "services/adminBuildingService";

interface Props {
  buildingId: number;
  onClose: () => void;
  onSuccess: () => void;
}

const AdminFacilityAssignModal: React.FC<Props> = ({ buildingId, onClose, onSuccess }) => {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<FacilityDetail[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [assigningId, setAssigningId] = useState<number | null>(null);
  const [assignedIds, setAssignedIds] = useState<Set<number>>(new Set());
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!keyword.trim()) {
      setResults([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setIsSearching(true);
      try {
        const data = await facilityService.searchFacilities(keyword);
        setResults(data);
      } catch {
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [keyword]);

  const handleAssign = async (facilityId: number) => {
    setAssigningId(facilityId);
    try {
      await adminBuildingService.assignFacilityToBuilding(facilityId, buildingId);
      setAssignedIds((prev) => new Set(prev).add(facilityId));
      onSuccess();
    } catch {
      // 실패 시 버튼 복구
    } finally {
      setAssigningId(null);
    }
  };

  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalBox onClick={(e) => e.stopPropagation()}>

        <S.ModalHeader>
          <S.ModalTitle>시설 배정</S.ModalTitle>
          <S.CloseButton onClick={onClose}>✕</S.CloseButton>
        </S.ModalHeader>

        <S.ModalBody>
          <S.SearchWrap>
            <S.SearchIcon>🔍</S.SearchIcon>
            <S.SearchInput
              placeholder="시설명으로 검색..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              autoFocus
            />
          </S.SearchWrap>

          <S.ResultList>
            {isSearching ? (
              <S.StatusText>검색 중...</S.StatusText>
            ) : !keyword.trim() ? (
              <S.StatusText>시설명을 입력하여 검색하세요.</S.StatusText>
            ) : results.length === 0 ? (
              <S.StatusText>검색 결과가 없습니다.</S.StatusText>
            ) : (
              results.map((f) => {
                const isDone = assignedIds.has(f.id);
                return (
                  <S.ResultItem key={f.id}>
                    {f.imageUrl ? (
                      <S.ResultThumb src={f.imageUrl} alt={f.name} />
                    ) : (
                      <S.ResultThumbPlaceholder>🏛️</S.ResultThumbPlaceholder>
                    )}
                    <S.ResultInfo>
                      <S.ResultName>{f.name}</S.ResultName>
                      <S.ResultSub>
                        {f.building?.name ?? "건물 미배정"}
                      </S.ResultSub>
                    </S.ResultInfo>
                    <S.AssignButton
                      isDone={isDone}
                      onClick={() => !isDone && handleAssign(f.id)}
                      disabled={assigningId === f.id || isDone}
                    >
                      {assigningId === f.id ? "배정 중..." : isDone ? "완료 ✓" : "배정"}
                    </S.AssignButton>
                  </S.ResultItem>
                );
              })
            )}
          </S.ResultList>
        </S.ModalBody>

      </S.ModalBox>
    </S.ModalOverlay>
  );
};

export default AdminFacilityAssignModal;
