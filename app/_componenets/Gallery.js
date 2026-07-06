"use client";

import { useState } from "react";
import ImageCard from "./ImageCard";
import styles from "./Gallery.module.css";

export default function Gallery({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const buildAltText = (img) => {
    if (img.alt) return img.alt;
    const title = img.title || "Abstract artwork";
    return `${title} by the artist, an abstract acrylic or oil painting on canvas`;
  };

  return (
    <>
      <div className={styles.gallery}>
        {images.map((img, index) => (
          <div key={index} onClick={() => setSelectedImage(img)}>
            <ImageCard
              src={img.src}
              alt={buildAltText(img)}
              title={img.title}
              loading={index < 4 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className={styles.modal} onClick={() => setSelectedImage(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={buildAltText(selectedImage)} />
            <p>{selectedImage.title}</p>

            <button onClick={() => setSelectedImage(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}