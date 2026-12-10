/* NAS P&L Point to Point (copy of the NAS dashboard table, laid out per the P&L Point to Point reference). Illustrative figures: drill-down rows are placeholder splits of the NAS values; no calculations in the page. */
window.NAS_DATA = {
  "wpDownloadName": "NAS_PL_Point_to_Point",
  "kpis": [
    {
      "id": "hkpi-rev",
      "href": "revenue_analysis_NAS_2.html",
      "link": "Revenue Analysis",
      "tip": "<b>Revenue</b><br><b>How it's calculated</b><br>Recurring service revenue + Setup revenue + Other revenue. Var = Actual − Plan; Var % = Var ÷ Plan; YoY = (Actual ÷ same month last year) − 1",
      "val": "$107.3M",
      "planVal": "$103.7M",
      "label": "Revenue",
      "var": [
        "+$3.6M / +3.4%",
        "fav"
      ],
      "plan": "$103.7M",
      "yoy": [
        "+5.9%",
        "fav"
      ],
      "yoyPlan": [
        "+3.7%",
        "fav"
      ]
    },
    {
      "id": "hkpi-noi",
      "href": "expense_pl_NAS_2.html",
      "link": "Expense P&amp;L",
      "tip": "<b>NOI (EBIT)</b><br><b>How it's calculated</b><br>Total revenue − (Field expense + NDE + Shared service allocations). Margin = NOI ÷ Total revenue; margin Var in bps",
      "val": "$25.0M",
      "planVal": "$21.9M",
      "label": "NOI",
      "var": [
        "+$3.1M / +14.3%",
        "fav"
      ],
      "plan": "$21.9M",
      "yoyPlan": [
        "+150 bps",
        "fav"
      ]
    },
    {
      "id": "hkpi-sales",
      "href": "sales_analysis_NAS_2.html",
      "link": "Sales Analysis",
      "tip": "<b>Sales (Bookings)</b><br><b>How it's calculated</b><br>Sum of the five NAS sales channels. Var = Actual − Plan; Var % = Var ÷ Plan",
      "val": "$16.6M",
      "planVal": "$16.1M",
      "label": "Sales",
      "var": [
        "+$0.5M / +3.3%",
        "fav"
      ],
      "plan": "$16.1M",
      "yoy": [
        "+4.1%",
        "fav"
      ],
      "yoyPlan": [
        "+2.5%",
        "fav"
      ]
    },
    {
      "id": "hkpi-ret",
      "href": "revenue_analysis_NAS_2.html#retention",
      "link": "Retention",
      "tip": "<b>Retention %</b><br><b>How it's calculated</b><br>1 − (Loss dollars ÷ opening revenue base). Var in bps = Actual % − Plan %",
      "val": "92.4%",
      "planVal": "92.0%",
      "label": "Retention %",
      "var": [
        "+40 bps",
        "fav"
      ],
      "plan": "92.0%",
      "yoy": [
        "+20 bps",
        "fav"
      ],
      "yoyPlan": [
        "+10 bps",
        "fav"
      ]
    },
    {
      "id": "hkpi-clients",
      "href": "revenue_analysis_NAS_2.html#sec-summary",
      "attrs": "data-pf-unsupported=\"product\"",
      "link": "Revenue Analysis",
      "tip": "<b>Clients</b><br><b>How it's calculated</b><br>Average of month-start and month-end active clients. Var = Actual − Plan",
      "val": "61.5K",
      "planVal": "61.2K",
      "label": "Clients",
      "var": [
        "+300 / +0.5%",
        "fav"
      ],
      "plan": "61,200",
      "yoy": [
        "+2.1%",
        "fav"
      ],
      "yoyPlan": [
        "+1.6%",
        "fav"
      ]
    },
    {
      "id": "hkpi-hc",
      "attrs": "data-pf-unsupported=\"product\"",
      "tip": "<b>FTEs</b><br><b>How it's calculated</b><br>Ending headcount at month end; Average FTE = average of month-start and month-end FTEs. Shown as higher / lower than plan, not favorable / unfavorable",
      "val": "860",
      "planVal": "850",
      "label": "FTEs",
      "var": [
        "+10 / +1.2% higher",
        "neu up"
      ],
      "plan": "850",
      "yoy": [
        "+2.4% higher",
        "neu up"
      ],
      "yoyPlan": [
        "+1.5% higher",
        "neu up"
      ]
    }
  ],
  "timeView": {
    "title": "P&L POINT TO POINT VIEW",
    "tag": "DRAFT",
    "tools": "$K USD · Actual vs Plan and Forecast · positive variance = favorable; unfavorable shown in ( ) or with a minus sign",
    "groups": [
      {
        "label": "Month (Sep)",
        "cols": [
          "Actual",
          "Plan",
          "Var $",
          "Var %",
          "Fcst",
          "Var $",
          "Var %",
          "YoY %"
        ]
      },
      {
        "label": "QTD",
        "cols": [
          "Actual",
          "Plan",
          "Var $",
          "Var %",
          "YoY %"
        ]
      },
      {
        "label": "YTD",
        "cols": [
          "Actual",
          "Plan",
          "Var $",
          "Var %",
          "% of FY plan achieved",
          "YoY %"
        ]
      },
      {
        "label": "ROY",
        "title": "Rest of year (FY less YTD)",
        "cols": [
          "Fcst",
          "Plan",
          "Var $",
          "Var %",
          "Still to deliver (FY plan - YTD)",
          "Growth needed vs YTD run-rate",
          "YoY %"
        ]
      },
      {
        "label": "FY",
        "title": "Full year (latest forecast vs plan)",
        "cols": [
          "Fcst",
          "Plan",
          "Var $",
          "Var %",
          "YoY %"
        ]
      }
    ],
    "rows": [
      {
        "label": "Revenue (Total ADP Revenue)",
        "cells": [
          "107,300.0",
          "103,723.3",
          [
            "+3,576.7",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          "105,511.7",
          [
            "+1,788.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "317,608.0",
          "311,170.0",
          [
            "+6,438.0",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "317,608.0",
          "311,170.0",
          [
            "+6,438.0",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          "25.5%",
          [
            "+5.8%",
            "fav"
          ],
          "949,605.0",
          "933,510.0",
          [
            "+16,095.0",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          "927,072.0",
          "(2.7%)",
          [
            "+6.4%",
            "fav"
          ],
          "1,267,213.0",
          "1,244,680.0",
          [
            "+22,533.0",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ]
        ],
        "cls": "summary-row",
        "style": "background:#edf2f7;"
      },
      {
        "label": "Processing revenue",
        "cells": [
          "92,993.3",
          "90,310.8",
          [
            "+2,682.5",
            "fav"
          ],
          [
            "+3.0%",
            "fav"
          ],
          "91,652.1",
          [
            "+1,341.3",
            "fav"
          ],
          [
            "+1.5%",
            "fav"
          ],
          [
            "+6.1%",
            "fav"
          ],
          "275,260.3",
          "270,932.5",
          [
            "+4,327.8",
            "fav"
          ],
          [
            "+1.6%",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "275,260.3",
          "270,932.5",
          [
            "+4,327.8",
            "fav"
          ],
          [
            "+1.6%",
            "fav"
          ],
          "25.4%",
          [
            "+5.9%",
            "fav"
          ],
          "824,868.8",
          "812,797.5",
          [
            "+12,071.3",
            "fav"
          ],
          [
            "+1.5%",
            "fav"
          ],
          "808,469.7",
          "(2.1%)",
          [
            "+6.0%",
            "fav"
          ],
          "1,100,129.0",
          "1,083,730.0",
          [
            "+16,399.0",
            "fav"
          ],
          [
            "+1.5%",
            "fav"
          ],
          [
            "+6.0%",
            "fav"
          ]
        ],
        "indent": 1
      },
      {
        "label": "Non-processing revenue*",
        "cells": [
          "14,306.7",
          "13,412.5",
          [
            "+894.2",
            "fav"
          ],
          [
            "+6.7%",
            "fav"
          ],
          "13,859.6",
          [
            "+447.1",
            "fav"
          ],
          [
            "+3.2%",
            "fav"
          ],
          [
            "+9.4%",
            "fav"
          ],
          "42,347.7",
          "40,237.5",
          [
            "+2,110.2",
            "fav"
          ],
          [
            "+5.2%",
            "fav"
          ],
          [
            "+9.7%",
            "fav"
          ],
          "42,347.7",
          "40,237.5",
          [
            "+2,110.2",
            "fav"
          ],
          [
            "+5.2%",
            "fav"
          ],
          "26.3%",
          [
            "+9.7%",
            "fav"
          ],
          "124,736.3",
          "120,712.5",
          [
            "+4,023.8",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          "118,602.3",
          "(6.6%)",
          [
            "+9.1%",
            "fav"
          ],
          "167,084.0",
          "160,950.0",
          [
            "+6,134.0",
            "fav"
          ],
          [
            "+3.8%",
            "fav"
          ],
          [
            "+9.3%",
            "fav"
          ]
        ],
        "indent": 1
      },
      {
        "label": "Project services",
        "cells": [
          "5,543.8",
          "5,186.2",
          [
            "+357.7",
            "fav"
          ],
          [
            "+6.9%",
            "fav"
          ],
          "5,365.0",
          [
            "+178.8",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+9.5%",
            "fav"
          ],
          "16,409.7",
          "15,558.5",
          [
            "+851.2",
            "fav"
          ],
          [
            "+5.5%",
            "fav"
          ],
          [
            "+9.4%",
            "fav"
          ],
          "16,409.7",
          "15,558.5",
          [
            "+851.2",
            "fav"
          ],
          [
            "+5.5%",
            "fav"
          ],
          "26.4%",
          [
            "+9.4%",
            "fav"
          ],
          "48,285.0",
          "46,675.5",
          [
            "+1,609.5",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          "45,824.3",
          "(6.9%)",
          [
            "+10.0%",
            "fav"
          ],
          "64,694.7",
          "62,234.0",
          [
            "+2,460.7",
            "fav"
          ],
          [
            "+4.0%",
            "fav"
          ],
          [
            "+9.9%",
            "fav"
          ]
        ],
        "indent": 2
      },
      {
        "label": "Setup",
        "cells": [
          "3,040.2",
          "2,861.3",
          [
            "+178.8",
            "fav"
          ],
          [
            "+6.2%",
            "fav"
          ],
          "2,950.8",
          [
            "+89.4",
            "fav"
          ],
          [
            "+3.0%",
            "fav"
          ],
          [
            "+7.8%",
            "fav"
          ],
          "8,998.9",
          "8,584.0",
          [
            "+414.9",
            "fav"
          ],
          [
            "+4.8%",
            "fav"
          ],
          [
            "+8.0%",
            "fav"
          ],
          "8,998.9",
          "8,584.0",
          [
            "+414.9",
            "fav"
          ],
          [
            "+4.8%",
            "fav"
          ],
          "26.2%",
          [
            "+8.0%",
            "fav"
          ],
          "26,556.8",
          "25,752.0",
          [
            "+804.8",
            "fav"
          ],
          [
            "+3.1%",
            "fav"
          ],
          "25,337.1",
          "(6.1%)",
          [
            "+7.3%",
            "fav"
          ],
          "35,555.6",
          "34,336.0",
          [
            "+1,219.6",
            "fav"
          ],
          [
            "+3.6%",
            "fav"
          ],
          [
            "+7.5%",
            "fav"
          ]
        ],
        "indent": 2
      },
      {
        "label": "W2 revenue",
        "cells": [
          "2,056.6",
          "1,967.2",
          [
            "+89.4",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "2,011.9",
          [
            "+44.7",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+8.3%",
            "fav"
          ],
          "6,087.5",
          "5,901.5",
          [
            "+186.0",
            "fav"
          ],
          [
            "+3.2%",
            "fav"
          ],
          [
            "+8.5%",
            "fav"
          ],
          "6,087.5",
          "5,901.5",
          [
            "+186.0",
            "fav"
          ],
          [
            "+3.2%",
            "fav"
          ],
          "25.8%",
          [
            "+8.5%",
            "fav"
          ],
          "18,106.9",
          "17,704.5",
          [
            "+402.4",
            "fav"
          ],
          [
            "+2.3%",
            "fav"
          ],
          "17,518.5",
          "(4.1%)",
          [
            "+8.2%",
            "fav"
          ],
          "24,194.4",
          "23,606.0",
          [
            "+588.4",
            "fav"
          ],
          [
            "+2.5%",
            "fav"
          ],
          [
            "+8.3%",
            "fav"
          ]
        ],
        "indent": 2
      },
      {
        "label": "ERC and maintenance",
        "cells": [
          "2,950.8",
          "2,771.9",
          [
            "+178.8",
            "fav"
          ],
          [
            "+6.5%",
            "fav"
          ],
          "2,861.3",
          [
            "+89.4",
            "fav"
          ],
          [
            "+3.1%",
            "fav"
          ],
          [
            "+6.6%",
            "fav"
          ],
          "8,734.2",
          "8,315.8",
          [
            "+418.5",
            "fav"
          ],
          [
            "+5.0%",
            "fav"
          ],
          [
            "+6.8%",
            "fav"
          ],
          "8,734.2",
          "8,315.8",
          [
            "+418.5",
            "fav"
          ],
          [
            "+5.0%",
            "fav"
          ],
          "26.3%",
          [
            "+6.8%",
            "fav"
          ],
          "25,752.0",
          "24,947.3",
          [
            "+804.8",
            "fav"
          ],
          [
            "+3.2%",
            "fav"
          ],
          "24,528.8",
          "(6.4%)",
          [
            "+7.2%",
            "fav"
          ],
          "34,486.2",
          "33,263.0",
          [
            "+1,223.2",
            "fav"
          ],
          [
            "+3.7%",
            "fav"
          ],
          [
            "+7.1%",
            "fav"
          ]
        ],
        "indent": 2
      },
      {
        "label": "Supply and other",
        "cells": [
          "715.3",
          "625.9",
          [
            "+89.4",
            "fav"
          ],
          [
            "+14.3%",
            "fav"
          ],
          "670.6",
          [
            "+44.7",
            "fav"
          ],
          [
            "+6.7%",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "2,117.4",
          "1,877.8",
          [
            "+239.6",
            "fav"
          ],
          [
            "+12.8%",
            "fav"
          ],
          [
            "+6.2%",
            "fav"
          ],
          "2,117.4",
          "1,877.8",
          [
            "+239.6",
            "fav"
          ],
          [
            "+12.8%",
            "fav"
          ],
          "28.2%",
          [
            "+6.2%",
            "fav"
          ],
          "6,035.6",
          "5,633.3",
          [
            "+402.4",
            "fav"
          ],
          [
            "+7.1%",
            "fav"
          ],
          "5,393.6",
          "(15.1%)",
          [
            "+6.2%",
            "fav"
          ],
          "8,153.0",
          "7,511.0",
          [
            "+642.0",
            "fav"
          ],
          [
            "+8.5%",
            "fav"
          ],
          [
            "+6.2%",
            "fav"
          ]
        ],
        "indent": 2
      },
      {
        "label": "Sales (income summary)",
        "cells": [
          "16,631.5",
          "16,095.0",
          [
            "+536.5",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          "16,273.8",
          [
            "+357.7",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "49,229.2",
          "48,285.0",
          [
            "+944.2",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "49,229.2",
          "48,285.0",
          [
            "+944.2",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          "25.5%",
          [
            "+4.5%",
            "fav"
          ],
          "146,464.5",
          "144,855.0",
          [
            "+1,609.5",
            "fav"
          ],
          [
            "+1.1%",
            "fav"
          ],
          "143,910.8",
          "(2.6%)",
          [
            "+4.8%",
            "fav"
          ],
          "195,693.7",
          "193,140.0",
          [
            "+2,553.7",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "cls": "summary-row",
        "style": "background:#edf2f7;"
      },
      {
        "label": "Channel sales (all NAS)",
        "cells": [
          "16,631.5",
          "16,095.0",
          [
            "+536.5",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          "16,273.8",
          [
            "+357.7",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "49,229.2",
          "48,285.0",
          [
            "+944.2",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "49,229.2",
          "48,285.0",
          [
            "+944.2",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          "25.5%",
          [
            "+4.1%",
            "fav"
          ],
          "146,464.5",
          "144,855.0",
          [
            "+1,609.5",
            "fav"
          ],
          [
            "+1.1%",
            "fav"
          ],
          "143,910.8",
          "(2.6%)",
          [
            "+3.5%",
            "fav"
          ],
          "195,693.7",
          "193,140.0",
          [
            "+2,553.7",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+3.7%",
            "fav"
          ]
        ],
        "indent": 1
      },
      {
        "label": "NDE % of sales*",
        "cells": [
          "38.0%",
          "41.0%",
          [
            "+300 bps",
            "fav"
          ],
          "-",
          "39.5%",
          [
            "+150 bps",
            "fav"
          ],
          "-",
          [
            "−38 bps",
            "fav"
          ],
          "38.4%",
          "41.0%",
          [
            "+260 bps",
            "fav"
          ],
          "-",
          [
            "−42 bps",
            "fav"
          ],
          "38.4%",
          "41.0%",
          [
            "+260 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "−42 bps",
            "fav"
          ],
          "39.5%",
          "41.0%",
          [
            "+150 bps",
            "fav"
          ],
          "-",
          "-",
          "-",
          [
            "−31 bps",
            "fav"
          ],
          "39.5%",
          "41.0%",
          [
            "+150 bps",
            "fav"
          ],
          "-",
          [
            "−34 bps",
            "fav"
          ]
        ],
        "indent": 1
      },
      {
        "label": "No-start % of sales*",
        "cells": [
          "6.5%",
          "7.5%",
          [
            "+100 bps",
            "fav"
          ],
          "-",
          "7.0%",
          [
            "+50 bps",
            "fav"
          ],
          "-",
          [
            "−10 bps",
            "fav"
          ],
          "6.7%",
          "7.5%",
          [
            "+80 bps",
            "fav"
          ],
          "-",
          [
            "−7 bps",
            "fav"
          ],
          "6.7%",
          "7.5%",
          [
            "+80 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "−7 bps",
            "fav"
          ],
          "7.0%",
          "7.5%",
          [
            "+50 bps",
            "fav"
          ],
          "-",
          "-",
          "-",
          [
            "−3 bps",
            "fav"
          ],
          "7.0%",
          "7.5%",
          [
            "+50 bps",
            "fav"
          ],
          "-",
          [
            "−4 bps",
            "fav"
          ]
        ],
        "indent": 1
      },
      {
        "label": "No-starts",
        "cells": [
          "1,081.0",
          "1,207.1",
          [
            "+126.1",
            "fav"
          ],
          [
            "+10.4%",
            "fav"
          ],
          "1,139.2",
          [
            "+58.1",
            "fav"
          ],
          [
            "+5.1%",
            "fav"
          ],
          [
            "+4.4%",
            "unf"
          ],
          "3,199.9",
          "3,621.4",
          [
            "+421.5",
            "fav"
          ],
          [
            "+11.6%",
            "fav"
          ],
          [
            "+4.4%",
            "unf"
          ],
          "3,199.9",
          "3,621.4",
          [
            "+421.5",
            "fav"
          ],
          [
            "+11.6%",
            "fav"
          ],
          "22.1%",
          [
            "+4.4%",
            "unf"
          ],
          "10,252.5",
          "10,864.1",
          [
            "+611.6",
            "fav"
          ],
          [
            "+5.6%",
            "fav"
          ],
          "11,285.6",
          "+17.6%",
          [
            "+4.0%",
            "unf"
          ],
          "13,452.4",
          "14,485.5",
          [
            "+1,033.1",
            "fav"
          ],
          [
            "+7.1%",
            "fav"
          ],
          [
            "+4.1%",
            "unf"
          ]
        ],
        "indent": 1
      },
      {
        "label": "Starts",
        "cells": [
          "13,591.3",
          "13,054.8",
          [
            "+536.5",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "13,323.1",
          [
            "+268.3",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+9.2%",
            "fav"
          ],
          "40,230.3",
          "39,164.5",
          [
            "+1,065.8",
            "fav"
          ],
          [
            "+2.7%",
            "fav"
          ],
          [
            "+9.8%",
            "fav"
          ],
          "40,230.3",
          "39,164.5",
          [
            "+1,065.8",
            "fav"
          ],
          [
            "+2.7%",
            "fav"
          ],
          "25.7%",
          [
            "+9.8%",
            "fav"
          ],
          "119,907.8",
          "117,493.5",
          [
            "+2,414.3",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          "116,427.7",
          "(3.5%)",
          [
            "+8.8%",
            "fav"
          ],
          "160,138.1",
          "156,658.0",
          [
            "+3,480.1",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+9.1%",
            "fav"
          ]
        ]
      },
      {
        "label": "Losses",
        "cells": [
          "(8,762.8)",
          "(8,941.7)",
          [
            "+178.8",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          "(8,852.3)",
          [
            "+89.4",
            "fav"
          ],
          [
            "+1.0%",
            "fav"
          ],
          [
            "+4.3%",
            "fav"
          ],
          "(25,938.0)",
          "(26,825.0)",
          [
            "+887.0",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+4.4%",
            "fav"
          ],
          "(25,938.0)",
          "(26,825.0)",
          [
            "+887.0",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          "24.2%",
          [
            "+4.4%",
            "fav"
          ],
          "(79,670.3)",
          "(80,475.0)",
          [
            "+804.8",
            "fav"
          ],
          [
            "+1.0%",
            "fav"
          ],
          "(81,362.0)",
          "+4.6%",
          [
            "+4.2%",
            "fav"
          ],
          "(105,608.2)",
          "(107,300.0)",
          [
            "+1,691.8",
            "fav"
          ],
          [
            "+1.6%",
            "fav"
          ],
          [
            "+4.3%",
            "fav"
          ]
        ]
      },
      {
        "label": "Net new business",
        "cells": [
          "4,828.5",
          "4,113.2",
          [
            "+715.3",
            "fav"
          ],
          [
            "+17.4%",
            "fav"
          ],
          "4,470.8",
          [
            "+357.7",
            "fav"
          ],
          [
            "+8.0%",
            "fav"
          ],
          [
            "+8.7%",
            "fav"
          ],
          "14,292.4",
          "12,339.5",
          [
            "+1,952.9",
            "fav"
          ],
          [
            "+15.8%",
            "fav"
          ],
          [
            "+8.1%",
            "fav"
          ],
          "14,292.4",
          "12,339.5",
          [
            "+1,952.9",
            "fav"
          ],
          [
            "+15.8%",
            "fav"
          ],
          "29.0%",
          [
            "+8.1%",
            "fav"
          ],
          "40,237.5",
          "37,018.5",
          [
            "+3,219.0",
            "fav"
          ],
          [
            "+8.7%",
            "fav"
          ],
          "35,065.6",
          "(18.2%)",
          [
            "+8.3%",
            "fav"
          ],
          "54,529.9",
          "49,358.0",
          [
            "+5,171.9",
            "fav"
          ],
          [
            "+10.5%",
            "fav"
          ],
          [
            "+8.3%",
            "fav"
          ]
        ]
      },
      {
        "label": "Retention %",
        "cells": [
          "92.4%",
          "92.0%",
          [
            "+40 bps",
            "fav"
          ],
          "-",
          "92.2%",
          [
            "+20 bps",
            "fav"
          ],
          "-",
          [
            "+20 bps",
            "fav"
          ],
          "92.3%",
          "92.0%",
          [
            "+30 bps",
            "fav"
          ],
          "-",
          [
            "+20 bps",
            "fav"
          ],
          "92.3%",
          "92.0%",
          [
            "+30 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+20 bps",
            "fav"
          ],
          "92.2%",
          "92.0%",
          [
            "+20 bps",
            "fav"
          ],
          "-",
          "-",
          "-",
          [
            "+17 bps",
            "fav"
          ],
          "92.2%",
          "92.0%",
          [
            "+20 bps",
            "fav"
          ],
          "-",
          [
            "+18 bps",
            "fav"
          ]
        ]
      },
      {
        "label": "Backlog ($)",
        "cells": [
          "43,456.5",
          "42,025.8",
          [
            "+1,430.7",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          "42,741.2",
          [
            "+715.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "43,098.8",
          "42,025.8",
          [
            "+1,073.0",
            "fav"
          ],
          [
            "+2.6%",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "43,098.8",
          "42,025.8",
          [
            "+1,073.0",
            "fav"
          ],
          [
            "+2.6%",
            "fav"
          ],
          "-",
          [
            "+4.1%",
            "fav"
          ],
          "42,741.2",
          "42,025.8",
          [
            "+715.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          "-",
          "-",
          [
            "+3.5%",
            "fav"
          ],
          "42,741.2",
          "42,025.8",
          [
            "+715.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+3.7%",
            "fav"
          ]
        ]
      },
      {
        "label": "Clients (average)",
        "cells": [
          "61,500",
          "61,200",
          [
            "+300",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          "61,400",
          [
            "+100",
            "fav"
          ],
          [
            "+0.2%",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          "61,450",
          "61,200",
          [
            "+250",
            "fav"
          ],
          [
            "+0.4%",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          "61,450",
          "61,200",
          [
            "+250",
            "fav"
          ],
          [
            "+0.4%",
            "fav"
          ],
          "-",
          [
            "+2.1%",
            "fav"
          ],
          "61,400",
          "61,200",
          [
            "+200",
            "fav"
          ],
          [
            "+0.3%",
            "fav"
          ],
          "-",
          "-",
          [
            "+1.8%",
            "fav"
          ],
          "61,400",
          "61,200",
          [
            "+200",
            "fav"
          ],
          [
            "+0.3%",
            "fav"
          ],
          [
            "+1.9%",
            "fav"
          ]
        ]
      },
      {
        "label": "Revenue per FTE*",
        "cells": [
          "$126.3K",
          "$122.1K",
          [
            "+$4.2K",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          "$124.3K",
          [
            "+$2.0K",
            "fav"
          ],
          [
            "+1.6%",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "$125.7K",
          "$122.1K",
          [
            "+$3.7K",
            "fav"
          ],
          [
            "+3.0%",
            "fav"
          ],
          [
            "+6.0%",
            "fav"
          ],
          "$125.7K",
          "$122.1K",
          [
            "+$3.7K",
            "fav"
          ],
          [
            "+3.0%",
            "fav"
          ],
          "-",
          [
            "+6.0%",
            "fav"
          ],
          "$124.3K",
          "$122.1K",
          [
            "+$2.2K",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          "-",
          "-",
          [
            "+5.2%",
            "fav"
          ],
          "$124.3K",
          "$122.1K",
          [
            "+$2.2K",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+5.4%",
            "fav"
          ]
        ]
      },
      {
        "label": "Processing revenue per client*",
        "cells": [
          "$1,512",
          "$1,475",
          [
            "+$37",
            "fav"
          ],
          [
            "+2.5%",
            "fav"
          ],
          "$1,493",
          [
            "+$19",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+6.1%",
            "fav"
          ],
          "$1,506",
          "$1,475",
          [
            "+$30",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+6.2%",
            "fav"
          ],
          "$1,506",
          "$1,475",
          [
            "+$30",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          "-",
          [
            "+6.2%",
            "fav"
          ],
          "$1,493",
          "$1,475",
          [
            "+$18",
            "fav"
          ],
          [
            "+1.2%",
            "fav"
          ],
          "-",
          "-",
          [
            "+6.9%",
            "fav"
          ],
          "$1,493",
          "$1,475",
          [
            "+$18",
            "fav"
          ],
          [
            "+1.2%",
            "fav"
          ],
          [
            "+6.7%",
            "fav"
          ]
        ]
      }
    ]
  },
  "rst": {
    "title": "REVENUE, STARTS, STOPS AND RETENTION",
    "tools": "$K · Sep Act, Plan, Var, QTD, YTD, ROY (FY less YTD), FY",
    "cols": [
      "Line Item",
      "Sep Act",
      "Plan",
      "Var",
      "QTD",
      "YTD",
      "ROY",
      "FY"
    ],
    "rows": [
      {
        "group": "Revenue"
      },
      {
        "label": "Total revenue",
        "cls": "summary-row",
        "style": null,
        "indent": null,
        "cells": [
          "107,300.0",
          "103,723.3",
          [
            "+3,576.7 / +3.4%",
            "fav"
          ],
          "317,608.0",
          "317,608.0",
          "924,174.9",
          "1,241,782.9"
        ]
      },
      {
        "label": "Recurring service revenue",
        "cls": "summary-row",
        "style": "background:#f8fafc;",
        "indent": 1,
        "cells": [
          "87,628.3",
          "84,588.2",
          [
            "+3,040.2 / +3.6%",
            "fav"
          ],
          "259,379.9",
          "259,379.9",
          "753,680.6",
          "1,013,060.4"
        ]
      },
      {
        "label": "Payroll processing",
        "cls": null,
        "style": null,
        "indent": 2,
        "cells": [
          "54,723.0",
          "52,666.4",
          [
            "+2,056.6 / +3.9%",
            "fav"
          ],
          "161,980.1",
          "161,980.1",
          "469,257.8",
          "631,237.9"
        ]
      },
      {
        "label": "HCM and benefits administration",
        "cls": null,
        "style": null,
        "indent": 2,
        "cells": [
          "32,905.3",
          "31,921.8",
          [
            "+983.6 / +3.1%",
            "fav"
          ],
          "97,399.8",
          "97,399.8",
          "284,422.8",
          "381,822.6"
        ]
      },
      {
        "label": "Implementation and setup revenue",
        "cls": null,
        "style": null,
        "indent": 1,
        "cells": [
          "11,445.3",
          "10,640.6",
          [
            "+804.8 / +7.6%",
            "fav"
          ],
          "33,878.2",
          "33,878.2",
          "94,807.6",
          "128,685.8"
        ]
      },
      {
        "label": "Other revenue (interest, pass-through)",
        "cls": null,
        "style": null,
        "indent": 1,
        "cells": [
          "8,226.3",
          "8,494.6",
          [
            "(268.3) / −3.2%",
            "unf"
          ],
          "24,349.9",
          "24,349.9",
          "75,686.7",
          "100,036.7"
        ]
      },
      {
        "group": "Sales, starts, losses and retention"
      },
      {
        "label": "Sales dollars",
        "cls": "summary-row",
        "style": null,
        "indent": null,
        "cells": [
          "16,631.5",
          "16,095.0",
          [
            "+536.5 / +3.3%",
            "fav"
          ],
          "49,229.2",
          "49,229.2",
          "143,406.5",
          "192,635.7"
        ]
      },
      {
        "label": "Sales by channel: Direct",
        "cls": null,
        "style": null,
        "indent": 1,
        "cells": [
          "10,461.8",
          "10,282.9",
          [
            "+178.8 / +1.7%",
            "fav"
          ],
          "30,966.8",
          "30,966.8",
          "91,620.8",
          "122,587.6"
        ]
      },
      {
        "label": "Sales by channel: Partner / Broker",
        "cls": null,
        "style": null,
        "indent": 1,
        "cells": [
          "4,023.8",
          "3,755.5",
          [
            "+268.3 / +7.1%",
            "fav"
          ],
          "11,910.3",
          "11,910.3",
          "33,461.5",
          "45,371.8"
        ]
      },
      {
        "label": "Sales by channel: Digital",
        "cls": null,
        "style": null,
        "indent": 1,
        "cells": [
          "2,146.0",
          "2,056.6",
          [
            "+89.4 / +4.3%",
            "fav"
          ],
          "6,352.2",
          "6,352.2",
          "18,324.2",
          "24,676.3"
        ]
      },
      {
        "label": "Start dollars",
        "cls": null,
        "style": null,
        "indent": null,
        "cells": [
          "13,591.3",
          "13,054.8",
          [
            "+536.5 / +4.1%",
            "fav"
          ],
          "40,230.3",
          "40,230.3",
          "116,318.6",
          "156,548.9"
        ]
      },
      {
        "label": "Loss dollars",
        "cls": null,
        "style": null,
        "indent": null,
        "cells": [
          "(8,762.8)",
          "(8,584.0)",
          [
            "(178.8) / −2.1%",
            "unf"
          ],
          "(25,938.0)",
          "(25,938.0)",
          "(76,483.4)",
          "(102,421.4)"
        ]
      },
      {
        "label": "Net new business (Starts - Losses)",
        "cls": "summary-row",
        "style": "background:#f0fdf4;",
        "indent": null,
        "cells": [
          "4,828.5",
          "4,470.8",
          [
            "+357.7 / +8.0%",
            "fav"
          ],
          "14,292.4",
          "14,292.4",
          "39,835.1",
          "54,127.5"
        ]
      },
      {
        "label": "Retention % (annualized)",
        "cells": [
          "92.4%",
          "92.0%",
          [
            "+40 bps",
            "fav"
          ],
          "92.4%",
          "-",
          "-",
          "-"
        ]
      },
      {
        "label": "Average clients (count)",
        "cls": null,
        "style": null,
        "indent": null,
        "cells": [
          "61,500",
          "61,200",
          [
            "+300 / +0.5%",
            "fav"
          ],
          "61,500",
          "-",
          "-",
          "-"
        ]
      },
      {
        "group": "Ratios"
      },
      {
        "label": "NOI margin %",
        "cells": [
          "23.3%",
          "21.1%",
          [
            "+220 bps",
            "fav"
          ],
          "23.3%",
          "-",
          "-",
          "-"
        ]
      },
      {
        "label": "Revenue per client ($)",
        "cells": [
          "$1,745",
          "$1,694",
          [
            "+$50",
            "fav"
          ],
          "$1,745",
          "-",
          "-",
          "-"
        ]
      }
    ]
  },
  "wpTimeView": {
    "title": "P&amp;L POINT TO POINT VIEW ($K)",
    "groups": [
      {
        "label": "Month (Sep)",
        "cols": [
          {
            "t": "Actual",
            "c": "gk"
          },
          {
            "t": "Plan",
            "c": "gp bs"
          },
          {
            "t": "Fcst",
            "tip": "Published or Working forecast, per the forecast selector"
          },
          {
            "t": "Var $ vs PL",
            "c": "gv bs",
            "tip": "Variance to plan: Actual less Plan"
          },
          {
            "t": "Var % vs PL",
            "c": "gv gz",
            "tip": "Variance to plan, %"
          },
          {
            "t": "Var $ vs FC",
            "tip": "Variance to forecast: Actual less Fcst"
          },
          {
            "t": "Var % vs FC",
            "tip": "Variance to forecast, %"
          },
          {
            "t": "YoY $",
            "tip": "Year over year, dollars: month actual less same period last year"
          },
          {
            "t": "YoY %",
            "c": "ge",
            "tip": "Year over year, percent: month actual vs same period last year"
          }
        ],
        "open": true
      },
      {
        "label": "QTD",
        "cols": [
          {
            "t": "Actual",
            "c": "gk"
          },
          {
            "t": "Plan",
            "c": "gp bs"
          },
          {
            "t": "Fcst",
            "tip": "Published or Working forecast, per the forecast selector"
          },
          {
            "t": "Var $ vs PL",
            "c": "gv bs",
            "tip": "Variance to plan: Actual less Plan"
          },
          {
            "t": "Var % vs PL",
            "c": "gv gz",
            "tip": "Variance to plan, %"
          },
          {
            "t": "Var $ vs FC",
            "tip": "Variance to forecast: Actual less Fcst"
          },
          {
            "t": "Var % vs FC",
            "tip": "Variance to forecast, %"
          },
          {
            "t": "YoY $",
            "tip": "Year over year, dollars: quarter to date actual less same period last year"
          },
          {
            "t": "YoY %",
            "c": "ge",
            "tip": "Year over year, percent: quarter to date actual vs same period last year"
          }
        ]
      },
      {
        "label": "YTD",
        "cols": [
          {
            "t": "Actual",
            "c": "gk"
          },
          {
            "t": "Plan",
            "c": "gp bs"
          },
          {
            "t": "Fcst",
            "tip": "Published or Working forecast, per the forecast selector"
          },
          {
            "t": "Var $ vs PL",
            "c": "gv bs",
            "tip": "Variance to plan: Actual less Plan"
          },
          {
            "t": "Var % vs PL",
            "c": "gv gz",
            "tip": "Variance to plan, %"
          },
          {
            "t": "Var $ vs FC",
            "tip": "Variance to forecast: Actual less Fcst"
          },
          {
            "t": "Var % vs FC",
            "tip": "Variance to forecast, %"
          },
          {
            "t": "YoY $",
            "tip": "Year over year, dollars: year to date actual less same period last year"
          },
          {
            "t": "YoY %",
            "c": "ge",
            "tip": "Year over year, percent: year to date actual vs same period last year"
          }
        ]
      },
      {
        "label": "FY",
        "cols": [
          {
            "t": "Fcst",
            "c": "gk",
            "tip": "Full-year outlook: YTD actual plus rest-of-year forecast"
          },
          {
            "t": "Plan",
            "c": "gp bs"
          },
          {
            "t": "Fcst",
            "tip": "Published or Working forecast, per the forecast selector"
          },
          {
            "t": "Var $ vs PL",
            "c": "gv bs",
            "tip": "Variance to plan: Fcst less Plan"
          },
          {
            "t": "Var % vs PL",
            "c": "gv gz",
            "tip": "Variance to plan, %"
          },
          {
            "t": "Var $ vs FC",
            "tip": "Variance to forecast: Fcst less Fcst"
          },
          {
            "t": "Var % vs FC",
            "tip": "Variance to forecast, %"
          },
          {
            "t": "YoY $",
            "tip": "Year over year, dollars: full year forecast less last year actual"
          },
          {
            "t": "YoY %",
            "c": "ge",
            "tip": "Year over year, percent: full year forecast vs last year actual"
          }
        ],
        "title": "Full year (latest forecast vs plan)"
      }
    ],
    "rows": [
      {
        "id": "iss",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Income Summary Sales",
        "cells": [
          "18,419.6",
          "17,168.0",
          "17,790.4",
          [
            "+1,251.6",
            "fav"
          ],
          [
            "+7.3%",
            "fav"
          ],
          [
            "+629.2",
            "fav"
          ],
          [
            "+3.5%",
            "fav"
          ],
          [
            "+1,602.3",
            "fav"
          ],
          [
            "+9.5%",
            "fav"
          ],
          "54,521.8",
          "51,284.6",
          "52,930.1",
          [
            "+3,237.2",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ],
          [
            "+1,591.7",
            "fav"
          ],
          [
            "+3.0%",
            "fav"
          ],
          [
            "+4,688.5",
            "fav"
          ],
          [
            "+9.4%",
            "fav"
          ],
          "54,521.8",
          "51,284.6",
          "52,930.1",
          [
            "+3,237.2",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ],
          [
            "+1,591.7",
            "fav"
          ],
          [
            "+3.0%",
            "fav"
          ],
          [
            "+4,688.5",
            "fav"
          ],
          [
            "+9.4%",
            "fav"
          ],
          "215,874.0",
          "206,512.4",
          "211,309.7",
          [
            "+9,361.6",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          [
            "+4,564.3",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+17,905.2",
            "fav"
          ],
          [
            "+9.0%",
            "fav"
          ]
        ],
        "btn": true,
        "open": true
      },
      {
        "id": "nnb",
        "parent": "iss",
        "kind": "xk-parent",
        "lvl": 1,
        "label": "Net New Business",
        "cells": [
          "4,828.5",
          "4,113.2",
          "4,470.8",
          [
            "+715.3",
            "fav"
          ],
          [
            "+17.4%",
            "fav"
          ],
          [
            "+357.7",
            "fav"
          ],
          [
            "+8.0%",
            "fav"
          ],
          [
            "+386.5",
            "fav"
          ],
          [
            "+8.7%",
            "fav"
          ],
          "14,292.4",
          "12,339.5",
          "13,511.2",
          [
            "+1,952.9",
            "fav"
          ],
          [
            "+15.8%",
            "fav"
          ],
          [
            "+781.2",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          [
            "+1,070.9",
            "fav"
          ],
          [
            "+8.1%",
            "fav"
          ],
          "14,292.4",
          "12,339.5",
          "13,511.2",
          [
            "+1,952.9",
            "fav"
          ],
          [
            "+15.8%",
            "fav"
          ],
          [
            "+781.2",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          [
            "+1,070.9",
            "fav"
          ],
          [
            "+8.1%",
            "fav"
          ],
          "54,529.9",
          "49,358.0",
          "52,461.1",
          [
            "+5,171.9",
            "fav"
          ],
          [
            "+10.5%",
            "fav"
          ],
          [
            "+2,068.8",
            "fav"
          ],
          [
            "+3.9%",
            "fav"
          ],
          [
            "+4,179.1",
            "fav"
          ],
          [
            "+8.3%",
            "fav"
          ]
        ],
        "btn": true,
        "open": true
      },
      {
        "id": "starts",
        "parent": "nnb",
        "kind": "xk-child",
        "lvl": 2,
        "label": "Starts Dollars",
        "cells": [
          "13,591.3",
          "13,054.8",
          "13,323.1",
          [
            "+536.5",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          [
            "+268.3",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+1,145.1",
            "fav"
          ],
          [
            "+9.2%",
            "fav"
          ],
          "40,230.3",
          "39,164.5",
          "39,804.0",
          [
            "+1,065.8",
            "fav"
          ],
          [
            "+2.7%",
            "fav"
          ],
          [
            "+426.3",
            "fav"
          ],
          [
            "+1.1%",
            "fav"
          ],
          [
            "+3,590.7",
            "fav"
          ],
          [
            "+9.8%",
            "fav"
          ],
          "40,230.3",
          "39,164.5",
          "39,804.0",
          [
            "+1,065.8",
            "fav"
          ],
          [
            "+2.7%",
            "fav"
          ],
          [
            "+426.3",
            "fav"
          ],
          [
            "+1.1%",
            "fav"
          ],
          [
            "+3,590.7",
            "fav"
          ],
          [
            "+9.8%",
            "fav"
          ],
          "160,138.1",
          "156,658.0",
          "158,746.1",
          [
            "+3,480.1",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+1,392.0",
            "fav"
          ],
          [
            "+0.9%",
            "fav"
          ],
          [
            "+13,357.1",
            "fav"
          ],
          [
            "+9.1%",
            "fav"
          ]
        ]
      },
      {
        "id": "losses",
        "parent": "nnb",
        "kind": "xk-child",
        "lvl": 2,
        "label": "Loss Dollars",
        "cells": [
          "8,703.8",
          "8,493.2",
          "8,619.6",
          [
            "(210.6)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(126.3)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+607.2",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "25,763.3",
          "25,479.7",
          "25,649.9",
          [
            "(283.6)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+113.4",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+1,707.9",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "25,763.3",
          "25,479.7",
          "25,649.9",
          [
            "(283.6)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+113.4",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+1,707.9",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "103,339.6",
          "101,918.9",
          "102,771.3",
          [
            "(1,420.7)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+568.3",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+7,566.1",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "ret",
        "parent": "iss",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Retention %",
        "cells": [
          "91.4%",
          "90.9%",
          "91.2%",
          [
            "+49 bps",
            "fav"
          ],
          "-",
          [
            "+34 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+91 bps",
            "fav"
          ],
          "91.3%",
          "90.9%",
          "91.1%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "91.3%",
          "90.9%",
          "91.1%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "91.1%",
          "90.9%",
          "91.0%",
          [
            "+12 bps",
            "fav"
          ],
          "-",
          [
            "+8 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+88 bps",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "rev",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Revenue",
        "cells": [
          "107,300.0",
          "103,723.3",
          "105,511.7",
          [
            "+3,576.7",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          [
            "+1,788.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+5,978.0",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "317,608.0",
          "311,170.0",
          "315,032.8",
          [
            "+6,438.0",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+2,575.2",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+17,411.4",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "317,608.0",
          "311,170.0",
          "315,032.8",
          [
            "+6,438.0",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+2,575.2",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+17,411.4",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "1,267,213.0",
          "1,244,680.0",
          "1,258,199.8",
          [
            "+22,533.0",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+9,013.2",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+75,102.9",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ]
        ],
        "btn": true,
        "open": true
      },
      {
        "id": "proc",
        "parent": "rev",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Proc Revenue",
        "cells": [
          "98,179.5",
          "94,906.8",
          "96,543.2",
          [
            "+3,272.7",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          [
            "+1,636.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+5,469.9",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "290,611.3",
          "284,720.5",
          "288,255.0",
          [
            "+5,890.8",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+2,356.3",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+15,931.4",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "290,611.3",
          "284,720.5",
          "288,255.0",
          [
            "+5,890.8",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+2,356.3",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+15,931.4",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "1,159,499.9",
          "1,138,882.2",
          "1,151,252.8",
          [
            "+20,617.7",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+8,247.1",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+68,719.2",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ]
        ]
      },
      {
        "id": "nproc",
        "parent": "rev",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Non Processing Revenue (total Rev minus Processing)",
        "cells": [
          "9,120.5",
          "8,816.5",
          "8,968.5",
          [
            "+304.0",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          [
            "+152.0",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+508.1",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "26,996.7",
          "26,449.5",
          "26,777.8",
          [
            "+547.2",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+218.9",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+1,480.0",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "26,996.7",
          "26,449.5",
          "26,777.8",
          [
            "+547.2",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+218.9",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+1,480.0",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "107,713.1",
          "105,797.8",
          "106,947.0",
          [
            "+1,915.3",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+766.1",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+6,383.7",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ]
        ]
      },
      {
        "id": "bexp",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 1,
        "label": "Base Expense",
        "cells": [
          "51,557.6",
          "50,310.3",
          "51,058.7",
          [
            "(1,247.4)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(748.4)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+3,597.1",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "152,610.7",
          "150,930.9",
          "151,938.8",
          [
            "(1,679.8)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+671.9",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+10,117.0",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "152,610.7",
          "150,930.9",
          "151,938.8",
          [
            "(1,679.8)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+671.9",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+10,117.0",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "612,139.0",
          "603,723.5",
          "608,772.8",
          [
            "(8,415.6)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+3,366.2",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+44,818.4",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ],
        "btn": true,
        "open": true
      },
      {
        "id": "bemp",
        "parent": "bexp",
        "kind": "xk-child",
        "lvl": 2,
        "label": "Employee Related Field Op Exp",
        "cells": [
          "36,090.3",
          "35,217.2",
          "35,741.1",
          [
            "(873.2)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(523.9)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+2,518.0",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "106,827.5",
          "105,651.6",
          "106,357.2",
          [
            "(1,175.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+470.3",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+7,081.9",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "106,827.5",
          "105,651.6",
          "106,357.2",
          [
            "(1,175.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+470.3",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+7,081.9",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "428,497.3",
          "422,606.4",
          "426,141.0",
          [
            "(5,890.9)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+2,356.3",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+31,372.9",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "bnon",
        "parent": "bexp",
        "kind": "xk-child",
        "lvl": 2,
        "label": "Non Employee Related Field Op Exp",
        "cells": [
          "15,467.3",
          "15,093.1",
          "15,317.6",
          [
            "(374.2)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(224.5)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+1,079.1",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "45,783.2",
          "45,279.3",
          "45,581.6",
          [
            "(503.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+201.6",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+3,035.1",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "45,783.2",
          "45,279.3",
          "45,581.6",
          [
            "(503.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+201.6",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+3,035.1",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "183,641.7",
          "181,117.1",
          "182,631.8",
          [
            "(2,524.7)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+1,009.9",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+13,445.5",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "iexp",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 1,
        "label": "Implementation Expense",
        "cells": [
          "3,880.7",
          "3,786.8",
          "3,843.1",
          [
            "(93.9)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(56.3)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+270.7",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "11,486.8",
          "11,360.4",
          "11,436.2",
          [
            "(126.4)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+50.6",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+761.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "11,486.8",
          "11,360.4",
          "11,436.2",
          [
            "(126.4)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+50.6",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+761.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "46,075.0",
          "45,441.6",
          "45,821.6",
          [
            "(633.4)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+253.4",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+3,373.4",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ],
        "btn": true,
        "open": true
      },
      {
        "id": "iemp",
        "parent": "iexp",
        "kind": "xk-child",
        "lvl": 2,
        "label": "Employee Related Field Op Exp",
        "cells": [
          "2,716.5",
          "2,650.8",
          "2,690.2",
          [
            "(65.7)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(39.4)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+189.5",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "8,040.8",
          "7,952.3",
          "8,005.3",
          [
            "(88.5)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+35.4",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+533.1",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "8,040.8",
          "7,952.3",
          "8,005.3",
          [
            "(88.5)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+35.4",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+533.1",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "32,252.5",
          "31,809.1",
          "32,075.1",
          [
            "(443.4)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+177.4",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+2,361.4",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "inon",
        "parent": "iexp",
        "kind": "xk-child",
        "lvl": 2,
        "label": "Non Employee Related Field Op Exp",
        "cells": [
          "1,164.2",
          "1,136.0",
          "1,152.9",
          [
            "(28.2)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(16.9)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+81.2",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "3,446.0",
          "3,408.1",
          "3,430.9",
          [
            "(37.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+15.2",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+228.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "3,446.0",
          "3,408.1",
          "3,430.9",
          [
            "(37.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+15.2",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+228.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "13,822.5",
          "13,632.5",
          "13,746.5",
          [
            "(190.0)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+76.0",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+1,012.0",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "fexp",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Field Operating Expense",
        "cells": [
          "55,438.3",
          "54,097.1",
          "54,901.8",
          [
            "(1,341.3)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(804.7)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+3,867.8",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "164,097.5",
          "162,291.3",
          "163,375.0",
          [
            "(1,806.2)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+722.5",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+10,878.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "164,097.5",
          "162,291.3",
          "163,375.0",
          [
            "(1,806.2)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+722.5",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+10,878.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "658,214.0",
          "649,165.0",
          "654,594.4",
          [
            "(9,049.0)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+3,619.6",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+48,191.8",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ],
        "btn": true,
        "open": true
      },
      {
        "id": "femp",
        "parent": "fexp",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Employee Related Field Op Exp",
        "cells": [
          "38,806.8",
          "37,868.0",
          "38,431.3",
          [
            "(938.9)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(563.3)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+2,707.5",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "114,868.2",
          "113,603.9",
          "114,362.5",
          [
            "(1,264.3)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+505.7",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+7,615.0",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "114,868.2",
          "113,603.9",
          "114,362.5",
          [
            "(1,264.3)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+505.7",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+7,615.0",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "460,749.8",
          "454,415.5",
          "458,216.1",
          [
            "(6,334.3)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+2,533.7",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+33,734.3",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "fnon",
        "parent": "fexp",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Non Employee Related Field Op Exp",
        "cells": [
          "16,631.5",
          "16,229.1",
          "16,470.5",
          [
            "(402.4)",
            "unf"
          ],
          [
            "−2.5%",
            "unf"
          ],
          [
            "(241.4)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+1,160.3",
            "unf"
          ],
          [
            "+7.5%",
            "unf"
          ],
          "49,229.3",
          "48,687.4",
          "49,012.5",
          [
            "(541.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+216.8",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+3,263.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "49,229.3",
          "48,687.4",
          "49,012.5",
          [
            "(541.9)",
            "unf"
          ],
          [
            "−1.1%",
            "unf"
          ],
          [
            "+216.8",
            "unf"
          ],
          [
            "+0.4%",
            "unf"
          ],
          [
            "+3,263.5",
            "unf"
          ],
          [
            "+7.1%",
            "unf"
          ],
          "197,464.2",
          "194,749.5",
          "196,378.3",
          [
            "(2,714.7)",
            "unf"
          ],
          [
            "−1.4%",
            "unf"
          ],
          [
            "+1,085.9",
            "unf"
          ],
          [
            "+0.6%",
            "unf"
          ],
          [
            "+14,457.5",
            "unf"
          ],
          [
            "+7.9%",
            "unf"
          ]
        ]
      },
      {
        "id": "fnoi",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Field Operating NOI",
        "cells": [
          "51,861.7",
          "49,626.3",
          "50,967.5",
          [
            "+2,235.4",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          [
            "+1,341.2",
            "fav"
          ],
          [
            "+2.7%",
            "fav"
          ],
          [
            "+2,233.3",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "153,510.5",
          "148,878.8",
          "151,657.8",
          [
            "+4,631.8",
            "fav"
          ],
          [
            "+3.1%",
            "fav"
          ],
          [
            "+1,852.7",
            "fav"
          ],
          [
            "+1.2%",
            "fav"
          ],
          [
            "+7,031.0",
            "fav"
          ],
          [
            "+4.8%",
            "fav"
          ],
          "153,510.5",
          "148,878.8",
          "151,657.8",
          [
            "+4,631.8",
            "fav"
          ],
          [
            "+3.1%",
            "fav"
          ],
          [
            "+1,852.7",
            "fav"
          ],
          [
            "+1.2%",
            "fav"
          ],
          [
            "+7,031.0",
            "fav"
          ],
          [
            "+4.8%",
            "fav"
          ],
          "608,999.0",
          "595,515.0",
          "603,605.4",
          [
            "+13,484.0",
            "fav"
          ],
          [
            "+2.3%",
            "fav"
          ],
          [
            "+5,393.6",
            "fav"
          ],
          [
            "+0.9%",
            "fav"
          ],
          [
            "+29,000.0",
            "fav"
          ],
          [
            "+5.0%",
            "fav"
          ]
        ]
      },
      {
        "id": "fnoim",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Field Operating NOI Margin %",
        "cells": [
          "48.3%",
          "47.8%",
          "48.1%",
          [
            "+49 bps",
            "fav"
          ],
          "-",
          [
            "+34 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+91 bps",
            "fav"
          ],
          "48.2%",
          "47.8%",
          "48.0%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "48.2%",
          "47.8%",
          "48.0%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "48.0%",
          "47.8%",
          "47.9%",
          [
            "+12 bps",
            "fav"
          ],
          "-",
          [
            "+8 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+88 bps",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "sh",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 0,
        "label": "Allocations",
        "cells": [
          "19,671.7",
          "20,744.7",
          "20,100.9",
          [
            "+1,073.0",
            "fav"
          ],
          [
            "+5.2%",
            "fav"
          ],
          [
            "+643.8",
            "fav"
          ],
          [
            "+3.1%",
            "fav"
          ],
          [
            "+628.4",
            "unf"
          ],
          [
            "+3.3%",
            "unf"
          ],
          "58,228.1",
          "62,234.0",
          "59,830.5",
          [
            "+4,005.9",
            "fav"
          ],
          [
            "+6.4%",
            "fav"
          ],
          [
            "(1,602.4)",
            "fav"
          ],
          [
            "−2.7%",
            "fav"
          ],
          [
            "+1,805.5",
            "unf"
          ],
          [
            "+3.2%",
            "unf"
          ],
          "58,228.1",
          "62,234.0",
          "59,830.5",
          [
            "+4,005.9",
            "fav"
          ],
          [
            "+6.4%",
            "fav"
          ],
          [
            "(1,602.4)",
            "fav"
          ],
          [
            "−2.7%",
            "fav"
          ],
          [
            "+1,805.5",
            "unf"
          ],
          [
            "+3.2%",
            "unf"
          ],
          "240,101.6",
          "248,936.0",
          "243,635.4",
          [
            "+8,834.4",
            "fav"
          ],
          [
            "+3.5%",
            "fav"
          ],
          [
            "(3,533.8)",
            "fav"
          ],
          [
            "−1.5%",
            "fav"
          ],
          [
            "+6,312.3",
            "unf"
          ],
          [
            "+2.7%",
            "unf"
          ]
        ]
      },
      {
        "id": "nde",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 0,
        "label": "NDE",
        "cells": [
          "7,153.3",
          "6,974.5",
          "7,081.8",
          [
            "(178.8)",
            "unf"
          ],
          [
            "−2.6%",
            "unf"
          ],
          [
            "(107.3)",
            "unf"
          ],
          [
            "−1.5%",
            "unf"
          ],
          [
            "+554.3",
            "unf"
          ],
          [
            "+8.4%",
            "unf"
          ],
          "21,173.9",
          "20,923.5",
          "21,073.7",
          [
            "(250.4)",
            "unf"
          ],
          [
            "−1.2%",
            "unf"
          ],
          [
            "+100.2",
            "unf"
          ],
          [
            "+0.5%",
            "unf"
          ],
          [
            "+1,730.5",
            "unf"
          ],
          [
            "+8.9%",
            "unf"
          ],
          "21,173.9",
          "20,923.5",
          "21,073.7",
          [
            "(250.4)",
            "unf"
          ],
          [
            "−1.2%",
            "unf"
          ],
          [
            "+100.2",
            "unf"
          ],
          [
            "+0.5%",
            "unf"
          ],
          [
            "+1,730.5",
            "unf"
          ],
          [
            "+8.9%",
            "unf"
          ],
          "84,749.1",
          "83,694.0",
          "84,327.1",
          [
            "(1,055.1)",
            "unf"
          ],
          [
            "−1.3%",
            "unf"
          ],
          [
            "+422.0",
            "unf"
          ],
          [
            "+0.5%",
            "unf"
          ],
          [
            "+6,854.7",
            "unf"
          ],
          [
            "+8.8%",
            "unf"
          ]
        ]
      },
      {
        "id": "ndep",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 0,
        "label": "NDE%",
        "cells": [
          "6.7%",
          "6.2%",
          "6.5%",
          [
            "+49 bps",
            "fav"
          ],
          "-",
          [
            "+34 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+91 bps",
            "fav"
          ],
          "6.6%",
          "6.2%",
          "6.4%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "6.6%",
          "6.2%",
          "6.4%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "6.4%",
          "6.2%",
          "6.3%",
          [
            "+12 bps",
            "fav"
          ],
          "-",
          [
            "+8 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+88 bps",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "tot",
        "parent": "",
        "kind": "xk-tbold",
        "lvl": 0,
        "label": "Total Expenses",
        "cells": [
          "82,263.3",
          "81,816.3",
          "82,084.5",
          [
            "(447.1)",
            "unf"
          ],
          [
            "−0.5%",
            "unf"
          ],
          [
            "(268.2)",
            "unf"
          ],
          [
            "−0.3%",
            "unf"
          ],
          [
            "+4,288.6",
            "unf"
          ],
          [
            "+5.5%",
            "unf"
          ],
          "243,499.5",
          "245,448.8",
          "244,279.2",
          [
            "+1,949.3",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "(779.7)",
            "fav"
          ],
          [
            "−0.3%",
            "fav"
          ],
          [
            "+13,348.7",
            "unf"
          ],
          [
            "+5.8%",
            "unf"
          ],
          "243,499.5",
          "245,448.8",
          "244,279.2",
          [
            "+1,949.3",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "(779.7)",
            "fav"
          ],
          [
            "−0.3%",
            "fav"
          ],
          [
            "+13,348.7",
            "unf"
          ],
          [
            "+5.8%",
            "unf"
          ],
          "983,064.7",
          "981,795.0",
          "982,556.8",
          [
            "(1,269.7)",
            "unf"
          ],
          [
            "−0.1%",
            "unf"
          ],
          [
            "+507.9",
            "unf"
          ],
          [
            "+0.1%",
            "unf"
          ],
          [
            "+49,480.0",
            "unf"
          ],
          [
            "+5.3%",
            "unf"
          ]
        ]
      },
      {
        "id": "noi",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "NOI",
        "cells": [
          "25,036.7",
          "21,907.1",
          "23,784.9",
          [
            "+3,129.6",
            "fav"
          ],
          [
            "+14.3%",
            "fav"
          ],
          [
            "+1,877.8",
            "fav"
          ],
          [
            "+8.6%",
            "fav"
          ],
          [
            "+1,192.2",
            "fav"
          ],
          [
            "+5.0%",
            "fav"
          ],
          "74,108.5",
          "65,721.3",
          "70,753.6",
          [
            "+8,387.3",
            "fav"
          ],
          [
            "+12.8%",
            "fav"
          ],
          [
            "+3,354.9",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ],
          [
            "+3,730.1",
            "fav"
          ],
          [
            "+5.3%",
            "fav"
          ],
          "74,108.5",
          "65,721.3",
          "70,753.6",
          [
            "+8,387.3",
            "fav"
          ],
          [
            "+12.8%",
            "fav"
          ],
          [
            "+3,354.9",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ],
          [
            "+3,730.1",
            "fav"
          ],
          [
            "+5.3%",
            "fav"
          ],
          "284,148.3",
          "262,885.0",
          "275,643.0",
          [
            "+21,263.3",
            "fav"
          ],
          [
            "+8.1%",
            "fav"
          ],
          [
            "+8,505.3",
            "fav"
          ],
          [
            "+3.1%",
            "fav"
          ],
          [
            "+13,014.4",
            "fav"
          ],
          [
            "+4.8%",
            "fav"
          ]
        ]
      },
      {
        "id": "noim",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "NOI Margin %",
        "cells": [
          "23.3%",
          "21.1%",
          "22.5%",
          [
            "+221 bps",
            "fav"
          ],
          "-",
          [
            "+137 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+69 bps",
            "fav"
          ],
          "23.1%",
          "21.1%",
          "22.3%",
          [
            "+198 bps",
            "fav"
          ],
          "-",
          [
            "+80 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+68 bps",
            "fav"
          ],
          "23.1%",
          "21.1%",
          "22.3%",
          [
            "+198 bps",
            "fav"
          ],
          "-",
          [
            "+80 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+68 bps",
            "fav"
          ],
          "22.1%",
          "21.1%",
          "21.7%",
          [
            "+100 bps",
            "fav"
          ],
          "-",
          [
            "+40 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+67 bps",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "hdr2",
        "parent": "",
        "kind": "xk-total",
        "lvl": 0,
        "label": "Staffing Related <span class=\"wp-varlbl\"><span>· Variance: Higher / (Lower)</span></span>",
        "cells": [
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          ""
        ]
      },
      {
        "id": "hc",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Headcount (Ending)",
        "cells": [
          "10,420",
          "10,084",
          "10,196",
          [
            "+336",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+224",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+410",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "10,420",
          "10,220",
          "10,340",
          [
            "+200",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+80",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+449",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "10,420",
          "10,220",
          "10,340",
          [
            "+200",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+80",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+449",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "10,420",
          "10,284",
          "10,366",
          [
            "+136",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+54",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+468",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "btn": true,
        "open": true,
        "nu": true
      },
      {
        "id": "hcb",
        "parent": "hc",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Headcount (Ending) Base",
        "cells": [
          "9,691",
          "9,378",
          "9,482",
          [
            "+312",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+208",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+381",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "9,691",
          "9,505",
          "9,616",
          [
            "+186",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+74",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+418",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "9,691",
          "9,505",
          "9,616",
          [
            "+186",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+74",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+418",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "9,691",
          "9,564",
          "9,640",
          [
            "+126",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+50",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+435",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "hci",
        "parent": "hc",
        "kind": "xk-child",
        "lvl": 1,
        "label": "Headcount (Ending) Implementation",
        "cells": [
          "729",
          "706",
          "714",
          [
            "+24",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+16",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+29",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "729",
          "715",
          "724",
          [
            "+14",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+6",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+31",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "729",
          "715",
          "724",
          [
            "+14",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+6",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+31",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "729",
          "720",
          "726",
          [
            "+10",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+4",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+33",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "fte",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "FTE's (Average)",
        "cells": [
          "9,979",
          "9,657",
          "9,764",
          [
            "+322",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+215",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+393",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "9,979",
          "9,788",
          "9,903",
          [
            "+191",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+76",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+430",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "9,979",
          "9,788",
          "9,903",
          [
            "+191",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+76",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+430",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "9,979",
          "9,849",
          "9,927",
          [
            "+130",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+52",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+448",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "btn": true,
        "open": true,
        "nu": true
      },
      {
        "id": "fteb",
        "parent": "fte",
        "kind": "xk-child",
        "lvl": 1,
        "label": "FTE's (Average) Base",
        "cells": [
          "9,280",
          "8,981",
          "9,081",
          [
            "+299",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+200",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+365",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "9,280",
          "9,103",
          "9,210",
          [
            "+178",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+71",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+400",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "9,280",
          "9,103",
          "9,210",
          [
            "+178",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+71",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+400",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "9,280",
          "9,160",
          "9,232",
          [
            "+121",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+48",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+417",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "ftei",
        "parent": "fte",
        "kind": "xk-child",
        "lvl": 1,
        "label": "FTE's (Average) Implementation",
        "cells": [
          "699",
          "676",
          "683",
          [
            "+23",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+15",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+28",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "699",
          "685",
          "693",
          [
            "+13",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+5",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+30",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "699",
          "685",
          "693",
          [
            "+13",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+5",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+30",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "699",
          "689",
          "695",
          [
            "+9",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+4",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+31",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "offfte",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "FTE's Offshore (Average)",
        "cells": [
          "2,595",
          "2,463",
          "2,519",
          [
            "+158",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+73",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "2,585",
          "2,496",
          "2,545",
          [
            "+69",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+12",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "2,585",
          "2,496",
          "2,545",
          [
            "+69",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+12",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "2,565",
          "2,511",
          "2,541",
          [
            "+16",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+4",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "btn": true,
        "open": true,
        "nu": true
      },
      {
        "id": "fftb",
        "parent": "offfte",
        "kind": "xk-child",
        "lvl": 1,
        "label": "FTE's Offshore (Average) Base",
        "cells": [
          "2,413",
          "2,291",
          "2,343",
          [
            "+147",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+68",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "2,404",
          "2,321",
          "2,367",
          [
            "+64",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+11",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "2,404",
          "2,321",
          "2,367",
          [
            "+64",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+11",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "2,385",
          "2,335",
          "2,363",
          [
            "+15",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+4",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "ffti",
        "parent": "offfte",
        "kind": "xk-child",
        "lvl": 1,
        "label": "FTE's Offshore (Average) Implementation",
        "cells": [
          "182",
          "172",
          "176",
          [
            "+11",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+5",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "181",
          "175",
          "178",
          [
            "+5",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+1",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "181",
          "175",
          "178",
          [
            "+5",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+1",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "180",
          "176",
          "178",
          [
            "+1",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+0",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "off",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 0,
        "label": "% Offshore",
        "cells": [
          "26.0%",
          "25.5%",
          "25.8%",
          [
            "+49 bps",
            "fav"
          ],
          "-",
          [
            "+34 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+91 bps",
            "fav"
          ],
          "25.9%",
          "25.5%",
          "25.7%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "25.9%",
          "25.5%",
          "25.7%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "25.7%",
          "25.5%",
          "25.6%",
          [
            "+12 bps",
            "fav"
          ],
          "-",
          [
            "+8 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+88 bps",
            "fav"
          ]
        ],
        "btn": true,
        "open": true,
        "nu": true
      },
      {
        "id": "offb",
        "parent": "off",
        "kind": "xk-child",
        "lvl": 1,
        "label": "% Offshore Base",
        "cells": [
          "26.0%",
          "25.5%",
          "25.8%",
          [
            "+49 bps",
            "fav"
          ],
          "-",
          [
            "+34 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+91 bps",
            "fav"
          ],
          "25.9%",
          "25.5%",
          "25.7%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "25.9%",
          "25.5%",
          "25.7%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "25.7%",
          "25.5%",
          "25.6%",
          [
            "+12 bps",
            "fav"
          ],
          "-",
          [
            "+8 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+88 bps",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "offi",
        "parent": "off",
        "kind": "xk-child",
        "lvl": 1,
        "label": "% Offshore Implementation",
        "cells": [
          "26.0%",
          "25.5%",
          "25.8%",
          [
            "+49 bps",
            "fav"
          ],
          "-",
          [
            "+34 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+91 bps",
            "fav"
          ],
          "25.9%",
          "25.5%",
          "25.7%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "25.9%",
          "25.5%",
          "25.7%",
          [
            "+36 bps",
            "fav"
          ],
          "-",
          [
            "+16 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+94 bps",
            "fav"
          ],
          "25.7%",
          "25.5%",
          "25.6%",
          [
            "+12 bps",
            "fav"
          ],
          "-",
          [
            "+8 bps",
            "fav"
          ],
          "-",
          "-",
          [
            "+88 bps",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "cli",
        "parent": "",
        "kind": "xk-bold",
        "lvl": 0,
        "label": "Clients (000's) Avg",
        "cells": [
          "780.0",
          "754.9",
          "763.2",
          [
            "+25.2",
            "fav"
          ],
          [
            "+3.3%",
            "fav"
          ],
          [
            "+16.8",
            "fav"
          ],
          [
            "+2.2%",
            "fav"
          ],
          [
            "+30.7",
            "fav"
          ],
          [
            "+4.1%",
            "fav"
          ],
          "780.0",
          "765.1",
          "774.0",
          [
            "+15.0",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+6.0",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+33.6",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "780.0",
          "765.1",
          "774.0",
          [
            "+15.0",
            "fav"
          ],
          [
            "+2.0%",
            "fav"
          ],
          [
            "+6.0",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+33.6",
            "fav"
          ],
          [
            "+4.5%",
            "fav"
          ],
          "780.0",
          "769.8",
          "775.9",
          [
            "+10.2",
            "fav"
          ],
          [
            "+1.3%",
            "fav"
          ],
          [
            "+4.1",
            "fav"
          ],
          [
            "+0.5%",
            "fav"
          ],
          [
            "+35.0",
            "fav"
          ],
          [
            "+4.7%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "rpc",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 0,
        "label": "Revenue per Client",
        "cells": [
          "137.6",
          "133.0",
          "135.3",
          [
            "+4.6",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          [
            "+2.3",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+7.7",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "137.6",
          "134.8",
          "136.5",
          [
            "+2.8",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+1.1",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+7.5",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "137.6",
          "134.8",
          "136.5",
          [
            "+2.8",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+1.1",
            "fav"
          ],
          [
            "+0.8%",
            "fav"
          ],
          [
            "+7.5",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "137.6",
          "135.1",
          "136.6",
          [
            "+2.4",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+1.0",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+8.2",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ]
        ],
        "nu": true
      },
      {
        "id": "rpf",
        "parent": "",
        "kind": "xk-ital",
        "lvl": 0,
        "label": "Revenue per FTE",
        "cells": [
          "10.8",
          "10.5",
          "10.7",
          [
            "+0.4",
            "fav"
          ],
          [
            "+3.4%",
            "fav"
          ],
          [
            "+0.2",
            "fav"
          ],
          [
            "+1.7%",
            "fav"
          ],
          [
            "+0.6",
            "fav"
          ],
          [
            "+5.9%",
            "fav"
          ],
          "10.8",
          "10.6",
          "10.7",
          [
            "+0.2",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+0.1",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+0.6",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "10.8",
          "10.6",
          "10.7",
          [
            "+0.2",
            "fav"
          ],
          [
            "+2.1%",
            "fav"
          ],
          [
            "+0.1",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+0.6",
            "fav"
          ],
          [
            "+5.8%",
            "fav"
          ],
          "10.8",
          "10.6",
          "10.7",
          [
            "+0.2",
            "fav"
          ],
          [
            "+1.8%",
            "fav"
          ],
          [
            "+0.1",
            "fav"
          ],
          [
            "+0.7%",
            "fav"
          ],
          [
            "+0.6",
            "fav"
          ],
          [
            "+6.3%",
            "fav"
          ]
        ],
        "nu": true
      }
    ]
  },
  "charts": {
    "bridge": {
      "title": "Field NOI <span class=\"t-sub\">· Plan to Actual</span>",
      "sub": "$M · September close · axis starts at $48M",
      "axis": {
        "min": 48,
        "max": 56,
        "step": 2
      },
      "aria": "Waterfall: Field NOI plan 49.6 million, revenue plus 3.6, field expense minus 1.3, actual 51.9 million",
      "steps": [
        {
          "label": "Plan",
          "type": "total",
          "v": 49.6,
          "text": "49.6",
          "tip": "<b>Plan Field NOI</b><br>$49.6M ($49,626.3K)"
        },
        {
          "label": "Revenue",
          "type": "delta",
          "v": 3.6,
          "text": "▲ +3.6",
          "pct": "+3.4%",
          "tip": "<b>Revenue vs plan</b><br>+$3.6M / +3.4% favorable (+$3,576.7K)"
        },
        {
          "label": "Field expense",
          "type": "delta",
          "v": -1.3,
          "text": "▼ (1.3)",
          "pct": "−2.5%",
          "tip": "<b>Field expense vs plan</b><br>($1.3M) / −2.5% unfavorable, $1,341.3K"
        },
        {
          "label": "Actual",
          "type": "total",
          "v": 51.9,
          "text": "51.9",
          "tip": "<b>Actual Field NOI</b><br>$51.9M ($51,861.7K) · +$2.2M / +4.5% favorable vs plan"
        }
      ]
    },
    "mix": {
      "title": "Revenue Mix <span class=\"t-sub\">· By Category</span>",
      "sub": "$M · September actual vs plan",
      "axis": {
        "min": 0,
        "max": 100,
        "step": 25
      },
      "aria": "Revenue by category, actual vs plan: recurring service 87.6 vs 84.6, implementation and setup 11.4 vs 10.6, other 8.2 vs 8.5 million",
      "cats": [
        {
          "label": [
            "Recurring service",
            "revenue"
          ],
          "act": 87.6,
          "plan": 84.6,
          "tipA": "<b>Recurring service revenue · Actual</b><br>$87.6M ($87,628.3K) · 81.7% of revenue",
          "tipP": "<b>Recurring service revenue · Plan</b><br>$84.6M ($84,588.2K)"
        },
        {
          "label": [
            "Implementation",
            "and setup"
          ],
          "act": 11.4,
          "plan": 10.6,
          "tipA": "<b>Implementation and setup · Actual</b><br>$11.4M ($11,445.3K) · 10.7% of revenue",
          "tipP": "<b>Implementation and setup · Plan</b><br>$10.6M ($10,640.6K)"
        },
        {
          "label": [
            "Other",
            "interest, pass-through"
          ],
          "act": 8.2,
          "plan": 8.5,
          "tipA": "<b>Other · Actual</b><br>$8.2M ($8,226.3K) · 7.7% of revenue",
          "tipP": "<b>Other · Plan</b><br>$8.5M ($8,494.6K)"
        }
      ]
    },
    "trend": {
      "title": "Monthly Revenue Trend <span class=\"t-sub\">· YoY Growth</span>",
      "sub": "% YoY · July–June fiscal year · actual through September close, forecast Oct–Jun",
      "axis": {
        "min": 2,
        "max": 8,
        "step": 2
      },
      "aria": "Year-over-year revenue growth, July to June: actual rises from 4.8 percent in July to 5.9 percent in September; forecast and plan continue through June",
      "months": [
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun"
      ],
      "actual": [
        4.8,
        5.3,
        5.9
      ],
      "forecast": [
        5.9,
        5.8,
        5.7,
        5.6,
        5.5,
        5.4,
        5.3,
        5.2,
        5.1
      ],
      "plan": [
        3.6,
        3.7,
        3.7,
        3.7,
        3.8,
        3.8,
        3.8,
        3.9,
        3.9,
        4,
        4,
        4
      ]
    }
  }
};
