import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/KRW');
    const data = await response.json();

    if (data.result !== 'success') {
      throw new Error('Failed to fetch exchange rates');
    }

    const rates = data.rates;
    const targetCurrencies = ['USD', 'SGD', 'MVR', 'EUR'];
    
    // KRW 기준 환율을 외화 1단위당 KRW 금액으로 변환하여 저장
    // 예: 1 KRW = 0.000677 USD -> 1 USD = 1 / 0.000677 KRW
    const upsertData = targetCurrencies.map(code => {
      const rateToKrw = 1 / rates[code];
      return {
        currency_code: code,
        rate: rateToKrw,
        updated_at: new Date().toISOString(),
      };
    });

    // KRW 자신도 저장 (1:1)
    upsertData.push({
      currency_code: 'KRW',
      rate: 1,
      updated_at: new Date().toISOString(),
    });

    const { error } = await supabase
      .from('exchange_rates')
      .upsert(upsertData, { onConflict: 'currency_code' });

    if (error) throw error;

    return NextResponse.json({ success: true, updated: upsertData });
  } catch (error: unknown) {
    console.error('Sync Error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
