import { supabase } from '@/lib/supabase';
import { getExchangeRates } from '@/lib/actions';
import AddExpenseForm from '@/components/AddExpenseForm';
import SyncRatesButton from '@/components/SyncRatesButton';
import '@/components/components.css';

export const dynamic = 'force-dynamic';

async function getExpenses() {
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .order('date', { ascending: false })
    .order('created_at', { ascending: false });
  
  if (error) return [];
  return data;
}

export default async function HomePage() {
  const expenses = await getExpenses();
  const rates = await getExchangeRates();

  const totalKrw = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

  return (
    <main className="container">
      <header style={{ marginBottom: 'var(--spacing-xl)', textAlign: 'center' }}>
        <h2 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-xs)' }}>
          총 지출액
        </h2>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>
          ₩ {totalKrw.toLocaleString()}
        </h1>
        <SyncRatesButton />
      </header>

      <AddExpenseForm initialRates={rates} />

      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-md)' }}>
          최근 지출 내역
        </h2>
        <div className="expenseList">
          {expenses.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 'var(--spacing-xl)' }}>
              아직 기록된 지출이 없습니다.
            </p>
          ) : (
            expenses.map((expense) => {
              const originalAmount = expense.amount / expense.exchange_rate;
              return (
                <div key={expense.id} className="expenseItem card">
                  <div className="expenseInfo">
                    <h3>{expense.item}</h3>
                    <p>{expense.category} • {expense.date}</p>
                  </div>
                  <div className="expenseAmount">
                    <div className="mainAmount">₩ {Number(expense.amount).toLocaleString()}</div>
                    <div className="subAmount">
                      {expense.original_currency} {originalAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}
