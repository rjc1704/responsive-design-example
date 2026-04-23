import { useWindowWidth } from "./hooks/useWindowWidth";
import "./App.css";

// 화면 너비 → 한 번에 가져올 개수
function getPageSize(width) {
  if (width >= 1024) return 4; // 데스크탑
  if (width >= 768) return 2; // 태블릿
  return 1; // 모바일
}

const ALL_IMAGES = [
  "https://picsum.photos/id/1018/600/400",
  "https://picsum.photos/id/1015/600/400",
  "https://picsum.photos/id/1019/600/400",
  "https://picsum.photos/id/1025/600/400",
  "https://picsum.photos/id/1035/600/400",
  "https://picsum.photos/id/1040/600/400",
  "https://picsum.photos/id/1043/600/400",
  "https://picsum.photos/id/1050/600/400",
];

export default function App() {
  const width = useWindowWidth();
  const pageSize = getPageSize(width);

  const images = ALL_IMAGES.filter((_, idx) => idx < pageSize);

  return (
    <ul className="image-grid">
      {images.map((src, i) => (
        <li key={i}>
          <img src={src} alt={`이미지 ${i + 1}`} />
        </li>
      ))}
    </ul>
  );
}
