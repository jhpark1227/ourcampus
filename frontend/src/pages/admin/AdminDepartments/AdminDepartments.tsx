import React, { useEffect, useState } from "react";
import * as S from "./AdminDepartments.styled";
import { universityService, Department } from "services/universityService";

interface ModalState {
  open: boolean;
}

const AdminDepartments: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [modal, setModal] = useState<ModalState>({ open: false });
  const [inputValue, setInputValue] = useState("");
  const [inputError, setInputError] = useState("");

  /* ── 데이터 로드 ── */
  useEffect(() => {
    const load = async () => {
      try {
        const universityId = Number(localStorage.getItem('adminUniversityId'));
        const list = await universityService.getDepartments(universityId);
        setDepartments(list);
      } catch {
        // 에러 시 빈 목록 유지
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  /* ── 검색 필터 ── */
  const filtered = departments.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase())
  );

  /* ── 모달 열기 ── */
  const openAdd = () => {
    setInputValue("");
    setInputError("");
    setModal({ open: true });
  };

  const closeModal = () => setModal({ open: false });

  /* ── 저장 (로컬 상태만 반영, API 미연동) ── */
  const handleSave = () => {
    if (!inputValue.trim()) {
      setInputError("학과명을 입력해주세요.");
      return;
    }

    const newDept: Department = {
      id: Date.now(), // 임시 ID
      name: inputValue.trim(),
    };
    setDepartments((prev) => [...prev, newDept]);
    closeModal();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") closeModal();
  };

  /* ── 렌더 ── */
  return (
    <>
      <S.PageHeader>
        <S.PageTitle>전체 학과 목록</S.PageTitle>
      </S.PageHeader>

      <S.Toolbar>
        <S.SearchWrap>
          <S.SearchIcon>🔍</S.SearchIcon>
          <S.SearchInput
            placeholder="학과명으로 검색..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </S.SearchWrap>
        <S.CountText>
          {isLoading ? "로딩 중..." : `총 ${filtered.length}개 학과`}
        </S.CountText>
      </S.Toolbar>

      <S.Card>
        <S.Table>
          <S.Thead>
            <tr>
              <S.Th width="60px">#</S.Th>
              <S.Th>학과명</S.Th>
            </tr>
          </S.Thead>
          <S.Tbody>
            {!isLoading && filtered.length === 0 ? (
              <S.EmptyRow>
                <S.EmptyCell colSpan={3}>
                  {query ? `"${query}"에 해당하는 학과가 없습니다.` : "등록된 학과가 없습니다."}
                </S.EmptyCell>
              </S.EmptyRow>
            ) : (
              filtered.map((dept, index) => (
                <S.Tr key={dept.id}>
                  <S.Td>
                    <S.IndexCell>{index + 1}</S.IndexCell>
                  </S.Td>
                  <S.Td>{dept.name}</S.Td>
                </S.Tr>
              ))
            )}
          </S.Tbody>
        </S.Table>
      </S.Card>

      {/* ── 추가 / 수정 모달 ── */}
      {modal.open && (
        <S.Overlay onClick={closeModal}>
          <S.Modal onClick={(e) => e.stopPropagation()}>
            <S.ModalTitle>학과 추가</S.ModalTitle>

            <S.ModalLabel htmlFor="deptName">학과명</S.ModalLabel>
            <S.ModalInput
              id="deptName"
              placeholder="예) 컴퓨터공학과"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setInputError("");
              }}
              onKeyDown={handleKeyDown}
              hasError={!!inputError}
              autoFocus
            />
            {inputError && <S.ModalError>{inputError}</S.ModalError>}

            <S.ModalActions>
              <S.CancelButton onClick={closeModal}>취소</S.CancelButton>
              <S.SaveButton onClick={handleSave}>추가</S.SaveButton>
            </S.ModalActions>
          </S.Modal>
        </S.Overlay>
      )}
    </>
  );
};

export default AdminDepartments;
