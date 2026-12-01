# Cystic Fibrosis Microbiome Analysis Core website

Public site: https://wagnerbd.github.io/Microbiome-NRC/

This is a static **Jekyll / GitHub Pages** site. No database or local build is needed to add resources.

## Add a PDF (SOP, white paper, or publication)

1. Upload the PDF to `assets/docs/` using **Add file → Upload files** in GitHub. Prefer simple filenames without spaces, e.g. `sop-sputum-processing-v1.pdf`.
2. Edit `_data/resources.yml` in GitHub (pencil icon). Add an entry at the top or bottom:

```yaml
- title: "Sputum processing standard operating procedure"
  type: SOP
  year: 2026
  description: "Sample processing steps for microbiome analysis. Version 1.0."
  file: /assets/docs/sop-sputum-processing-v1.pdf
```

3. Commit your changes (prefer a new branch and pull request). The resource card appears automatically after GitHub Pages deploys. Use exactly one of `file` or `url` per resource.
4. For a white paper, use `type: White paper`; for a publication, `type: Publication`; for a code or dataset repository, use `type: Code & data` and `url: https://...`.
5. Do not list an SOP or white paper until its actual file is uploaded and approved for public release.

## Add a publication link instead of uploading a PDF

```yaml
- title: "Example publication title"
  type: Publication
  year: 2026
  description: "Optional one-sentence summary."
  url: https://doi.org/10.xxxx/example
```

Prefer a DOI/publisher link when publisher copyright terms do not permit hosting the PDF. Check rights for the PDFs already included in this repository.

## Add public code or data

Link to a dedicated GitHub repository, Zenodo, or an appropriate public data repository using `type: Code & data` and `url:`. Include a README, license, citation instructions, software requirements, data dictionary, and version/release information. Confirm all shared datasets are appropriately de-identified and approved for public distribution.

## Change site text, colors, and navigation

- Homepage: `index.html`
- About/contact: `about.html`
- Resource catalog: `_data/resources.yml`
- Shared header/footer: `_layouts/default.html` (**one footer only**)
- Colors, fonts, layout: `assets/css/style.css`
- Search/filter logic: `assets/js/library.js`
- Site title and GitHub Pages base path: `_config.yml`

## Invite someone to contribute

1. On GitHub, open the repository → **Settings → Collaborators and teams** (or **Collaborators**) → **Add people**.
2. Invite the student's GitHub username and have them accept the invitation. If available, give **Write** access; on personal repositories, collaborator permissions may be less granular.
3. Ask them to create a **branch** for each change and open a **pull request** rather than editing `main` directly.
4. Review changed files and test the deployed site before merging. You can optionally enable branch protection/rulesets for `main` under **Settings → Rules → Rulesets** to require pull request review; availability and enforcement depend on repository visibility and GitHub plan.
5. Never share your GitHub password or personal access token.

## Notes

- Search/filter runs in the visitor's browser and does not require a backend.
- The current catalog includes the 12 PDFs actually present in the supplied archive. Missing SOP and white-paper placeholder links have intentionally been omitted.
- `_config.yml` assumes repository name `Microbiome-NRC` and owner `wagnerbd`. Update `url` and `baseurl` if these change.
- Existing filenames are preserved to avoid disrupting uploaded files. New PDFs should use clean filenames.

## Preview the site locally (Windows)

You can preview changes on your own computer before pushing them to GitHub. These steps use VS Code and its built-in terminal (PowerShell on Windows), but can be applied to any windows code editor. You only need to do the one-time setup once.

### One-time setup

1. **Install Ruby.** Download **Ruby+Devkit 3.3.x (x64)** from [rubyinstaller.org/downloads](https://rubyinstaller.org/downloads/). Version 3.3 is recommended; 3.4 and 4.0 are currently not compatible GitHub Pages. Install with the default options, and let `ridk install` run at the end (press **Enter** to accept the default choice).
2. **Restart Code Editor** completely so the terminal resets and can find Ruby.
3. **Check the install.** Open a terminal in VS Code (**View → Terminal**) and run:
   ```
   ruby -v
   bundle -v
   ```
   Both should print a version number.
4. **Clone the repository** and open it in your editor of choice:
   ```
   git clone https://github.com/wagnerbd/Microbiome-NRC.git
   ```
   Then use **File → Open Folder** and select the `Microbiome-NRC` folder.
5. **Install Jekyll and its dependencies.** In the VS Code terminal, run:
   ```
   bundle install
   ```
   This takes a few minutes the first time. It is finished when you see `Bundle complete!`.

### Every time you work on the site

1. Create a branch for your changes (replace `my-change` with a short description):
   ```
   git checkout -b my-change
   ```
2. Start the preview server:
   ```
   bundle exec jekyll serve --livereload
   ```
3. Open **http://localhost:4000/Microbiome-NRC/** in your browser 
4. Edit files in VS Code. Each time you save, the site rebuilds and the browser refreshes automatically.
5. When you're done, stop the server by clicking in the terminal and pressing **Ctrl+C**.
6. Commit and push your branch, then open a pull request on GitHub:
   ```
   git add .
   git commit -m "Describe your change"
   git push -u origin my-change
   ```

Note: changes to `_config.yml` are only read when the server starts. After editing it, stop the server with **Ctrl+C** and start it again.