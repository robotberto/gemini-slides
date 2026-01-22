# Gemini Slides Generator

Transform simple text outlines into professional Google Slides presentations using AI. This Google Apps Script extension integrates directly into Google Slides and leverages Google's Gemini AI to automatically generate presentation content with intelligent layout selection.

> **⚡ Quick Start**: Get your [Gemini API key](https://aistudio.google.com/app/apikey) → Install script in Google Slides → Generate slides from text → Done!

## Table of Contents
- [What This Does](#what-this-does)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [How to Use](#how-to-use)
- [Available Layouts](#available-layouts)
- [Tips for Best Results](#tips-for-best-results)
- [How It Works Behind the Scenes](#how-it-works-behind-the-scenes)
- [Pricing & API Usage](#pricing--api-usage)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)

---

## What This Does

Give it an outline like this:
```
Q4 Business Review

Revenue grew 45% to $2.3M
- New customers: $1.5M
- Expansion: $800K

Strategic Priorities
- Enter APAC market
- Launch AI features
- Scale support team
```

And it generates a complete slide deck with appropriate layouts, formatting, and structure—all within your existing Google Slides presentation.

## Features

- **AI-Powered Content Generation**: Gemini analyzes your outline and creates slide-by-slide content
- **30+ Professional Layouts**: Strategy frameworks, timelines, comparisons, dashboards, and more
- **Theme-Aware**: Automatically uses your presentation's colors and fonts
- **Smart Layout Selection**: AI picks the best layout for each slide's content
- **No Design Skills Required**: Just provide the content, AI handles the rest

## Prerequisites

Before you start, make sure you have:
- ✅ A Google account with access to Google Slides
- ✅ A Gemini API key ([get one free here](https://aistudio.google.com/app/apikey))
- ✅ 5-10 minutes for installation
- ✅ Basic ability to copy/paste files

**No coding experience required!**

## Installation

### Step 1: Get Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **Create API Key**
4. Copy the generated API key (you'll need this in Step 4)

### Step 2: Open Google Apps Script

1. Open [Google Slides](https://slides.google.com) and create a new presentation (or open an existing one)
2. In the menu bar, go to **Extensions → Apps Script**
3. This opens the Apps Script editor in a new tab

### Step 3: Copy the Script Files

You need to add 8 files from this repository to your Apps Script project. For each file:

**For .gs files (Code.gs, Config.gs, etc.):**
1. In Apps Script editor, click the **+** icon next to "Files"
2. Select **Script**
3. Name it exactly as shown below (including capitalization)
4. Copy the contents from the corresponding file in this repo and paste it in

**For UIDialog.html:**
1. Click the **+** icon next to "Files"
2. Select **HTML**
3. Name it `UIDialog`
4. Copy the contents from `UIDialog.html` in this repo and paste it in

**For appsscript.json:**
1. Click the gear icon (⚙️) to open **Project Settings**
2. Check the box **"Show 'appsscript.json' manifest file in editor"**
3. Go back to the Editor view
4. Click on `appsscript.json` in the file list
5. Replace its contents with the content from this repo's `appsscript.json`

**Files to add (in any order):**
- `Code.gs` - Main menu and UI handlers
- `Config.gs` - Configuration settings
- `GeminiAPI.gs` - Gemini API integration
- `PromptBuilder.gs` - Prompt construction for AI
- `SlideGenerator.gs` - Slide creation logic
- `ThemeAnalyzer.gs` - Theme color/font extraction
- `UIDialog.html` - User interface dialog
- `appsscript.json` - Project manifest (follow special instructions above)

### Step 4: Save and Authorize

1. Click **Save project** (disk icon) in the Apps Script editor
2. Give your project a name (e.g., "Gemini Slides Generator")
3. Close the Apps Script tab
4. Return to your Google Slides presentation
5. **Refresh the page** (Ctrl+R or Cmd+R)
6. Wait a few seconds for the menu to load
7. Look for: **Gemini Slides** in the menu bar

**First Time Authorization:**
The first time you use the tool, Google will ask you to authorize it:
1. Click **Gemini Slides → Setup API Key**
2. A popup may say "Authorization Required" → Click **Continue**
3. Choose your Google account
4. You'll see a warning "Google hasn't verified this app" → Click **Advanced**
5. Click **Go to [Project Name] (unsafe)** (it's safe—it's your own script!)
6. Click **Allow** to grant permissions
7. Now paste your Gemini API key from Step 1
8. Click **OK**

✅ **Done!** You're ready to generate slides.

## How to Use

### Creating Your First Presentation

1. In your Google Slides presentation, click **Gemini Slides → Generate from Outline**
2. A dialog will appear. Enter your outline in plain text format. Example:

```
Title: Q4 Business Review

Revenue Performance
- Total revenue: $2.3M (+45% YoY)
- New customer revenue: $1.5M
- Expansion revenue: $800K
- Churn: $150K (2.1% monthly)

Key Achievements
- Launched Product X in EMEA
- Signed 127 enterprise customers
- Reduced CAC by 30%
- Grew team from 30 to 45 people

Strategic Priorities
- Market Expansion: Enter APAC region
- Product Innovation: AI-powered features
- Operational Excellence: Scale support team

Next Steps
- Hire 10 engineers in Q1
- Launch mobile app by Q2
- Target $5M ARR by year end
```

3. Click **Generate Slides**
4. Wait 1-2 minutes while the AI:
   - Analyzes your outline
   - Selects appropriate layouts
   - Generates slide content
   - Creates the slides

5. Your slides will appear in the presentation!

## Available Layouts

The AI can automatically select from **30+ professional layouts** based on your content:

| Category | Layouts |
|----------|---------|
| **Basics** | Title Slide, Section Divider, Single Column, Two Column |
| **Strategy** | Executive Summary, 3/4 Pillar Strategy, 2×2 Matrix, 3×3 Grid, SWOT, Pyramid |
| **Data** | Lead-in Chart, Dashboard (4-Up), Harvey Ball Table, Competitor Matrix, Waterfall |
| **Timeline** | Roadmap (3/5 step), Gantt Chart, Value Chain |
| **Special** | Agenda, Quote, Venn Diagram, TAM/SAM/SOM, Team Bios, Case Study, Status, Next Steps, Contact |

The AI automatically picks the best layout for each slide based on content type and structure.

## Tips for Best Results

### Writing Effective Outlines

**✅ Good Outline Structure:**
```
Presentation Title

Section 1 Heading
- Key point with specific data
- Another important point
  - Supporting detail
  - Supporting detail

Section 2 Heading
- Concrete example or metric
- Next point with context
```

**💡 Best Practices:**
1. **Use Clear Headings**: Each major heading becomes a slide
2. **Be Specific**: Include numbers, names, dates ("Revenue grew 45%" not "Revenue increased")
3. **Logical Flow**: Title → Content → Next Steps/Contact
4. **3-7 Points Per Section**: Don't overload; the AI will create multiple slides if needed
5. **Use Hierarchy**: Main points and sub-bullets help AI understand relationships
6. **Include Context**: "Q4 2023 Performance Review" is better than "Review"

**❌ Avoid:**
- Vague statements without data
- Walls of text without structure
- Missing section headings
- Overly technical jargon without explanation

## Troubleshooting

### Menu doesn't appear
**"I don't see the 'Gemini Slides' menu"**
- Refresh your Google Slides presentation (Ctrl+R or Cmd+R)
- Wait 10-15 seconds after refreshing for the menu to load
- Check that all 8 files were added to Apps Script correctly
- Make sure you saved the Apps Script project

### API Key Issues
**"API key not configured"**
- Go to **Gemini Slides → Setup API Key** in the menu
- Paste your complete API key (starts with `AIza...`)
- Don't include any spaces before or after the key

**"Invalid API key" or "Unauthorized"**
- Verify your API key at [Google AI Studio](https://aistudio.google.com/app/apikey)
- Try creating a new API key
- Ensure your Google account has Gemini API access

### Generation Problems
**"Rate limit exceeded"**
- You've hit the Gemini API rate limit (common on free tier)
- Wait 60 seconds and try again with fewer slides
- Consider upgrading to a paid Gemini API plan

**"Generation failed" or blank slides**
- Check the Apps Script execution logs: **Extensions → Apps Script → Executions**
- Look for error messages in red
- Verify all 8 files have content (especially `appsscript.json`)

**"Content doesn't match my outline"**
- Add more detail to your outline
- Use clear section headings
- Break complex topics into separate bullet points
- Try being more explicit about what you want on each slide

### Permission Issues
**"Authorization required" popup**
- Click **Review Permissions**
- Select your Google account
- Click **Advanced** → **Go to [Project Name] (unsafe)**
- Click **Allow**
- This is normal for personal Apps Script projects

### Still Having Issues?
1. Check that all file names match exactly (case-sensitive)
2. Ensure you're using the latest code from this repository
3. Try creating a fresh Google Slides presentation
4. [Open an issue](../../issues) on GitHub with error details

## How It Works Behind the Scenes

The tool uses a two-stage AI process:

**Stage 1: Structure Analysis**
- Your outline goes to Gemini AI
- AI creates a slide-by-slide plan with titles, purposes, and suggested layouts
- Returns a structured JSON outline

**Stage 2: Content Generation** (for each slide)
- Gemini selects the optimal layout from the library
- AI generates content mapped to layout elements (title, columns, bullets, etc.)
- JavaScript applies styling rules (fonts, colors, sizes) based on your theme
- Google Slides API creates the actual slide

**Key Design**
- **AI does**: Content generation, layout selection, structure decisions
- **Code does**: Styling, formatting, positioning, theme integration
- **Result**: Slides that look hand-crafted, not AI-generated

## Pricing & API Usage

This tool uses the **Google Gemini API**, which has both free and paid tiers:

- **Free Tier**: 15 requests per minute, 1,500 requests per day
- **Typical Usage**:
  - 1 API call to analyze your outline
  - 1 API call per slide generated
  - Example: 10-slide deck = ~11 API calls
- **Cost on Free Tier**: $0
- **Cost on Paid Tier**: Minimal (a few cents per presentation)

Check current [Gemini API pricing](https://ai.google.dev/pricing) for details.

Your API key is stored in your Google Apps Script project only—it's never shared externally.

## FAQ

**Do I need to know how to code?**
No. You just copy/paste files into Apps Script. No coding required to use it.

**Is my data safe?**
Yes. Your outline is only sent to Google's Gemini API to generate content. Your API key is stored in your personal Apps Script project, not shared with anyone.

**Can I use my company's brand theme?**
Yes! The tool automatically detects and uses the colors and fonts from your presentation's theme.

**Does this work with existing presentations?**
Yes. You can add this to any Google Slides presentation, including ones with existing slides.

**Can I edit the generated slides?**
Absolutely. Once generated, slides are normal Google Slides that you can edit, rearrange, or delete.

**What if I don't like a generated slide?**
Just delete it and regenerate, or manually edit it. The AI creates a first draft—you're always in control.

**Can this be shared with my team?**
Each person needs to install this in their own Google Slides. You can't share the script directly, but you can share this repo link.

**How do I uninstall or remove this?**
Go to **Extensions → Apps Script**, then delete the Apps Script project. The menu will disappear after you refresh your presentation. This won't affect your generated slides—they'll remain as normal slides.

## Why This Exists

Creating presentation first drafts is time-consuming. You know the content, but building slides from scratch takes forever. This tool:
- Works **inside** Google Slides (not a separate app)
- Uses **your existing theme** (not generic templates)
- Generates **intelligent layouts** (not just text dumps)
- Creates **editable slides** (not PDFs or images)

## Contributing

Found a bug? Want to add a layout? Contributions welcome!
1. Fork this repository
2. Make your changes
3. Test thoroughly in a Google Slides presentation
4. Submit a pull request

## License

MIT License - Free to use, modify, and distribute.

## Credits

Built with:
- [Google Apps Script](https://developers.google.com/apps-script)
- [Google Slides API](https://developers.google.com/slides/api)
- [Google Gemini AI](https://ai.google.dev/) (gemini-3-flash-preview)

Made by developers who were tired of spending hours formatting slides manually.

---

**⭐ Star this repo if it saves you time!**
