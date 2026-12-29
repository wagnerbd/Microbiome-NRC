# Cystic Fibrosis Microbiome Analysis Core website

Public site: https://wagnerbd.github.io/Microbiome-NRC/

This is a static **Jekyll / GitHub Pages** site. GitHub rebuilds and publishes the site automatically whenever changes are merged into `main`, usually within a minute or two. There is no database or server to maintain.

**Contents**

- [Where things live](#where-things-live)
- [Add a resource](#add-a-resource)
- [Preview the site locally](#preview-the-site-locally)
- [Contribute changes](#contribute-changes)
- [Notes](#notes)

## Where things live

| To change | Edit |
|---|---|
| Homepage text | `index.html` |
| About and contact page | `about.html` |
| Resource library page layout | `resources.html` |
| The list of resources | `_data/resources.yml` |
| PDFs | `assets/docs/` |
| Shared header and footer | `_layouts/default.html` (one footer only) |
| Colors, fonts, spacing | `assets/css/style.css` |
| Search and filter behavior | `assets/js/library.js` |
| Site title and GitHub Pages base path | `_config.yml` |

## Add a resource

Every card in the resource library comes from an entry in `_data/resources.yml`. You never need to edit the HTML to add a resource.

### Add a PDF

1. Upload the PDF to `assets/docs/`. Use a filename labeled with the first author's last name, underscore, and the publication year, without spaces, apostrophes, or other special characters. For example `Wagner_2018.pdf` or `WagnerGurnwald_2018.pdf`.
2. Add an entry to `_data/resources.yml`:

   ```yaml
   - title: "Upper airway microbiota development in infants with cystic fibrosis"
     type: Publication
     year: 2023
     authors: "Harris JK, Wagner BD, Robertson CE, et al."
     journal: "Journal of Cystic Fibrosis"
     doi: "10.1016/j.jcf.2023.04.017"
     file: /assets/docs/harris-2023-upper-airway.pdf
   ```

3. Commit your changes on a branch and open a pull request (see [Contribute changes](#contribute-changes)). The card appears on the live site after the pull request is merged and GitHub Pages finishes deploying.

### Fields

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Put it in double quotes. Quotes are required if the title contains a colon. |
| `type` | Yes | Must be exactly `SOP`, `White paper`, `Publication`, or `Code & data`, including capitalization. The filters on the resource library page match on this value. |
| `year` | Yes | Four digits, no quotes. |
| `authors` | For publications | For long author lists, give the first three and then `et al.` |
| `journal` | For publications | Full journal name. |
| `doi` | Recommended | Write only the DOI itself, for example `"10.1371/journal.pone.0257838"`. The site adds `https://doi.org/` automatically. |
| `description` | No | One short sentence. Useful for SOPs and white papers. |
| `file` | One of `file` or `url` | Path to a PDF in this repository, starting with `/assets/docs/`. Clicking the card opens it. |
| `url` | One of `file` or `url` | A link to an outside page, used when there is no PDF to host. Clicking the card opens it. |

Keep the two-space indentation shown in the example. YAML uses indentation to tell where each entry starts and ends, so a misaligned line can stop the whole resource list from loading.

### Link to a publication instead of hosting the PDF

Only host a PDF when the publisher's license allows it, which is generally the case for open-access (CC BY) articles. Otherwise, leave out `file` and link to the publisher's page instead:

```yaml
- title: "Example publication title"
  type: Publication
  year: 2026
  authors: "Lastname AB, Lastname CD, Lastname EF"
  journal: "Journal name"
  doi: "10.xxxx/example"
  url: https://doi.org/10.xxxx/example
```

### Add SOPs and white papers

Use `type: SOP` or `type: White paper` and include a `description` with the version number. Do not list an SOP or white paper until the final file is uploaded and approved for public release.

### Add public code or data

Use `type: Code & data` and a `url:` pointing to a dedicated GitHub repository, Zenodo record, or other appropriate public data repository. That repository should include a README, license, citation instructions, software requirements, a data dictionary, and version or release information. Confirm all shared datasets are de-identified and approved for public distribution.

## Preview the site locally

You can preview changes on your own computer before they go live. These instructions use VS Code and its built-in terminal (**View → Terminal**), but any code editor with a terminal works. The one-time setup only needs to be done once per computer.

### One-time setup: Windows

1. **Install Ruby.** Download **Ruby+Devkit 3.3.x (x64)** from [rubyinstaller.org/downloads](https://rubyinstaller.org/downloads/). Install with the default options, and let `ridk install` run at the end (press **Enter** to accept the default choice).
2. **Restart VS Code completely** so its terminal can find Ruby.
3. Continue with [Finish the setup](#finish-the-setup-windows-and-mac).

### One-time setup: Mac

1. **Install Homebrew**, a free tool for installing developer software, if you don't already have it. Paste the install command from [brew.sh](https://brew.sh) into the VS Code terminal and follow the prompts. It may ask for your Mac password and install Apple's command line tools, which can take several minutes.
2. **Install Ruby 3.3.** macOS includes an older Ruby that should not be used for this.

   ```
   brew install ruby@3.3
   ```

3. **Make the new Ruby the default** in your terminal. This adds one line to your terminal settings file:

   ```
   echo 'export PATH="$(brew --prefix ruby@3.3)/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

   If your terminal uses bash instead of zsh (the prompt usually ends in `$` rather than `%`), replace `~/.zshrc` with `~/.bash_profile` in both lines.
4. **Restart VS Code completely.**
5. Continue with [Finish the setup](#finish-the-setup-windows-and-mac).

### Finish the setup (Windows and Mac)

1. **Check the install.** In the terminal, run:

   ```
   ruby -v
   bundle -v
   ```

   Both should print a version number, and Ruby should be 3.3. On a Mac, if Ruby shows version 2.6, the previous step did not take effect; restart VS Code and check again.
2. **Clone the repository:**

   ```
   git clone https://github.com/wagnerbd/Microbiome-NRC.git
   ```

   Then use **File → Open Folder** and select the `Microbiome-NRC` folder. Open a new terminal so it starts inside the project folder.
3. **Install Jekyll and its dependencies:**

   ```
   bundle install
   ```

   This takes a few minutes the first time. It is finished when you see `Bundle complete!`.

### Every time you work on the site

1. Make sure you have the latest version, then create a branch for your changes (replace `my-change` with a short description):

   ```
   git checkout main
   git pull
   git checkout -b my-change
   ```

2. Start the preview server:

   ```
   bundle exec jekyll serve --livereload
   ```

3. Open **http://localhost:4000/Microbiome-NRC/** in your browser.
4. Edit and save files. The site rebuilds and the browser refreshes automatically each time you save.
5. When you're done, stop the server by clicking in the terminal and pressing **Ctrl+C** (also Ctrl+C on a Mac, not Cmd+C).
6. Commit and push your branch, then open a pull request on GitHub (see [Contribute changes](#contribute-changes)).

Changes to `_config.yml` are only read when the server starts. After editing it, stop the server with **Ctrl+C** and start it again.

### If the preview loses its formatting

Occasionally, after you save a few changes, the page reloads as plain unstyled text. This is a quirk of the local preview, not a problem with your changes, and it does not happen on the live site. It happens when Jekyll misses a change or can't finish rewriting a file, which is more common on Windows, and leaves an incomplete copy of the site behind.
 
**To fix it, restart the preview server.** Click in the terminal, press **Ctrl+C** to stop the server, press the **Up arrow** key to bring back the last command, and press **Enter**. Once it says `Server running...`, refresh the browser. 

There's a fix that could be implemented in the long-term to resolve this problem, but I'm not sure if it is pertinent at the moment... 

### Troubleshooting

- **`ruby` or `bundle` is not recognized / command not found:** Ruby isn't installed, or the editor wasn't restarted after installing it.
- **`'source' is not recognized`** or similar: lines from the `Gemfile` were typed into the terminal. Only the commands shown in this section belong in the terminal.
- **`bundler: command not found: jekyll`:** `bundle install` did not finish. Run it again and check that it ends with `Bundle complete!`. On Windows, if it fails while building native extensions, run `ridk install`, press **Enter**, then run `bundle install` again.
- **Warnings about `csv`, `base64`, `bigdecimal`, `logger`, or `ostruct`:** these appear on Ruby 3.4 and newer. The `Gemfile` already includes them, but if errors continue, switch to Ruby 3.3, delete `Gemfile.lock`, and run `bundle install` again.
- **`Address already in use`:** another preview server is still running. Find that terminal and press **Ctrl+C**, or close it.
- **The page at `localhost:4000` is blank or shows 404:** make sure the address ends in `/Microbiome-NRC/`.
- **The page shows text like `---` or `{{ ... }}` at the top:** the HTML file was opened directly (for example by double-clicking it or with a Live Server extension) instead of through Jekyll. Use the `localhost:4000` address.

Do not commit the `_site/` folder or `Gemfile.lock`. The `.gitignore` file already excludes them.

## Contribute changes

Make each change on its own branch and open a pull request instead of editing `main` directly. That way changes can be reviewed before they go live.

```
git add .
git commit -m "Describe your change"
git push -u origin my-change
```

Then open the repository on GitHub, click **Compare & pull request**, and describe what you changed. In VS Code, you can also commit and push from the **Source Control** panel in the left sidebar.

## Happy website-ing! 