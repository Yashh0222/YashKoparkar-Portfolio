import React, { useState } from "react";

function ImageSkeleton({ height = "200px", width = "100%", className = "" }) {
  return (
    <div 
      className={`image-skeleton ${className}`}
      style={{ 
        height, 
        width, 
        background: "linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.5s infinite"
      }}
    />
  );
}

export function LazyImage({ src, alt, className = "", style = {} }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <>
      {!loaded && !error && <ImageSkeleton height={style.height || "200px"} width={style.width || "100%"} />}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loaded ? "" : "hidden"}`}
        style={{ ...style, display: loaded ? "block" : "none" }}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        loading="lazy"
      />
    </>
  );
}

export default ImageSkeleton;