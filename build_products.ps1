# CSV to JS Product Data Converter (PowerShell)
$archiveDir = "C:\Users\aisot\Downloads\archive"
$outputFile = "C:\Users\aisot\Desktop\mishal\data\products.js"

# Create data directory
$dataDir = "C:\Users\aisot\Desktop\mishal\data"
if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir | Out-Null }

# Category group mapping
$groupMap = @{
    "Phones" = "tech"; "Cameras" = "tech"; "Headphones" = "tech"; "Speakers" = "tech";
    "Televisions" = "tech"; "Refrigerators" = "tech";
    "Mens Shirts" = "fashion"; "Mens Formal Shoes" = "fashion"; "Mens Sports Shoes" = "fashion";
    "Mens Innerwear" = "fashion"; "Mens Watches" = "fashion"; "WesternWear" = "fashion";
    "WomensFashion" = "fashion"; "Womens Shoes" = "fashion"; "Womens Sandals" = "fashion";
    "Womens Innerwear" = "fashion"; "Womens Watches" = "fashion"; "T-shirts and Polos" = "fashion";
    "Handbags and Clutches" = "fashion";
    "Home Improvement" = "home"; "Musical Instruments" = "home"; "Motorbike Accessories" = "home";
    "Baby Products" = "kids"; "Kids Clothing" = "kids"; "School Bags" = "kids"; "Toys and Games" = "kids";
    "Make-up" = "beauty"; "Strength Training" = "beauty";
}

$allProducts = @()
$categoryList = @()
$csvFiles = Get-ChildItem -Path $archiveDir -Filter "*.csv"

foreach ($file in $csvFiles) {
    $categoryName = $file.BaseName
    $group = if ($groupMap.ContainsKey($categoryName)) { $groupMap[$categoryName] } else { "other" }
    
    $rows = Import-Csv -Path $file.FullName
    $count = 0
    
    foreach ($row in $rows) {
        $name = $row.name
        if (-not $name -or $name.Trim() -eq "") { continue }
        
        $image = $row.image
        $price = 0
        try { $price = [double]$row.actual_price } catch { continue }
        if ($price -le 0) { continue }
        
        $ratings = 0
        try { $ratings = [double]$row.ratings } catch {}
        $noOfRatings = 0
        try { $noOfRatings = [double]$row.no_of_ratings } catch {}
        
        # Truncate name
        if ($name.Length -gt 80) { $name = $name.Substring(0, 77) + "..." }
        
        # Escape for JSON
        $name = $name.Replace('\', '\\').Replace('"', '\"')
        $image = $image.Replace('\', '\\').Replace('"', '\"')
        
        $allProducts += [PSCustomObject]@{
            name = $name
            category = $categoryName
            group = $group
            image = $image
            ratings = $ratings
            noOfRatings = $noOfRatings
            price = $price
        }
        $count++
    }
    
    $categoryList += [PSCustomObject]@{ name = $categoryName; group = $group; count = $count }
    Write-Host "  OK $categoryName : $count products"
}

Write-Host "`nTotal products: $($allProducts.Count)"
Write-Host "Categories: $($categoryList.Count)"

# Build JSON manually for speed
$sb = [System.Text.StringBuilder]::new()
[void]$sb.AppendLine("// Auto-generated product data from CSV archive")
[void]$sb.AppendLine("// Generated: $(Get-Date -Format 'yyyy-MM-ddTHH:mm:ss')")
[void]$sb.AppendLine("")

# Categories array
$catJson = $categoryList | ConvertTo-Json -Compress
[void]$sb.AppendLine("const PRODUCT_CATEGORIES = $catJson;")
[void]$sb.AppendLine("")

# Products array  
[void]$sb.Append("const ALL_PRODUCTS = [")
$first = $true
foreach ($p in $allProducts) {
    if (-not $first) { [void]$sb.Append(",") }
    $first = $false
    [void]$sb.Append("{""name"":""$($p.name)"",""category"":""$($p.category)"",""group"":""$($p.group)"",""image"":""$($p.image)"",""ratings"":$($p.ratings),""noOfRatings"":$($p.noOfRatings),""price"":$($p.price)}")
}
[void]$sb.AppendLine("];")

[System.IO.File]::WriteAllText($outputFile, $sb.ToString(), [System.Text.Encoding]::UTF8)
$fileSize = [math]::Round((Get-Item $outputFile).Length / 1024, 1)
Write-Host "`nOutput: $outputFile ($fileSize KB)"
