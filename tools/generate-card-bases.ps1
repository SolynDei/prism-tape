param(
  [string]$OutDir = (Join-Path (Split-Path $PSScriptRoot -Parent) 'assets\cards')
)

Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$W = 300
$H = 420

$Sets = @{
  general = @{ LT=@(248,250,255); LB=@(224,230,240); DT=@(44,50,64); DB=@(20,24,34); A1=@(115,222,255); A2=@(205,165,255); LN=@(142,155,178) }
  relay   = @{ LT=@(250,253,255); LB=@(226,234,249); DT=@(40,52,72); DB=@(24,24,42); A1=@(88,232,255);  A2=@(255,126,208); LN=@(120,162,210) }
  gain    = @{ LT=@(244,252,252); LB=@(218,236,238); DT=@(30,54,58); DB=@(16,28,34); A1=@(72,238,205);  A2=@(106,196,255); LN=@(98,164,170)  }
  loop    = @{ LT=@(247,244,255); LB=@(224,220,248); DT=@(46,38,72); DB=@(22,18,40); A1=@(168,124,255); A2=@(92,236,255);  LN=@(138,128,198) }
  sync    = @{ LT=@(253,247,246); LB=@(235,226,235); DT=@(62,42,54); DB=@(30,20,30); A1=@(255,178,96);  A2=@(255,110,194); LN=@(184,142,166) }
  scrap   = @{ LT=@(243,245,249); LB=@(216,222,232); DT=@(46,48,56); DB=@(22,24,30); A1=@(255,148,96);  A2=@(88,224,236);  LN=@(134,146,164) }
  dub     = @{ LT=@(253,250,245); LB=@(236,230,226); DT=@(58,50,46); DB=@(28,24,28); A1=@(255,214,116); A2=@(214,138,255); LN=@(176,160,152) }
}

function New-Pt([int]$x, [int]$y) { New-Object System.Drawing.Point($x, $y) }
function New-Col([int]$a, $rgb) { [System.Drawing.Color]::FromArgb($a, [int]$rgb[0], [int]$rgb[1], [int]$rgb[2]) }
function New-Pen([int]$a, $rgb, [float]$w = 1.5) { New-Object System.Drawing.Pen((New-Col $a $rgb), $w) }

function New-RoundPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
  [float]$d = $r * 2
  $gp.AddArc($x, $y, $d, $d, [float]180, [float]90)
  $gp.AddArc([float]($x + $w - $d), $y, $d, $d, [float]270, [float]90)
  $gp.AddArc([float]($x + $w - $d), [float]($y + $h - $d), $d, $d, [float]0, [float]90)
  $gp.AddArc($x, [float]($y + $h - $d), $d, $d, [float]90, [float]90)
  $gp.CloseFigure()
  return $gp
}

