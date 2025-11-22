
'use client';

export default function GlobalBackgroundVideo() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover transform -translate-x-1/2 -translate-y-1/2"
            >
            <source
                src="https://firebasestorage.googleapis.com/v0/b/studio-9184077163-e6f0d.firebasestorage.app/o/7565896-hd_1080_1920_25fps.mp4?alt=media&token=a6e74959-03d5-44f9-93b0-6c57d130649f"
                type="video/mp4"
            />
            Your browser does not support the video tag.
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>
    </div>
  );
}
