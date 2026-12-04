window.STORY_DATA = {
  "dataset": {
    "rows": 1501,
    "columns": 19,
    "duplicateExtraRows": 1130,
    "repeatedPatterns": 335,
    "missingByColumn": {
      "AgeGroup": 0,
      "Gender": 0,
      "SocialMediaHours": 0,
      "UsageDuringStudy": 0,
      "FocusReduction": 0,
      "Procrastination": 0,
      "CheckingDuringStudy": 0,
      "CourseworkDistraction": 0,
      "TimeManagementDifficulty": 0,
      "NotificationDisruption": 0,
      "Multitasking": 0,
      "TimeLost": 0,
      "StudyDelay": 0,
      "UsageLimitation": 9,
      "AcademicImpact": 0,
      "ProductivityWithoutSM": 0,
      "MostUsedPlatform": 0,
      "BreakFrequency": 0,
      "ProductivityImpact": 0
    },
    "note": "AcademicImpact is self-reported; the CSV does not include GPA, grades, exam scores, or sleep duration."
  },
  "headlineStats": [
    {
      "label": "students in the dataset",
      "value": 1501,
      "suffix": ""
    },
    {
      "label": "use social media more than 3 hours/day",
      "value": 52.5,
      "suffix": "%"
    },
    {
      "label": "use social media during study often/always",
      "value": 53.0,
      "suffix": "%"
    },
    {
      "label": "report academic impact often/always",
      "value": 49.8,
      "suffix": "%"
    },
    {
      "label": "report moderate/significant focus reduction",
      "value": 62.4,
      "suffix": "%"
    },
    {
      "label": "say productivity would improve moderately/significantly without social media",
      "value": 68.4,
      "suffix": "%"
    }
  ],
  "charts": {
    "usageDistribution": [
      {
        "category": "Less than 1 hour",
        "count": 210,
        "percent": 14.0
      },
      {
        "category": "1–3 hours",
        "count": 503,
        "percent": 33.5
      },
      {
        "category": "More than 3 hours",
        "count": 788,
        "percent": 52.5
      }
    ],
    "academicByHours": [
      {
        "category": "Less than 1 hour",
        "n": 210,
        "count": 47,
        "percent": 22.4
      },
      {
        "category": "1–3 hours",
        "n": 503,
        "count": 190,
        "percent": 37.8
      },
      {
        "category": "More than 3 hours",
        "n": 788,
        "count": 510,
        "percent": 64.7
      }
    ],
    "academicByStudyUse": [
      {
        "category": "Rarely",
        "n": 177,
        "count": 34,
        "percent": 19.2
      },
      {
        "category": "Sometimes",
        "n": 529,
        "count": 161,
        "percent": 30.4
      },
      {
        "category": "Often",
        "n": 510,
        "count": 327,
        "percent": 64.1
      },
      {
        "category": "Always",
        "n": 285,
        "count": 225,
        "percent": 78.9
      }
    ],
    "academicByProcrastination": [
      {
        "category": "Rarely",
        "n": 194,
        "count": 33,
        "percent": 17.0
      },
      {
        "category": "Sometimes",
        "n": 525,
        "count": 114,
        "percent": 21.7
      },
      {
        "category": "Often",
        "n": 499,
        "count": 339,
        "percent": 67.9
      },
      {
        "category": "Always",
        "n": 283,
        "count": 261,
        "percent": 92.2
      }
    ],
    "academicByStudyDelay": [
      {
        "category": "Rarely",
        "n": 210,
        "count": 30,
        "percent": 14.3
      },
      {
        "category": "Sometimes",
        "n": 484,
        "count": 106,
        "percent": 21.9
      },
      {
        "category": "Often",
        "n": 458,
        "count": 297,
        "percent": 64.8
      },
      {
        "category": "Always",
        "n": 349,
        "count": 314,
        "percent": 90.0
      }
    ],
    "academicByFocus": [
      {
        "category": "Not at all",
        "n": 123,
        "count": 29,
        "percent": 23.6
      },
      {
        "category": "Slightly",
        "n": 441,
        "count": 74,
        "percent": 16.8
      },
      {
        "category": "Moderately",
        "n": 472,
        "count": 239,
        "percent": 50.6
      },
      {
        "category": "Significantly",
        "n": 465,
        "count": 405,
        "percent": 87.1
      }
    ],
    "academicDistribution": [
      {
        "category": "Rarely",
        "count": 220,
        "percent": 14.7
      },
      {
        "category": "Sometimes",
        "count": 534,
        "percent": 35.6
      },
      {
        "category": "Often",
        "count": 506,
        "percent": 33.7
      },
      {
        "category": "Always",
        "count": 241,
        "percent": 16.1
      }
    ],
    "platformDistribution": [
      {
        "category": "Facebook",
        "count": 743,
        "percent": 49.5
      },
      {
        "category": "YouTube",
        "count": 223,
        "percent": 14.9
      },
      {
        "category": "Instagram",
        "count": 171,
        "percent": 11.4
      },
      {
        "category": "TikTok",
        "count": 146,
        "percent": 9.7
      },
      {
        "category": "Snapchat",
        "count": 64,
        "percent": 4.3
      },
      {
        "category": "LinkedIn",
        "count": 63,
        "percent": 4.2
      },
      {
        "category": "Twitter",
        "count": 54,
        "percent": 3.6
      },
      {
        "category": "Others",
        "count": 37,
        "percent": 2.5
      }
    ],
    "interruptionCluster": [
      {
        "key": "studyUse",
        "label": "Uses social media during study often/always",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 16.2,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 41.7,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 69.9,
            "n": 788
          }
        ]
      },
      {
        "key": "checking",
        "label": "Checks during study often/always",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 23.3,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 34.8,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 64.2,
            "n": 788
          }
        ]
      },
      {
        "key": "focus",
        "label": "Moderate/significant focus reduction",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 24.3,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 52.5,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 78.9,
            "n": 788
          }
        ]
      },
      {
        "key": "procrastination",
        "label": "Procrastinates often/always",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 20.5,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 36.4,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 70.6,
            "n": 788
          }
        ]
      },
      {
        "key": "delay",
        "label": "Delays study often/always",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 29.0,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 40.4,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 68.9,
            "n": 788
          }
        ]
      },
      {
        "key": "timeLost",
        "label": "Loses time often/always",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 26.7,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 41.2,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 67.6,
            "n": 788
          }
        ]
      },
      {
        "key": "coursework",
        "label": "Moderate/significant coursework distraction",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 20.5,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 41.2,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 77.9,
            "n": 788
          }
        ]
      },
      {
        "key": "productivity",
        "label": "Moderate/significant productivity impact",
        "values": [
          {
            "usage": "Less than 1 hour",
            "percent": 34.3,
            "n": 210
          },
          {
            "usage": "1–3 hours",
            "percent": 53.1,
            "n": 503
          },
          {
            "usage": "More than 3 hours",
            "percent": 73.4,
            "n": 788
          }
        ]
      }
    ],
    "associations": [
      {
        "variable": "StudyDelay",
        "label": "Study delay",
        "association": 0.609,
        "n": 1501
      },
      {
        "variable": "TimeLost",
        "label": "Time lost",
        "association": 0.592,
        "n": 1501
      },
      {
        "variable": "Procrastination",
        "label": "Procrastination",
        "association": 0.588,
        "n": 1501
      },
      {
        "variable": "CourseworkDistraction",
        "label": "Coursework distraction",
        "association": 0.581,
        "n": 1501
      },
      {
        "variable": "FocusReduction",
        "label": "Focus reduction",
        "association": 0.563,
        "n": 1501
      },
      {
        "variable": "CheckingDuringStudy",
        "label": "Checking during study",
        "association": 0.557,
        "n": 1501
      },
      {
        "variable": "Multitasking",
        "label": "Multitasking",
        "association": 0.54,
        "n": 1501
      },
      {
        "variable": "TimeManagementDifficulty",
        "label": "Time management difficulty",
        "association": 0.531,
        "n": 1501
      },
      {
        "variable": "BreakFrequency",
        "label": "Break frequency",
        "association": 0.523,
        "n": 1501
      },
      {
        "variable": "ProductivityImpact",
        "label": "Productivity impact",
        "association": 0.523,
        "n": 1501
      },
      {
        "variable": "NotificationDisruption",
        "label": "Notification disruption",
        "association": 0.509,
        "n": 1501
      },
      {
        "variable": "UsageLimitation",
        "label": "Attempts to limit usage",
        "association": 0.5,
        "n": 1492
      },
      {
        "variable": "ProductivityWithoutSM",
        "label": "Productivity without social media",
        "association": 0.44,
        "n": 1501
      },
      {
        "variable": "UsageDuringStudy",
        "label": "Usage during study",
        "association": 0.427,
        "n": 1501
      },
      {
        "variable": "SocialMediaHours",
        "label": "Daily social media hours",
        "association": 0.318,
        "n": 1501
      }
    ]
  }
};
