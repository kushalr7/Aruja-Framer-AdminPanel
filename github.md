
# 🚀 Git Workflow: Developer Branch to Master with Merge & Conflict Handling

This guide explains the step-by-step Git commands to push changes from a developer branch (`nitesh`) and merge them safely into the `master` branch.

---

## ✅ Step 1: Work in your feature branch (nitesh)

```bash
git checkout nitesh                # Switch to your branch
git add .                          # Stage all changes
git commit -m "naya feature"       # Commit your work
git push origin nitesh             # Push to remote branch
````

---

## 🔁 Step 2: Merge Latest Master into Your Branch (Before Final Merge)

```bash
git pull origin master             # Pull latest master into nitesh
```

### 🔧 If conflict occurs:

1. Open the files with conflict markers (<<<<<<<, =======, >>>>>>>)
2. Manually resolve the conflicts
3. Then:

```bash
git add .
git commit -m "Resolved conflict with master"
```

---

## 🔀 Step 3: Merge `nitesh` Branch into `master`

```bash
git checkout master                # Switch to master
git pull origin master             # Get latest master code
git merge nitesh                   # Merge feature branch into master
git push origin master             # Push merged code to remote
```

---

## 📌 Summary of Commands

```bash
# In nitesh branch
git checkout nitesh
git add .
git commit -m "naya feature"
git push origin nitesh
git pull origin master
# If conflict → resolve → add → commit

# Merge into master
git checkout master
git pull origin master
git merge nitesh
git push origin master
```


```bash
# In laxman branch 
git checkout laxman
git add .
git commit -m "naya feature"
git push origin laxman
git pull origin master
# If conflict → resolve → add → commit

# Merge into master
git checkout master
git pull origin master
git merge laxman
git push origin master
```

---

## 💡 Notes

* Always pull latest `master` before merging to avoid conflicts
* Always resolve conflicts carefully using VS Code or Git tools
* Make sure to test your code before final merge

```
