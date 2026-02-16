import { useState, useEffect } from 'react';
import { transactionsAPI, categoriesAPI } from '../services/api';
import { formatCurrency } from '../utils/format';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { TrendingUp, TrendingDown, Wallet, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Line } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';

// Register ChartJS components
ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Get current month summary
      const startDate = new Date();
      startDate.setDate(1);
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1);
      endDate.setDate(0);

      const [summaryRes, transactionsRes] = await Promise.all([
        transactionsAPI.getSummary({
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString()
        }),
        transactionsAPI.getAll({ limit: 5 })
      ]);

      setSummary(summaryRes.data.summary);
      setRecentTransactions(transactionsRes.data.transactions);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </Layout>
    );
  }

  // Prepare chart data
  const categoryData = {
    labels: summary?.categoryBreakdown?.filter(c => c.type === 'expense').map(c => c.name) || [],
    datasets: [{
      data: summary?.categoryBreakdown?.filter(c => c.type === 'expense').map(c => c.amount) || [],
      backgroundColor: summary?.categoryBreakdown?.filter(c => c.type === 'expense').map(c => c.color) || [],
      borderWidth: 2,
      borderColor: '#fff'
    }]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: document.documentElement.classList.contains('dark') ? '#e5e7eb' : '#374151'
        }
      }
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Resumen de tu actividad financiera
            </p>
          </div>
          <Button onClick={() => navigate('/transactions')}>
            <Plus size={20} className="mr-2" />
            Nueva Transacción
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Balance */}
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Balance</p>
                <p className={`text-3xl font-bold ${summary?.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(summary?.balance || 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                <Wallet className="text-primary-600" size={24} />
              </div>
            </div>
          </Card>

          {/* Income */}
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ingresos</p>
                <p className="text-3xl font-bold text-green-600">
                  {formatCurrency(summary?.totalIncome || 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <TrendingUp className="text-green-600" size={24} />
              </div>
            </div>
          </Card>

          {/* Expenses */}
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Gastos</p>
                <p className="text-3xl font-bold text-red-600">
                  {formatCurrency(summary?.totalExpenses || 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                <TrendingDown className="text-red-600" size={24} />
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Expenses by Category Chart */}
          <Card>
            <h3 className="text-xl font-bold mb-4">Gastos por Categoría</h3>
            {summary?.categoryBreakdown?.filter(c => c.type === 'expense').length > 0 ? (
              <div className="h-64 flex items-center justify-center">
                <Pie data={categoryData} options={chartOptions} />
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">
                No hay gastos registrados este mes
              </div>
            )}
          </Card>

          {/* Recent Transactions */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Transacciones Recientes</h3>
              <Button variant="ghost" size="sm" onClick={() => navigate('/transactions')}>
                Ver todas
              </Button>
            </div>
            <div className="space-y-3">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'income' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                      }`}>
                        {transaction.type === 'income' ? (
                          <ArrowUpRight className="text-green-600" size={20} />
                        ) : (
                          <ArrowDownRight className="text-red-600" size={20} />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-500">{transaction.category?.name || 'Sin categoría'}</p>
                      </div>
                    </div>
                    <p className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No hay transacciones recientes
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
