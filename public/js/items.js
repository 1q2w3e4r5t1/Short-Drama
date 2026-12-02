// ============================================================
// Question wording and response options for every survey page.
// Variable names (the first value in each pair) become column names
// in the data file. Wording follows the variable list (revised after
// instructor feedback, Nov 2026).
// ============================================================
(function () {
  const { radio, checkboxes, number, scale, slider, textarea } = window.SDS;
  const C = window.STUDY_CONFIG;

  const PNA = ["pna", "Prefer not to answer"];

  // ---------- Shared response options ----------
  const FREQ_2WK = [
    ["0", "Not at all"],
    ["1", "Several days"],
    ["2", "More than half the days"],
    ["3", "Nearly every day"],
  ];
  const AGREE5 = [
    ["1", "Strongly disagree"],
    ["2", "Disagree"],
    ["3", "Neither agree nor disagree"],
    ["4", "Agree"],
    ["5", "Strongly agree"],
  ];
  const OFTEN5 = [
    ["1", "Never"],
    ["2", "Rarely"],
    ["3", "Sometimes"],
    ["4", "Often"],
    ["5", "Very often"],
  ];
  const BSMAS5 = [
    ["1", "Very rarely"],
    ["2", "Rarely"],
    ["3", "Sometimes"],
    ["4", "Often"],
    ["5", "Very often"],
  ];
  const UCLA3 = [
    ["1", "Hardly ever"],
    ["2", "Some of the time"],
    ["3", "Often"],
  ];
  const DIFFICULT4 = [
    ["0", "Not difficult at all"],
    ["1", "Somewhat difficult"],
    ["2", "Very difficult"],
    ["3", "Extremely difficult"],
  ];
  const YES_NO_PNA = [
    ["1", "Yes"],
    ["0", "No"],
    PNA,
  ];

  const ITEMS = {};

  // ============ Short drama definition (shown on the screening page) ============
  ITEMS.dramaDefinition = () => {
    const imgs = (C.EXAMPLE_IMAGES || [])
      .map((src) => `<img class="example-img" src="${src}" alt="Example of a short drama screen">`)
      .join("");
    return `<div class="definition">
      <p><b>Short dramas</b> (also called micro-dramas or vertical dramas) are scripted series with very short episodes, usually 1 to 3 minutes long. They are filmed for phone screens held upright. People watch them in apps such as ReelShort, DramaBox, or ShortMax, or on TikTok, YouTube, and Facebook.</p>
      <p>Short dramas are <b>not</b> the same as regular short videos, such as cooking, comedy, or dance clips.</p>
      ${imgs ? `<div class="example-row">${imgs}</div>` : ""}
    </div>`;
  };

  // ============ Part 1: Screening ============
  // Age and U.S. residence check eligibility. Short drama days decide the
  // viewer / nonviewer group (quota). The two other media questions are
  // asked alongside so the screening rule is not obvious.
  ITEMS.screening = () =>
    number("age", "What is your age in years?", {
      min: 0,
      max: 120,
      unit: "years",
      required: true,
      placeholder: "e.g., 34",
    }) +
    radio(
      "us_resident",
      "Do you currently live in the United States?",
      [
        ["1", "Yes"],
        ["0", "No"],
      ],
      { required: true }
    ) +
    `<p class="stem">The next questions are about the kinds of videos you watch.</p>` +
    ITEMS.dramaDefinition() +
    number("sd_days30", "In the <b>past 30 days</b>, on how many days did you watch <b>short dramas</b>?", {
      min: 0,
      max: 30,
      unit: "days (0 to 30)",
      required: true,
      placeholder: "0 to 30",
    }) +
    number(
      "sfv_days30",
      "In the <b>past 30 days</b>, on how many days did you watch <b>short videos other than short dramas</b> (for example, on TikTok, Instagram Reels, or YouTube Shorts)?",
      { min: 0, max: 30, unit: "days (0 to 30)", placeholder: "0 to 30" }
    ) +
    number(
      "stream_days30",
      "In the <b>past 30 days</b>, on how many days did you watch <b>TV series or movies</b> (on TV or on streaming services such as Netflix)?",
      { min: 0, max: 30, unit: "days (0 to 30)", placeholder: "0 to 30" }
    );

  // ============ Part 1: Background ============
  ITEMS.aboutYou = () =>
    radio("gender", "What is your gender?", [
      ["woman", "Woman"],
      ["man", "Man"],
      ["nonbinary", "Non-binary"],
      ["other", "I use a different term:", { specify: true }],
      PNA,
    ]) +
    radio("hispanic", "Are you of Hispanic, Latino, or Spanish origin?", [
      ["1", "Yes"],
      ["0", "No"],
      PNA,
    ]) +
    checkboxes(
      "race",
      "What is your race?",
      [
        ["aian", "American Indian or Alaska Native"],
        ["asian", "Asian"],
        ["black", "Black or African American"],
        ["mena", "Middle Eastern or North African"],
        ["nhpi", "Native Hawaiian or Other Pacific Islander"],
        ["white", "White"],
        ["other", "Another race:", { specify: true }],
        PNA,
      ],
      { exclusive: ["pna"] }
    ) +
    radio("sexual_orientation", "Which of the following best describes your sexual orientation?", [
      ["straight", "Straight or heterosexual"],
      ["gay_lesbian", "Gay or lesbian"],
      ["bisexual", "Bisexual"],
      ["other", "I use a different term:", { specify: true }],
      ["unsure", "I am not sure"],
      PNA,
    ]);

  ITEMS.household = () =>
    radio("education", "What is the highest level of school you have completed?", [
      ["1", "Less than high school"],
      ["2", "High school diploma or GED"],
      ["3", "Some college, no degree"],
      ["4", "Associate degree (for example, AA or AS)"],
      ["5", "Bachelor's degree (for example, BA or BS)"],
      ["6", "Master's degree"],
      ["7", "Professional or doctoral degree (for example, MD, JD, or PhD)"],
      PNA,
    ]) +
    radio(
      "income",
      "What was your total household income before taxes in the past 12 months? Include income from all people in your household.",
      [
        ["1", "Less than $25,000"],
        ["2", "$25,000 to $49,999"],
        ["3", "$50,000 to $74,999"],
        ["4", "$75,000 to $99,999"],
        ["5", "$100,000 to $149,999"],
        ["6", "$150,000 or more"],
        ["dk", "I don't know"],
        PNA,
      ]
    ) +
    // Living arrangement: three separate questions so the answers do not overlap.
    number("hh_size", "Including yourself, how many people currently live in your household?", {
      min: 1,
      max: 20,
      unit: "people (enter 1 if you live alone)",
      placeholder: "e.g., 2",
    }) +
    radio("live_partner", "Do you currently live with a spouse or romantic partner?", YES_NO_PNA) +
    number("hh_children", "How many children under age 18 currently live in your household?", {
      min: 0,
      max: 15,
      unit: "children (enter 0 if none)",
      placeholder: "e.g., 0",
    });

  ITEMS.mhHistory = () =>
    radio(
      "mh_dx_ever",
      "Has a doctor or other health professional ever told you that you have depression or an anxiety disorder?",
      [
        ["1", "Yes"],
        ["0", "No"],
        ["ns", "I am not sure"],
        PNA,
      ]
    );

  // ============ Part 2: Viewing experiment ============
  ITEMS.mood = (prefix) =>
    `<p class="stem">Please move each slider to show how you feel <b>right now</b>. There are no right or wrong answers.</p>` +
    slider(`${prefix}_stressed`, "How <b>stressed</b> do you feel right now?", "Not at all", "Extremely") +
    slider(`${prefix}_sad`, "How <b>sad or down</b> do you feel right now?", "Not at all", "Extremely") +
    slider(`${prefix}_lonely`, "How <b>lonely</b> do you feel right now?", "Not at all", "Extremely") +
    slider(`${prefix}_relaxed`, "How <b>relaxed</b> do you feel right now?", "Not at all", "Extremely");

  ITEMS.manipCheck = () =>
    radio("mc_content", "Which best describes the video you just watched?", [
      ["story", "A story with characters and a plot"],
      ["clips", "Short clips without a continuing story (for example, cooking, travel, or how-to)"],
      ["none", "I could not watch the video"],
    ]) +
    radio("mc_seen_before", "Had you seen this video before today?", [
      ["1", "Yes"],
      ["0", "No"],
      ["ns", "I am not sure"],
    ]) +
    radio("mc_enjoy", "How much did you enjoy the video?", [
      ["1", "Not at all"],
      ["2", "A little"],
      ["3", "Somewhat"],
      ["4", "Quite a bit"],
      ["5", "Very much"],
    ], { layout: "scale" });

  // ============ Part 3: Short drama use (viewers only) ============
  ITEMS.dramaAmount = () =>
    number(
      "sd_min_day",
      "In the <b>past 30 days</b>, on a typical day when you watched short dramas, about how many <b>minutes</b> did you spend watching?",
      { min: 0, max: 1440, unit: "minutes", placeholder: "e.g., 45" }
    ) +
    checkboxes("sd_platform", "In the <b>past 30 days</b>, where did you watch short dramas?", [
      ["reelshort", "ReelShort"],
      ["dramabox", "DramaBox"],
      ["shortmax", "ShortMax"],
      ["tiktok", "TikTok"],
      ["youtube", "YouTube"],
      ["facebook", "Facebook"],
      ["other", "Another app or website:", { specify: true }],
    ]);

  // Adapted from the Bergen Social Media Addiction Scale (Andreassen et al., 2016).
  // Time frame changed from "the last year" to "the past 30 days" to match the
  // other short drama use questions.
  ITEMS.bsmas = () =>
    scale(
      "In the <b>past 30 days</b>, how often have you...",
      [
        ["bsmas_1", "spent a lot of time thinking about short dramas or planned to watch them?"],
        ["bsmas_2", "felt an urge to watch short dramas more and more?"],
        ["bsmas_3", "watched short dramas in order to forget about personal problems?"],
        ["bsmas_4", "tried to cut down on watching short dramas without success?"],
        ["bsmas_5", "become restless or troubled if you were unable to watch short dramas?"],
        ["bsmas_6", "watched short dramas so much that it had a negative impact on your job or studies?"],
      ],
      BSMAS5
    ) +
    // Short drama-specific problem behaviors (not part of the BSMAS score).
    scale(
      "In the <b>past 30 days</b>, how often have you...",
      [
        ["sdp_late", "stayed up later than you planned because you kept watching short dramas?"],
        ["sdp_pay", "spent more money than you planned to unlock short drama episodes (for example, buying coins or a subscription)?"],
      ],
      OFTEN5,
      { start: 7 }
    );

  // Escapism (esc_) and emotional compensation (ec_).
  ITEMS.motives = () =>
    scale(
      "How much do you agree with the following statements?",
      [
        ["esc_1", "I watch short dramas to forget about my problems."],
        ["esc_2", "I watch short dramas to get away from my daily life."],
        ["esc_3", "I watch short dramas to escape from reality."],
        ["ec_1", "Watching short dramas helps me relieve stress."],
        ["ec_2", "Watching short dramas makes me feel better when I am in a bad mood."],
        ["ec_3", "Short dramas give me emotional satisfaction that I do not get in my daily life."],
      ],
      AGREE5
    );

  // Social connectedness (conn_) and belonging (bel_) through short dramas.
  ITEMS.dramaSocial = () =>
    scale(
      "In the <b>past 30 days</b>, how often did you...",
      [
        ["conn_1", "talk about short dramas with family or friends?"],
        ["conn_2", "share short dramas with other people?"],
        ["conn_3", "comment on or discuss short dramas with other viewers online?"],
      ],
      OFTEN5
    ) +
    scale(
      "How much do you agree with the following statements?",
      [
        ["bel_1", "I feel part of a community of people who watch short dramas."],
        ["bel_2", "Watching short dramas makes me feel understood."],
        ["bel_3", "I feel a sense of belonging when I discuss short dramas with others."],
      ],
      AGREE5,
      { start: 4 }
    );

  // ============ Part 3: Other media use (everyone) ============
  ITEMS.media = () =>
    `<p class="stem">Think about a <b>typical day in the past 30 days</b>.</p>` +
    number(
      "sfv_min_day",
      "In the past 30 days, on a typical day, about how many minutes did you spend watching <b>short videos other than short dramas</b> (for example, on TikTok, Instagram Reels, or YouTube Shorts)?",
      { min: 0, max: 1440, unit: "minutes per day", placeholder: "e.g., 60" }
    ) +
    number(
      "sm_min_day",
      "In the past 30 days, on a typical day, about how many minutes did you spend on <b>social media for anything other than watching short videos</b> (for example, reading posts or sending messages on Facebook, Instagram, X, or Snapchat)?",
      { min: 0, max: 1440, unit: "minutes per day", placeholder: "e.g., 30" }
    ) +
    number(
      "screen_hr_day",
      "On a typical day in the past 30 days, about how many <b>hours</b> did you spend on screens for leisure (phone, tablet, computer, or TV)? Do not count work or school.",
      { min: 0, max: 24, step: 0.5, unit: "hours per day", placeholder: "e.g., 3.5" }
    ) +
    radio(
      "binge",
      "In the past 30 days, how often did you watch three or more episodes of the same TV series or streaming show in one sitting?",
      [
        ["0", "Never"],
        ["1", "Less than once a week"],
        ["2", "About once a week"],
        ["3", "Several times a week"],
        ["4", "Every day or almost every day"],
      ]
    ) +
    radio("attn_1", "To show that you are reading carefully, please select <b>Rarely</b> for this question.", [
      ["1", "Never"],
      ["2", "Rarely"],
      ["3", "Sometimes"],
      ["4", "Often"],
    ]);

  // ============ Part 4: Mental health ============
  ITEMS.phq9 = () =>
    scale(
      "Over the <b>last 2 weeks</b>, how often have you been bothered by any of the following problems?",
      [
        ["phq_1", "Little interest or pleasure in doing things"],
        ["phq_2", "Feeling down, depressed, or hopeless"],
        ["phq_3", "Trouble falling or staying asleep, or sleeping too much"],
        ["phq_4", "Feeling tired or having little energy"],
        ["phq_5", "Poor appetite or overeating"],
        ["phq_6", "Feeling bad about yourself, or that you are a failure or have let yourself or your family down"],
        ["phq_7", "Trouble concentrating on things, such as reading the newspaper or watching television"],
        [
          "phq_8",
          "Moving or speaking so slowly that other people could have noticed? Or the opposite: being so fidgety or restless that you have been moving around a lot more than usual",
        ],
        ["phq_9", "Thoughts that you would be better off dead or of hurting yourself in some way"],
      ],
      FREQ_2WK
    );

  ITEMS.gad7 = () =>
    scale(
      "Over the <b>last 2 weeks</b>, how often have you been bothered by the following problems?",
      [
        ["gad_1", "Feeling nervous, anxious, or on edge"],
        ["gad_2", "Not being able to stop or control worrying"],
        ["gad_3", "Worrying too much about different things"],
        ["gad_4", "Trouble relaxing"],
        ["gad_5", "Being so restless that it is hard to sit still"],
        ["gad_6", "Becoming easily annoyed or irritable"],
        ["gad_7", "Feeling afraid as if something awful might happen"],
      ],
      FREQ_2WK
    );

  // UCLA 3-Item Loneliness Scale. A 2-week time frame is added so that all
  // three mental health outcomes refer to the same period.
  ITEMS.ucla3 = () =>
    scale(
      "The next questions are about how you have felt about different parts of your life. <b>During the past 2 weeks, how often did you...</b>",
      [
        ["ucla_1", "feel that you lacked companionship?"],
        ["ucla_2", "feel left out?"],
        ["ucla_3", "feel isolated from others?"],
      ],
      UCLA3
    );

  // Impaired daily functioning: three separate items, asked of everyone.
  ITEMS.functioning = () =>
    scale(
      "Over the <b>past 30 days</b>, how difficult was it for you to...",
      [
        ["func_work", "do your work or schoolwork?"],
        ["func_home", "take care of things at home?"],
        ["func_social", "get along with other people?"],
      ],
      DIFFICULT4
    );

  // ============ Part 5: Life stress and boredom ============
  ITEMS.stressors = () =>
    scale(
      "In the <b>past 6 months</b>, have you experienced any of the following?",
      [
        ["ls_care", "Caring for a family member who needs regular help"],
        ["ls_work", "Serious problems at work or job loss"],
        ["ls_finance", "Serious financial difficulty"],
      ],
      YES_NO_PNA
    );

  ITEMS.boredom = () =>
    scale(
      "In the <b>past 30 days</b>, how often have you...",
      [
        ["bore_1", "felt bored with your daily life?"],
        ["bore_2", "had a lot of free time with nothing meaningful to do?"],
        ["empty_1", "felt empty inside?"],
        ["attn_2", "To show that you are paying attention, please select <b>Sometimes</b>."],
      ],
      OFTEN5
    );

  // ============ Part 5: Screen time record (optional) ============
  ITEMS.screenChoice = (allowUpload) =>
    `<p>Your phone keeps a record of how much time you spend in each app. This record is often more accurate than memory. Sharing it is <b>optional</b>.</p>` +
    radio("st_choice", "How would you like to answer?", [
      ...(allowUpload ? [["upload", "Upload a screenshot of my screen-time page"]] : []),
      ["type", "Type in the numbers myself"],
      ["skip", "Skip this part"],
    ]);

  ITEMS.screenUpload = (device) => {
    const ios = `<li><b>iPhone:</b> open <b>Settings</b>, tap <b>Screen Time</b>, then <b>See All App &amp; Website Activity</b>. Tap <b>Week</b> at the top and scroll down to the list of apps.</li>`;
    const android = `<li><b>Android:</b> open <b>Settings</b>, tap <b>Digital Wellbeing &amp; parental controls</b>, then tap the chart to see the list of apps.</li>`;
    const steps = /iPhone|iPad|iPod/i.test(device) ? ios : /Android/i.test(device) ? android : ios + android;
    return `<div class="upload-box">
      <p><b>How to find your screen time:</b></p>
      <ul>${steps}</ul>
      <p>Take a screenshot that shows the <b>daily average</b> and the <b>list of apps</b>. Please make sure it does not show your name, messages, or notifications. You can upload up to 3 screenshots.</p>
      <label class="file-label">
        <input type="file" id="st_file" accept="image/*" multiple>
        <span class="jspsych-btn">Choose screenshot(s)</span>
      </label>
      <p class="upload-status" id="st_status" aria-live="polite">No file chosen yet.</p>
      <input type="hidden" name="st_screenshot_paths" id="st_paths" value="">
      <input type="hidden" name="st_upload_errors" id="st_errors" value="">
      <p class="note">If the upload does not work, press <b>Continue</b>. You will be able to type in the numbers instead.</p>
    </div>`;
  };

  ITEMS.screenType = () =>
    `<p>If you can, please open your phone's screen-time page and copy the numbers. If not, your best guess is fine.</p>` +
    radio("st_device", "What kind of phone do you use most?", [
      ["iphone", "iPhone"],
      ["android", "Android phone"],
      ["other", "Another kind of phone"],
      ["none", "I do not have a smartphone"],
    ]) +
    number("st_total_min", "In the <b>past 7 days</b>, what was your <b>daily average</b> screen time on your phone? Please enter it in minutes (for example, 3 hours 20 minutes = 200).", {
      min: 0,
      max: 1440,
      unit: "minutes per day",
      placeholder: "e.g., 200",
    }) +
    number(
      "st_drama_min",
      "In the <b>past 7 days</b>, about how many minutes per day did you spend in <b>short drama apps</b> (such as ReelShort, DramaBox, or ShortMax)? Enter 0 if none.",
      { min: 0, max: 1440, unit: "minutes per day", placeholder: "e.g., 30" }
    ) +
    radio("st_source", "Where did these numbers come from?", [
      ["record", "I looked at my phone's screen-time record"],
      ["guess", "They are my best guess"],
    ]);

  // ============ Final comments ============
  ITEMS.comments = () =>
    textarea(
      "comments",
      "Is there anything else you would like to tell us about short dramas, this study, or your experience today? (optional)"
    );

  window.ITEMS = ITEMS;
})();
