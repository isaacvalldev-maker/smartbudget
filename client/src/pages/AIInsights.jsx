import { useState, useEffect } from 'react';
import { aiAPI } from '../services/api';
import { formatCurrency } from '../utils/format';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { Sparkles, TrendingUp, Lightbulb, Target, Brain } from 'lucide-react';

export default function AIInsights() {
  const [analysis, setAnalysis] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const [analysisRes, suggestionsRes, predictionRes] = await Promise.all([
        aiAPI.analyze(),
        aiAPI.getSuggestions(),
        aiAPI.predict()
      ]);

      setAnalysis(analysisRes.data.analysis);
      setSuggestions(suggestionsRes.data);
      setPrediction(predictionRes.data.prediction);
    } catch (error) {
      console.error('Error fetching AI insights:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setAnalyzing(true);
    await fetchInsights();
    setAnalyzing(false);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-600" size={24} />
          </div>
          <p className="text-gray-600 dark:text-gray-400">Analizando tus datos con IA...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold flex items-center space-x-3">
              <Sparkles className="text-primary-600" size={32} />
              <span>AI Insights</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Análisis inteligente de tus finanzas personales
            </p>
          </div>
          <Button onClick={handleRefresh} loading={analyzing} variant="secondary">
            Actualizar Análisis
          </Button>
        </div>

        {/* Spending Analysis */}
        <Card>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
              <Brain className="text-purple-600" size={20} />
            </div>
            <h2 className="text-xl font-bold">Análisis de Patrones</h2>
          </div>
          {analysis ? (
            <div className="space-y-4">
              <div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {analysis.patterns}
                </p>
              </div>
              {analysis.topCategories && analysis.topCategories.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Categorías con más gasto:</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.topCategories.map((category, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-500">No hay suficientes datos para analizar patrones.</p>
          )}
        </Card>

        {/* Savings Suggestions */}
        <Card>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <Lightbulb className="text-green-600" size={20} />
            </div>
            <h2 className="text-xl font-bold">Sugerencias de Ahorro</h2>
          </div>
          {suggestions?.stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Ingresos</p>
                <p className="text-lg font-bold text-green-600">{formatCurrency(suggestions.stats.income)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Gastos</p>
                <p className="text-lg font-bold text-red-600">{formatCurrency(suggestions.stats.expenses)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Ahorro</p>
                <p className="text-lg font-bold text-primary-600">{formatCurrency(suggestions.stats.savings)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Tasa de Ahorro</p>
                <p className="text-lg font-bold">{suggestions.stats.savingsRate}%</p>
              </div>
            </div>
          )}
          {suggestions?.suggestions && suggestions.suggestions.length > 0 ? (
            <div className="space-y-3">
              {suggestions.suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{suggestion}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Agrega más transacciones para recibir sugerencias personalizadas.</p>
          )}
        </Card>

        {/* Recommendations from Analysis */}
        {analysis?.recommendations && analysis.recommendations.length > 0 && (
          <Card>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Target className="text-blue-600" size={20} />
              </div>
              <h2 className="text-xl font-bold">Recomendaciones</h2>
            </div>
            <div className="space-y-3">
              {analysis.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{rec}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Expense Prediction */}
        {prediction && (
          <Card>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                <TrendingUp className="text-orange-600" size={20} />
              </div>
              <h2 className="text-xl font-bold">Predicción de Gastos</h2>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Gastos estimados próximo mes:</p>
                <p className="text-4xl font-bold text-orange-600">{formatCurrency(prediction.predictedAmount)}</p>
              </div>
              {prediction.reasoning && (
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Razonamiento:</p>
                  <p className="text-gray-700 dark:text-gray-300">{prediction.reasoning}</p>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Info Card */}
        <Card className="bg-gradient-to-br from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 border-2 border-primary-200 dark:border-primary-800">
          <div className="flex items-start space-x-3">
            <Sparkles className="text-primary-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-lg mb-2">Acerca de AI Insights</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                Nuestro sistema de inteligencia artificial analiza tus patrones de gasto, identifica áreas de mejora
                y te proporciona recomendaciones personalizadas para optimizar tu salud financiera. Mientras más
                transacciones registres, más precisas serán las predicciones y sugerencias.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
