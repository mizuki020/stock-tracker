import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { TrendingUp, TrendingDown, Calendar, Building2, FileText, Target, ArrowLeft, Edit, Trash2 } from 'lucide-react'

export default function RecordDetail({ record, onBack, onEdit, onDelete }) {
  if (!record) return null

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  }

  const getPredictionIcon = (value) => {
    if (value === 'up') return <TrendingUp className="h-4 w-4 text-green-500" />
    if (value === 'down') return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Target className="h-4 w-4 text-blue-500" />
  }

  const getPredictionText = (value) => {
    if (value === 'up') return '上昇'
    if (value === 'down') return '下降'
    if (value === 'range') return 'レンジ'
    return value
  }

  const getResultBadge = (result) => {
    switch (result) {
      case 'win':
        return <Badge className="bg-green-100 text-green-800 border-green-200">的中</Badge>
      case 'lose':
        return <Badge variant="destructive">外れ</Badge>
      case 'pending':
        return <Badge variant="secondary">判定待ち</Badge>
      default:
        return <Badge variant="outline">{result}</Badge>
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          記録一覧に戻る
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onEdit(record)} className="flex items-center gap-2">
            <Edit className="h-4 w-4" />
            編集
          </Button>
          <Button variant="destructive" onClick={() => onDelete(record.id)} className="flex items-center gap-2">
            <Trash2 className="h-4 w-4" />
            削除
          </Button>
        </div>
      </div>

      {/* 基本情報カード */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-blue-600" />
              <div>
                <CardTitle className="text-2xl">{record.symbol}</CardTitle>
                <CardDescription className="text-lg">{record.company_name}</CardDescription>
              </div>
            </div>
            {getResultBadge(record.result)}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">記録日</span>
              </div>
              <p className="text-lg font-medium">{formatDate(record.date)}</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">予想タイプ</span>
              </div>
              <p className="text-lg font-medium">
                {record.prediction_type === 'direction' ? '方向性予想' : '価格予想'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* チャート画像カード */}
      {record.chart_image_path && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              チャート画像
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <img 
                src={`/${record.chart_image_path}`} 
                alt={`${record.symbol}のチャート`}
                className="max-w-full h-auto rounded-lg border shadow-sm"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'block'
                }}
              />
              <div className="hidden text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>チャート画像が見つかりません</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 予想と実績カード */}
      <Card>
        <CardHeader>
          <CardTitle>予想と実績</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">予想</h4>
              <div className="flex items-center gap-2 text-lg">
                {getPredictionIcon(record.predicted_value)}
                <span>{getPredictionText(record.predicted_value)}</span>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">実績</h4>
              <div className="flex items-center gap-2 text-lg">
                {getPredictionIcon(record.actual_value)}
                <span>{getPredictionText(record.actual_value)}</span>
              </div>
            </div>
          </div>
          
          {record.prediction_type === 'price' && record.error !== undefined && (
            <>
              <Separator className="my-4" />
              <div className="space-y-3">
                <h4 className="font-medium text-gray-700">誤差</h4>
                <p className="text-lg">
                  <span className={record.error > 0 ? 'text-green-600' : record.error < 0 ? 'text-red-600' : 'text-gray-600'}>
                    {record.error > 0 ? '+' : ''}{record.error}
                  </span>
                  {record.prediction_type === 'price' && ' ポイント'}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 分析・考察カード */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            分析・考察
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {record.analysis_text}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* タグカード */}
      {record.tags && record.tags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>タグ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {record.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

