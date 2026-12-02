import React, { useEffect, useState } from "react";
import * as S from "./AdminBuildingChangeModal.styled";
import { adminBuildingService } from "services/adminBuildingService";
import { Building } from "types";

interface Props {
  facilityId: number;
  currentBuildingId?: number;
  onClose: () => void;
  onSuccess: (building: Building) => void;
}

const AdminBuildingChangeModal: React.FC<Props> = ({
  facilityId,
  currentBuildingId,
  onClose,
  onSuccess,
}) => {
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [changingId, setChangingId] = useState<number | null>(null);

  useEffect(() => {
    const universityId = Number(localStorage.getItem("adminUniversityId"));
    adminBuildingService
      .getBuildings(universityId)
      .then(setBuildings)
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = buildings.filter(
    (b) =>
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = async (building: Building) => {
    if (building.id === currentBuildingId || changingId !== null) return;
    setChangingId(building.id);
    try {
      await adminBuildingService.assignFacilityToBuilding(facilityId, building.id);
      onSuccess(building);
    } catch {
      setChangingId(null);
    }
  };

  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalBox onClick={(e) => e.stopPropagation()}>

        <S.ModalHeader>
          <S.ModalTitle>건물 변경</S.ModalTitle>
          <S.CloseButton onClick={onClose}>✕</S.CloseButton>
        </S.ModalHeader>

        <S.ModalBody>
          <S.SearchWrap>
            <S.SearchIcon>🔍</S.SearchIcon>
            <S.SearchInput
              placeholder="건물명 또는 약칭으로 검색..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </S.SearchWrap>

          <S.BuildingList>
            {isLoading ? (
              <S.StatusText>불러오는 중...</S.StatusText>
            ) : filtered.length === 0 ? (
              <S.StatusText>검색 결과가 없습니다.</S.StatusText>
            ) : (
              filtered.map((building) => {
                const isCurrent = building.id === currentBuildingId;
                const isChanging = changingId === building.id;
                return (
                  <S.BuildingItem
                    key={building.id}
                    isCurrent={isCurrent}
                    onClick={() => handleSelect(building)}
                  >
                    {building.thumbnailImage ? (
                      <S.BuildingThumb src={building.thumbnailImage} alt={building.name} />
                    ) : (
                      <S.BuildingThumbPlaceholder>🏢</S.BuildingThumbPlaceholder>
                    )}
                    <S.BuildingInfo>
                      <S.BuildingName>{building.name}</S.BuildingName>
                      <S.BuildingLabel>{building.label}</S.BuildingLabel>
                    </S.BuildingInfo>
                    <S.StatusChip isCurrent={isCurrent}>
                      {isChanging ? "변경 중..." : isCurrent ? "현재 건물" : "선택"}
                    </S.StatusChip>
                  </S.BuildingItem>
                );
              })
            )}
          </S.BuildingList>
        </S.ModalBody>

      </S.ModalBox>
    </S.ModalOverlay>
  );
};

export default AdminBuildingChangeModal;
