import React, { useState, useRef } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Upload, Download, Image as ImageIcon, Compress } from 'lucide-react'

export default function ImageOptimizer({ onImageOptimized }) {
  const [originalImage, setOriginalImage] = useState(null)
  const [optimizedImage, setOptimizedImage] = useState(null)
  const [quality, setQuality] = useState([80])
  const [maxWidth, setMaxWidth] = useState([800]) // デフォルトの最大幅を800pxに設定
  const [originalSize, setOriginalSize] = useState(0)
  const [optimizedSize, setOptimizedSize] = useState(0)
  const canvasRef = useRef(null)

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setOriginalSize(file.size)
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          setOriginalImage({ file, dataUrl: e.target.result, width: img.width, height: img.height })
          optimizeImage(img, quality[0], maxWidth[0])
        }
        img.src = e.target.result
      }
      reader.readAsDataURL(file)
    }
  }

  const optimizeImage = (img, qualityValue, maxWidthValue) => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let { width, height } = img
    if (width > maxWidthValue) {
      height = (height * maxWidthValue) / width
      width = maxWidthValue
    }

    canvas.width = width
    canvas.height = height

    ctx.drawImage(img, 0, 0, width, height)

    canvas.toBlob(
      (blob) => {
        setOptimizedSize(blob ? blob.size : 0)
        const dataUrl = canvas.toDataURL('image/jpeg', qualityValue / 100)
        setOptimizedImage({ blob, dataUrl, width, height })
      },
      'image/jpeg',
      qualityValue / 100
    )
  }

  const handleQualityChange = (newQuality) => {
    setQuality(newQuality)
    if (originalImage) {
      const img = new Image()
      img.onload = () => optimizeImage(img, newQuality[0], maxWidth[0])
      img.src = originalImage.dataUrl
    }
  }

  const handleMaxWidthChange = (newMaxWidth) => {
    setMaxWidth(newMaxWidth)
    if (originalImage) {
      const img = new Image()
      img.onload = () => optimizeImage(img, quality[0], newMaxWidth[0])
      img.src = originalImage.dataUrl
    }
  }

  const handleUseOptimized = () => {
    if (optimizedImage && onImageOptimized) {
      onImageOptimized(optimizedImage.blob)
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const compressionRatio = originalSize > 0 ? (((originalSize - optimizedSize) / originalSize) * 100).toFixed(1) : 0

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Compress className="h-5 w-5" />
          画像最適化
        </CardTitle>
        <CardDescription>
          チャート画像を最適化してファイルサイズを削減します
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* アップロード */}
        <div className="space-y-2">
          <Label htmlFor="image-upload">画像をアップロード</Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">画像ファイルを選択してください</p>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById('image-upload').click()}
              >
                ファイルを選択
              </Button>
            </div>
          </div>
        </div>

        {originalImage && (
          <>
            {/* 最適化設定 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>画質: {quality[0]}%</Label>
                <Slider
                  value={quality}
                  onValueChange={handleQualityChange}
                  max={100}
                  min={10}
                  step={5}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label>最大幅: {maxWidth[0]}px</Label>
                <Slider
                  value={maxWidth}
                  onValueChange={handleMaxWidthChange}
                  max={2000}
                  min={400}
                  step={100}
                  className="w-full"
                />
              </div>
            </div>

            {/* プレビュー */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" />
                  元画像
                </h4>
                <div className="border rounded-lg p-4">
                  <img
                    src={originalImage.dataUrl}
                    alt="元画像"
                    className="max-w-full h-auto rounded"
                  />
                  <div className="mt-2 text-sm text-gray-600">
                    <p>サイズ: {originalImage.width} × {originalImage.height}px</p>
                    <p>ファイルサイズ: {formatFileSize(originalSize)}</p>
                  </div>
                </div>
              </div>

              {optimizedImage && (
                <div className="space-y-2">
                  <h4 className="font-medium flex items-center gap-2">
                    <Compress className="h-4 w-4" />
                    最適化後
                  </h4>
                  <div className="border rounded-lg p-4">
                    <img
                      src={optimizedImage.dataUrl}
                      alt="最適化後"
                      className="max-w-full h-auto rounded"
                    />
                    <div className="mt-2 text-sm text-gray-600">
                      <p>サイズ: {optimizedImage.width} × {optimizedImage.height}px</p>
                      <p>ファイルサイズ: {formatFileSize(optimizedSize)}</p>
                      <p className="text-green-600 font-medium">
                        圧縮率: {compressionRatio}% 削減
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* アクション */}
            {optimizedImage && (
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => {
                  const link = document.createElement('a')
                  link.href = optimizedImage.dataUrl
                  link.download = 'optimized-chart.jpg'
                  link.click()
                }}>
                  <Download className="h-4 w-4 mr-2" />
                  ダウンロード
                </Button>
                <Button onClick={handleUseOptimized}>
                  この画像を使用
                </Button>
              </div>
            )}
          </>
        )}

        {/* 非表示のcanvas */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </CardContent>
    </Card>
  )
}


