# Kravitz Lab website

[View the website](https://kravitzlab.github.io/lab-website/)

## Where to edit

| To update | Open |
| --- | --- |
| Lab members and alumni | [people/index.html](people/index.html) |
| Research themes and featured papers | [research/index.html](research/index.html) |
| Publications | [publications/index.html](publications/index.html) |
| Talk titles, thumbnails, and links | [talks/index.html](talks/index.html) |
| Hardware, tool papers, and analysis apps | [tools/index.html](tools/index.html) |
| FED3 tutorials and map | [fed3/index.html](fed3/index.html) |
| Contact information | [contact/index.html](contact/index.html) |
| Homepage opening text or lab photo | [index.html](index.html), above the generated sections |

## Make an edit

1. Clone this repository using **Code → Open with GitHub Desktop**. You only need to clone it once. For later edits, pull the latest changes and create a branch from `main`.
2. Open the file listed above in a text editor. Search for the text you want to change. To add a lab member, talk, or tool, copy an existing block from `<article` through `</article>` and replace its text and links. For a new photo, save it under [assets/](assets/) and update the image's `src` to `../assets/your-photo.webp`.
3. In a terminal opened in the repository folder, run the command below with the next version number. It copies the section edits into the scrolling homepage and updates all footers. The homepage text between the generated section comments is rebuilt from the files above.

   ```sh
   python3 scripts/build-home.py --version 1.2.7
   ```

   Use `python` instead of `python3` if that's how Python 3 is installed on your computer. The script uses the Python standard library.

4. To preview, run `python3 -m http.server 8000` from the same folder and open [localhost:8000](http://localhost:8000/). Check both the homepage and the section you edited. Press **Ctrl+C** in the terminal when you're done.
5. In GitHub Desktop, commit your changes, push the branch, and open a pull request. After the pull request is merged into `main`, GitHub Pages publishes it automatically. Check the footer version on the [published site](https://kravitzlab.github.io/lab-website/).

Shared site styles and scripts live in [assets/](assets/). The older FED3, hardware, techniques, and code-submission URLs still have their own pages.
