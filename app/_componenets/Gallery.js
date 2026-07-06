"use client";

import { useState } from "react";
import ImageCard from "./ImageCard";
import styles from "./Gallery.module.css";

export default function Gallery({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <div className={styles.gallery}>
        {images.map((img, index) => (
          <div key={index} onClick={() => setSelectedImage(img)}>
            <ImageCard
              src={img.src}
              alt={img.alt}
              title={img.title}
            />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className={styles.modal} onClick={() => setSelectedImage(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <p>{selectedImage.title}</p>

            <button onClick={() => setSelectedImage(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}