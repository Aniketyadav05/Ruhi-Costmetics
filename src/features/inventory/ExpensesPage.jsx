import { useState, useMemo } from 'react';
import { ArrowUp, Package, Zap, Users, Megaphone, MoreHorizontal, IndianRupee, Clock, Wallet } from 'lucide-react';
import { useToast } from '../../components/ui/ToastProvider';
import * as api from '../../api/sheets';
import Header from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatCurrency } from '../../utils/formatters';
import { useLocalExpenses } from '../../hooks/useLocalExpenses';

const CATEGORIES = [
  { id: 'Inventory', label: 'Inventory', icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'Utilities', label: 'Utilities', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { id: 'Salary', label: 'Staff', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'Marketing', label: 'Ads', icon: Megaphone, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'Other', label: 'Other', icon: MoreHorizontal, color: 'text-gray-500', bg: 'bg-gray-500/10' }
];

export default function ExpensesPage() {
  const { showToast } = useToast();
  const { history, addLocalExpense } = useLocalExpenses();
  
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[1].id);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!desc || !amount) {
      showToast({ type: 'warning', message: 'Fill required fields' });
      return;
    }
    setSaving(true);
    try {
      const expenseData = {
        description: `${category}: ${desc}`,
        amount: Number(amount),
        rawCategory: category,
        rawDesc: desc
      };
      
      const result = await api.addExpense({
        expenseType: category,
        amount: expenseData.amount,
        notes: desc
      });
      
      if (!result.success) throw new Error(result.error);
      
      showToast({ type: 'success', message: 'Expense recorded' });
      addLocalExpense(expenseData);
      
      setDesc('');
      setAmount('');
    } catch (err) {
      showToast({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const currentMonthTotal = useMemo(() => {
    const now = new Date();
    return history
      .filter(h => new Date(h.date).getMonth() === now.getMonth())
      .reduce((sum, h) => sum + h.amount, 0);
  }, [history]);

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[var(--color-bg)] pb-safe animate-in fade-in duration-300">
      <Header title="Expenses" maxWidth="max-w-7xl mx-auto" />
      
      <div className="p-4 sm:p-[var(--space-6)] max-w-7xl mx-auto w-full space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            <Card className="!p-5 sm:!p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-0 relative overflow-hidden group">
              <h2 className="text-[18px] font-semibold text-[var(--color-text)] mb-6 flex items-center">
                New Expense
              </h2>
              
              <form onSubmit={handleSave} className="space-y-6 relative">
                {/* Amount Input - Premium Massive Format */}
                <div className="flex flex-col items-center justify-center py-4">
                  <div className="relative flex items-center justify-center w-full">
                    <span className="text-[var(--color-text-muted)] font-medium text-[32px] absolute left-4 sm:left-8">₹</span>
                    <input 
                      type="number" 
                      inputMode="decimal"
                      placeholder="0" 
                      value={amount} 
                      onChange={e => setAmount(e.target.value)} 
                      required 
                      className="w-full h-[80px] text-center bg-transparent text-[48px] sm:text-[56px] font-bold text-[var(--color-text)] tracking-tight outline-none placeholder:text-[var(--color-text-muted)]/30 tabular-nums focus:ring-0"
                    />
                  </div>
                  <div className="h-[2px] w-full max-w-[200px] bg-gradient-to-r from-transparent via-[var(--color-danger)]/30 to-transparent mt-2" />
                </div>

                {/* Category Grid */}
                <div>
                  <label className="block text-[13px] font-medium text-[var(--color-text-sec)] mb-3">Category</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {CATEGORIES.map(cat => {
                      const isActive = category === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategory(cat.id)}
                          className={`flex flex-col items-center justify-center py-3 px-2 rounded-[var(--radius-md)] transition-all duration-200 outline-none ${
                            isActive 
                              ? `bg-[var(--color-bg)] shadow-[inset_0_0_0_2px_var(--color-danger)] ${cat.color}` 
                              : 'bg-[var(--color-bg-sec)] text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)]'
                          }`}
                        >
                          <cat.icon size={20} className={`mb-1.5 ${isActive ? cat.color : 'text-[var(--color-text-muted)]'}`} strokeWidth={isActive ? 2.5 : 2} />
                          <span className="text-[11px] font-medium">{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description Input */}
                <div className="relative">
                  <input 
                    type="text" 
                    id="desc"
                    placeholder=" "
                    value={desc} 
                    onChange={e => setDesc(e.target.value)} 
                    required 
                    className="peer w-full h-[56px] px-4 pt-4 pb-1 rounded-[var(--radius-md)] bg-[var(--color-input)] text-[15px] text-[var(--color-text)] outline-none focus:bg-[var(--color-surface)] shadow-[inset_0_0_0_1px_var(--color-input-border)] focus:shadow-[inset_0_0_0_2px_var(--color-danger)] transition-all"
                  />
                  <label htmlFor="desc" className="absolute left-4 top-4 text-[var(--color-text-muted)] text-[15px] pointer-events-none transition-all duration-200 peer-focus:-translate-y-2.5 peer-focus:text-[11px] peer-focus:text-[var(--color-danger)] peer-focus:font-medium peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium">
                    What was this for?
                  </label>
                </div>

                <Button type="submit" className="w-full h-[56px] text-[16px] font-semibold bg-[var(--color-text)] hover:bg-[var(--color-text)]/90 text-[var(--color-surface)] shadow-lg shadow-[var(--color-text)]/10" isLoading={saving}>
                  Confirm Expense
                </Button>
              </form>
            </Card>
          </div>

          {/* Right Column: History & Insights */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="!p-5 bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-bg-sec)]">
                <div className="flex items-center gap-3 mb-2 text-[var(--color-text-sec)]">
                  <Wallet size={18} />
                  <span className="text-[13px] font-medium uppercase tracking-wider">Added Today</span>
                </div>
                <p className="text-[32px] font-bold text-[var(--color-text)] tracking-tight tabular-nums">
                  {formatCurrency(currentMonthTotal)}
                </p>
              </Card>
              <Card className="!p-5 flex items-center justify-center border-dashed bg-transparent border-[var(--color-border)]">
                <p className="text-[13px] text-[var(--color-text-muted)] text-center">
                  Full historical insights are available in the <br/><span className="font-semibold text-[var(--color-text)]">Reports</span> tab.
                </p>
              </Card>
            </div>

            {/* Recent Activity List */}
            <Card className="!p-0 overflow-hidden shadow-sm flex flex-col h-full">
              <div className="p-4 sm:p-5 border-b border-[var(--color-divider)] bg-[var(--color-surface)] flex justify-between items-center">
                <h3 className="font-semibold text-[16px] text-[var(--color-text)] flex items-center">
                  <Clock size={18} className="mr-2 text-[var(--color-text-muted)]" />
                  Recent Activity
                </h3>
              </div>
              
              <div className="flex-1 overflow-y-auto max-h-[500px]">
                {history.length === 0 ? (
                  <div className="p-10 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-bg-sec)] flex items-center justify-center text-[var(--color-text-muted)] mb-4">
                      <IndianRupee size={28} />
                    </div>
                    <p className="text-[15px] font-medium text-[var(--color-text)] mb-1">No expenses yet</p>
                    <p className="text-[13px] text-[var(--color-text-muted)]">Expenses recorded in this session will appear here.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--color-divider)]">
                    {history.map((expense) => {
                      const catDef = CATEGORIES.find(c => c.id === expense.rawCategory) || CATEGORIES[CATEGORIES.length - 1];
                      const Icon = catDef.icon;
                      
                      return (
                        <div key={expense.id} className="p-4 sm:p-5 flex items-center gap-4 hover:bg-[var(--color-hover)] transition-colors group">
                          <div className={`w-10 h-10 rounded-full ${catDef.bg} ${catDef.color} flex items-center justify-center shrink-0`}>
                            <Icon size={18} strokeWidth={2.5} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-medium text-[var(--color-text)] truncate">
                              {expense.rawDesc || expense.description}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[12px] font-medium text-[var(--color-text-sec)]">{catDef.label}</span>
                              <span className="text-[var(--color-border-strong)]">•</span>
                              <span className="text-[12px] text-[var(--color-text-muted)]">
                                {new Date(expense.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>
                          
                          <div className="text-right shrink-0">
                            <p className="text-[16px] font-semibold text-[var(--color-danger)] tabular-nums">
                              -{formatCurrency(expense.amount)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
