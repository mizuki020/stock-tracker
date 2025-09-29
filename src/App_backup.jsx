import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { TrendingUp, TrendingDown, BarChart3, Calendar, Target } from 'lucide-react'
import './App.css'

function App() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // JSONデータを読み込む
    fetch('/data/records.json')
      .then(response => response.json())
      .then(data => {
        setRecords(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('データの読み込みに失敗しました:', error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">データを読み込み中...</p>
        </div>
      </div>
    )
  }

  const winRate = records.length > 0 ? (records.filter(r => r.result === 'win').length / records.length * 100).toFixed(1) : 0
  const avgError = records.length > 0 ? (records.reduce((sum, r) => sum + Math.abs(r.error || 0), 0) / records.length).toFixed(1) : 0

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">株式投資記録</h1>
                <p className="text-sm text-gray-600">AI時代の自己成長プラットフォーム</p>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              新規記録作成
            </Button>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ダッシュボード統計 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">総記録数</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{records.length}</div>
              <p className="text-xs text-muted-foreground">
                累積記録数
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">勝率</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{winRate}%</div>
              <p className="text-xs text-muted-foreground">
                予想的中率
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均誤差</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgError}%</div>
              <p className="text-xs text-muted-foreground">
                予想と実績の差
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 最新記録一覧 */}
        <Card>
          <CardHeader>
            <CardTitle>最新の記録</CardTitle>
            <CardDescription>
              最近の投資予想と実績の記録
            </CardDescription>
          </CardHeader>
          <CardContent>
            {records.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">まだ記録がありません。</p>
                <Button className="mt-4">最初の記録を作成</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {records.map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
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
                      <Button variant="outline" size="sm">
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
    </div>
  )
}

export default App

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">株式投資記録</h1>
                <p className="text-sm text-gray-600">AI時代の自己成長プラットフォーム</p>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              新規記録作成
            </Button>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ダッシュボード統計 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">総記録数</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{records.length}</div>
              <p className="text-xs text-muted-foreground">
                累積記録数
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">勝率</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{winRate}%</div>
              <p className="text-xs text-muted-foreground">
                予想的中率
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均誤差</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3.2%</div>
              <p className="text-xs text-muted-foreground">
                予想と実績の差
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 最新記録一覧 */}
        <Card>
          <CardHeader>
            <CardTitle>最新の記録</CardTitle>
            <CardDescription>
              最近の投資予想と実績の記録
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {records.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col">
                      <div className="font-medium">{record.symbol}</div>
                      <div className="text-sm text-gray-500">{record.companyName}</div>
                    </div>
                    <div className="flex flex-col">
                      <div className="text-sm text-gray-500">日付</div>
                      <div className="font-medium">{record.date}</div>
                    </div>
                    <div className="flex flex-col">
                      <div className="text-sm text-gray-500">予想</div>
                      <div className="flex items-center">
                        {record.prediction === '上昇' ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        {record.prediction}
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <div className="text-sm text-gray-500">実績</div>
                      <div className="flex items-center">
                        {record.actual === '上昇' ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        {record.actual}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={record.result === 'win' ? 'default' : 'destructive'}>
                      {record.result === 'win' ? '的中' : '外れ'}
                    </Badge>
                    <Button variant="outline" size="sm">
                      詳細
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default App
