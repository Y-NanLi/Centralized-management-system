# 生成 CRM 图标：红底圆角方块 + 白色 CRM，输出 tools\installer\crm.ico（多尺寸）
# 用法：powershell -NoProfile -ExecutionPolicy Bypass -File .\make-icon.ps1
param(
  [string]$OutIco = '',
  [string]$PreviewPng = 'C:\Temp\ds\icon-crm-preview.png'
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $OutIco) { $OutIco = Join-Path $here 'crm.ico' }

function New-RoundedPath([single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

function New-LogoBitmap([int]$size) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clear([System.Drawing.Color]::Transparent)

  $pad = [single]($size * 0.02)
  $side = [single]($size - 2 * $pad)
  $radius = [single]($side * 0.22)
  $path = New-RoundedPath $pad $pad $side $side $radius
  $rect = New-Object System.Drawing.RectangleF($pad, $pad, $side, $side)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(255, 201, 62, 44),
    [System.Drawing.Color]::FromArgb(255, 138, 26, 20),
    [System.Drawing.Drawing2D.LinearGradientMode]::Vertical)
  $g.FillPath($brush, $path)
  $brush.Dispose()

  # 顶部一层很淡的高光，接近原图那种立体感
  $glossRect = New-Object System.Drawing.RectangleF($pad, $pad, $side, [single]($side * 0.5))
  $glossPath = New-RoundedPath $pad $pad $side ([single]($side * 0.5)) $radius
  $gloss = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $glossRect,
    [System.Drawing.Color]::FromArgb(40, 255, 255, 255),
    [System.Drawing.Color]::FromArgb(0, 255, 255, 255),
    [System.Drawing.Drawing2D.LinearGradientMode]::Vertical)
  $g.FillPath($gloss, $glossPath)
  $gloss.Dispose()
  $glossPath.Dispose()

  # 白色 CRM，按可用宽度自动缩放
  $text = 'CRM'
  $family = $null
  foreach ($name in 'Arial', 'Segoe UI', 'Tahoma') {
    try { $family = New-Object System.Drawing.FontFamily($name); break } catch { }
  }
  if (-not $family) { $family = [System.Drawing.FontFamily]::GenericSansSerif }
  $fontSize = [single]($size * 0.3)
  $font = New-Object System.Drawing.Font($family, $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fmt = [System.Drawing.StringFormat]::GenericTypographic
  $fmt.FormatFlags = $fmt.FormatFlags -bor [System.Drawing.StringFormatFlags]::NoClip

  $measure = $g.MeasureString($text, $font, 100000, $fmt)
  $target = [single]($side * 0.68)
  if ($measure.Width -gt 0) {
    $scale = $target / $measure.Width
    $newSize = [single]($fontSize * $scale)
    if ($newSize -lt 6) { $newSize = 6 }
    $font.Dispose()
    $font = New-Object System.Drawing.Font($family, $newSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $measure = $g.MeasureString($text, $font, 100000, $fmt)
  }

  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  # 光学居中：稍微上移，视觉上更稳
  $x = [single](($size - $measure.Width) / 2)
  $y = [single](($size - $measure.Height) / 2 - $size * 0.02)
  $g.DrawString($text, $font, $white, $x, $y, $fmt)

  $white.Dispose(); $font.Dispose(); $family.Dispose(); $path.Dispose(); $g.Dispose()
  return $bmp
}

$sizes = 16, 24, 32, 48, 64, 128, 256
$images = @()
foreach ($s in $sizes) {
  $bmp = New-LogoBitmap $s
  $ms = New-Object System.IO.MemoryStream
  $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
  $images += , @{ Size = $s; Bytes = $ms.ToArray() }
  if ($s -eq 256) { $bmp.Save($PreviewPng, [System.Drawing.Imaging.ImageFormat]::Png) }
  $bmp.Dispose(); $ms.Dispose()
}

# 写 ICO：头 + 每张图一条目录项，数据为 PNG（Vista 以后都支持）
$ico = New-Object System.IO.MemoryStream
$bw = New-Object System.IO.BinaryWriter($ico)
$bw.Write([UInt16]0); $bw.Write([UInt16]1); $bw.Write([UInt16]$images.Count)
$offset = 6 + 16 * $images.Count
foreach ($img in $images) {
  $s = [int]$img.Size
  if ($s -ge 256) { $bw.Write([Byte]0); $bw.Write([Byte]0) } else { $bw.Write([Byte]$s); $bw.Write([Byte]$s) }
  $bw.Write([Byte]0); $bw.Write([Byte]0)
  $bw.Write([UInt16]1); $bw.Write([UInt16]32)
  $bw.Write([UInt32]$img.Bytes.Length)
  $bw.Write([UInt32]$offset)
  $offset += $img.Bytes.Length
}
foreach ($img in $images) { $bw.Write($img.Bytes) }
$bw.Flush()
[IO.File]::WriteAllBytes($OutIco, $ico.ToArray())
$bw.Dispose(); $ico.Dispose()

Write-Host ("已生成 {0}（{1} 字节，{2} 个尺寸）" -f $OutIco, (Get-Item $OutIco).Length, $images.Count)
Write-Host "预览：$PreviewPng"
