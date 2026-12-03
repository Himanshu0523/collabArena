import { useEffect, useRef } from 'react';
import Spinner from '@/shared/components/Spinner/Spinner';

export default function InfiniteScroll({ 
  children, 
  onLoadMore, 
  hasMore, 
  loading 
}) {
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, loading, onLoadMore]);

  return (
    <div>
      {children}
      <div ref={observerRef} className="py-4">
        {loading && <Spinner />}
        {!hasMore && (
          <p className="text-center text-gray-500 text-sm">No more items</p>
        )}
      </div>
    </div>
  );
}