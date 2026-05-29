cd "C:\VsCode\My Portfolio Projects\vs code work\Portfolio"

# Delete all branches on origin except main
git push origin --delete dev-premium-components
git push origin --delete feature/hybrid-hud-design
git push origin --delete feature/phase-1-components
git push origin --delete feature/premium-redesign-v2
git push origin --delete feature/soft-brutalist-final

# Delete all branches on target except main (just in case)
git push target --delete feature/premium-redesign-v2
git push target --delete v0/neo-brutalist-design-1e2cb783

# Check out a new branch locally
git checkout -b feature/latest-app-updates

# Push new branch
git push -u origin feature/latest-app-updates
