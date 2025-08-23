import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// import "./style.css";

gsap.registerPlugin(ScrollTrigger);

export default function TurkeyMapScroll() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const frameCount = 16; // toplam resim sayısı
    const currentFrame = (index) =>
      `/images/canvas/turkey_${index.toString().padStart(3, "0")}.jpeg`;

    const images = [];
    const imgSeq = { frame: 1 };

    // resimleri önceden yükle
    for (let i = 1; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    gsap.to(imgSeq, {
      frame: frameCount,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        scrub: 1.5,
        pin: canvas,
        start: "top top",
        end: "+=1500", // scroll uzunluğu, body büyümez
      },
      onUpdate: render,
    });

    // images[0].onload = render;

    function render() {


      context.clearRect(0, 0, canvas.width, canvas.height);
      const img = images[imgSeq.frame];
      if (img) {
        // Görseli ekrana ortalı çizelim
        const scale = Math.max(
          canvas.width / img.width,
          (canvas.height / img.height) * 0.5
        );
        const x = canvas.width / 2 - (img.width / 2) * scale;
        const y = canvas.height / 2 - (img.height / 2) * scale;
        context.drawImage(
          img,
          x,
          y,
          img.width * scale,
          img.height * scale
        );
      }
    }

    // cleanup
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <canvas ref={canvasRef} />;


}
