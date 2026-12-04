<<<<<<< HEAD
# The Attention Tax

A scroll-based data storytelling website about the association between social media usage, study-time interruption, focus, procrastination, productivity, and self-reported academic impact among students.

## What is included

- `index.html` — the complete storytelling article.
- `styles.css` — editorial layout, responsive design, chart styling, animations, and accessibility styles.
- `script.js` — SVG chart rendering, scroll reveal behavior, progress bar, and tooltips.
- `data/chart-data.json` — chart-ready statistics generated from the CSV.
- `data/story-data.js` — the same data exposed to the browser as `window.STORY_DATA`.
- `data/source-Social_Media_Impact_OnStudents.csv` — original uploaded dataset.
- `data/cleaned-student-responses.csv` — cleaned CSV with trimmed values and invalid `UsageLimitation` entries treated as blank.
- `data/project-guide.md` — uploaded project guide used to shape the narrative and methodology.
- `scripts/prepare_data.py` — reproducible data preparation script.
- `docs/storyboard.md` — section-by-section story and chart plan.
- `docs/front-end-architecture.md` — implementation notes and suggested upgrade path to Next.js/React.

## How to open

You can open `index.html` directly in a browser.

For a cleaner local preview, run this from the project folder:

```bash
python3 -m http.server 8000
```

Then open:

```txt
http://localhost:8000
```

## Core message

Social media’s academic risk is less about the app itself and more about the interruption pattern it creates during study time.

## Main charts included

1. Usage distribution waffle chart
2. Academic impact by daily social media hours
3. Academic impact by social media usage during study
4. Heavy-user interruption cluster
5. Procrastination cliff
6. Study-delay chart
7. Focus-reduction chart
8. Ranked association chart
9. Platform context chart

## Important interpretation note

This project uses self-reported survey data. It shows associations and reported relationships; it does not prove that social media directly causes lower academic performance.

## Rebuild data

The data-preparation script is self-contained and reads the local source CSV:

```bash
python3 scripts/prepare_data.py
```
=======
# The Attention Tax 📱
### Impact of Social Media Usage on Student Academic Performance

## 📌 Overview
A data analysis and storytelling project exploring the relationship between social media usage and student academic performance.

Using survey data from **1,501 students**, this project investigates how screen time, study interruptions, procrastination, and focus reduction are associated with self-reported academic impact.

## 📊 Key Findings
- **52.5%** use social media more than 3 hours/day.
- **53%** frequently use social media while studying.
- **49.8%** report frequent academic impact.
- **62.4%** report moderate or significant focus reduction.
- Study delay has the strongest ordinal association with academic impact (0.609).

## 🛠️ Technologies
- Python
- Pandas & NumPy
- Data Visualization
- Statistical Analysis
- HTML, CSS & JavaScript (if applicable)

## 🔍 Methodology
- Data cleaning and preprocessing.
- Exploratory Data Analysis (EDA).
- Data visualization.
- Ordinal association analysis.
- Interactive data storytelling.

## ⚠️ Limitations
The dataset contains self-reported responses, not actual GPA or exam scores. Results indicate associations, not causation.

## 🎯 Conclusion
The findings suggest that study interruptions, procrastination, and reduced focus are strongly associated with reported academic impact.

**Less interruption. Better focus. Stronger study time.**
>>>>>>> 8ad19e7f1558958e0f8c830ac9374dfb50c536b4
