# The Attention Tax
### Impact of Social Media Usage on Student Academic Performance

**A Data Story About Social Media, Attention, Procrastination, and Academic Performance.**

## Overview

Social media has become an important part of student life. However, frequent notifications, continuous checking, and time spent scrolling may interfere with students' ability to concentrate and manage their study time.

**The Attention Tax** is a data storytelling project that explores the relationship between social media usage and students' self-reported academic performance.

Using survey data from **1,501 students**, this project investigates how daily social media usage, study-time interruptions, procrastination, focus reduction, and productivity are associated with reported academic impact.

Rather than simply asking how much time students spend on social media, the project focuses on a more important question:

> Is the real problem how long students use social media, or how often it interrupts their studying?

## Key Findings

The analysis reveals several interesting patterns:

| Finding | Result |
|---|---:|
| Total student responses | 1,501 |
| Students using social media more than 3 hours/day | 52.5% |
| Students frequently using social media during study | 53.0% |
| Students reporting frequent academic impact | 49.8% |
| Students reporting moderate/significant focus reduction | 62.4% |

### 1. Daily Social Media Usage

Students who spend more than three hours per day on social media are more likely to report frequent academic impact.

- Less than 1 hour: 22.4%
- 1–3 hours: 37.8%
- More than 3 hours: 64.7%

### 2. Social Media During Study

The relationship becomes stronger when social media is used during study sessions.

Among students who always use social media while studying, **78.9%** report academic impact often or always.

### 3. Procrastination and Study Delays

Procrastination and delayed study are among the strongest warning signals.

- Students reporting procrastination always: 92.2% report frequent academic impact.
- Students reporting study delays always: 90.0% report frequent academic impact.

### 4. Focus Reduction

Students reporting significant focus reduction show a particularly strong association with academic impact.

- No focus reduction: 23.6%
- Moderate focus reduction: 50.6%
- Significant focus reduction: 87.1%

### 5. Strongest Associations

The following behavioral variables show the strongest ordinal associations with AcademicImpact:

| Variable | Association coefficient |
|---|---:|
| Study delay | 0.609 |
| Time lost | 0.592 |
| Procrastination | 0.588 |
| Coursework distraction | 0.581 |
| Focus reduction | 0.563 |
| Checking during study | 0.557 |
| Multitasking | 0.540 |

These values describe relationships, not causation.

## Project Objectives

- Analyze student social media usage patterns.
- Explore the relationship between daily usage and academic impact.
- Investigate how study-time interruptions affect concentration.
- Identify behavioral factors associated with procrastination and study delays.
- Visualize findings through interactive and engaging charts.
- Communicate data insights through a data storytelling approach.

## Methodology

The project follows a data analysis and storytelling workflow:

1. **Data Collection:** Use survey responses from 1,501 students.
2. **Data Cleaning:** Trim whitespace and clean categorical values. Invalid `UsageLimitation` entries containing original question text are treated as missing.
3. **Exploratory Data Analysis (EDA):** Examine distributions and relationships between variables.
4. **Data Visualization:** Create charts comparing academic impact across different student behavior groups.
5. **Association Analysis:** Calculate ordinal association coefficients to identify behavioral variables most closely related to academic impact.
6. **Data Storytelling:** Transform the analysis into a narrative that communicates the main findings.

## Technologies Used

- Python
- Pandas
- NumPy
- Data Visualization
- Statistical Analysis
- Interactive Charts
- HTML / CSS / JavaScript (if used in the project interface)

## Important Limitations

This project uses self-reported survey data.

It is important to understand what the dataset can and cannot demonstrate:

- It does not contain actual GPA, grades, or examination scores.
- It does not contain sleep-duration measurements.
- Academic impact represents students' own reported experiences.
- The results demonstrate associations, not direct causal relationships.
- Correlation and ordinal association coefficients do not prove that social media directly causes lower academic performance.

The goal is to identify patterns and potential behavioral risk factors, not to establish causation.

## Main Recommendations

Based on the observed patterns, the project suggests:

1. Keep the first 25–30 minutes of studying free from social media.
2. Turn off notifications during focused study sessions.
3. Schedule social media breaks after completing study blocks.
4. Monitor study delays and procrastination instead of focusing only on total screen time.

## Conclusion

The analysis suggests that the relationship between social media and academic impact goes beyond daily screen time.

Study interruptions, procrastination, delayed work, and reduced concentration show particularly strong associations with students' reported academic impact.

**The real cost of scrolling is often attention.**

Less interruption. Better focus. Stronger study time.

---

## Author

Created as a data analysis and visualization project exploring the relationship between social media habits and student academic performance.

## License

This project is available for educational and research purposes.
