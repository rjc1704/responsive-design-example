import { useMediaQuery } from "react-responsive";

// 현재 화면 크기에 맞는 pageSize를 반환하는 커스텀 훅
// react-responsive가 내부적으로 matchMedia를 사용하므로
// 브레이크포인트를 넘을 때만 리렌더가 발생합니다.
export function usePageSize() {
  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const isTablet = useMediaQuery({ minWidth: 768 });

  if (isDesktop) return 4; // 데스크탑
  if (isTablet) return 2; // 태블릿
  return 1; // 모바일
}
