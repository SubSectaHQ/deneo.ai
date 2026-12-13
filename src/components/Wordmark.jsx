export default function Wordmark({ width = 194 }) {
  return <img src="/deneo-wordmark.webp" alt="Deneo.ai" width={width}
    height={Math.round(width * 150 / 945)} draggable={false} />;
}
