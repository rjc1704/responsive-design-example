import "./App.css";

const images = [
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
