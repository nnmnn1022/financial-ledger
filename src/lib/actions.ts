'use server';

import { supabase } from './supabase';
import { revalidatePath } from 'next/cache';

export async function addExpense(formData: FormData) {
  const item = formData.get('item') as string;
  const category = formData.get('category') as string;
  const originalAmount = parseFloat(formData.get('amount') as string);
  const currency = formData.get('currency') as string;
  const exchangeRate = parseFloat(formData.get('exchangeRate') as string);
  const date = formData.get('date') as string;

  // 모든 지출은 KRW로 환산하여 저장
  const krwAmount = originalAmount * exchangeRate;

  const { error } = await supabase.from('expenses').insert({
    item,
    category,
    amount: krwAmount,
    original_currency: currency,
    exchange_rate: exchangeRate,
    date: date || new Date().toISOString().split('T')[0],
  });

  if (error) {
    console.error('Add Expense Error:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/');
  return { success: true };
}

export async function deleteExpense(id: string) {
  const { error } = await supabase.from('expenses').delete().eq('id', id);

  if (error) {
    console.error('Delete Expense Error:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/');
  return { success: true };
}

export async function getExchangeRates() {
  const { data, error } = await supabase.from('exchange_rates').select('*');
  if (error) return [];
  return data;
}
