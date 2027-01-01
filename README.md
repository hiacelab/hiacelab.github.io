# HiACE Lab · Texas Tech University

[Visit the lab website](https://hiacelab.com/) · [News](https://hiacelab.com/news/) · [Publications](https://hiacelab.com/publications/) · [Projects](https://hiacelab.com/projects/)

You can update the website in your browser. Sign in to GitHub, choose the task below, and replace the example text with the lab’s information. No local setup is needed.

| I want to…                                | Where to start                                                                                       | What to change                        |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [Post news](#post-news)                   | [Create a news file](https://github.com/hiacelab/hiacelab.github.io/new/main/_news)                  | One Markdown file per announcement    |
| [List a publication](#list-a-publication) | [Edit papers.bib](https://github.com/hiacelab/hiacelab.github.io/edit/main/_bibliography/papers.bib) | One BibTeX entry per paper            |
| [Add a project](#add-a-project)           | [Create a project file](https://github.com/hiacelab/hiacelab.github.io/new/main/_projects)           | One Markdown file and a preview image |

**Editing something that already exists?** Open [news files](_news), [papers](_bibliography/papers.bib), or [project files](_projects), select the file, and click the pencil icon. Keep existing filenames so published links keep working.

## Save and publish

1. Work on `main` or a branch based on it. GitHub automatically generates `gh-pages`. Changes made there will be overwritten.
2. Use **Preview** to check the text. GitHub’s preview shows Markdown, and the lab website adds the final layout.
3. Click **Commit changes** and describe your update. If you have permission to publish, commit to `main`. For review, choose a new branch, open a pull request, and ask a maintainer to merge it. If you cannot edit the repository, ask a maintainer for access.
4. After the change reaches `main`, check [Deploy site](https://github.com/hiacelab/hiacelab.github.io/actions/workflows/deploy.yml), then [Pages deployment](https://github.com/hiacelab/hiacelab.github.io/actions). Once both finish, open the public page and test the links on your phone.

Only upload material cleared for public release. Keep student applications, private datasets, and unpublished drafts out of this public repository.

## Post news

In [`_news`](_news), choose **Add file → Create new file**. Use a short filename such as `2026-10-15-research-day.md`. Copy the example below, keeping both lines of three dashes. Replace the date, title, and body.

```markdown
---
layout: news-item
topic: Presentation
title: "Our team presents a study of driver attention at Research Day"
date: 2026-10-15
description: "A short summary of the presentation."
---

Write who presented the work, what they studied, and why the result matters.

[View the project](/projects/fsdam/)
```

- Pick a topic from `Research`, `Publication`, `Preprint`, `Presentation`, `Award`, or `Academic Service`. The archive adds the label beside the headline.
- To include a related project card, add a line such as `project: fsdam` above the closing dashes. Use the project filename without `.md`. You can then omit the link in the example.
- The date controls the order. The three newest stories appear on the [homepage](https://hiacelab.com/) automatically. Use a date on or before today when publishing immediately.

[See an existing news file](_news/2026-12-29-physlimits.md)

## List a publication

Open [`_bibliography/papers.bib`](_bibliography/papers.bib) and click the pencil. Search for the paper title or DOI first. If a preprint was accepted, update its existing entry. For a new paper, paste its BibTeX at the end of the file, after the previous closing brace.

```bibtex
@inproceedings{smith2026attention,
  title       = {An Example Study of Driver Attention},
  author      = {Smith, Alex and Lee, Jordan},
  booktitle   = {Example Conference on Human Factors},
  year        = {2026},
  abbr        = {EXAMPLE},
  url         = {https://example.org/paper},
  selected    = {true},
  bibtex_show = {true}
}
```

- Use a unique key such as `smith2026attention`. Keep the official author order and separate names with `and`. Preserve commas between fields.
- **Keep `selected = {true}`** so the paper appears. The year determines its section, and `abbr` supplies the venue badge.
- For a journal article, use `@article` and replace `booktitle` with `journal`. For an arXiv preprint, use `@misc`, omit `booktitle`, set `abbr = {arXiv}`, and include the arXiv abstract URL.
- When available, use `doi = {10.xxxx/xxxxx}` with the actual identifier. The site links to the DOI first, otherwise to `url`. To show a **Project** link, use exactly the same paper URL in the project file. For a DOI, that means `https://doi.org/10.xxxx/xxxxx`.

After publication, search for your paper by author and open **BibTeX** to check the citation.

## Add a project

1. In [`assets/img/projects`](assets/img/projects), choose **Add file → Upload files**. Upload a public JPG or PNG. Use a short lowercase filename without spaces. Save it on the same branch as the project.
2. In [`_projects`](_projects), create a file such as `driver-gaze.md`. This creates the address `/projects/driver-gaze/`.
3. Copy this example. Replace the image paths and links, then describe the research question and main finding below the dashes.

```markdown
---
layout: project
title: "Driver Gaze"
category: Human factors
importance: 8
description: "What draws a driver’s attention at an intersection?"
img: assets/img/projects/driver-gaze.jpg
figure: assets/img/projects/driver-gaze.jpg
caption: "The heatmap shows where drivers looked during the turn."
paper: https://example.org/paper
---

Explain the problem, how the team studied it, and what the results showed.
```

Use one existing category so the project appears under the right filter. The current choices are `VLA/WAM`, `Embodied AI`, `Video understanding`, and `Human factors`. Lower `importance` numbers appear first. Use the next available number to add a project at the end.

Keep `img` as the thumbnail and choose **one** way to display the work.

| Media       | Line to use alongside `img`                                                                          | Example                            |
| ----------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Image       | `figure: assets/img/projects/driver-gaze.jpg`                                                        | [ICR-Drive](_projects/icrdrive.md) |
| YouTube     | `youtube: KCpqhram0K8` using the ID from your video link                                             | [FSDAM](_projects/fsdam.md)        |
| Local video | `video: assets/video/projects/driver-gaze.mp4` after uploading the MP4 [here](assets/video/projects) | [CoRE](_projects/core.md)          |

You can add `website`, `paper`, and `code` links above the closing dashes. Omit unavailable ones. Test each link while signed out. Check the project thumbnail, full-size media, and caption on the live site.

## If an update is missing

- Check that your change reached `main`. A pull request becomes public on the website after it merges and deployment finishes.
- Open the latest [Deploy site run](https://github.com/hiacelab/hiacelab.github.io/actions/workflows/deploy.yml). If it failed, expand the failed step and find the first error. Check for missing dashes, indentation, unquoted titles containing colons, or an unmatched BibTeX brace.
- Check capitalization in filenames and paths. A thumbnail called `Photo.JPG` will not load from `photo.jpg`.
- If you need help, share the failed run link and the file you changed with a maintainer.

[GitHub guide to creating files](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files) · [Editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) · [Uploading images or videos](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
