import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertCircle, Plus, Receipt, ShoppingCart, Package } from 'lucide-react';
import { useDashboard } from '../../hooks/useDashboard';
import Header from '../../components/layout/Header';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { ErrorCard } from '../../components/ui/ErrorCard';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--color-elevated)] border border-[var(--color-border)] p-2 rounded-[var(--radius-md)] shadow-[var(--shadow-raised)]">
        <p className="text-[var(--text-sm)] font-medium text-[var(--color-text)]">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { stats, isLoading, error, refetch } = useDashboard();

  const chartData = useMemo(() => {
    if (!stats?.recentSales) return [];
    return [...stats.recentSales].reverse().map(d => ({
      name: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
      value: Number(d.total)
    }));
  }, [stats?.recentSales]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-[var(--t-normal)]">
      <Header showGreeting />
      <div className="p-4 sm:p-[var(--space-6)] space-y-6 max-w-[1440px] mx-auto pb-safe">

        {error && (
          <ErrorCard 
            title="Failed to load dashboard" 
            message="Could not fetch the latest statistics." 
            onRetry={refetch} 
          />
        )}

        {/* Business Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-[104px]" />)
          ) : (
            <>
              <StatCard
                title="Today's Sale"
                value={formatCurrency(stats?.todaySales || 0)}
              />
              <StatCard
                title="Today's Profit"
                value={formatCurrency(stats?.todayProfit || 0)}
              />
              <StatCard
                title="Monthly Profit"
                value={formatCurrency(stats?.monthlyProfit || 0)}
              />
              <StatCard
                title="Stock Value"
                value={formatCurrency(stats?.totalInventoryValue || 0)}
              />
            </>
          )}
        </div>

        {/* Chart & Actions Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-[0.04em]">7-Day Sales</h3>
            {isLoading ? (
              <Skeleton className="h-[200px]" />
            ) : (
              <Card className="!p-0 !pt-4 h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} dy={10} />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--color-border-strong)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                    <Area type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" activeDot={{ r: 4, fill: 'var(--color-primary)', strokeWidth: 0 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
            )}
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
             <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-[0.04em]">Quick Actions</h3>
             <div className="grid grid-cols-2 gap-3">
                <button onClick={() => navigate('/sale')} className="flex flex-col items-center justify-center p-3 h-[90px] rounded-[var(--radius-md)] bg-[var(--color-bg-sec)] border border-[var(--color-border)] hover:bg-[var(--color-surface)] hover:border-[var(--color-primary-hover)] transition-all">
                  <ShoppingCart size={24} className="mb-2 text-[var(--color-text-sec)]" />
                  <span className="text-[13px] font-medium text-[var(--color-text)]">Sale</span>
                </button>
                <button onClick={() => navigate('/purchases')} className="flex flex-col items-center justify-center p-3 h-[90px] rounded-[var(--radius-md)] bg-[var(--color-bg-sec)] border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-all">
                  <Receipt size={24} className="mb-2 text-[var(--color-text-sec)]" />
                  <span className="text-[13px] font-medium text-[var(--color-text)]">Purchase</span>
                </button>
                <button onClick={() => navigate('/products')} className="flex flex-col items-center justify-center p-3 h-[90px] rounded-[var(--radius-md)] bg-[var(--color-bg-sec)] border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-all">
                  <Package size={24} className="mb-2 text-[var(--color-text-sec)]" />
                  <span className="text-[13px] font-medium text-[var(--color-text)]">Inventory</span>
                </button>
                <button onClick={() => navigate('/expenses')} className="flex flex-col items-center justify-center p-3 h-[90px] rounded-[var(--radius-md)] bg-[var(--color-bg-sec)] border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-all">
                  <Plus size={24} className="mb-2 text-[var(--color-text-sec)]" />
                  <span className="text-[13px] font-medium text-[var(--color-text)]">Expense</span>
                </button>
             </div>
          </div>
        </div>

        {/* Low Stock Banner */}
        {!isLoading && stats?.lowStockCount > 0 && (
          <div onClick={() => navigate('/products')} className="flex items-center justify-between p-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-warning)]/10 border-l-[3px] border-l-[var(--color-warning)] cursor-pointer hover:bg-[var(--color-warning)]/15 transition-colors">
            <div className="flex items-center gap-2 text-[var(--color-warning)]">
              <AlertCircle size={20} />
              <span className="text-[var(--text-base)] font-medium">{stats.lowStockCount} items need restocking</span>
            </div>
            <span className="text-[var(--text-sm)] font-medium text-[var(--color-warning)]">View</span>
          </div>
        )}
      </div>
    </div>
  );
}
