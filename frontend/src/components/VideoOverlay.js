import { useState, useRef, useEffect } from 'react';

const videoFiles = [
  '/videos/video1.mp4',
  '/videos/video2.mp4',
  '/videos/video3.mp4'
];

const VideoOverlay = ({ onClose }) => {
  const videoRef = useRef(null);
  const [videoSrc] = useState(() => {
    const randomIndex = Math.floor(Math.random() * videoFiles.length);
    return videoFiles[randomIndex];
  });

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(err => console.log('Autoplay blocked:', err));
    }
  }, []);

  const handleClose = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-[200] bg-black flex items-center justify-center cursor-pointer"
      onClick={handleClose}
      onTouchStart={handleClose}
      data-testid="video-overlay"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        autoPlay
        playsInline
        onEnded={handleClose}
        data-testid="inactivity-video"
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  );
};

export default VideoOverlay;
