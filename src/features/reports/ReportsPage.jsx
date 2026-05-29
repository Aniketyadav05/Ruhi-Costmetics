import { useState, useMemo } from 'react';
import { useCache } from '../../hooks/useCache';
import * as api from '../../api/sheets';
import { CACHE_KEYS } from '../../utils/constants';
import Header from '../../components/layout/Header';
import { Card } from '../../components/ui/Card';
import { StatCard } from '../../components/ui/StatCard';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from '../../components/ui/Table';
import { Skeleton } from '../../components/ui/Skeleton';
import { ErrorCard } from '../../components/ui/ErrorCard';
import { formatCurrency } from '../../utils/formatters';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const formatDateLocal = (date) => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--color-elevated)] border border-[var(--color-border)] p-3 rounded-[var(--radius-md)] shadow-[var(--shadow-raised)]">
        <p className="text-[13px] font-medium text-[var(--color-text-muted)] mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-[14px] font-semibold" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return {
      start: formatDateLocal(start),
      end: formatDateLocal(end)
    };
  });

  const cacheKey = `${CACHE_KEYS.REPORTS}-${dateRange.start}-${dateRange.end}`;
  const { data: reports, isLoading, error, refetch } = useCache(
    cacheKey,
    () => api.getDailyReport(dateRange.start, dateRange.end)
  );

  const filteredReports = useMemo(() => {
    if (!reports) return [];
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    return reports.filter(r => new Date(r.date) <= today);
  }, [reports]);

  const summary = useMemo(() => {
    if (!filteredReports || filteredReports.length === 0) return { sales: 0, profit: 0, expenses: 0 };
    return {
      sales: filteredReports.reduce((s, r) => s + (r.totalSales || 0), 0),
      profit: filteredReports.reduce((s, r) => s + (r.totalProfit || 0), 0),
      expenses: filteredReports.reduce((s, r) => s + (r.totalExpenses || 0), 0),
    };
  }, [filteredReports]);

  const chartData = useMemo(() => {
    if (!filteredReports) return [];
    return filteredReports.map(r => ({
      name: new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Sales: r.totalSales || 0,
      Profit: r.totalProfit || 0
    }));
  }, [filteredReports]);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-bg)] pb-safe animate-in fade-in slide-in-from-bottom-2 duration-[var(--t-normal)]">
      <Header title="Business Reports" maxWidth="max-w-5xl mx-auto" />

      <div className="p-4 sm:p-[var(--space-6)] space-y-6 max-w-5xl mx-auto w-full">
        {error && (
          <ErrorCard 
            title="Failed to load reports" 
            message={error.message || "Could not fetch the latest report data."} 
            onRetry={refetch} 
          />
        )}

        {/* Top Summaries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-[104px]" />)
          ) : (
            <>
              <StatCard title="Total Sales" value={formatCurrency(summary.sales)} />
              <StatCard title="Total Profit" value={formatCurrency(summary.profit)} />
              <StatCard title="Expenses" value={formatCurrency(summary.expenses)} />
            </>
          )}
        </div>

        {/* Charts */}
        <div className="space-y-3">
          <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider pl-1">Sales & Profit Trend</h3>
          {isLoading ? (
            <Skeleton className="h-[300px] w-full" />
          ) : (
            <Card className="!p-4 sm:!p-6 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-divider)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} tickFormatter={(val) => `₹${val}`} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--color-border-strong)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                  <Area type="monotone" dataKey="Sales" stroke="var(--color-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                  <Area type="monotone" dataKey="Profit" stroke="var(--color-success)" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          )}
        </div>

        {/* Breakdown Table */}
        <div className="space-y-3">
          <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider pl-1">Daily Breakdown</h3>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-[48px] w-full" />
              <Skeleton className="h-[48px] w-full" />
              <Skeleton className="h-[48px] w-full" />
              <Skeleton className="h-[48px] w-full" />
            </div>
          ) : (
            <div className="rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-sm">
              <Table>
                <TableHead>
                  <TableHeader>Date</TableHeader>
                  <TableHeader className="text-right">Sales</TableHeader>
                  <TableHeader className="text-right">Profit</TableHeader>
                  <TableHeader className="text-right hidden sm:table-cell">Expenses</TableHeader>
                </TableHead>
                <TableBody>
                  {!filteredReports || filteredReports.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-10 text-[var(--color-text-muted)]">No data available for this period</TableCell>
                    </TableRow>
                  ) : (
                    [...filteredReports].reverse().map((row) => (
                      <TableRow key={row.date} className="hover:bg-[var(--color-hover)] transition-colors">
                        <TableCell className="font-medium text-[var(--color-text)]">
                          {new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-[var(--color-text)] tabular-nums">
                          {formatCurrency(row.totalSales || 0)}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-[var(--color-success)] tabular-nums">
                          +{formatCurrency(row.totalProfit || 0)}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-[var(--color-danger)] tabular-nums hidden sm:table-cell">
                          {row.totalExpenses > 0 ? `-${formatCurrency(row.totalExpenses)}` : '—'}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
