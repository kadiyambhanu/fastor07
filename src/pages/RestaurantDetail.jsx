import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchRestaurantById } from '../api/apiService';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [logoPosition, setLogoPosition] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [canvasReady, setCanvasReady] = useState(false);

  // Fastor logo as base64 (simple placeholder - you can replace with actual logo)
  const fastorLogoBase64 = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzIwNjNiOCIgcng9IjIwIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI0MCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj5GQVNUT1I8L3RleHQ+Cjwvc3ZnPg==';

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const loadRestaurant = async () => {
      try {
        setLoading(true);
        const response = await fetchRestaurantById(id);
        setRestaurant(response.data);
        setError(null);
      } catch (err) {
        setError('Restaurant not found');
        console.error('Error fetching restaurant:', err);
      } finally {
        setLoading(false);
      }
    };

    loadRestaurant();
  }, [id, navigate]);

  useEffect(() => {
    if (!restaurant || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    const restaurantImg = new Image();
    const logoImg = new Image();

    restaurantImg.crossOrigin = 'Anonymous';
    restaurantImg.src = restaurant.imageURL;
    logoImg.src = fastorLogoBase64;

    let restaurantImgLoaded = false;
    let logoImgLoaded = false;

    const checkBothLoaded = () => {
      if (restaurantImgLoaded && logoImgLoaded) {
        setImagesLoaded(true);
        setCanvasReady(true);
        // Set initial logo position to center
        const logoSize = 120;
        setLogoPosition({
          x: (canvas.width / 2) - (logoSize / 2),
          y: (canvas.height / 2) - (logoSize / 2),
        });
      }
    };

    restaurantImg.onload = () => {
      restaurantImgLoaded = true;
      checkBothLoaded();
    };

    logoImg.onload = () => {
      logoImgLoaded = true;
      checkBothLoaded();
    };

    restaurantImg.onerror = () => {
      setError('Failed to load restaurant image');
    };

    logoImg.onerror = () => {
      setError('Failed to load Fastor logo');
    };

    // Store images in refs for later use
    canvas.restaurantImg = restaurantImg;
    canvas.logoImg = logoImg;
  }, [restaurant]);

  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const restaurantImg = canvas.restaurantImg;
    const logoImg = canvas.logoImg;
    const logoSize = 120;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw restaurant image (base layer)
    ctx.drawImage(restaurantImg, 0, 0, canvas.width, canvas.height);

    // Draw logo (superimposed)
    ctx.drawImage(logoImg, logoPosition.x, logoPosition.y, logoSize, logoSize);
  }, [logoPosition, imagesLoaded]);

  const handleMouseDown = (e) => {
    if (!canvasReady) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mouseX = (e.clientX - rect.left) * scaleX;
    const mouseY = (e.clientY - rect.top) * scaleY;
    const logoSize = 120;

    // Check if click is within logo bounds
    if (
      mouseX >= logoPosition.x &&
      mouseX <= logoPosition.x + logoSize &&
      mouseY >= logoPosition.y &&
      mouseY <= logoPosition.y + logoSize
    ) {
      setIsDragging(true);
      setDragOffset({
        x: mouseX - logoPosition.x,
        y: mouseY - logoPosition.y,
      });
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !canvasReady) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mouseX = (e.clientX - rect.left) * scaleX;
    const mouseY = (e.clientY - rect.top) * scaleY;
    const logoSize = 120;

    // Calculate new position with bounds checking
    let newX = mouseX - dragOffset.x;
    let newY = mouseY - dragOffset.y;

    // Keep logo within canvas bounds
    newX = Math.max(0, Math.min(newX, canvas.width - logoSize));
    newY = Math.max(0, Math.min(newY, canvas.height - logoSize));

    setLogoPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    if (!canvasReady) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const touch = e.touches[0];
    const touchX = (touch.clientX - rect.left) * scaleX;
    const touchY = (touch.clientY - rect.top) * scaleY;
    const logoSize = 120;

    if (
      touchX >= logoPosition.x &&
      touchX <= logoPosition.x + logoSize &&
      touchY >= logoPosition.y &&
      touchY <= logoPosition.y + logoSize
    ) {
      setIsDragging(true);
      setDragOffset({
        x: touchX - logoPosition.x,
        y: touchY - logoPosition.y,
      });
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !canvasReady) return;
    e.preventDefault();

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const touch = e.touches[0];
    const touchX = (touch.clientX - rect.left) * scaleX;
    const touchY = (touch.clientY - rect.top) * scaleY;
    const logoSize = 120;

    let newX = touchX - dragOffset.x;
    let newY = touchY - dragOffset.y;

    newX = Math.max(0, Math.min(newX, canvas.width - logoSize));
    newY = Math.max(0, Math.min(newY, canvas.height - logoSize));

    setLogoPosition({ x: newX, y: newY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleShare = async () => {
    if (!navigator.share) {
      alert('Web Share API is not supported in this browser. Please try on a mobile device or update your browser.');
      return;
    }

    try {
      const canvas = canvasRef.current;
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, 'image/png')
      );
      const file = new File([blob], `Fastor-${restaurant.name}.png`, {
        type: 'image/png',
      });

      await navigator.share({
        files: [file],
        title: `Check out ${restaurant.name}!`,
        text: `I superimposed the Fastor logo on this amazing restaurant photo!`,
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Sharing failed:', error);
        alert('Failed to share image. Please try again.');
      }
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `Fastor-${restaurant.name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleResetPosition = () => {
    const canvas = canvasRef.current;
    const logoSize = 120;
    setLogoPosition({
      x: (canvas.width / 2) - (logoSize / 2),
      y: (canvas.height / 2) - (logoSize / 2),
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading restaurant...</p>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-red-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => navigate('/list')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate('/list')}
          className="mb-6 flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Restaurants
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {restaurant.name}
            </h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 text-yellow-400 mr-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-semibold">{restaurant.rating}</span>
              </div>
              <span>•</span>
              <span>{restaurant.cuisine}</span>
            </div>
            <p className="text-gray-600 mt-2 flex items-center">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
              </svg>
              {restaurant.address}
            </p>
          </div>

          <div className="p-6">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Superimposed Image
              </h2>
              <p className="text-gray-600 text-sm mb-4">
                🎯 <strong>Bonus Feature:</strong> Drag the Fastor logo to reposition it anywhere on the image!
              </p>
            </div>

            <div
              ref={containerRef}
              className="relative bg-gray-100 rounded-lg overflow-hidden shadow-inner"
            >
              <canvas
                ref={canvasRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className={`w-full h-auto ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                style={{ maxWidth: '100%', display: 'block' }}
              />
              {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mb-2"></div>
                    <p className="text-gray-600">Preparing image...</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={handleShare}
                disabled={!imagesLoaded}
                className="flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                Share Image
              </button>

              <button
                onClick={handleDownload}
                disabled={!imagesLoaded}
                className="flex items-center justify-center bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download
              </button>

              <button
                onClick={handleResetPosition}
                disabled={!imagesLoaded}
                className="flex items-center justify-center bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Reset Position
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;

