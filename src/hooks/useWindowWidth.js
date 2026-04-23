import { useState, useEffect } from "react";

// 화면 너비를 추적하는 커스텀 훅 (디바운싱 적용)
// 리사이즈가 멈춘 뒤 300ms가 지나야 width가 갱신됩니다.
export function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    let timerId;

    function handleResize() {
      // 이전에 예약해둔 setTimeout을 취소하고 새로 예약
      // → resize가 계속 터지는 동안에는 setWidth가 실행되지 않음
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        setWidth(window.innerWidth);
      }, 300);
    }

    window.addEventListener("resize", handleResize);

    // 컴포넌트가 사라질 때 정리 (메모리 누수 방지)
    return () => {
      clearTimeout(timerId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return width;
}
