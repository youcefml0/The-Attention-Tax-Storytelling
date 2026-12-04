import csv
import json
import math
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'data' / 'source-Social_Media_Impact_OnStudents.csv'
OUT_DATA = ROOT / 'data'

ORDER = {
    'SocialMediaHours': ['Less than 1 hour', '1–3 hours', 'More than 3 hours'],
    'UsageDuringStudy': ['Rarely', 'Sometimes', 'Often', 'Always'],
    'Procrastination': ['Rarely', 'Sometimes', 'Often', 'Always'],
    'StudyDelay': ['Rarely', 'Sometimes', 'Often', 'Always'],
    'FocusReduction': ['Not at all', 'Slightly', 'Moderately', 'Significantly'],
    'AcademicImpact': ['Rarely', 'Sometimes', 'Often', 'Always'],
    'MostUsedPlatform': ['Facebook', 'YouTube', 'Instagram', 'TikTok', 'Snapchat', 'LinkedIn', 'Twitter', 'Others'],
}

ORDINAL = {
    'SocialMediaHours': {'Less than 1 hour': 1, '1–3 hours': 2, 'More than 3 hours': 3},
    'AcademicImpact': {'Rarely': 1, 'Sometimes': 2, 'Often': 3, 'Always': 4},
    'frequency': {'Rarely': 1, 'Sometimes': 2, 'Often': 3, 'Always': 4},
    'impact': {'Not at all': 1, 'Slightly': 2, 'Moderately': 3, 'Significantly': 4},
}

MAP_FOR = {
    'SocialMediaHours': ORDINAL['SocialMediaHours'],
    'UsageDuringStudy': ORDINAL['frequency'],
    'Procrastination': ORDINAL['frequency'],
    'CheckingDuringStudy': ORDINAL['frequency'],
    'NotificationDisruption': ORDINAL['frequency'],
    'Multitasking': ORDINAL['frequency'],
    'TimeLost': ORDINAL['frequency'],
    'StudyDelay': ORDINAL['frequency'],
    'BreakFrequency': ORDINAL['frequency'],
    'UsageLimitation': ORDINAL['frequency'],
    'FocusReduction': ORDINAL['impact'],
    'CourseworkDistraction': ORDINAL['impact'],
    'TimeManagementDifficulty': ORDINAL['impact'],
    'ProductivityWithoutSM': ORDINAL['impact'],
    'ProductivityImpact': ORDINAL['impact'],
}

LABELS = {
    'StudyDelay': 'Study delay',
    'TimeLost': 'Time lost',
    'Procrastination': 'Procrastination',
    'CourseworkDistraction': 'Coursework distraction',
    'FocusReduction': 'Focus reduction',
    'CheckingDuringStudy': 'Checking during study',
    'Multitasking': 'Multitasking',
    'TimeManagementDifficulty': 'Time management difficulty',
    'BreakFrequency': 'Break frequency',
    'ProductivityImpact': 'Productivity impact',
    'NotificationDisruption': 'Notification disruption',
    'UsageLimitation': 'Attempts to limit usage',
    'ProductivityWithoutSM': 'Productivity without social media',
    'UsageDuringStudy': 'Usage during study',
    'SocialMediaHours': 'Daily social media hours',
}


def clean_value(col, val):
    if val is None:
        return ''
    value = val.strip()
    if col == 'UsageLimitation':
        if value.startswith('Q15.') or not value:
            return ''
    return value


def percent(n, d):
    return round((n / d) * 100, 1) if d else 0


def high_academic(row):
    return row['AcademicImpact'] in {'Often', 'Always'}


def dist(rows, col, order=None):
    counts = Counter(row[col] for row in rows if row[col] != '')
    keys = order or [key for key, _ in counts.most_common()]
    return [
        {
            'category': key,
            'count': counts.get(key, 0),
            'percent': percent(counts.get(key, 0), len(rows)),
        }
        for key in keys
        if counts.get(key, 0) > 0
    ]


def rate_by(rows, group_col, order, metric=high_academic):
    groups = defaultdict(list)
    for row in rows:
        groups[row[group_col]].append(row)
    out = []
    for key in order:
        members = groups.get(key, [])
        if not members:
            continue
        count = sum(1 for row in members if metric(row))
        out.append({'category': key, 'n': len(members), 'count': count, 'percent': percent(count, len(members))})
    return out


def pearson(xs, ys):
    if not xs or len(xs) != len(ys):
        return None
    mx = sum(xs) / len(xs)
    my = sum(ys) / len(ys)
    vx = sum((x - mx) ** 2 for x in xs)
    vy = sum((y - my) ** 2 for y in ys)
    if vx == 0 or vy == 0:
        return None
    return sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / math.sqrt(vx * vy)


with SRC.open(newline='', encoding='utf-8-sig') as f:
    reader = csv.DictReader(f)
    rows = [{col: clean_value(col, val) for col, val in row.items()} for row in reader]

cols = list(rows[0].keys())
N = len(rows)
pattern_counts = Counter(tuple(row[col] for col in cols) for row in rows)
extra_duplicate_rows = sum(count - 1 for count in pattern_counts.values() if count > 1)
repeated_patterns = sum(1 for count in pattern_counts.values() if count > 1)
missing_by_col = {col: sum(1 for row in rows if row[col] == '') for col in cols}

