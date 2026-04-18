import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function generateVideoThumbnail(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.preload = 'auto'; // More aggressive than metadata
    video.crossOrigin = 'anonymous';
    video.src = url;
    video.muted = true;
    video.playsInline = true;
    
    // Safety timeout
    const timeout = setTimeout(() => {
      video.remove();
      reject(new Error('Thumbnail generation timed out'));
    }, 8000); // 8 seconds for slow networks

    video.onloadeddata = () => {
      // Seek to 1s or half duration
      video.currentTime = Math.min(1, video.duration / 2 || 1);
    };
    
    video.onseeked = () => {
      try {
        const canvas = document.createElement('canvas');
        // Ensure we have dimensions
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 360;
        
        const ctx = canvas.getContext('2d');
        if (ctx && video.videoWidth > 0) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          clearTimeout(timeout);
          resolve(dataUrl);
        } else {
          // If width is 0, we might need to wait more or it's a fail
          // But we'll try once and if fail, reject
          reject(new Error('Video dimensions zero or context failed'));
        }
      } catch (err) {
        reject(err);
      } finally {
        video.remove();
      }
    };

    video.onerror = () => {
      clearTimeout(timeout);
      video.remove();
      reject(new Error('Video load failed'));
    };
  });
}
