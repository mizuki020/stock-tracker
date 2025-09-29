import { useState } from 'react'
// import { optimizeImage } from '../utils/imageOptimizer.js' // 一時的に無効化
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { X, Upload, Calendar, TrendingUp, TrendingDown } from 'lucide-react'


export default function RecordForm({ onSave, onCancel }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    symbol: '',
    company_name: '',
    analysis_text: '',
    prediction_type: 'direction',
    predicted_value: '',
    actual_value: '',
    tags: []
  })
  
  const [newTag, setNewTag] = useState('')
  const [chartImageFile, setChartImageFile] = useState(null) // 最適化前のオリジナルファイル
  const [optimizedChartImageFile, setOptimizedChartImageFile] = useState(null) // 最適化後のファイル
  const [imagePreview, setImagePreview] = useState(null)
  const [isOptimizing, setIsOptimizing] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setChartImageFile(file)
      setOptimizedChartImageFile(file) // 最適化をスキップ
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // バリデーション
    if (!formData.symbol || !formData.company_name || !formData.analysis_text || !formData.predicted_value) {
      alert('必須項目を入力してください。')
      return
    }

    // 新しい記録のIDを生成
    const newRecord = {
      id: `record_${Date.now()}`,
      date: formData.date,
      symbol: formData.symbol.toUpperCase(),
      company_name: formData.company_name,
      chart_image_path: optimizedChartImageFile ? `data/images/${formData.symbol}_${formData.date}.webp` : '', // 拡張子をwebpに変更
      analysis_text: formData.analysis_text,
      prediction_type: formData.prediction_type,
      predicted_value: formData.predicted_value,
      actual_value: formData.actual_value || formData.predicted_value, // 実績が未入力の場合は予想値をコピー
      error: 0, // 後で計算
      result: formData.actual_value ? (formData.predicted_value === formData.actual_value ? 'win' : 'lose') : 'pending',
      tags: formData.tags
    }

    onSave(newRecord, optimizedChartImageFile) // 最適化された画像を渡す
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="h-5 w-5 mr-2" />
          新規記録作成
        </CardTitle>
        <CardDescription>
          新しい投資予想記録を作成します
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 基本情報 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">日付</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="symbol">銘柄コード</Label>
              <Input
                id="symbol"
                placeholder="例: AAPL"
                value={formData.symbol}
                onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company_name">銘柄名</Label>
              <Input
                id="company_name"
                placeholder="例: Apple Inc."
                value={formData.company_name}
                onChange={(e) => handleInputChange('company_name', e.target.value)}
                required
              />
            </div>
          </div>

          {/* チャート画像アップロード */}
          <div className="space-y-2">
            <Label htmlFor="chart_image">チャート画像</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
              {isOptimizing ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto animate-spin mb-4"></div>
                  <p className="text-gray-600">画像を最適化中...</p>
                </div>
              ) : imagePreview ? (
                <div className="space-y-4">
                  <img src={imagePreview} alt="チャートプレビュー" className="max-w-full h-64 object-contain mx-auto" />
                  <Button type="button" variant="outline" onClick={() => {
                    setChartImageFile(null)
                    setOptimizedChartImageFile(null)
                    setImagePreview(null)
                  }}>
                    画像を削除
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">チャート画像をアップロード</p>
                  <input
                    id="chart_image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button type="button" variant="outline" onClick={() => document.getElementById('chart_image').click()}>
                    ファイルを選択
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* 分析テキスト */}
          <div className="space-y-2">
            <Label htmlFor="analysis_text">分析・考察</Label>
            <Textarea
              id="analysis_text"
              placeholder="予想の根拠、市場のセンチメント、テクニカル分析の結果などを詳しく記述してください..."
              value={formData.analysis_text}
              onChange={(e) => handleInputChange('analysis_text', e.target.value)}
              rows={6}
              required
            />
          </div>

          {/* 予想 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="prediction_type">予想タイプ</Label>
              <Select value={formData.prediction_type} onValueChange={(value) => handleInputChange('prediction_type', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="direction">方向性（上昇/下降）</SelectItem>
                  <SelectItem value="price">具体的価格</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="predicted_value">予想値</Label>
              {formData.prediction_type === 'direction' ? (
                <Select value={formData.predicted_value} onValueChange={(value) => handleInputChange('predicted_value', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="方向性を選択" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="up">
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        上昇
                      </div>
                    </SelectItem>
                    <SelectItem value="down">
                      <div className="flex items-center">
                        <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        下降
                      </div>
                    </SelectItem>
                    <SelectItem value="range">レンジ</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id="predicted_value"
                  type="number"
                  step="0.01"
                  placeholder="予想価格"
                  value={formData.predicted_value}
                  onChange={(e) => handleInputChange('predicted_value', e.target.value)}
                  required
                />
              )}
            </div>
          </div>

          {/* 実績（オプション） */}
          <div className="space-y-2">
            <Label htmlFor="actual_value">実績値（後で入力可能）</Label>
            {formData.prediction_type === 'direction' ? (
              <Select value={formData.actual_value} onValueChange={(value) => handleInputChange('actual_value', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="実際の方向性（オプション）" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="up">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      上昇
                    </div>
                  </SelectItem>
                  <SelectItem value="down">
                    <div className="flex items-center">
                      <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                      下降
                    </div>
                  </SelectItem>
                  <SelectItem value="range">レンジ</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <Input
                id="actual_value"
                type="number"
                step="0.01"
                placeholder="実際の価格（オプション）"
                value={formData.actual_value}
                onChange={(e) => handleInputChange('actual_value', e.target.value)}
              />
            )}
          </div>

          {/* タグ */}
          <div className="space-y-2">
            <Label htmlFor="tags">タグ</Label>
            <div className="flex gap-2 mb-2">
              <Input
                id="tags"
                placeholder="タグを入力（例: テクニカル分析）"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <Button type="button" onClick={addTag} variant="outline">
                追加
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                </Badge>
              ))}
            </div>
          </div>

          {/* ボタン */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              キャンセル
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              記録を保存
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

