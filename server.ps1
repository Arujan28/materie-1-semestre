param(
    [int]$Port = 8765
)

$Root = $PSScriptRoot
if (-not $Root) { $Root = Split-Path -Parent $MyInvocation.MyCommand.Path }

function Update-DataJs {
    $zonesFile = Join-Path $Root "zones.json"
    $customZones = @()
    if (Test-Path $zonesFile) {
        try { $customZones = [System.IO.File]::ReadAllText($zonesFile, [System.Text.Encoding]::UTF8) | ConvertFrom-Json } catch {}
    }

    $files = Get-ChildItem -Path $Root -Recurse -File | Where-Object {
        $_.Extension -ne ".lnk" -and
        $_.Name -notin @(".gitattributes", "data.json", "data.js", "zones.json", "index.html", "README.md", ".gitignore", "server.ps1", "Avvia_Portale.bat") -and
        $_.FullName -notmatch "\\\.git\\"
    }

    $items = @()
    foreach ($f in $files) {
        $rel = $f.FullName.Substring($Root.Length).TrimStart("\").Replace("\", "/")
        $parts = $rel.Split("/")
        $subject = $parts[0]
        $dirName = $f.Directory.Name

        $macro = "lucidi"
        $macroLabel = "Lucidi & Dispense"
        $macroIcon = "fa-book-open"

        $matchedSub = $customZones | Where-Object { $_.parent -eq $subject -and ($_.id -eq $dirName -or $_.label -eq $dirName) } | Select-Object -First 1
        if ($matchedSub) {
            $macro = $matchedSub.id
            $macroLabel = $matchedSub.label
            $macroIcon = $matchedSub.icon
        } elseif ($dirName -eq "Esercizi" -or $f.Extension -eq ".s" -or $f.Extension -eq ".circ") {
            $macro = "esercizi"
            $macroLabel = "Esercizi & Pratica"
            $macroIcon = "fa-laptop-code"
        } elseif ($dirName -eq "Appunti" -or $dirName -eq "Appunti scritti") {
            $macro = "appunti"
            $macroLabel = "Appunti & Lezioni"
            $macroIcon = "fa-pen-nib"
        } elseif ($dirName -eq "Lucidi") {
            $macro = "lucidi"
            $macroLabel = "Lucidi & Dispense"
            $macroIcon = "fa-book-open"
        } elseif ($f.Name -match "compito" -or $f.Name -match "esercizi" -or $f.Name -match "esercizio" -or $f.Name -match "input\d*\.txt") {
            $macro = "esercizi"
            $macroLabel = "Esercizi & Pratica"
            $macroIcon = "fa-laptop-code"
        } elseif ($f.Name -match "Lezione" -or $f.Name -match "Note_lezione" -or $f.Name -match "Riassunto" -or $f.Name -match "WhatsApp" -or $f.Name -match "Semplificato") {
            $macro = "appunti"
            $macroLabel = "Appunti & Lezioni"
            $macroIcon = "fa-pen-nib"
        } elseif ($f.Name -match "handsout" -or $f.Name -match "Parte\d" -or $f.Name -match "traccia") {
            $macro = "lucidi"
            $macroLabel = "Lucidi & Dispense"
            $macroIcon = "fa-book-open"
        }

        $type = "other"
        if ($f.Extension -eq ".pdf") { $type = "pdf" }
        elseif ($f.Extension -eq ".s") { $type = "assembly" }
        elseif ($f.Extension -eq ".circ") { $type = "circ" }
        elseif ($f.Extension -eq ".txt") { $type = "text" }
        elseif ($f.Extension -in ".jpeg", ".jpg", ".png") { $type = "image" }

        $codeContent = ""
        if ($f.Extension -eq ".s") {
            $codeContent = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
        }

        $items += [PSCustomObject]@{
            id = [Guid]::NewGuid().ToString().Substring(0,8)
            subject = $subject
            macro = $macro
            macroLabel = $macroLabel
            macroIcon = $macroIcon
            category = if ($parts.Length -gt 2) { $parts[1] } else { "Generale" }
            name = $f.Name
            title = $f.BaseName.Replace("_", " ")
            path = $rel
            sizeKB = [math]::Round($f.Length / 1KB, 1)
            sizeFormatted = if ($f.Length -gt 1MB) { "$([math]::Round($f.Length / 1MB, 1)) MB" } else { "$([math]::Round($f.Length / 1KB, 0)) KB" }
            ext = $f.Extension.ToLower()
            type = $type
            code = $codeContent
        }
    }

    $json = $items | ConvertTo-Json -Depth 6 -Compress
    $jsContent = "window.APPUNTI_DATA = " + $json + ";"
    [System.IO.File]::WriteAllText((Join-Path $Root "data.js"), $jsContent, [System.Text.Encoding]::UTF8)
    return $items.Count
}

function Resolve-TargetDir($subject, $macro, $ext) {
    $safeSubject = $subject -replace '[<>:"/\\|?*]', '_'
    $targetDir = Join-Path $Root $safeSubject
    if ($macro -notin @("lucidi", "appunti", "esercizi")) {
        $safeSub = $macro -replace '[<>:"/\\|?*]', '_'
        return (Join-Path $targetDir $safeSub)
    }
    if ($safeSubject -eq "architettura degli elaboratori") {
        if ($ext -eq ".s") { $targetDir = Join-Path $targetDir "assembly" }
        elseif ($ext -eq ".circ") { $targetDir = Join-Path $targetDir "Logism" }
        elseif ($macro -eq "appunti") { $targetDir = Join-Path $targetDir "appunti vari\Appunti scritti" }
        elseif ($macro -eq "esercizi") { $targetDir = Join-Path $targetDir "Esercizi" }
        else { $targetDir = Join-Path $targetDir "appunti vari" }
    } else {
        if ($macro -eq "lucidi") { $targetDir = Join-Path $targetDir "Lucidi" }
        elseif ($macro -eq "appunti") { $targetDir = Join-Path $targetDir "Appunti" }
        else { $targetDir = Join-Path $targetDir "Esercizi" }
    }
    return $targetDir
}

function Resolve-SafePath($relPath) {
    $fullRoot = [System.IO.Path]::GetFullPath($Root).TrimEnd('\') + '\'
    $candidate = [System.IO.Path]::GetFullPath((Join-Path $Root ($relPath.TrimStart('/').Replace('/', '\'))))
    if (-not $candidate.StartsWith($fullRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Percorso non valido"
    }
    return $candidate
}

function Invoke-GitAutoSync($msg) {
    Start-Job -ScriptBlock {
        param($repoDir, $commitMsg)
        git -C $repoDir add . | Out-Null
        $status = git -C $repoDir status --porcelain
        if ($status) {
            git -C $repoDir commit -m $commitMsg | Out-Null
            git -C $repoDir push origin main | Out-Null
        }
    } -ArgumentList $Root, $msg | Out-Null
    Write-Host "[GIT AUTO] Sincronizzazione GitHub avviata: $msg" -ForegroundColor Cyan
}

function Get-MimeType($ext) {
    switch ($ext.ToLower()) {
        ".html" { return "text/html; charset=utf-8" }
        ".js"   { return "application/javascript; charset=utf-8" }
        ".json" { return "application/json; charset=utf-8" }
        ".css"  { return "text/css; charset=utf-8" }
        ".pdf"  { return "application/pdf" }
        ".s"    { return "text/plain; charset=utf-8" }
        ".txt"  { return "text/plain; charset=utf-8" }
        ".circ" { return "application/xml; charset=utf-8" }
        ".jpg"  { return "image/jpeg" }
        ".jpeg" { return "image/jpeg" }
        ".png"  { return "image/png" }
        default { return "application/octet-stream" }
    }
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "  Portale Appunti UniCT attivo su $prefix" -ForegroundColor Green
Write-Host "  Non chiudere questa finestra finche usi il sito." -ForegroundColor Yellow
Write-Host "=================================================" -ForegroundColor Cyan

Start-Process $prefix

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response
        $urlPath = [Uri]::UnescapeDataString($req.Url.AbsolutePath)

        try {
            if ($req.HttpMethod -eq "GET" -and $urlPath -eq "/api/ping") {
                $payload = [System.Text.Encoding]::UTF8.GetBytes('{"ok":true}')
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
            }
            elseif ($req.HttpMethod -eq "GET" -and $urlPath -eq "/api/zones") {
                $zonesFile = Join-Path $Root "zones.json"
                $content = if (Test-Path $zonesFile) { [System.IO.File]::ReadAllText($zonesFile, [System.Text.Encoding]::UTF8) } else { "[]" }
                $payload = [System.Text.Encoding]::UTF8.GetBytes($content)
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
            }
            elseif ($req.HttpMethod -eq "POST" -and $urlPath -eq "/api/zones") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $rawJson = $reader.ReadToEnd()
                $zones = $rawJson | ConvertFrom-Json
                $zonesFile = Join-Path $Root "zones.json"
                [System.IO.File]::WriteAllText($zonesFile, $rawJson, [System.Text.Encoding]::UTF8)
                foreach ($z in $zones) {
                    $safeId = $z.id -replace '[<>:"/\\|?*]', '_'
                    $zDir = if ($z.parent -and $z.parent -ne "root") {
                        $safeParent = $z.parent -replace '[<>:"/\\|?*]', '_'
                        Join-Path (Join-Path $Root $safeParent) $safeId
                    } else {
                        Join-Path $Root $safeId
                    }
                    if (-not (Test-Path $zDir)) { New-Item -ItemType Directory -Path $zDir -Force | Out-Null }
                }
                $payload = [System.Text.Encoding]::UTF8.GetBytes('{"ok":true}')
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
                Write-Host "[ZONE] Zone personalizzate aggiornate." -ForegroundColor Cyan
                Invoke-GitAutoSync "chore: Aggiornamento zone personalizzate"
            }
            elseif ($req.HttpMethod -eq "POST" -and $urlPath -eq "/api/upload") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $body = $reader.ReadToEnd() | ConvertFrom-Json

                $fileName = [System.IO.Path]::GetFileName($body.fileName)
                $ext = [System.IO.Path]::GetExtension($fileName).ToLower()
                $targetDir = Resolve-TargetDir $body.subject $body.macro $ext

                if (-not (Test-Path $targetDir)) {
                    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
                }

                $destFile = Join-Path $targetDir $fileName
                $bytes = [Convert]::FromBase64String($body.base64)
                [System.IO.File]::WriteAllBytes($destFile, $bytes)

                $count = Update-DataJs
                $relSaved = $destFile.Substring($Root.Length).TrimStart("\").Replace("\", "/")
                $respJson = @{ ok = $true; path = $relSaved; total = $count } | ConvertTo-Json -Compress
                $payload = [System.Text.Encoding]::UTF8.GetBytes($respJson)
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
                Write-Host "[UPLOAD] Salvato: $relSaved" -ForegroundColor Green
                Invoke-GitAutoSync "feat: Aggiunto file $fileName"
            }
            elseif ($req.HttpMethod -eq "POST" -and $urlPath -eq "/api/move") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $body = $reader.ReadToEnd() | ConvertFrom-Json

                $srcFile = Resolve-SafePath $body.path
                if (-not (Test-Path $srcFile -PathType Leaf)) { throw "File sorgente non trovato" }

                $fileName = [System.IO.Path]::GetFileName($srcFile)
                $ext = [System.IO.Path]::GetExtension($fileName).ToLower()
                $targetDir = Resolve-TargetDir $body.subject $body.macro $ext

                if (-not (Test-Path $targetDir)) {
                    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
                }

                $destFile = Join-Path $targetDir $fileName
                if ($srcFile -ne $destFile) {
                    Move-Item -Path $srcFile -Destination $destFile -Force
                }

                $count = Update-DataJs
                $relNew = $destFile.Substring($Root.Length).TrimStart("\").Replace("\", "/")
                $respJson = @{ ok = $true; path = $relNew; total = $count } | ConvertTo-Json -Compress
                $payload = [System.Text.Encoding]::UTF8.GetBytes($respJson)
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
                Write-Host "[MOVE] Spostato in: $relNew" -ForegroundColor Yellow
                Invoke-GitAutoSync "chore: Spostato file $fileName"
            }
            elseif ($req.HttpMethod -eq "POST" -and $urlPath -eq "/api/delete") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $body = $reader.ReadToEnd() | ConvertFrom-Json

                $targetFile = Resolve-SafePath $body.path
                if (Test-Path $targetFile -PathType Leaf) {
                    Remove-Item -Path $targetFile -Force
                }

                $count = Update-DataJs
                $respJson = @{ ok = $true; total = $count } | ConvertTo-Json -Compress
                $payload = [System.Text.Encoding]::UTF8.GetBytes($respJson)
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
                Write-Host "[DELETE] Rimosso: $($body.path)" -ForegroundColor Magenta
                Invoke-GitAutoSync "chore: Rimosso file $($body.path)"
            }
            elseif ($req.HttpMethod -eq "POST" -and $urlPath -eq "/api/git-sync") {
                git -C $Root add . | Out-Null
                $commitOut = git -C $Root commit -m "chore: Aggiornamento appunti dal portale web" 2>&1
                $pushOut = git -C $Root push origin main 2>&1
                $respJson = @{ ok = ($LASTEXITCODE -eq 0); message = ($pushOut -join "`n") } | ConvertTo-Json -Compress
                $payload = [System.Text.Encoding]::UTF8.GetBytes($respJson)
                $res.ContentType = "application/json; charset=utf-8"
                $res.OutputStream.Write($payload, 0, $payload.Length)
                Write-Host "[GIT] Sincronizzazione completata." -ForegroundColor Cyan
            }
            else {
                if ($urlPath -eq "/") { $urlPath = "/index.html" }
                $localPath = Resolve-SafePath $urlPath
                if (Test-Path $localPath -PathType Leaf) {
                    $fileBytes = [System.IO.File]::ReadAllBytes($localPath)
                    $res.ContentType = Get-MimeType ([System.IO.Path]::GetExtension($localPath))
                    $res.ContentLength64 = $fileBytes.Length
                    $res.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
                } else {
                    $res.StatusCode = 404
                    $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                    $res.OutputStream.Write($notFound, 0, $notFound.Length)
                }
            }
        } catch {
            $res.StatusCode = 500
            $errJson = @{ ok = $false; error = $_.Exception.Message } | ConvertTo-Json -Compress
            $payload = [System.Text.Encoding]::UTF8.GetBytes($errJson)
            $res.ContentType = "application/json; charset=utf-8"
            $res.OutputStream.Write($payload, 0, $payload.Length)
            Write-Host "[ERRORE] $($_.Exception.Message)" -ForegroundColor Red
        } finally {
            $res.Close()
        }
    }
} finally {
    $listener.Stop()
}
