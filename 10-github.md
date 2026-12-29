# Experiment 10 | Publish the Express and MongoDB API
The API lives in 09-api.js alongside the numbered Node and MongoDB experiments. The root package manifest installs all dependencies.

From a fresh copy without Git metadata, run:

```sh
git init -b main
git add .
git status --short
git check-ignore .env node_modules/example
git commit -m "Add FSD experiments and student API"
gh auth login
gh repo create Keshu1012/FSD-Lab --public --source=. --remote=origin --push
git ls-remote origin refs/heads/main
```

Review staged files before committing. Both ignore checks should print their paths. For an existing linked clone, push changes with git push instead of creating another repository. Compare the remote hash with git rev-parse HEAD and verify the README and API are visible on GitHub.
