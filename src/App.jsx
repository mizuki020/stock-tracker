import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { TrendingUp, TrendingDown, BarChart3, Calendar, Target, Plus, Sparkles, Search, Filter } from 'lucide-react'
import RecordForm from './components/RecordForm.jsx'
import RecordDetail from './components/RecordDetail.jsx'
import SearchFilter from './components/SearchFilter.jsx'
import AnalyticsPage from './components/AnalyticsPage.jsx'

import './App.css'

function App() {
  const [records, setRecords] = useState([])
  const [filteredRecords, setFilteredRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentView, setCurrentView] = useState('dashboard') // 'dashboard', 'create', 'detail', 'search', 'analytics'
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [showSearchFilter, setShowSearchFilter] = useState(false)

  useEffect(() => {
    // JSONデータを読み込む
    fetch('/data/records.json')
      .then(response => response.json())
      .then(data => {
        setRecords(data)
        setFilteredRecords(data) // 初期状態では全記録を表示
        setLoading(false)
      })
      .catch(error => {
        console.error('データの読み込みに失敗しました:', error)
        setLoading(false)
      })
  }, [])

  const handleSaveRecord = (newRecord, chartImageFile) => {
    // 新しい記録をリストに追加
    const updatedRecords = [newRecord, ...records]
    setRecords(updatedRecords)
    setFilteredRecords(updatedRecords) // フィルタリングされた記録も更新
    
    // TODO: 実際のアプリケーションでは、ここでサーバーにデータを送信し、chartImageFileをアップロード
    console.log('新しい記録:', newRecord)
    if (chartImageFile) {
      console.log('チャート画像ファイル:', chartImageFile)
      // ここで chartImageFile をサーバーにアップロードする処理を実装
      // 例: const formData = new FormData(); formData.append('image', chartImageFile); fetch('/upload', { method: 'POST', body: formData });
    }
    
    // ダッシュボードに戻る
    setCurrentView('dashboard')
    
    // 成功メッセージ
    alert('記録が保存されました！')
  }

  const handleEditRecord = (record) => {
    // TODO: 編集機能の実装
    alert('編集機能は今後実装予定です')
  }

  const handleDeleteRecord = (recordId) => {
    if (confirm('この記録を削除しますか？')) {
      const updatedRecords = records.filter(r => r.id !== recordId)
      setRecords(updatedRecords)
      setFilteredRecords(updatedRecords) // フィルタリングされた記録も更新
      setCurrentView('dashboard')
      alert('記録が削除されました')
    }
  }

  const showRecordDetail = (record) => {
    setSelectedRecord(record)
    setCurrentView('detail')
  }

  const handleFilteredRecords = (filtered) => {
    setFilteredRecords(filtered)
    setShowSearchFilter(false)
  }

  const handleShowAnalytics = () => {
    setCurrentView('analytics')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <BarChart3 className="h-8 w-8 text-blue-600 animate-pulse" />
            </div>
          </div>
          <p className="text-lg text-gray-700 font-medium animate-pulse">投資記録を読み込み中...</p>
          <div className="h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mt-4 mx-auto max-w-xs animate-pulse"></div>
        </div>
      </div>
    )
  }

  const winRate = filteredRecords.length > 0 ? (filteredRecords.filter(r => r.result === 'win').length / filteredRecords.length * 100).toFixed(1) : 0
  const avgError = filteredRecords.length > 0 ? (filteredRecords.reduce((sum, r) => sum + Math.abs(r.error || 0), 0) / filteredRecords.length).toFixed(1) : 0

  // 新規記録作成ビュー
  if (currentView === 'create') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 animate-fadeIn">
        <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center animate-slideInLeft">
                <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">株式投資記録</h1>
                  <p className="text-sm text-gray-600">AI時代の自己成長プラットフォーム</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <RecordForm 
            onSave={handleSaveRecord}
            onCancel={() => setCurrentView('dashboard')}
          />
        </main>
      </div>
    )
  }

  // 記録詳細ビュー
  if (currentView === 'detail') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 animate-fadeIn">
        <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center animate-slideInLeft">
                <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">株式投資記録</h1>
                  <p className="text-sm text-gray-600">AI時代の自己成長プラットフォーム</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <RecordDetail 
            record={selectedRecord}
            onBack={() => setCurrentView('dashboard')}
            onEdit={handleEditRecord}
            onDelete={handleDeleteRecord}
          />
        </main>
      </div>
    )
  }

  // 統計・分析ページビュー
  if (currentView === 'analytics') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 animate-fadeIn">
        <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center animate-slideInLeft">
                <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">株式投資記録</h1>
                  <p className="text-sm text-gray-600">AI時代の自己成長プラットフォーム</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnalyticsPage 
            records={records}
            onBack={() => setCurrentView('dashboard')}
          />
        </main>
      </div>
    )
  }

  // ダッシュボードビュー
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 animate-fadeIn">
      {/* ヘッダー */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center animate-slideInLeft">
              <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">株式投資記録</h1>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Sparkles className="h-4 w-4" />
                  AI時代の自己成長プラットフォーム
                </p>
              </div>
            </div>
            <div className="animate-slideInRight flex gap-2">
              <Button 
                variant="outline"
                onClick={() => setShowSearchFilter(true)}
                className="shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <Search className="h-4 w-4 mr-2" />
                検索・フィルタ
              </Button>
              <Button 
                variant="outline"
                onClick={handleShowAnalytics}
                className="shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                統計・分析
              </Button>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg transform hover:scale-105 transition-all duration-200"
                onClick={() => setCurrentView("create")}
              >
                <Plus className="h-4 w-4 mr-2" />
                新規記録作成
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ダッシュボード統計 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transform hover:scale-105 transition-all duration-300 animate-slideInUp" style={{animationDelay: '0.1s'}}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">総記録数</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold animate-countUp">{filteredRecords.length}</div>
              <p className="text-xs text-muted-foreground">
                累積記録数
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transform hover:scale-105 transition-all duration-300 animate-slideInUp" style={{animationDelay: '0.2s'}}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">勝率</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold animate-countUp">{winRate}%</div>
              <p className="text-xs text-muted-foreground">
                予想的中率
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transform hover:scale-105 transition-all duration-300 animate-slideInUp" style={{animationDelay: '0.3s'}}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均誤差</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold animate-countUp">{avgError}%</div>
              <p className="text-xs text-muted-foreground">
                予想と実績の差
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 最新記録一覧 */}
        <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 animate-slideInUp" style={{animationDelay: '0.4s'}}>
          <CardHeader>
            <CardTitle>最新の記録</CardTitle>
            <CardDescription>
              最近の投資予想と実績の記録
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredRecords.length === 0 ? (
              <div className="text-center py-8 animate-fadeIn">
                <p className="text-gray-500">
                  {records.length === 0 ? 'まだ記録がありません。' : '条件に一致する記録がありません。'}
                </p>
                {records.length === 0 && (
                  <Button 
                    className="mt-4"
                    onClick={() => setCurrentView('create')}
                  >
                    最初の記録を作成
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRecords.map((record, index) => (
                  <div
                    key={record.id}
                    data-symbol={record.symbol}
                    className="flex items-center justify-between p-4 border rounded-lg bg-white/50 backdrop-blur-sm hover:bg-white/70 hover:shadow-md transform hover:scale-[1.02] hover:-translate-y-1 transition-all duration-200 cursor-pointer animate-slideInUp"
                    style={{animationDelay: `${0.6 + index * 0.1}s`}}
                    onClick={() => showRecordDetail(record)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex flex-col">
                        <div className="font-medium">{record.symbol}</div>
                        <div className="text-sm text-gray-500">{record.company_name}</div>
                      </div>
                      <div className="flex flex-col">
                        <div className="text-sm text-gray-500">日付</div>
                        <div className="font-medium">{record.date}</div>
                      </div>
                      <div className="flex flex-col">
                        <div className="text-sm text-gray-500">予想</div>
                        <div className="flex items-center">
                          {record.predicted_value === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          {record.predicted_value === 'up' ? '上昇' : '下降'}
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <div className="text-sm text-gray-500">実績</div>
                        <div className="flex items-center">
                          {record.actual_value === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          {record.actual_value === 'up' ? '上昇' : '下降'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={record.result === 'win' ? 'default' : 'destructive'}>
                        {record.result === 'win' ? '的中' : '外れ'}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          showRecordDetail(record)
                        }}
                      >
                        詳細
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* 検索・フィルタリングモーダル */}
      {showSearchFilter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <SearchFilter 
              records={records}
              onFilteredRecords={handleFilteredRecords}
              onClose={() => setShowSearchFilter(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default App


