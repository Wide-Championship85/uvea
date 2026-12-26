param(
  [string]$ProjectRef = 'xctwjibbbxbrvabizehy',
  [string]$Bucket = 'ncert-images',
  [switch]$OnlyTopicCrops
)

$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot '..\site\assets\images\ncert-images'
$source = (Resolve-Path -LiteralPath $source).Path
if (-not (Test-Path -LiteralPath $source -PathType Container)) {
  throw "Image folder not found: $source"
}
if ($ProjectRef -notmatch '^[a-z0-9-]+$') {
  throw 'ProjectRef must be the Supabase project reference.'
}
if ($Bucket -notmatch '^[a-z0-9_-]+$') {
  throw 'Bucket must contain only letters, numbers, underscores, or hyphens.'
}

$files = @(Get-ChildItem -LiteralPath $source -File -Recurse)
if ($OnlyTopicCrops) { $files = @($files | Where-Object Name -Like '*-topic.jpg') }
if ($files.Count -eq 0) { throw "No image files found in $source" }

Write-Host "Uploading $($files.Count) files to the public Supabase bucket '$Bucket'."
Write-Host 'Paste the Supabase secret API key only into the secure prompt below. It will not be saved to this script.'
$secureKey = Read-Host 'Supabase secret API key' -AsSecureString
$keyPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
$apiKey = $null
$client = $null
try {
  $apiKey = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($keyPtr)
  if ([string]::IsNullOrWhiteSpace($apiKey)) { throw 'No API key entered.' }

  $client = [System.Net.Http.HttpClient]::new()
  $client.Timeout = [TimeSpan]::FromMinutes(3)
  $client.DefaultRequestHeaders.Add('apikey', $apiKey)
  $uploaded = 0

  foreach ($file in $files) {
    $relative = $file.FullName.Substring($source.Length).TrimStart('\', '/').Replace('\', '/')
    $encodedPath = (($relative -split '/') | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/'
    $url = "https://$ProjectRef.supabase.co/storage/v1/object/$Bucket/$encodedPath"
    $mime = switch ($file.Extension.ToLowerInvariant()) {
      '.png' { 'image/png' }
      '.jpg' { 'image/jpeg' }
      '.jpeg' { 'image/jpeg' }
      '.gif' { 'image/gif' }
      '.webp' { 'image/webp' }
      '.svg' { 'image/svg+xml' }
      '.bmp' { 'image/bmp' }
      default { 'application/octet-stream' }
    }

    $stream = [IO.File]::OpenRead($file.FullName)
    $request = [System.Net.Http.HttpRequestMessage]::new([System.Net.Http.HttpMethod]::Post, $url)
    $request.Headers.Add('x-upsert', 'true')
    $request.Content = [System.Net.Http.StreamContent]::new($stream)
    $request.Content.Headers.ContentType = [System.Net.Http.Headers.MediaTypeHeaderValue]::new($mime)
    try {
      $response = $client.SendAsync($request).GetAwaiter().GetResult()
      if (-not $response.IsSuccessStatusCode) {
        $body = $response.Content.ReadAsStringAsync().GetAwaiter().GetResult()
        throw "Upload failed for '$($file.Name)' (HTTP $([int]$response.StatusCode)): $body"
      }
      $uploaded++
      Write-Progress -Activity 'Uploading images to Supabase' -Status "$uploaded / $($files.Count): $($file.Name)" -PercentComplete (($uploaded / $files.Count) * 100)
      $response.Dispose()
    }
    finally {
      $request.Dispose()
      if ($stream) { $stream.Dispose() }
    }
  }
  Write-Progress -Activity 'Uploading images to Supabase' -Completed
  Write-Host "Upload complete: $uploaded files uploaded."
}
finally {
  if ($client) { $client.Dispose() }
  if ($keyPtr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($keyPtr) }
  if ($secureKey) { $secureKey.Dispose() }
  $apiKey = $null
}



