# Push to GitHub

## First-time setup

```bash
cd "/Users/vsuri/Desktop/1 Stop Shop"

# Initialize repo (if not already)
git init
git branch -M main

# Add files (respects .gitignore)
git add .
git status   # optional: check what will be committed

# Commit
git commit -m "Initial commit: 1 Stop Smoke Shop website"

# Add your remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push
git push -u origin main
```

## Already have a remote?

```bash
git add .
git commit -m "Your message"
git push
```

## Notes

- `.gitignore` excludes `node_modules/`, `.next/`, `out/`, `.env*.local`, and other build/IDE files.
- Do not commit `.env` or secrets; use GitHub Secrets or your host’s env config for production.
