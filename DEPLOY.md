# Deploying from a computer

Replace the repo contents with this folder, check the build, push.

```bash
# 1. In your existing clone (or: git clone https://github.com/wevibed/dirwa.git && cd dirwa)
#    delete everything except .git
#    Mac / Linux:
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
#    Windows PowerShell:
#    Get-ChildItem -Force | Where-Object Name -ne '.git' | Remove-Item -Recurse -Force

# 2. Copy everything from inside the unzipped dirwa-main folder into the repo folder
#    (package.json should sit directly in the repo root, not in a subfolder)

# 3. Check it builds and looks right
npm install
npm run build
npm run preview        # open the address it prints, try the showroom and the gallery

# 4. Push
git add -A
git commit -m "Update Dirwa showroom"
git push
```

Cloudflare Pages settings stay the same: framework Vite, build command `npm run build`, output directory `dist`.
The old phone-upload workflows (`.github/workflows`) are removed by step 1 and are no longer needed.

After the first deploy, open the site once and reload so the new service worker clears old cached files.
