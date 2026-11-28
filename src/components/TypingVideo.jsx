import React, { useEffect, useRef, useState } from "react";

export default function TypingVideo() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      },
      {
        threshold: 0.15,
        rootMargin: "100px",
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full flex items-center justify-center select-none"
    >
      <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
        {/* Soft seamless blend container */}
        <div
          className="relative w-full h-full flex items-center justify-center bg-white overflow-hidden"
          style={{
            maskImage: "radial-gradient(ellipse 92% 92% at 50% 50%, black 58%, rgba(0,0,0,0.85) 72%, transparent 96%)",
            WebkitMaskImage: "radial-gradient(ellipse 92% 92% at 50% 50%, black 58%, rgba(0,0,0,0.85) 72%, transparent 96%)",
          }}
        >
          {inView ? (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              disableRemotePlayback
              poster="/hero-typing-poster.webp"
              className="w-full h-full object-contain pointer-events-none"
              style={{
                backgroundColor: "#ffffff",
              }}
            >
              <source src="/hero-typing.webm" type="video/webm" />
              <source src="/hero-typing.mp4" type="video/mp4" />
            </video>
          ) : (
            <picture className="w-full h-full">
              <source srcSet="/hero-typing-poster.webp" type="image/webp" />
              <img
                src="/hero-typing-poster.jpg"
                alt="Sara Ribeiro typing"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </picture>
          )}
        </div>
      </div>
    </div>
  );
}