summary = {
    'dataset': {
        'rows': N,
        'columns': len(cols),
        'duplicateExtraRows': extra_duplicate_rows,
        'repeatedPatterns': repeated_patterns,
        'missingByColumn': missing_by_col,
        'note': 'AcademicImpact is self-reported; the CSV does not include GPA, grades, exam scores, or sleep duration.',
    },
    'headlineStats': [
        {'label': 'students in the dataset', 'value': N, 'suffix': ''},
        {'label': 'use social media more than 3 hours/day', 'value': percent(sum(row['SocialMediaHours'] == 'More than 3 hours' for row in rows), N), 'suffix': '%'},
        {'label': 'use social media during study often/always', 'value': percent(sum(row['UsageDuringStudy'] in {'Often', 'Always'} for row in rows), N), 'suffix': '%'},
        {'label': 'report academic impact often/always', 'value': percent(sum(high_academic(row) for row in rows), N), 'suffix': '%'},
        {'label': 'report moderate/significant focus reduction', 'value': percent(sum(row['FocusReduction'] in {'Moderately', 'Significantly'} for row in rows), N), 'suffix': '%'},
        {'label': 'say productivity would improve moderately/significantly without social media', 'value': percent(sum(row['ProductivityWithoutSM'] in {'Moderately', 'Significantly'} for row in rows), N), 'suffix': '%'},
    ],
    'charts': {
        'usageDistribution': dist(rows, 'SocialMediaHours', ORDER['SocialMediaHours']),
        'academicByHours': rate_by(rows, 'SocialMediaHours', ORDER['SocialMediaHours']),
        'academicByStudyUse': rate_by(rows, 'UsageDuringStudy', ORDER['UsageDuringStudy']),
        'academicByProcrastination': rate_by(rows, 'Procrastination', ORDER['Procrastination']),
        'academicByStudyDelay': rate_by(rows, 'StudyDelay', ORDER['StudyDelay']),
        'academicByFocus': rate_by(rows, 'FocusReduction', ORDER['FocusReduction']),
        'academicDistribution': dist(rows, 'AcademicImpact', ORDER['AcademicImpact']),
        'platformDistribution': dist(rows, 'MostUsedPlatform', ORDER['MostUsedPlatform']),
    },
}

cluster_metrics = [
    ('studyUse', 'Uses social media during study often/always', 'UsageDuringStudy', {'Often', 'Always'}),
    ('checking', 'Checks during study often/always', 'CheckingDuringStudy', {'Often', 'Always'}),
    ('focus', 'Moderate/significant focus reduction', 'FocusReduction', {'Moderately', 'Significantly'}),
    ('procrastination', 'Procrastinates often/always', 'Procrastination', {'Often', 'Always'}),
    ('delay', 'Delays study often/always', 'StudyDelay', {'Often', 'Always'}),
    ('timeLost', 'Loses time often/always', 'TimeLost', {'Often', 'Always'}),
    ('coursework', 'Moderate/significant coursework distraction', 'CourseworkDistraction', {'Moderately', 'Significantly'}),
    ('productivity', 'Moderate/significant productivity impact', 'ProductivityImpact', {'Moderately', 'Significantly'}),
]
cluster = []
for key, label, col, positive in cluster_metrics:
    item = {'key': key, 'label': label, 'values': []}
    for usage in ORDER['SocialMediaHours']:
        members = [row for row in rows if row['SocialMediaHours'] == usage]
        item['values'].append({'usage': usage, 'percent': percent(sum(row[col] in positive for row in members), len(members)), 'n': len(members)})
    cluster.append(item)
summary['charts']['interruptionCluster'] = cluster

associations = []
for col, mapping in MAP_FOR.items():
    xs = []
    ys = []
    for row in rows:
        if row[col] in mapping and row['AcademicImpact'] in ORDINAL['AcademicImpact']:
            xs.append(mapping[row[col]])
            ys.append(ORDINAL['AcademicImpact'][row['AcademicImpact']])
    coeff = pearson(xs, ys)
    if coeff is not None:
        associations.append({'variable': col, 'label': LABELS[col], 'association': round(coeff, 3), 'n': len(xs)})
summary['charts']['associations'] = sorted(associations, key=lambda item: item['association'], reverse=True)

OUT_DATA.mkdir(exist_ok=True)
with (OUT_DATA / 'chart-data.json').open('w', encoding='utf-8') as f:
    json.dump(summary, f, ensure_ascii=False, indent=2)
with (OUT_DATA / 'story-data.js').open('w', encoding='utf-8') as f:
    f.write('window.STORY_DATA = ')
    json.dump(summary, f, ensure_ascii=False, indent=2)
    f.write(';\n')
with (OUT_DATA / 'cleaned-student-responses.csv').open('w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=cols)
    writer.writeheader()
    writer.writerows(rows)
print(json.dumps({'rows': N, 'columns': len(cols), 'output': str(OUT_DATA / 'chart-data.json')}, indent=2))