function Render-Base([string]$k, [hashtable]$s, [bool]$dk) {
  $bmp = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)
  $g.SetClip((New-RoundPath 0 0 ($W - 1) ($H - 1) 16))

  $cT   = if ($dk) { $s.DT } else { $s.LT }
  $cB   = if ($dk) { $s.DB } else { $s.LB }
  $ea   = if ($dk) { 58 } else { 44 }
  $shA  = if ($dk) { 24 } else { 76 }
  $scA  = if ($dk) { 14 } else { 12 }
  $wA   = if ($dk) { 46 } else { 96 }
  $wRgb = if ($dk) { @(14,18,28) } else { @(255,255,255) }
  $pWA  = if ($dk) { 75 } else { 165 }
  $rimA = if ($dk) { 95 } else { 215 }
  $suf  = if ($dk) { '_dark' } else { '' }

  $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Pt 0 0), (New-Pt $W $H), (New-Col 255 $cT), (New-Col 255 $cB))
  $g.FillRectangle($bg, 0, 0, $W, $H)

  $bL = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Pt 0 0), (New-Pt 85 0), (New-Col $ea $s.A1), (New-Col 0 $s.A1))
  $g.FillRectangle($bL, 0, 0, 85, $H)

  $bR = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Pt ($W - 85) 0), (New-Pt $W 0), (New-Col 0 $s.A2), (New-Col $ea $s.A2))
  $g.FillRectangle($bR, ($W - 85), 0, 85, $H)

  [System.Drawing.Point[]]$sh = @((New-Pt -20 260), (New-Pt 210 -20), (New-Pt 290 -20), (New-Pt 40 310))
  $g.FillPolygon((New-Object System.Drawing.SolidBrush((New-Col $shA @(255,255,255)))), $sh)

  $sp = New-Pen $scA @(255,255,255) 1
  for ($y = 4; $y -lt $H; $y += 4) { $g.DrawLine($sp, 0, $y, $W, $y) }

  $well = New-RoundPath 18 52 ($W - 36) 174 14
  $g.FillPath((New-Object System.Drawing.SolidBrush((New-Col $wA $wRgb))), $well)
  $g.DrawPath((New-Pen 90 $s.LN 1.2), $well)

  $pL = New-Pen 80 $s.LN 1.3
  $p1 = New-Pen 130 $s.A1 2.0
  $p2 = New-Pen 130 $s.A2 2.0
  $pW = New-Pen $pWA @(255,255,255) 1.5
  $cx = 150; $cy = 139

  switch ($k) {
    'general' {
      $g.DrawRectangle($pL, 42, 76, 216, 126)
      $g.DrawEllipse($p1, ($cx - 56), ($cy - 24), 48, 48)
      $g.DrawEllipse($p2, ($cx + 8),  ($cy - 24), 48, 48)
      $g.DrawLine($pW, ($cx - 8), $cy, ($cx + 8), $cy)
    }
    'relay' {
      [System.Drawing.Point[]]$d = @((New-Pt $cx 66), (New-Pt ($cx + 72) $cy), (New-Pt $cx 212), (New-Pt ($cx - 72) $cy))
      $g.DrawPolygon($p1, $d)
      $g.DrawLine($p1, 20, 206, 280, 72)
      $g.DrawLine($p2, 20, 215, 280, 81)
      $g.DrawLine($pW, 20, 197, 280, 63)
    }
    'gain' {
      foreach ($rad in @(36, 56, 76)) {
        $g.DrawEllipse($pL, ($cx - $rad), ($cy - $rad), ($rad * 2), ($rad * 2))
      }
      for ($i = 0; $i -lt 9; $i++) {
        $bx = 42 + ($i * 27)
        $bh = 18 + (($i % 3) * 14)
        $pBar = if ($i % 2 -eq 0) { $p1 } else { $p2 }
        $g.DrawLine($pBar, $bx, 216, $bx, (216 - $bh))
      }
    }
    'loop' {
      $g.DrawArc($p1, [float]($cx - 74), [float]($cy - 54), [float]148, [float]108, [float]18, [float]144)
      $g.DrawArc($p2, [float]($cx - 74), [float]($cy - 54), [float]148, [float]108, [float]198, [float]144)
      $g.DrawEllipse($pW, ($cx - 46), ($cy - 46), 92, 92)
      $g.DrawLine($p1, 22, $cy, 62, $cy)
      $g.DrawLine($p2, 238, $cy, 278, $cy)
    }
    'sync' {
      $g.DrawLine($p1, 0, $cy, ($cx - 58), $cy)
      $g.DrawLine($p2, ($cx + 58), $cy, $W, $cy)
      [System.Drawing.Point[]]$hex = for ($i = 0; $i -lt 6; $i++) {
        $ang = [Math]::PI * (60 * $i) / 180.0
        New-Pt ([int]($cx + 58 * [Math]::Cos($ang))) ([int]($cy + 58 * [Math]::Sin($ang)))
      }
      $g.DrawPolygon($p1, $hex)
      $g.DrawEllipse($p2, ($cx - 38), ($cy - 38), 76, 76)
    }
    'scrap' {
      for ($i = -2; $i -le 5; $i++) {
        $x0 = 24 + ($i * 42)
        $g.DrawLine($pL, $x0, 56, ($x0 + 62), 222)
      }
      $g.FillRectangle((New-Object System.Drawing.SolidBrush((New-Col 30 $s.A1))), 22, 126, ($W - 44), 26)
      $g.DrawRectangle($p2, 22, 126, ($W - 44), 26)
    }
    'dub' {
      $g.DrawPath($p1, (New-RoundPath ($cx - 64) ($cy - 54) 104 100 12))
      $g.DrawPath($pW, (New-RoundPath ($cx - 52) ($cy - 48) 104 100 12))
      $g.DrawPath($p2, (New-RoundPath ($cx - 40) ($cy - 42) 104 100 12))
    }
  }

  $tp = New-Pen 145 $s.LN 2
  $g.DrawLine($tp, 12, 12, 26, 12); $g.DrawLine($tp, 12, 12, 12, 26)
  $g.DrawLine($tp, ($W - 12), 12, ($W - 26), 12); $g.DrawLine($tp, ($W - 12), 12, ($W - 12), 26)
  $g.DrawLine($tp, 12, ($H - 12), 26, ($H - 12)); $g.DrawLine($tp, 12, ($H - 12), 12, ($H - 26))
  $g.DrawLine($tp, ($W - 12), ($H - 12), ($W - 26), ($H - 12)); $g.DrawLine($tp, ($W - 12), ($H - 12), ($W - 12), ($H - 26))
  $g.DrawLine($pL, 20, ($H - 46), ($W - 20), ($H - 46))
  $g.DrawPath((New-Pen $rimA @(255,255,255) 2), (New-RoundPath 2 2 ($W - 5) ($H - 5) 15))

  $outFile = Join-Path $OutDir ("base_" + $k + $suf + ".png")
  $bmp.Save($outFile, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

foreach ($k in $Sets.Keys) {
  Render-Base $k $Sets[$k] $false
  Render-Base $k $Sets[$k] $true
}

Write-Host "[PRISM TAPE] 14 bases PNG generadas en $OutDir"