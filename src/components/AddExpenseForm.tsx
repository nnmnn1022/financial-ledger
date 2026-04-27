'use client';

import { useState } from 'react';
import { addExpense } from '@/lib/actions';
import './components.css';

interface Rate {
  currency_code: string;
  rate: number;
}

export default function AddExpenseForm({ initialRates }: { initialRates: Rate[] }) {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('KRW');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const exchangeRate = initialRates.find((r) => r.currency_code === currency)?.rate || 1;
  const krwPreview = amount ? (parseFloat(amount) * exchangeRate).toLocaleString() : '0';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append('exchangeRate', exchangeRate.toString());

    const result = await addExpense(formData);
    if (result.success) {
      setAmount('');
      (e.target as HTMLFormElement).reset();
      setCurrency('KRW');
    } else {
      alert('저장에 실패했습니다: ' + result.error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="formCard card">
      <form onSubmit={handleSubmit} className="formGrid">
        <div className="fullWidth">
          <label className="label">지출 항목</label>
          <input name="item" className="inputField" placeholder="예: 싱가포르 칠리크랩" required />
        </div>
        
        <div>
          <label className="label">카테고리</label>
          <select name="category" className="inputField">
            <option value="식비">🍔 식비</option>
            <option value="교통">🚕 교통</option>
            <option value="숙박">🏨 숙박</option>
            <option value="관광">🎡 관광</option>
            <option value="쇼핑">🛍️ 쇼핑</option>
            <option value="기타">✨ 기타</option>
          </select>
        </div>

        <div>
          <label className="label">날짜</label>
          <input type="date" name="date" className="inputField" defaultValue={new Date().toISOString().split('T')[0]} />
        </div>

        <div>
          <label className="label">통화</label>
          <select 
            name="currency" 
            className="inputField" 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value)}
          >
            {initialRates.map(r => (
              <option key={r.currency_code} value={r.currency_code}>{r.currency_code}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">금액</label>
          <input 
            type="number" 
            step="any"
            name="amount" 
            className="inputField" 
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required 
          />
        </div>

        <div className="fullWidth preview">
          입력 금액: {krwPreview} KRW (환율: {exchangeRate.toFixed(2)})
        </div>

        <button type="submit" className="submitBtn fullWidth" disabled={isSubmitting}>
          {isSubmitting ? '저장 중...' : '기록하기'}
        </button>
      </form>
    </div>
  );
}
