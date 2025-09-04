'use client';

import { useEffect, useState } from 'react';

export function ImageDebug() {
  const [imageInfo, setImageInfo] = useState({
    accessible: false,
    loaded: false,
    error: null as string | null,
    cssLoaded: false
  });

  useEffect(() => {
    // Test 1: Check if image is accessible via fetch
    fetch('/assets/royal_padel_hero.png')
      .then(response => {
        setImageInfo(prev => ({ ...prev, accessible: response.ok }));
      })
      .catch(err => {
        setImageInfo(prev => ({ ...prev, error: err.message }));
      });

    // Test 2: Check if image loads via Image constructor
    const img = new Image();
    img.onload = () => {
      setImageInfo(prev => ({ ...prev, loaded: true }));
    };
    img.onerror = () => {
      setImageInfo(prev => ({ ...prev, error: 'Image failed to load' }));
    };
    img.src = '/assets/royal_padel_hero.png';

    // Test 3: Check if CSS is applied
    const testElement = document.createElement('div');
    testElement.className = 'hero-bg';
    document.body.appendChild(testElement);
    const styles = window.getComputedStyle(testElement);
    const bgImage = styles.backgroundImage;
    setImageInfo(prev => ({ 
      ...prev, 
      cssLoaded: bgImage.includes('royal_padel_hero.png')
    }));
    document.body.removeChild(testElement);
  }, []);

  return (
    <div className="fixed top-20 right-4 bg-black/80 text-white p-4 rounded-lg text-xs z-50 max-w-xs">
      <h3 className="font-bold mb-2">🔍 Image Debug</h3>
      <div className="space-y-1">
        <div>✅ Fetch accessible: {imageInfo.accessible ? '✅' : '❌'}</div>
        <div>🖼️ Image loaded: {imageInfo.loaded ? '✅' : '❌'}</div>
        <div>🎨 CSS applied: {imageInfo.cssLoaded ? '✅' : '❌'}</div>
        {imageInfo.error && <div>❌ Error: {imageInfo.error}</div>}
      </div>
    </div>
  );
}
