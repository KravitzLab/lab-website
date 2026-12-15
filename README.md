# Kravitz Lab website

Static website ready for GitHub Pages. Page content lives in each route’s index.html. Shared styling and original lab photography are in assets/. There is no build command.

## Preview locally

From the directory that contains lab-website, run `python3 -m http.server 8000` and open http://localhost:8000/lab-website/.

## Publish on GitHub Pages

1. Create a public repository named lab-website under the KravitzLab account.
2. Commit the contents of this folder, including .nojekyll, to the repository root on main.
3. In Settings → Pages, choose **Deploy from a branch**, then **main** and **/ (root)**. The project preview will be at https://kravitzlab.github.io/lab-website/.
4. Review the preview before connecting the domain. Verify the domain in GitHub, set it on this project’s Pages settings, and follow [GitHub’s custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Preserve existing email DNS records.

The site uses relative internal links for the GitHub project preview and for deployment at the root of kravitzlab.com. Existing public paths include /people/, /research/, /publications/, /talks/, /techniques/, /fed3/, /open-source-hardware/, /submit-custom-fed3-code/, and /contact/. The primary Tools page is /tools/. The contact page uses the public WashU email address. The FED3 community submission page still points to the lab’s original submission form.

## Site version

For each published website update, bump the `site-version` footer label in all page HTML files in the same commit as the change.

## Continuous homepage

Edit the standalone section pages first, then run `python3 scripts/build-home.py` from the repository root to refresh their copies on the homepage. The existing section URLs can still be shared directly.
