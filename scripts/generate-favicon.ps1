# Regenerates the raster favicon assets from the MA monogram design.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/generate-favicon.ps1

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $root 'public'

$script:Surface = [System.Drawing.ColorTranslator]::FromHtml('#f7f8f9')
$script:Ink = [System.Drawing.ColorTranslator]::FromHtml('#15181d')
$script:Accent = [System.Drawing.ColorTranslator]::FromHtml('#0e5a5a')

function New-RoundedRectPath {
  param([float]$X, [float]$Y, [float]$Width, [float]$Height, [float]$Radius)
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $Radius * 2
  $path.AddArc($X, $Y, $d, $d, 180, 90)
  $path.AddArc($X + $Width - $d, $Y, $d, $d, 270, 90)
  $path.AddArc($X + $Width - $d, $Y + $Height - $d, $d, $d, 0, 90)
  $path.AddArc($X, $Y + $Height - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function New-IconBitmap {
  param([int]$Size, [bool]$Rounded)

  $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)

  $tileBrush = New-Object System.Drawing.SolidBrush($script:Surface)
  if ($Rounded) {
    $tile = New-RoundedRectPath -X 0 -Y 0 -Width $Size -Height $Size -Radius ($Size * 0.22)
    $g.FillPath($tileBrush, $tile)
    $tile.Dispose()
  } else {
    $g.FillRectangle($tileBrush, 0, 0, $Size, $Size)
  }

  $stroke = [Math]::Max(1.0, $Size * 0.03125)
  $ringPen = New-Object System.Drawing.Pen($script:Ink, [float]$stroke)
  $radius = $Size * 0.390625
  $g.DrawEllipse($ringPen, [float]($Size / 2 - $radius), [float]($Size / 2 - $radius), [float]($radius * 2), [float]($radius * 2))

  $font = New-Object System.Drawing.Font('Georgia', [float]($Size * 0.34), ([System.Drawing.FontStyle]::Italic -bor [System.Drawing.FontStyle]::Bold), [System.Drawing.GraphicsUnit]::Pixel)
  $textBrush = New-Object System.Drawing.SolidBrush($script:Accent)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = [System.Drawing.StringAlignment]::Center
  $fmt.LineAlignment = [System.Drawing.StringAlignment]::Center
  $rect = New-Object System.Drawing.RectangleF(0, 0, [float]$Size, [float]$Size)
  $g.DrawString('MA', $font, $textBrush, $rect, $fmt)

  $fmt.Dispose()
  $textBrush.Dispose()
  $font.Dispose()
  $ringPen.Dispose()
  $tileBrush.Dispose()
  $g.Dispose()

  return $bmp
}

function Write-IcoFile {
  param([string]$Path, [hashtable[]]$Entries)

  $offset = 6 + 16 * $Entries.Count
  $stream = [System.IO.File]::Create($Path)
  $writer = New-Object System.IO.BinaryWriter($stream)
  try {
    $writer.Write([uint16]0)
    $writer.Write([uint16]1)
    $writer.Write([uint16]$Entries.Count)
    foreach ($entry in $Entries) {
      $dim = if ($entry.Size -ge 256) { 0 } else { $entry.Size }
      $writer.Write([byte]$dim)
      $writer.Write([byte]$dim)
      $writer.Write([byte]0)
      $writer.Write([byte]0)
      $writer.Write([uint16]1)
      $writer.Write([uint16]32)
      $writer.Write([uint32]$entry.Data.Length)
      $writer.Write([uint32]$offset)
      $offset += $entry.Data.Length
    }
    foreach ($entry in $Entries) {
      $writer.Write($entry.Data)
    }
  } finally {
    $writer.Dispose()
    $stream.Dispose()
  }
}

$entries = @()
foreach ($size in 16, 32, 48) {
  $bmp = New-IconBitmap -Size $size -Rounded $true
  $buffer = New-Object System.IO.MemoryStream
  $bmp.Save($buffer, [System.Drawing.Imaging.ImageFormat]::Png)
  $entries += @{ Size = $size; Data = $buffer.ToArray() }
  $buffer.Dispose()
  $bmp.Dispose()
}
Write-IcoFile -Path (Join-Path $publicDir 'favicon.ico') -Entries $entries

$apple = New-IconBitmap -Size 180 -Rounded $false
$apple.Save((Join-Path $publicDir 'apple-touch-icon.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$apple.Dispose()

Write-Output 'Generated public/favicon.ico and public/apple-touch-icon.png'
