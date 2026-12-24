# How to publish and maintain your portfolio

Your site is plain HTML, CSS and JavaScript. There is nothing to build or install.
You already have both tools you need: **VS Code** to edit, and a **GitHub account** (`jeffersontheodate`) to host the site for free.

**How it works:** your Mac holds the files. GitHub holds a copy and shows it as a website (this is called GitHub Pages). Each time you *push* a change to GitHub, the live site updates by itself.

Your address will be **https://jeffersontheodate.github.io**

---

## What each file does

| File | What it is for |
|---|---|
| `index.html` | All the words, links, skills and projects |
| `style.css` | Colours, fonts and layout |
| `script.js` | Phone menu, project filter, pop-ups, contact form |
| `images/` | Pictures |
| `kickball/` | Your playable game |
| `resume.pdf` | Opened by the "View résumé" button |

---

## Part 1: Check the site before it goes public

1. Open VS Code. Choose **File > Open Folder** and pick `Portfolio` in your home folder.
2. Choose **Terminal > New Terminal**, then run:

   ```bash
   python3 -m http.server 8000
   ```

3. Open **http://localhost:8000** in your browser. Only you can see this version.
4. Read every section. Anything you publish is public, including your email address and résumé.
5. To stop the preview, click in the terminal and press **Control + C**.

Use this preview instead of double-clicking `index.html`. The game does not load when the page is opened as a file.

### Change your photo

1. Open the new photo in **Preview** and choose **Tools > Remove Background**.
2. Save it as a PNG over `images/me.png`, keeping the same file name. Aim for about 1200 pixels tall.

---

## Part 2: Publish it (one time only)

### Step 1. Set up git and hide your personal email
Every saved change is stamped with an email address that anyone can see.

1. On GitHub, open **Settings > Emails** and turn on **Keep my email addresses private**.
2. Copy the address shown there that ends in `users.noreply.github.com`.
3. In the VS Code terminal, run these three commands, using the address you copied. Git needs a name and an email before it can save anything:

   ```bash
   git init -b main
   ```

   ```bash
   git config user.name "Jefferson Theodate"
   ```

   ```bash
   git config user.email "PASTE-YOUR-NOREPLY-ADDRESS"
   ```

### Step 2. Save your first version
1. Click the **Source Control** icon on the left of VS Code (the branching lines).
2. Type a message such as `First version of my portfolio`.
3. Click **Commit**. If it asks to stage all changes, click **Yes**.

A *commit* is a save point you can return to later.

### Step 3. Send it to GitHub
1. Click **Publish Branch**. Sign in to GitHub in the browser if asked.
2. Set the name to exactly `jeffersontheodate.github.io`. This name is what gives you the short address.
3. Choose **Publish to GitHub public repository**. Free accounts need a public repository for GitHub Pages.

The game files total about 23 MB, so the first upload can take a few minutes.

### Step 4. Turn on the website
1. On github.com, open the `jeffersontheodate.github.io` repository.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set Source to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**, then click **Save** if it is not already set.
5. Wait up to 10 minutes, then open **https://jeffersontheodate.github.io**.

### Step 5. Test the live site
- [ ] Open it on your computer and on your phone
- [ ] Play one round of Kickball
- [ ] Click the résumé, GitHub and LinkedIn links
- [ ] Send yourself a message with the contact form

---

## Part 3: Update it (every time after that)

1. Edit the file in VS Code and save it (**Cmd + S**).
2. Preview it at `http://localhost:8000` (Part 1).
3. In **Source Control**, type what you changed and click **Commit**.
4. Click **Sync Changes**. This is the *push*.
5. Wait a few minutes (10 at most), then refresh the live site with **Cmd + Shift + R**.

If you prefer the terminal, these three commands do the same as steps 3 and 4:

```bash
git add .
```

```bash
git commit -m "Describe what you changed"
```

```bash
git push
```

---

## Part 4: Common changes

### Change any text
Search `index.html` for the words you see on the page (**Cmd + F**) and type over them. Leave the parts inside `< >` alone.

### Add a project
1. Put a picture in `images/`. A wide picture about 1200 pixels across works best.
2. In `index.html`, search for `A PROJECT TILE`. Copy one whole block from `<article class="tile"` to `</article>` and paste it after the last one.
3. Change the picture name, `alt` text, title and description. Set `data-kind` to `game` or `web`.
4. Search for `PROJECT DETAILS`. Copy one `<dialog>` block and change its text.
5. Give the new dialog its own id, such as `d-newapp`. Use the same id in the tile's `data-open="d-newapp"`.

### Add or remove a skill
Search for `SKILLS`, then copy or delete one `<li>` line. Find other logos at https://devicon.dev.

### Replace your résumé
Save the new one over `resume.pdf`, keeping the same file name.

### Update the game
Make a new Web build in Unity. Copy its four `Build` files into `kickball/`, renamed to match the four files already there. Keep each file under 100 MB, which is GitHub's limit.

### Change the colours
The colours are listed at the top of `style.css`.

### Receive form messages directly
Right now, **Submit** opens the visitor's email app with the message filled in. To have messages sent to you without that step:

1. Create a free form at https://formspree.io and copy its URL.
2. In `script.js`, paste it between the quotes in `const FORM_URL = "";`.
3. Push the change, then send yourself a test.

### Use your own domain name (optional, paid yearly)
Buy a domain, then enter it in **Settings > Pages > Custom domain** and follow GitHub's instructions.

---

## Part 5: When something goes wrong

| Problem | What to do |
|---|---|
| The live site shows the old version | Wait 10 minutes and press **Cmd + Shift + R**. Then check the **Actions** tab on GitHub for a red X. |
| "404 There isn't a GitHub Pages site here" | Check the repository name in Part 2, Step 3, and the settings in Step 4. |
| A picture is missing | The name must match exactly. `Me.png` and `me.png` are different files on the live site. |
| The page looks broken after an edit | Press **Cmd + Z** until it looks right. A missing `>` or quote mark is the usual cause. |
| You already pushed a mistake | Run `git revert HEAD`, save and close the message that opens, then run `git push`. This undoes your last commit safely. |
| The game does not load | Use Chrome on a computer, and open the site through `http://`, not as a file. |

---

## A simple routine

- **After each course or project:** add it to the page.
- **Every few months:** click every link and update your résumé.
- **Each January:** change the year in the footer.
- **Never upload** passwords, private documents or anything you would not show an employer. Deleting a file later does not remove it from the history.
