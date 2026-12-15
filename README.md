# Kravitz Lab website

[View the live site](https://kravitzlab.github.io/lab-website/)

## Where to edit

| Update | File |
| --- | --- |
| Lab member photos and bios | [people/](people/) |
| Profile roles, emails, and alumni | [_includes/people.html](_includes/people.html) |
| Research themes, featured papers, tool papers, and bibliography link | [_includes/research.html](_includes/research.html) |
| Talks, slides, and recordings | [_includes/talks.html](_includes/talks.html) |
| Hardware and analysis apps | [_includes/tools.html](_includes/tools.html) |
| FED3 map | [fed3.html](fed3.html) |
| Contact information | [_includes/contact.html](_includes/contact.html) |
| Homepage opening text or lab photo | [index.html](index.html) |


## Update your photo or bio

Open [people/](people/) and choose the folder with your name.

- **Bio:** Open `bio.txt`, click the pencil, and write a sentence or two about your research. It’s plain text.
- **Photo:** In the same folder, choose **Add file → Upload files** and upload a square JPG named `photo.jpg` to replace your current headshot.
- **Submit:** Commit the changes to a branch and open a pull request. If you’re updating both files, use the same branch.


For changes that need a new footer version, update `site_version` once in [_config.yml](_config.yml). GitHub Pages builds the site using Jekyll. The common header and footer are in [_layouts/default.html](_layouts/default.html), and shared styles and scripts are in [assets/](assets/).
