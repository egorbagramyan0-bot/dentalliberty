import { LoaderVisual } from "./loader-visual";

export default function Loading() {
  return (
    <div className="site-loader site-loader-fallback is-visible" role="status" aria-label="Загрузка страницы">
      <LoaderVisual />
    </div>
  );
}
