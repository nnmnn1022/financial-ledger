'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SyncRatesButton() {
  const [isSyncing, setIsSyncing] = useState(false);
  const router = useRouter();

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/cron/sync-rates');
      if (res.ok) {
        alert('환율이 동기화되었습니다.');
        router.refresh();
      } else {
        alert('동기화 실패');
      }
    } catch {
      alert('동기화 오류');
    }
    setIsSyncing(false);
  };

  return (
    <button 
      onClick={handleSync} 
      disabled={isSyncing}
      style={{
        fontSize: '0.75rem',
        padding: 'var(--spacing-xs) var(--spacing-sm)',
        color: 'var(--text-muted)',
        border: '1px solid #e2e8f0',
        borderRadius: 'var(--radius)',
        marginTop: 'var(--spacing-xs)'
      }}
    >
      {isSyncing ? '동기화 중...' : '🔄 환율 동기화'}
    </button>
  );
}
