import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { BarChart3, TrendingUp, TrendingDown, Target, Calendar, ArrowLeft, Award, AlertTriangle } from 'lucide-react'

export default function AnalyticsPage({ records, onBack }) {
  const [selectedSymbol, setSelectedSymbol] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('all')

  // 利用可能な銘柄リストを取得
  const availableSymbols = useMemo(() => {
    const symbols = [...new Set(records.map(record => record.symbol))].sort()
    return symbols
  }, [records])

  // フィルタリングされた記録を取得
  const filteredRecords = useMemo(() => {
    let filtered = records

    // 銘柄フィルタ
    if (selectedSymbol !== 'all') {
      filtered = filtered.filter(record => record.symbol === selectedSymbol)
    }

    // 期間フィルタ
    if (selectedPeriod !== 'all') {
      const now = new Date()
      const cutoffDate = new Date()
      
      switch (selectedPeriod) {
        case '7days':
          cutoffDate.setDate(now.getDate() - 7)
          break
        case '30days':
          cutoffDate.setDate(now.getDate() - 30)
          break
        case '90days':
          cutoffDate.setDate(now.getDate() - 90)
          break
        default:
          break
      }
      
      if (selectedPeriod !== 'all') {
        filtered = filtered.filter(record => new Date(record.date) >= cutoffDate)
      }
    }

    return filtered
  }, [records, selectedSymbol, selectedPeriod])

  // 統計データを計算
  const analytics = useMemo(() => {
    const totalRecords = filteredRecords.length
    const winRecords = filteredRecords.filter(record => record.result === 'win')
    const loseRecords = filteredRecords.filter(record => record.result === 'lose')
    const pendingRecords = filteredRecords.filter(record => record.result === 'pending')

    const winRate = totalRecords > 0 ? (winRecords.length / (winRecords.length + loseRecords.length) * 100) : 0
    
    // 銘柄別統計
    const symbolStats = {}
    filteredRecords.forEach(record => {
      if (!symbolStats[record.symbol]) {
        symbolStats[record.symbol] = {
          total: 0,
          wins: 0,
          losses: 0,
          pending: 0
        }
      }
      symbolStats[record.symbol].total++
      if (record.result === 'win') symbolStats[record.symbol].wins++
      else if (record.result === 'lose') symbolStats[record.symbol].losses++
      else symbolStats[record.symbol].pending++
    })

    // 月別統計
    const monthlyStats = {}
    filteredRecords.forEach(record => {
      const month = record.date.substring(0, 7) // YYYY-MM
      if (!monthlyStats[month]) {
        monthlyStats[month] = {
          total: 0,
          wins: 0,
          losses: 0,
          pending: 0
        }
      }
      monthlyStats[month].total++
      if (record.result === 'win') monthlyStats[month].wins++
      else if (record.result === 'lose') monthlyStats[month].losses++
      else monthlyStats[month].pending++
    })

    // 予想タイプ別統計
    const predictionTypeStats = {}
    filteredRecords.forEach(record => {
      const type = record.prediction_type || 'unknown'
      if (!predictionTypeStats[type]) {
        predictionTypeStats[type] = {
          total: 0,
          wins: 0,
          losses: 0,
          pending: 0
        }
      }
      predictionTypeStats[type].total++
      if (record.result === 'win') predictionTypeStats[type].wins++
      else if (record.result === 'lose') predictionTypeStats[type].losses++
      else predictionTypeStats[type].pending++
    })

    // 最近の傾向（直近10件）
    const recentRecords = filteredRecords
      .filter(record => record.result !== 'pending')
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10)
    
    const recentWinRate = recentRecords.length > 0 ? 
      (recentRecords.filter(record => record.result === 'win').length / recentRecords.length * 100) : 0

    return {
      totalRecords,
      winRecords: winRecords.length,
      loseRecords: loseRecords.length,
      pendingRecords: pendingRecords.length,
      winRate: winRate.toFixed(1),
      symbolStats,
      monthlyStats,
      predictionTypeStats,
      recentWinRate: recentWinRate.toFixed(1),
      recentRecordsCount: recentRecords.length
    }
  }, [filteredRecords])

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <BarChart3 className="h-6 w-6 mr-2" />
            統計・分析
          </h2>
          <p className="text-gray-600">投資記録の詳細な分析結果</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          戻る
        </Button>
      </div>

      {/* フィルタ */}
      <div className="flex gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">銘柄</label>
          <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全ての銘柄</SelectItem>
              {availableSymbols.map(symbol => (
                <SelectItem key={symbol} value={symbol}>{symbol}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">期間</label>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全期間</SelectItem>
              <SelectItem value="7days">直近7日</SelectItem>
              <SelectItem value="30days">直近30日</SelectItem>
              <SelectItem value="90days">直近90日</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 基本統計 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">総記録数</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalRecords}</div>
            <p className="text-xs text-muted-foreground">
              的中: {analytics.winRecords} / 外れ: {analytics.loseRecords}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">勝率</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.winRate}%</div>
            <p className="text-xs text-muted-foreground">
              {analytics.winRecords + analytics.loseRecords}件中{analytics.winRecords}件的中
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">最近の傾向</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.recentWinRate}%</div>
            <p className="text-xs text-muted-foreground">
              直近{analytics.recentRecordsCount}件の勝率
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">保留中</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.pendingRecords}</div>
            <p className="text-xs text-muted-foreground">
              結果待ちの記録
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 銘柄別統計 */}
      <Card>
        <CardHeader>
          <CardTitle>銘柄別パフォーマンス</CardTitle>
          <CardDescription>各銘柄の予想精度</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(analytics.symbolStats)
              .sort(([,a], [,b]) => b.total - a.total)
              .map(([symbol, stats]) => {
                const winRate = stats.wins + stats.losses > 0 ? 
                  (stats.wins / (stats.wins + stats.losses) * 100).toFixed(1) : 0
                return (
                  <div key={symbol} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="font-medium text-lg">{symbol}</div>
                      <Badge variant={parseFloat(winRate) >= 50 ? "default" : "destructive"}>
                        勝率 {winRate}%
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">
                        総記録: {stats.total}件
                      </div>
                      <div className="text-sm">
                        <span className="text-green-600">的中: {stats.wins}</span>
                        <span className="mx-2">|</span>
                        <span className="text-red-600">外れ: {stats.losses}</span>
                        {stats.pending > 0 && (
                          <>
                            <span className="mx-2">|</span>
                            <span className="text-yellow-600">保留: {stats.pending}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </CardContent>
      </Card>

      {/* 予想タイプ別統計 */}
      <Card>
        <CardHeader>
          <CardTitle>予想タイプ別パフォーマンス</CardTitle>
          <CardDescription>方向性予想と価格予想の精度比較</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(analytics.predictionTypeStats).map(([type, stats]) => {
              const winRate = stats.wins + stats.losses > 0 ? 
                (stats.wins / (stats.wins + stats.losses) * 100).toFixed(1) : 0
              const typeName = type === 'direction' ? '方向性予想' : 
                              type === 'price' ? '価格予想' : '不明'
              return (
                <div key={type} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="font-medium">{typeName}</div>
                    <Badge variant={parseFloat(winRate) >= 50 ? "default" : "destructive"}>
                      勝率 {winRate}%
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">
                      総記録: {stats.total}件
                    </div>
                    <div className="text-sm">
                      <span className="text-green-600">的中: {stats.wins}</span>
                      <span className="mx-2">|</span>
                      <span className="text-red-600">外れ: {stats.losses}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* 月別統計 */}
      <Card>
        <CardHeader>
          <CardTitle>月別パフォーマンス</CardTitle>
          <CardDescription>時系列での予想精度の変化</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(analytics.monthlyStats)
              .sort(([a], [b]) => b.localeCompare(a))
              .map(([month, stats]) => {
                const winRate = stats.wins + stats.losses > 0 ? 
                  (stats.wins / (stats.wins + stats.losses) * 100).toFixed(1) : 0
                return (
                  <div key={month} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="font-medium">{month}</div>
                      <Badge variant={parseFloat(winRate) >= 50 ? "default" : "destructive"}>
                        勝率 {winRate}%
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">
                        総記録: {stats.total}件
                      </div>
                      <div className="text-sm">
                        <span className="text-green-600">的中: {stats.wins}</span>
                        <span className="mx-2">|</span>
                        <span className="text-red-600">外れ: {stats.losses}</span>
                        {stats.pending > 0 && (
                          <>
                            <span className="mx-2">|</span>
                            <span className="text-yellow-600">保留: {stats.pending}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

