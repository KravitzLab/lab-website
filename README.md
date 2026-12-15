# Kravitz Lab website

[View the live site](https://kravitzlab.github.io/lab-website/)

## Where to edit

| Update | File |
| --- | --- |
| Lab member photos, roles, bios, and alumni | [_includes/people.html](_includes/people.html) |
| Research themes, featured papers, tool papers, and bibliography link | [_includes/research.html](_includes/research.html) |
| Talks, slides, and recordings | [_includes/talks.html](_includes/talks.html) |
| Hardware and analysis apps | [_includes/tools.html](_includes/tools.html) |
| FED3 map | [fed3.html](fed3.html) |
| Contact information | [_includes/contact.html](_includes/contact.html) |
| Homepage opening text or lab photo | [index.html](index.html) |

The site is one scrolling homepage plus the FED3 map. Edit the file listed above and GitHub Pages publishes the change when it is merged.

## Update your photo or bio

1. Open [_includes/people.html](_includes/people.html) and search for your name. Your profile is the surrounding `<article class="card person">` block.
2. **Photo.** Upload a square JPG, PNG, or WebP headshot to [assets/](assets/) on the branch for your update. Use a filename like `first-last.jpg`. In your profile, change the filename in the image's `src` and keep the `{{ page.root }}assets/` prefix. For example, `src="{{ page.root }}assets/first-last.jpg"`.
3. **Bio and role.** Edit the text in the first plain `<p>…</p>` below your role to update your bio. Edit `<p class="role">…</p>` to update your role. Your email is on the separate `mailto:` line.
4. Include the profile edit and any new photo in the same pull request. After it is merged, check the [People section](https://kravitzlab.github.io/lab-website/#people).

## Make an edit in GitHub

1. Open the file and click the pencil icon (**Edit this file**). Use your browser's Find to locate the name, title, or link you want to change.
2. To add a person, paper, tool, or talk, copy a nearby entry from `<article` through `</article>`. Replace the text and links in the copy. For a photo, upload the image to [assets/](assets/) on the same branch and change the filename in the copied `src`. Keep the existing `{{ page.root }}assets/` prefix in shared sections.
3. Click **Commit changes**, choose **Create a new branch for this commit and start a pull request**, and open the pull request. Use **Files changed** to review the edit before it is merged. If you lack write access, GitHub can create a fork for your pull request.
4. After the merge, check the [live site](https://kravitzlab.github.io/lab-website/). If the change hasn't appeared yet, check [Actions](https://github.com/KravitzLab/lab-website/actions) for the Pages deployment.

Research thumbnails are cropped panels from the linked papers or are labeled as related images. Store new thumbnails in [assets/papers/](assets/papers/) and include the original figure and panel label in the image description.

For changes that need a new footer version, update `site_version` once in [_config.yml](_config.yml). GitHub Pages builds the site using Jekyll. The common header and footer are in [_layouts/default.html](_layouts/default.html), and shared styles and scripts are in [assets/](assets/).
