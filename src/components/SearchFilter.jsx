
import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Search, Filter, X, Calendar, TrendingUp, TrendingDown, Target } from 'lucide-react'

export default function SearchFilter({ records, onFilteredRecords, onClose }) {
  const [filters, setFilters] = useState({
    searchText: '',
    symbol: '',
    dateFrom: '',
    dateTo: '',
    result: '',
    predictionType: '',
    tags: []
  })

  const [availableTags] = useState(() => {
    const allTags = records.flatMap(record => record.tags || [])
    return [...new Set(allTags)].sort()
  })

  const [availableSymbols] = useState(() => {
    const allSymbols = records.map(record => record.symbol)
    return [...new Set(allSymbols)].sort()
  })

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const addTagFilter = (tag) => {
    if (!filters.tags.includes(tag)) {
      setFilters(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }))
    }
  }

  const removeTagFilter = (tagToRemove) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const applyFilters = () => {
    let filteredRecords = records

    if (filters.searchText) {
      const searchLower = filters.searchText.toLowerCase()
      filteredRecords = filteredRecords.filter(record =>
        record.symbol.toLowerCase().includes(searchLower) ||
        record.company_name.toLowerCase().includes(searchLower) ||
        (record.analysis_text && record.analysis_text.toLowerCase().includes(searchLower))
      )
    }

    if (filters.symbol) {
      filteredRecords = filteredRecords.filter(record => record.symbol === filters.symbol)
    }

    if (filters.dateFrom) {
      filteredRecords = filteredRecords.filter(record => record.date >= filters.dateFrom)
    }
    if (filters.dateTo) {
      filteredRecords = filteredRecords.filter(record => record.date <= filters.dateTo)
    }

    if (filters.result) {
      filteredRecords = filteredRecords.filter(record => record.result === filters.result)
    }

    if (filters.predictionType) {
      filteredRecords = filteredRecords.filter(record => record.prediction_type === filters.predictionType)
    }

    if (filters.tags.length > 0) {
      filteredRecords = filteredRecords.filter(record =>
        filters.tags.some(tag => record.tags && record.tags.includes(tag))
      )
    }

    onFilteredRecords(filteredRecords)
  }

  const clearFilters = () => {
    setFilters({
      searchText: '',
      symbol: '',
      dateFrom: '',
      dateTo: '',
      result: '',
      predictionType: '',
      tags: []
    })
    onFilteredRecords(records)
  }

  const getFilterCount = () => {
    let count = 0
    if (filters.searchText) count++
    if (filters.symbol) count++
    if (filters.dateFrom) count++
    if (filters.dateTo) count++
    if (filters.result) count++
    if (filters.predictionType) count++
    if (filters.tags.length > 0) count++
    return count
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              検索・フィルタリング
            </CardTitle>
            <CardDescription>
              記録を検索・絞り込みして表示します
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="searchText">キーワード検索</Label>
          <Input
            id="searchText"
            placeholder="銘柄コード、銘柄名、分析内容で検索..."
            value={filters.searchText}
            onChange={(e) => handleFilterChange('searchText', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="symbol">銘柄</Label>
            <select
              id="symbol"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={filters.symbol}
              onChange={(e) => handleFilterChange("symbol", e.target.value)}
            >
              <option value="">全ての銘柄</option>
              {availableSymbols.map(symbol => (
                <option key={symbol} value={symbol}>{symbol}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="result">予想結果</Label>
            <select
              id="result"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={filters.result}
              onChange={(e) => handleFilterChange("result", e.target.value)}
            >
              <option value="">全ての結果</option>
              <option value="win">的中</option>
              <option value="lose">外れ</option>
              <option value="pending">保留中</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="predictionType">予想タイプ</Label>
            <select
              id="predictionType"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={filters.predictionType}
              onChange={(e) => handleFilterChange("predictionType", e.target.value)}
            >
              <option value="">全てのタイプ</option>
              <option value="direction">方向性</option>
              <option value="price">具体的価格</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dateFrom">開始日</Label>
            <Input
              id="dateFrom"
              type="date"
              value={filters.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateTo">終了日</Label>
            <Input
              id="dateTo"
              type="date"
              value={filters.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>タグ</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {availableTags.map(tag => (
              <Badge
                key={tag}
                variant={filters.tags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => filters.tags.includes(tag) ? removeTagFilter(tag) : addTagFilter(tag)}
              >
                {tag}
                {filters.tags.includes(tag) && <X className="h-3 w-3 ml-1" />}
              </Badge>
            ))}
          </div>
          {filters.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-gray-600">選択中:</span>
              {filters.tags.map(tag => (
                <Badge key={tag} variant="default" className="flex items-center gap-1">
                  {tag}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeTagFilter(tag)} />
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-gray-600">
            {getFilterCount() > 0 && `${getFilterCount()}個のフィルタが適用されています`}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={clearFilters}>
              クリア
            </Button>
            <Button onClick={applyFilters} className="bg-blue-600 hover:bg-blue-700">
              <Filter className="h-4 w-4 mr-2" />
              フィルタ適用
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


