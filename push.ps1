git init
git add .
git commit -m "Camping website frontend UI"
git branch -M main
git remote remove origin 2>$null
$ErrorActionPreference = "Continue"
git remote add origin https://github.com/talhiislam/Frontend-StartAPP.git
git push -u origin main
