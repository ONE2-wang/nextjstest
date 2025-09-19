'use client' // 因为使用了 useState 和 useEffect，需要标记为客户端组件

import { useState, useEffect } from 'react';
import Loading from '@/app/dashboard/loading';
export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 模拟 3 秒的异步操作
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer); // 组件卸载时清除定时器
  }, []);

  if (isLoading) {
    // 这里可以返回 null，因为 loading.tsx 会接管加载状态的显示
    return null;
  }

  return <p>dashboard page</p>;
}