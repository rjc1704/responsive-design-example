import { useState, useEffect } from "react";

// 화면 너비 → 한 번에 가져올 개수
function getPageSize(width) {
  if (width >= 1024) return 4; // 데스크탑
  if (width >= 768) return 2; // 태블릿
  return 1; // 모바일
}

// 현재 화면 크기에 맞는 pageSize를 반환하는 커스텀 훅 (디바운싱 적용)
// 리사이즈가 멈춘 뒤 300ms가 지나야 pageSize가 갱신됩니다.
export function usePageSize() {
  const [pageSize, setPageSize] = useState(() => getPageSize(window.innerWidth));

  useEffect(() => {
    let timerId;

    function handleResize() {
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        setPageSize(getPageSize(window.innerWidth));
      }, 300);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timerId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return pageSize;
}
