$body = @{ ingredients = @("paneer", "spinach", "tomatoes") } | ConvertTo-Json
$result = Invoke-RestMethod -Uri 'http://localhost:3000/api/recipes/find-matching-recipes' -Method POST -ContentType 'application/json' -Body $body
Write-Host "Success: $($result.success)"
Write-Host "Recipes found: $($result.count)"
foreach ($r in $result.recipes) {
    Write-Host "  - [$($r.matchScore)%] $($r.name) | missing: $($r.missingIngredients.Count)"
}
