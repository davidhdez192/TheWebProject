import { useEffect } from "react";

type GalleryLightboxProps = {
  src: string;
  title: string;
  description: string;
  onClose: () => void;
  onNavigate: (direction: "next" | "previous") => void;
};

function GalleryLightbox({
  src,
  title,
  description,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        onNavigate("next");
      }

      if (event.key === "ArrowLeft") {
        onNavigate("previous");
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="lightbox-overlay">
      <div className="lightbox-content">
        <button className="lightbox-close" onClick={onClose}>
          *
        </button>

        <div className="lightbox-image">
          <img src={src} alt="Beeg Cat" />
        </div>

        <div className="lightbox-info">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default GalleryLightbox;
