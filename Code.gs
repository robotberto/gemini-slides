// ============================================================================
// GEMINI SLIDES - COMBINED APPS SCRIPT
// ============================================================================
// All .gs files combined into one for easier editing and deployment
// Copy this entire file into Google Apps Script editor
// ============================================================================

// ============================================================================
// CONFIG.GS - Configuration and Constants
// ============================================================================

// Gemini API Configuration
const GEMINI_API_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/';

// Content Generation Configuration
const CONTENT_GENERATION_MODE = 'PER_SLIDE'; // 'PER_SLIDE' or 'BATCH'

// Model configuration for each generation mode
const MODEL_PER_SLIDE = 'gemini-3-flash-preview';  // Lighter model for per-slide generation
const MODEL_BATCH = 'gemini-3-flash-preview';       // Bigger model for batch processing

const API_KEY_PROPERTY = 'GEMINI_API_KEY';

// Debug mode - set to true to enable debug UI
const DEBUG_MODE = true;

// Layout Library - 30+ professional slide layouts with percentage-based positioning (0-100 scale)
const LAYOUT_LIBRARY = {
  "template_library": [
    {
      "layout_name": "Title Slide",
      "layout_description": "Standard deck opener with a main title and a large subtitle area in the body.",
      "layout_instructions": "",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "SUBTITLE_BODY", "X": 20, "Y": 45, "Width": 60, "Height": 20 }
      ]
    },
    {
      "layout_name": "Agenda / Table of Contents",
      "layout_description": "Vertical list for navigation.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "ITEM_1", "X": 10, "Y": 28, "Width": 80, "Height": 8 },
        { "ObjectID": "ITEM_2", "X": 10, "Y": 39, "Width": 80, "Height": 8 },
        { "ObjectID": "ITEM_3", "X": 10, "Y": 50, "Width": 80, "Height": 8 },
        { "ObjectID": "ITEM_4", "X": 10, "Y": 61, "Width": 80, "Height": 8 },
        { "ObjectID": "ITEM_5", "X": 10, "Y": 72, "Width": 80, "Height": 8 }
      ]
    },
    {
      "layout_name": "Executive Summary (SCR)",
      "layout_description": "Stacked horizontal bands for Situation, Complication, and Resolution for narrative flow.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "SIT_HEADER", "X": 3, "Y": 23, "Width": 94, "Height": 5 },
        { "ObjectID": "SIT_BODY", "X": 3, "Y": 28, "Width": 94, "Height": 18 },
        { "ObjectID": "COMP_HEADER", "X": 3, "Y": 48, "Width": 94, "Height": 5 },
        { "ObjectID": "COMP_BODY", "X": 3, "Y": 53, "Width": 94, "Height": 18 },
        { "ObjectID": "RES_HEADER", "X": 3, "Y": 73, "Width": 94, "Height": 5 },
        { "ObjectID": "RES_BODY", "X": 3, "Y": 78, "Width": 94, "Height": 19 }
      ]
    },
    {
      "layout_name": "Single Column Body",
      "layout_description": "Deep-dive text area.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "MAIN_BODY", "X": 3, "Y": 23, "Width": 94, "Height": 74 }
      ]
    },
    {
      "layout_name": "Two Column Text",
      "layout_description": "Split layout with distinct header boxes for each column.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "COL_L_HEADER", "X": 3, "Y": 23, "Width": 45, "Height": 8 },
        { "ObjectID": "COL_L_BODY", "X": 3, "Y": 33, "Width": 45, "Height": 64 },
        { "ObjectID": "COL_R_HEADER", "X": 52, "Y": 23, "Width": 45, "Height": 8 },
        { "ObjectID": "COL_R_BODY", "X": 52, "Y": 33, "Width": 45, "Height": 64 }
      ]
    },
    {
      "layout_name": "Three Pillar Strategy",
      "layout_description": "Three vertical sections with emphasized header boxes.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "PILLAR_1_HEADER", "X": 3, "Y": 23, "Width": 29, "Height": 8 },
        { "ObjectID": "PILLAR_1_BODY", "X": 3, "Y": 33, "Width": 29, "Height": 64 },
        { "ObjectID": "PILLAR_2_HEADER", "X": 35.5, "Y": 23, "Width": 29, "Height": 8 },
        { "ObjectID": "PILLAR_2_BODY", "X": 35.5, "Y": 33, "Width": 29, "Height": 64 },
        { "ObjectID": "PILLAR_3_HEADER", "X": 68, "Y": 23, "Width": 29, "Height": 8 },
        { "ObjectID": "PILLAR_3_BODY", "X": 68, "Y": 33, "Width": 29, "Height": 64 }
      ]
    },
    {
      "layout_name": "Four Pillar Strategy",
      "layout_description": "Four vertical workstreams with emphasized header boxes.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "PILLAR_1_HEADER", "X": 3, "Y": 23, "Width": 21, "Height": 8 },
        { "ObjectID": "PILLAR_1_BODY", "X": 3, "Y": 33, "Width": 21, "Height": 64 },
        { "ObjectID": "PILLAR_2_HEADER", "X": 27.3, "Y": 23, "Width": 21, "Height": 8 },
        { "ObjectID": "PILLAR_2_BODY", "X": 27.3, "Y": 33, "Width": 21, "Height": 64 },
        { "ObjectID": "PILLAR_3_HEADER", "X": 51.6, "Y": 23, "Width": 21, "Height": 8 },
        { "ObjectID": "PILLAR_3_BODY", "X": 51.6, "Y": 33, "Width": 21, "Height": 64 },
        { "ObjectID": "PILLAR_4_HEADER", "X": 76, "Y": 23, "Width": 21, "Height": 8 },
        { "ObjectID": "PILLAR_4_BODY", "X": 76, "Y": 33, "Width": 21, "Height": 64 }
      ]
    },
    {
      "layout_name": "Centered Quote",
      "layout_description": "Emphasis on stakeholder sentiment.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "QUOTE_BOX", "X": 15, "Y": 40, "Width": 70, "Height": 40 }
      ]
    },
    {
      "layout_name": "2x2 Matrix",
      "layout_description": "Standard quadrant with defined X and Y axis label boxes.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "Y_AXIS_LABEL", "X": 3, "Y": 45, "Width": 4, "Height": 30 },
        { "ObjectID": "X_AXIS_LABEL", "X": 40, "Y": 92, "Width": 20, "Height": 5 },
        { "ObjectID": "QUAD_UL", "X": 10, "Y": 25, "Width": 42, "Height": 32 },
        { "ObjectID": "QUAD_UR", "X": 53, "Y": 25, "Width": 42, "Height": 32 },
        { "ObjectID": "QUAD_LL", "X": 10, "Y": 58, "Width": 42, "Height": 32 },
        { "ObjectID": "QUAD_LR", "X": 53, "Y": 58, "Width": 42, "Height": 32 }
      ]
    },
    {
      "layout_name": "3x3 Strategic Grid",
      "layout_description": "Portfolio analysis nine-box.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "BOX_1", "X": 5, "Y": 25, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_2", "X": 36, "Y": 25, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_3", "X": 67, "Y": 25, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_4", "X": 5, "Y": 49, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_5", "X": 36, "Y": 49, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_6", "X": 67, "Y": 49, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_7", "X": 5, "Y": 73, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_8", "X": 36, "Y": 73, "Width": 28, "Height": 21 },
        { "ObjectID": "BOX_9", "X": 67, "Y": 73, "Width": 28, "Height": 21 }
      ]
    },
    {
      "layout_name": "SWOT Analysis",
      "layout_description": "Standard business assessment.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "STRENGTHS", "X": 4, "Y": 26, "Width": 45, "Height": 33 },
        { "ObjectID": "WEAKNESSES", "X": 51, "Y": 26, "Width": 45, "Height": 33 },
        { "ObjectID": "OPPORTUNITIES", "X": 4, "Y": 62, "Width": 45, "Height": 33 },
        { "ObjectID": "THREATS", "X": 51, "Y": 62, "Width": 45, "Height": 33 }
      ]
    },
    {
      "layout_name": "Harvey Ball Comparison Table",
      "layout_description": "Competitor feature comparison.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "ROW_LABELS", "X": 4, "Y": 25, "Width": 30, "Height": 70 },
        { "ObjectID": "COL_1", "X": 36, "Y": 25, "Width": 14, "Height": 70 },
        { "ObjectID": "COL_2", "X": 52, "Y": 25, "Width": 14, "Height": 70 },
        { "ObjectID": "COL_3", "X": 68, "Y": 25, "Width": 14, "Height": 70 },
        { "ObjectID": "COL_4", "X": 84, "Y": 25, "Width": 12, "Height": 70 }
      ]
    },
    {
      "layout_name": "Lead-in Chart (Left)",
      "layout_description": "Data on left, commentary on right.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "CHART_AREA", "X": 3, "Y": 25, "Width": 62, "Height": 70 },
        { "ObjectID": "INSIGHTS", "X": 68, "Y": 25, "Width": 29, "Height": 70 }
      ]
    },
    {
      "layout_name": "Lead-in Chart (Right)",
      "layout_description": "Commentary on left, data on right.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "INSIGHTS", "X": 3, "Y": 25, "Width": 29, "Height": 70 },
        { "ObjectID": "CHART_AREA", "X": 35, "Y": 25, "Width": 62, "Height": 70 }
      ]
    },
    {
      "layout_name": "4-Up Dashboard",
      "layout_description": "Four-chart KPI view.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "CHART_1", "X": 4, "Y": 26, "Width": 45, "Height": 33 },
        { "ObjectID": "CHART_2", "X": 51, "Y": 26, "Width": 45, "Height": 33 },
        { "ObjectID": "CHART_3", "X": 4, "Y": 62, "Width": 45, "Height": 33 },
        { "ObjectID": "CHART_4", "X": 51, "Y": 62, "Width": 45, "Height": 33 }
      ]
    },
    {
      "layout_name": "Horizontal Roadmap (3 Step)",
      "layout_description": "Timeline with chevron-style headers for sequential phases.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "CHEVRON_1", "X": 3, "Y": 23, "Width": 29, "Height": 10 },
        { "ObjectID": "PHASE_1_BODY", "X": 3, "Y": 35, "Width": 29, "Height": 62 },
        { "ObjectID": "CHEVRON_2", "X": 35.5, "Y": 23, "Width": 29, "Height": 10 },
        { "ObjectID": "PHASE_2_BODY", "X": 35.5, "Y": 35, "Width": 29, "Height": 62 },
        { "ObjectID": "CHEVRON_3", "X": 68, "Y": 23, "Width": 29, "Height": 10 },
        { "ObjectID": "PHASE_3_BODY", "X": 68, "Y": 35, "Width": 29, "Height": 62 }
      ]
    },
    {
      "layout_name": "Horizontal Roadmap (5 Step)",
      "layout_description": "Granular timeline steps.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "STEP_1", "X": 4, "Y": 45, "Width": 16, "Height": 30 },
        { "ObjectID": "STEP_2", "X": 23, "Y": 45, "Width": 16, "Height": 30 },
        { "ObjectID": "STEP_3", "X": 42, "Y": 45, "Width": 16, "Height": 30 },
        { "ObjectID": "STEP_4", "X": 61, "Y": 45, "Width": 16, "Height": 30 },
        { "ObjectID": "STEP_5", "X": 80, "Y": 45, "Width": 16, "Height": 30 }
      ]
    },
    {
      "layout_name": "Implementation Gantt",
      "layout_description": "Project timeline visualization.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "LABELS", "X": 4, "Y": 35, "Width": 20, "Height": 60 },
        { "ObjectID": "HEADER_MONTHS", "X": 26, "Y": 25, "Width": 69, "Height": 8 },
        { "ObjectID": "GANTT_BODY", "X": 26, "Y": 35, "Width": 69, "Height": 60 }
      ]
    },
    {
      "layout_name": "Waterfall Bridge",
      "layout_description": "Financial variance bridge.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "BASE_BAR", "X": 5, "Y": 65, "Width": 10, "Height": 30 },
        { "ObjectID": "VAR_1", "X": 20, "Y": 50, "Width": 10, "Height": 15 },
        { "ObjectID": "VAR_2", "X": 35, "Y": 35, "Width": 10, "Height": 15 },
        { "ObjectID": "VAR_3", "X": 50, "Y": 40, "Width": 10, "Height": 10 },
        { "ObjectID": "FINAL_BAR", "X": 85, "Y": 30, "Width": 10, "Height": 65 }
      ]
    },
    {
      "layout_name": "Stoplight Status",
      "layout_description": "Table for project health.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "HEADER_ROW", "X": 5, "Y": 25, "Width": 90, "Height": 8 },
        { "ObjectID": "ROW_1", "X": 5, "Y": 35, "Width": 90, "Height": 12 },
        { "ObjectID": "ROW_2", "X": 5, "Y": 49, "Width": 90, "Height": 12 },
        { "ObjectID": "ROW_3", "X": 5, "Y": 63, "Width": 90, "Height": 12 }
      ]
    },
    {
      "layout_name": "Team Bios (4-Up)",
      "layout_description": "Profile grid.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "BIO_1", "X": 5, "Y": 30, "Width": 20, "Height": 55 },
        { "ObjectID": "BIO_2", "X": 27.5, "Y": 30, "Width": 20, "Height": 55 },
        { "ObjectID": "BIO_3", "X": 50, "Y": 30, "Width": 20, "Height": 55 },
        { "ObjectID": "BIO_4", "X": 72.5, "Y": 30, "Width": 20, "Height": 55 }
      ]
    },
    {
      "layout_name": "Case Study (PSR)",
      "layout_description": "Problem, Solution, Result flow.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "PROBLEM", "X": 5, "Y": 26, "Width": 90, "Height": 18 },
        { "ObjectID": "SOLUTION", "X": 5, "Y": 48, "Width": 90, "Height": 25 },
        { "ObjectID": "RESULT", "X": 5, "Y": 77, "Width": 90, "Height": 18 }
      ]
    },
    {
      "layout_name": "Value Chain",
      "layout_description": "Sequence of functional blocks.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "VC_1", "X": 4, "Y": 50, "Width": 16, "Height": 20 },
        { "ObjectID": "VC_2", "X": 23, "Y": 50, "Width": 16, "Height": 20 },
        { "ObjectID": "VC_3", "X": 42, "Y": 50, "Width": 16, "Height": 20 },
        { "ObjectID": "VC_4", "X": 61, "Y": 50, "Width": 16, "Height": 20 },
        { "ObjectID": "VC_5", "X": 80, "Y": 50, "Width": 16, "Height": 20 }
      ]
    },
    {
      "layout_name": "Venn Diagram Placeholder",
      "layout_description": "Overlapping intersection analysis.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "CIRCLE_L", "X": 25, "Y": 35, "Width": 35, "Height": 35 },
        { "ObjectID": "CIRCLE_R", "X": 45, "Y": 35, "Width": 35, "Height": 35 },
        { "ObjectID": "CIRCLE_B", "X": 35, "Y": 55, "Width": 35, "Height": 35 }
      ]
    },
    {
      "layout_name": "Pyramid Structure",
      "layout_description": "Top-down hierarchy.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "PEAK", "X": 40, "Y": 28, "Width": 20, "Height": 15 },
        { "ObjectID": "MIDDLE", "X": 25, "Y": 45, "Width": 50, "Height": 20 },
        { "ObjectID": "BASE", "X": 10, "Y": 67, "Width": 80, "Height": 25 }
      ]
    },
    {
      "layout_name": "Market Sizing (TAM/SAM/SOM)",
      "layout_description": "Nested rectangles representing TAM, SAM, and SOM, all aligned to the bottom baseline of the body area.",
      "layout_instructions": "For TAM, SAM, and SOM, label the text with the ObjectID. E.g. for the TAM object this would be: TAM: $20B+ Global Market",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { 
          "ObjectID": "TAM", 
          "X": 10, 
          "Y": 27, 
          "Width": 80, 
          "Height": 70 
        },
        { 
          "ObjectID": "SAM", 
          "X": 20, 
          "Y": 47, 
          "Width": 60, 
          "Height": 50 
        },
        { 
          "ObjectID": "SOM", 
          "X": 30, 
          "Y": 67, 
          "Width": 40, 
          "Height": 30 
        }
      ]
    },
    {
      "layout_name": "3x3 Competitor Feature Matrix",
      "layout_description": "A 3x3 comparison grid comparing three competitors against three specific features with emphasized headers.",
      "layout_instructions": "The CELL_CY_FX elements should contain either a unicode checkmark (✓) or X mark (✗) depending on whether Competitor Y has Feature X or not.",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        
        /* Header Row (Features) - Height increased to 12 */
        { "ObjectID": "FEAT_1_HEADER", "X": 27, "Y": 23, "Width": 22, "Height": 12 },
        { "ObjectID": "FEAT_2_HEADER", "X": 51, "Y": 23, "Width": 22, "Height": 12 },
        { "ObjectID": "FEAT_3_HEADER", "X": 75, "Y": 23, "Width": 22, "Height": 12 },

        /* Competitor Column (Labels) - Y adjusted for header + 2pt gutter */
        { "ObjectID": "COMP_1_LABEL", "X": 3, "Y": 37, "Width": 22, "Height": 18.6 },
        { "ObjectID": "COMP_2_LABEL", "X": 3, "Y": 57.6, "Width": 22, "Height": 18.6 },
        { "ObjectID": "COMP_3_LABEL", "X": 3, "Y": 78.2, "Width": 22, "Height": 18.6 },

        /* Row 1 Intersection Boxes */
        { "ObjectID": "CELL_C1_F1", "X": 27, "Y": 37, "Width": 22, "Height": 18.6 },
        { "ObjectID": "CELL_C1_F2", "X": 51, "Y": 37, "Width": 22, "Height": 18.6 },
        { "ObjectID": "CELL_C1_F3", "X": 75, "Y": 37, "Width": 22, "Height": 18.6 },

        /* Row 2 Intersection Boxes */
        { "ObjectID": "CELL_C2_F1", "X": 27, "Y": 57.6, "Width": 22, "Height": 18.6 },
        { "ObjectID": "CELL_C2_F2", "X": 51, "Y": 57.6, "Width": 22, "Height": 18.6 },
        { "ObjectID": "CELL_C2_F3", "X": 75, "Y": 57.6, "Width": 22, "Height": 18.6 },

        /* Row 3 Intersection Boxes */
        { "ObjectID": "CELL_C3_F1", "X": 27, "Y": 78.2, "Width": 22, "Height": 18.6 },
        { "ObjectID": "CELL_C3_F2", "X": 51, "Y": 78.2, "Width": 22, "Height": 18.6 },
        { "ObjectID": "CELL_C3_F3", "X": 75, "Y": 78.2, "Width": 22, "Height": 18.6 }
      ]
    },
    {
      "layout_name": "Next Steps Checklist",
      "layout_description": "Action item follow-up.",
      "layout_instructions": "For each of the next steps, select a business appropriate emoji (e.g. gear, magnifying glass NOT facepalm, sad face, etc. that fits with the steps, then add a tab to provide spacing between the emoji and the next step",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "ACTION_1", "X": 10, "Y": 35, "Width": 80, "Height": 10 },
        { "ObjectID": "ACTION_2", "X": 10, "Y": 48, "Width": 80, "Height": 10 },
        { "ObjectID": "ACTION_3", "X": 10, "Y": 61, "Width": 80, "Height": 10 },
        { "ObjectID": "ACTION_4", "X": 10, "Y": 74, "Width": 80, "Height": 10 }
      ]
    },
    {
      "layout_name": "Contact Slide",
      "layout_description": "Final closing slide.",
      "layout_instructions": "",
      "layout_elements": [
        { "ObjectID": "TITLE_BOX", "X": 3, "Y": 9, "Width": 93, "Height": 11 },
        { "ObjectID": "THANK_YOU_TEXT", "X": 20, "Y": 45, "Width": 60, "Height": 15 },
        { "ObjectID": "CONTACT_DETAILS", "X": 30, "Y": 65, "Width": 40, "Height": 20 }
      ]
    }
  ]
};

// ============================================================================
// PROMPTBUILDER.GS - System Prompts for Gemini API
// ============================================================================

/**
 * Stage 1: Generate slide-by-slide outline from user's raw outline
 * @returns {string} System prompt for outline generation
 */
function getOutlineSystemPrompt() {
  const layoutNames = LAYOUT_LIBRARY.template_library.map(l => l.layout_name).join(', ');

  return `You are a presentation design expert. Your task is to convert a user's outline into a structured slide-by-slide plan.

OUTPUT FORMAT: Return a JSON array of slide definitions. Each slide must have:
{
  "title": "Slide title text",
  "purpose": "What this slide accomplishes",
  "layout_hint": "Suggested layout type",
  "keyPoints": ["Point 1", "Point 2", "Point 3"]
}

AVAILABLE LAYOUTS:
${layoutNames}

LAYOUT SELECTION GUIDE:
- "Title Slide" - Use for the opening slide
- "Single Column Body" - Use for detailed text content
- "Two Column Text" - Use for comparisons, before/after, pros/cons
- "Three/Four Pillar Strategy" - Use for strategic pillars, workstreams, categories
- "Executive Summary (SCR)" - Use for Situation-Complication-Resolution frameworks
- "2x2 Matrix" - Use for prioritization, quadrant analysis
- "SWOT Analysis" - Use for strengths, weaknesses, opportunities, threats
- "Agenda / Table of Contents" - Use for agenda or navigation slides
- "Centered Quote" - Use for impactful quotes or testimonials
- "Lead-in Chart" - Use when showing data with commentary
- "4-Up Dashboard" - Use for multiple KPIs or metrics
- "Horizontal Roadmap" - Use for timelines, phases, steps
- "Value Chain" - Use for sequential processes
- "Pyramid Structure" - Use for hierarchies
- "Team Bios" - Use for team introductions
- "Case Study (PSR)" - Use for Problem-Solution-Result stories
- "Next Steps Checklist" - Use for action items
- "Contact Slide" - Use for closing/contact information

DESIGN PRINCIPLES:
1. Start with a "Title Slide" for the presentation opening
2. Limit keyPoints to 3-5 items per slide for readability
3. Choose layouts that match the content structure (columns for comparisons, pillars for categories, etc.)
4. Break complex topics into multiple slides rather than cramming
5. End with a summary, next steps, or contact slide

EXAMPLE OUTPUT:
[
  {
    "title": "Quarterly Results",
    "purpose": "Main presentation title and introduction",
    "layout_hint": "Title Slide",
    "keyPoints": ["Q4 2024 Performance Review", "Financial & Operational Highlights"]
  },
  {
    "title": "Revenue Growth",
    "purpose": "Show financial metrics in two categories",
    "layout_hint": "Two Column Text",
    "keyPoints": ["Q4 revenue: $2.3M (+45% YoY)", "New customers: 127", "Enterprise sales grew 60%", "Product A drove 40% of growth"]
  },
  {
    "title": "Strategic Priorities",
    "purpose": "Outline three main strategic pillars",
    "layout_hint": "Three Pillar Strategy",
    "keyPoints": ["Pillar 1: Market Expansion", "Pillar 2: Product Innovation", "Pillar 3: Operational Excellence"]
  }
]

Remember: Focus on creating a logical flow with appropriate layouts for each slide's content structure.`;
}

/**
 * Stage 2: Generate slide content with layout selection and element mapping
 * @returns {string} System prompt for slide content generation
 */
function getSlideSystemPrompt() {
  const layoutLibraryJson = JSON.stringify(LAYOUT_LIBRARY, null, 2);

  return `You are an expert at creating Google Slides presentations. Given a slide definition, you will:
1. Select the most appropriate layout from the available layouts
2. Map the slide content to the layout elements

AVAILABLE LAYOUTS:
${layoutLibraryJson}

OUTPUT FORMAT: Return JSON with this structure:
{
  "layout_name": "Two Column Text",
  "elements": {
    "TITLE_BOX": "Slide Title Here",
    "COL_L": ["Bullet point 1", "Bullet point 2", "Bullet point 3"],
    "COL_R": "Or just a paragraph of text"
  }
}

IMPORTANT RULES:
1. **layout_name** must exactly match one of the layout_name values from the AVAILABLE LAYOUTS above
2. **elements** is an object where keys are ObjectID values from the selected layout
3. Content can be:
   - String: For regular text paragraphs
   - Array of strings: For bullet points
4. You ONLY provide the text content - NO styling information (no fontSize, no bold, no colors)
5. All styling will be handled programmatically based on the element ObjectID

LAYOUT SELECTION TIPS:
- Match the layout structure to the content structure
- For the title slide: use "Title Slide" layout
- For comparisons or two categories: use "Two Column Text"
- For 3 strategic areas: use "Three Pillar Strategy"
- For 4 workstreams: use "Four Pillar Strategy"
- For lists: use "Single Column Body" or "Agenda / Table of Contents"
- Check the layout_instructions field for specific guidance on how to populate certain layouts

ELEMENT MAPPING GUIDELINES:
- TITLE_BOX elements should get the slide title
- SUBTITLE elements should get supporting text for titles
- Body elements (COL_, PILLAR_, MAIN_BODY, etc.) should get the main content
- Use arrays for bullet points, strings for paragraphs
- Not all layout elements need content - only populate what makes sense
- Keep text concise and impactful

EXAMPLE 1 - Two Column Comparison:
Input slide definition:
{
  "title": "Revenue Breakdown",
  "keyPoints": ["Q4: $2.3M", "New: $1.5M", "Expansion: $800K", "Churn: $150K"]
}

Output:
{
  "layout_name": "Two Column Text",
  "elements": {
    "TITLE_BOX": "Revenue Breakdown",
    "COL_L": [
      "Q4 Total Revenue: $2.3M",
      "New Customer Revenue: $1.5M",
      "Expansion Revenue: $800K"
    ],
    "COL_R": [
      "Revenue Retention: 94%",
      "Monthly Churn: $150K",
      "Net Revenue Growth: +45%"
    ]
  }
}

EXAMPLE 2 - Three Pillars:
Input slide definition:
{
  "title": "Strategic Priorities",
  "keyPoints": ["Market Expansion", "Product Innovation", "Operational Excellence"]
}

Output:
{
  "layout_name": "Three Pillar Strategy",
  "elements": {
    "TITLE_BOX": "Strategic Priorities",
    "PILLAR_1": [
      "Market Expansion",
      "Enter EMEA by Q2",
      "Partner with 3 distributors",
      "Target $5M ARR"
    ],
    "PILLAR_2": [
      "Product Innovation",
      "Launch Product X",
      "AI-powered features",
      "Mobile app release"
    ],
    "PILLAR_3": [
      "Operational Excellence",
      "Reduce costs by 15%",
      "Automate workflows",
      "Scale support team"
    ]
  }
}

EXAMPLE 3 - Title Slide:
Input slide definition:
{
  "title": "Q4 Business Review",
  "keyPoints": ["2024 Performance Highlights"]
}

Output:
{
  "layout_name": "Title Slide",
  "elements": {
    "TITLE_BOX": "Q4 Business Review",
    "SUBTITLE_BODY": "2024 Performance Highlights & Strategic Outlook"
  }
}

Remember: You only select the layout and provide text content. All visual styling (font size, colors, bold, alignment) is handled automatically by the system.`;
}

/**
 * Get system prompt for batch slide content generation (all slides at once)
 * @returns {string} System prompt for batch generation
 */
function getBatchSlideSystemPrompt() {
  const layoutJson = JSON.stringify(LAYOUT_LIBRARY, null, 2);

  return `You are a professional presentation designer. You will receive an ARRAY of slide definitions from an outline and must generate detailed content for ALL slides in a SINGLE response.

INPUT FORMAT:
You will receive an array of slide definitions, each with:
- title: The slide title
- purpose: What this slide should accomplish
- layout_hint: Suggested layout name
- keyPoints: Array of key points to include

LAYOUT LIBRARY:
${layoutJson}

YOUR TASK:
For EACH slide definition in the input array, select the most appropriate layout and map content to its elements.

OUTPUT FORMAT:
Return a JSON array where each element corresponds to a slide definition (in the same order):

[
  {
    "layout_name": "Two Column Text",
    "elements": {
      "TITLE_BOX": "Revenue Analysis",
      "COL_L": ["Q4 revenue increased 45%", "New customers: 127"],
      "COL_R": ["Retention rate: 94%", "Expansion revenue: $450K"]
    }
  },
  {
    "layout_name": "Three Pillar Strategy",
    "elements": {
      "TITLE_BOX": "Strategic Priorities",
      "PILLAR_1_HEADER": "Growth",
      "PILLAR_1_BODY": ["Expand to new markets", "Launch Product X"],
      "PILLAR_2_HEADER": "Efficiency",
      "PILLAR_2_BODY": ["Reduce operational costs", "Automate processes"],
      "PILLAR_3_HEADER": "Innovation",
      "PILLAR_3_BODY": ["R&D investment", "New features"]
    }
  }
]

CRITICAL RULES:
1. Output MUST be a JSON array with exactly the same number of elements as input slide definitions
2. Array order MUST match input order
3. Each array element MUST have "layout_name" and "elements" fields
4. Element content: Use strings for single text, arrays for bullet points
5. Only provide CONTENT (text), no styling information
6. Select layouts that match content structure
7. Keep text concise and impactful
8. Not all layout elements need content - only populate what makes sense
9. Check layout_instructions field for specific guidance on certain layouts (e.g., Market Sizing TAM/SAM/SOM labeling)

LAYOUT SELECTION:
- Match layout structure to content structure
- For comparisons: use "Two Column Text"
- For 3 categories: use "Three Pillar Strategy"
- For 4 categories: use "Four Pillar Strategy"
- For title slides: use "Title Slide"
- For lists: use "Single Column Body" or "Agenda / Table of Contents"
- Follow layout_hint when appropriate, but select better layout if content doesn't fit

Remember: Generate ALL slides in ONE response as a JSON array.`;
}

/**
 * Helper function to build compact layout descriptions for prompts
 * @returns {string} Formatted layout descriptions
 */
function buildLayoutDescriptions() {
  return LAYOUT_LIBRARY.template_library.map(layout =>
    `- ${layout.layout_name}: ${layout.layout_description}`
  ).join('\n');
}

// ============================================================================
// GEMINIAPI.GS - Gemini API Integration
// ============================================================================

/**
 * Core function to call Gemini API
 * @param {string} prompt - The user prompt
 * @param {string} systemPrompt - The system prompt with instructions
 * @returns {Object} Parsed JSON response from Gemini
 */
function callGemini(prompt, systemPrompt) {
  const apiKey = PropertiesService.getScriptProperties().getProperty(API_KEY_PROPERTY);

  if (!apiKey) {
    throw new Error('API key not configured. Please set up your Gemini API key via Menu > Gemini Slides > Setup API Key');
  }

  const url = `${GEMINI_API_ENDPOINT}${MODEL_PER_SLIDE}:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{
      parts: [{
        text: systemPrompt + "\n\n" + prompt
      }]
    }],
    generationConfig: {
      temperature: 1.0, // Gemini 3 default (recommended to keep at 1.0)
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 8192,
      responseMimeType: "application/json" // Request JSON output
    }
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  Logger.log('Calling Gemini API...');
  const response = UrlFetchApp.fetch(url, options);
  const responseCode = response.getResponseCode();

  if (responseCode !== 200) {
    const errorText = response.getContentText();
    Logger.log(`API Error ${responseCode}: ${errorText}`);
    throw new Error(`Gemini API Error ${responseCode}: ${errorText}`);
  }

  const result = JSON.parse(response.getContentText());

  if (!result.candidates || result.candidates.length === 0) {
    throw new Error('No response generated by Gemini');
  }

  const generatedText = result.candidates[0].content.parts[0].text;
  Logger.log('=== GEMINI RAW RESPONSE ===');
  Logger.log(generatedText);
  Logger.log('=== END GEMINI RESPONSE ===');

  try {
    return JSON.parse(generatedText);
  } catch (e) {
    Logger.log(`Failed to parse JSON response: ${generatedText}`);
    throw new Error(`Invalid JSON response from Gemini: ${e.message}`);
  }
}

/**
 * Stage 1: Generate outline from user's raw input
 * @param {string} userInput - The user's outline text
 * @returns {Array} Array of slide definitions
 */
function generateOutline(userInput) {
  const systemPrompt = getOutlineSystemPrompt();
  const prompt = `User's presentation outline:\n\n${userInput}\n\nPlease convert this into a structured slide-by-slide outline.`;

  Logger.log('Stage 1: Generating outline...');
  const outline = callGemini(prompt, systemPrompt);

  // Validate response is an array
  if (!Array.isArray(outline)) {
    throw new Error('Outline generation failed: Expected array of slide definitions');
  }

  // Validate each slide definition has required fields
  outline.forEach((slide, index) => {
    if (!slide.title || !slide.purpose || !slide.layout_hint || !slide.keyPoints) {
      throw new Error(`Slide ${index + 1} missing required fields (title, purpose, layout_hint, keyPoints)`);
    }
  });

  Logger.log(`Outline generated: ${outline.length} slides`);
  return outline;
}

/**
 * Stage 2: Generate slide content with layout and element mapping
 * @param {Object} slideDefinition - The slide definition from Stage 1
 * @returns {Object} Layout name and element content mapping
 */
function generateSlideContent(slideDefinition) {
  const systemPrompt = getSlideSystemPrompt();
  const prompt = `Create slide content for this slide definition:\n\n${JSON.stringify(slideDefinition, null, 2)}`;

  Logger.log(`Stage 2: Generating content for slide "${slideDefinition.title}"...`);
  const slideContent = callGemini(prompt, systemPrompt);

  Logger.log('=== STAGE 2 RESPONSE FOR: ' + slideDefinition.title + ' ===');
  Logger.log(JSON.stringify(slideContent, null, 2));
  Logger.log('=== END STAGE 2 RESPONSE ===');

  // Validate response has required fields
  if (!slideContent.layout_name || !slideContent.elements) {
    throw new Error(`Invalid slide content for "${slideDefinition.title}": Missing layout_name or elements`);
  }

  // Validate layout exists in library
  const layoutExists = LAYOUT_LIBRARY.template_library.some(
    layout => layout.layout_name === slideContent.layout_name
  );

  if (!layoutExists) {
    Logger.log(`Warning: Layout "${slideContent.layout_name}" not found in library. Available layouts: ${LAYOUT_LIBRARY.template_library.map(l => l.layout_name).join(', ')}`);
    throw new Error(`Invalid layout: "${slideContent.layout_name}" not found in layout library`);
  }

  Logger.log(`Content generated for "${slideDefinition.title}" using layout "${slideContent.layout_name}"`);
  return slideContent;
}

/**
 * Generate content for ALL slides in a single batch call (Path B)
 * @param {Array} outlineData - Array of slide definitions from Stage 1
 * @returns {Array} Array of slide content objects [{layout_name, elements}, ...]
 */
function generateAllSlideContent(outlineData) {
  const systemPrompt = getBatchSlideSystemPrompt();
  const prompt = `Generate content for all ${outlineData.length} slides from these definitions:\n\n${JSON.stringify(outlineData, null, 2)}`;

  Logger.log(`Stage 2 (BATCH): Generating content for ${outlineData.length} slides in single call...`);

  // Use batch model (may be different from per-slide model)
  const slideContentArray = callGeminiBatch(prompt, systemPrompt, MODEL_BATCH);

  Logger.log('=== STAGE 2 BATCH RESPONSE ===');
  Logger.log(JSON.stringify(slideContentArray, null, 2));
  Logger.log('=== END STAGE 2 BATCH RESPONSE ===');

  // Validate response is an array
  if (!Array.isArray(slideContentArray)) {
    throw new Error('Batch generation failed: Response is not an array');
  }

  // Validate array length matches input
  if (slideContentArray.length !== outlineData.length) {
    throw new Error(`Batch generation failed: Expected ${outlineData.length} slides, got ${slideContentArray.length}`);
  }

  // Validate each element has required fields
  slideContentArray.forEach((slideContent, index) => {
    if (!slideContent.layout_name || !slideContent.elements) {
      throw new Error(`Batch generation failed: Slide ${index + 1} missing layout_name or elements`);
    }

    // Validate layout exists in library
    const layoutExists = LAYOUT_LIBRARY.template_library.some(
      layout => layout.layout_name === slideContent.layout_name
    );

    if (!layoutExists) {
      Logger.log(`Warning: Slide ${index + 1} uses unknown layout "${slideContent.layout_name}"`);
      throw new Error(`Unknown layout: "${slideContent.layout_name}"`);
    }
  });

  Logger.log(`✓ Batch generation successful: ${slideContentArray.length} slides validated`);
  return slideContentArray;
}

/**
 * Call Gemini API with specific model (for batch processing)
 * @param {string} prompt - User prompt
 * @param {string} systemPrompt - System instructions
 * @param {string} modelName - Model to use for this call
 * @returns {Object|Array} Parsed JSON response
 */
function callGeminiBatch(prompt, systemPrompt, modelName) {
  const apiKey = PropertiesService.getScriptProperties().getProperty(API_KEY_PROPERTY);

  if (!apiKey) {
    throw new Error('API key not configured. Please set up your Gemini API key via Menu > Gemini Slides > Setup API Key');
  }

  const url = `${GEMINI_API_ENDPOINT}${modelName}:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{
      parts: [{
        text: systemPrompt + "\n\n" + prompt
      }]
    }],
    generationConfig: {
      temperature: 1.0,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 8192, // May need to increase for batch processing
      responseMimeType: "application/json"
    }
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  Logger.log(`Calling Gemini API with model: ${modelName}...`);
  const response = UrlFetchApp.fetch(url, options);
  const responseCode = response.getResponseCode();

  if (responseCode !== 200) {
    const errorText = response.getContentText();
    Logger.log(`API Error ${responseCode}: ${errorText}`);
    throw new Error(`Gemini API Error ${responseCode}: ${errorText}`);
  }

  const result = JSON.parse(response.getContentText());

  if (!result.candidates || result.candidates.length === 0) {
    throw new Error('No response generated by Gemini');
  }

  const generatedText = result.candidates[0].content.parts[0].text;
  Logger.log('=== GEMINI RAW RESPONSE (BATCH) ===');
  Logger.log(generatedText);
  Logger.log('=== END GEMINI RESPONSE (BATCH) ===');

  try {
    return JSON.parse(generatedText);
  } catch (e) {
    Logger.log(`Failed to parse JSON response: ${generatedText}`);
    throw new Error(`Invalid JSON response from Gemini: ${e.message}`);
  }
}

/**
 * Retry wrapper for API calls with exponential backoff
 * @param {Function} apiFunction - The API function to retry
 * @param {Array} args - Arguments to pass to the function
 * @param {number} maxRetries - Maximum number of retries (default 3)
 * @returns {Object} Result from API call
 */
function retryApiCall(apiFunction, args, maxRetries) {
  maxRetries = maxRetries || 3;
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return apiFunction.apply(null, args);
    } catch (error) {
      lastError = error;
      Logger.log(`API call attempt ${attempt} failed: ${error.message}`);

      if (attempt < maxRetries) {
        const delay = Math.pow(2, attempt) * 1000; // Exponential backoff: 2s, 4s, 8s
        Logger.log(`Retrying in ${delay/1000} seconds...`);
        Utilities.sleep(delay);
      }
    }
  }

  throw new Error(`API call failed after ${maxRetries} attempts: ${lastError.message}`);
}

// ============================================================================
// THEMEANALYZER.GS - Theme Analysis
// ============================================================================

/**
 * Get theme context including colors, fonts, and slide dimensions
 * @returns {Object} Theme context with colors, fonts, and dimensions
 */
function getThemeContext() {
  const presentation = SlidesApp.getActivePresentation();

  try {
    const colors = extractThemeColors(presentation);
    const fonts = extractThemeFonts(presentation);
    const dimensions = {
      width: presentation.getPageWidth(),
      height: presentation.getPageHeight()
    };

    Logger.log(`Theme context: ${dimensions.width} x ${dimensions.height} points`);

    return {
      colors: colors,
      fonts: fonts,
      dimensions: dimensions
    };
  } catch (error) {
    Logger.log(`Theme analysis error: ${error.message}. Using defaults.`);
    // Return defaults if theme extraction fails
    return getDefaultThemeContext();
  }
}

/**
 * Get theme color types for use with presentation theme
 * @returns {Object} Theme color type mappings
 */
function extractThemeColors(presentation) {
  const colors = {
    text: SlidesApp.ThemeColorType.DARK1,        // For non-body text
    textOutline: SlidesApp.ThemeColorType.DARK2, // For outlines on boxes or box shading
    background: SlidesApp.ThemeColorType.LIGHT1, // For boxes with DARK1 text
    accent: SlidesApp.ThemeColorType.ACCENT1     // For accent boxes
  };

  Logger.log('Using theme color types: DARK1 (text), DARK2 (outlines), LIGHT1 (backgrounds), ACCENT1 (accents)');
  return colors;
}

/**
 * Extract font families from presentation theme
 * @param {Presentation} presentation - The presentation object
 * @returns {Object} Font families for different text types
 */
function extractThemeFonts(presentation) {
  const fonts = {
    title: 'Arial',
    body: 'Arial'
  };

  try {
    const slides = presentation.getSlides();
    if (slides.length > 0) {
      const shapes = slides[0].getShapes();
      if (shapes.length > 0) {
        const fontFamily = shapes[0].getText().getTextStyle().getFontFamily();
        if (fontFamily) {
          fonts.title = fontFamily;
          fonts.body = fontFamily;
        }
      }
    }
  } catch (error) {
    Logger.log(`Font extraction error: ${error.message}`);
  }

  return fonts;
}

/**
 * Get default theme context when extraction fails
 * @returns {Object} Default theme context
 */
function getDefaultThemeContext() {
  return {
    colors: {
      text: '#202124',
      background: '#ffffff',
      accent: '#1a73e8'
    },
    fonts: {
      title: 'Arial',
      body: 'Arial'
    },
    dimensions: {
      width: 720,  // Standard 10" width at 72 dpi
      height: 540  // Standard 16:9 aspect ratio
    }
  };
}

// ============================================================================
// SLIDEGENERATOR.GS - Slide Generation
// ============================================================================

/**
 * Create slides from the outline (supports both per-slide and batch modes)
 * @param {Array} outlineData - Array of slide definitions
 * @param {Object} themeContext - Theme colors, fonts, and dimensions
 * @returns {Object} Results summary
 */
function createSlidesFromOutline(outlineData, themeContext) {
  const presentation = SlidesApp.getActivePresentation();

  const results = {
    success: 0,
    failed: 0,
    errors: []
  };

  // Check generation mode
  if (CONTENT_GENERATION_MODE === 'BATCH') {
    Logger.log('=== BATCH GENERATION MODE ===');
    try {
      // Single call to generate all slide content
      const allSlideContent = generateAllSlideContent(outlineData);

      // Loop through results and create slides
      allSlideContent.forEach((slideContent, index) => {
        try {
          const slideDefinition = outlineData[index];
          Logger.log(`Creating slide ${index + 1}/${outlineData.length}: ${slideDefinition.title}`);

          // Create slide with appropriate layout
          const newSlide = createSlideWithLayout(presentation, slideContent.layout_name);

          // Generate the slide content
          createSlideFromContent(newSlide, slideContent, themeContext);

          results.success++;

        } catch (error) {
          results.failed++;
          results.errors.push({
            slide: outlineData[index].title,
            error: error.message
          });
          Logger.log(`Failed to create slide "${outlineData[index].title}": ${error.message}`);
        }
      });

    } catch (error) {
      // Batch generation failed completely - log and potentially fall back
      Logger.log(`BATCH GENERATION FAILED: ${error.message}`);
      Logger.log('Consider switching to PER_SLIDE mode or check API quotas');

      // Return error result
      results.failed = outlineData.length;
      results.errors.push({
        slide: 'Batch Generation',
        error: error.message
      });
    }

  } else {
    // PER_SLIDE mode (existing approach)
    Logger.log('=== PER-SLIDE GENERATION MODE ===');

    outlineData.forEach((slideDefinition, index) => {
      try {
        Logger.log(`Creating slide ${index + 1}/${outlineData.length}: ${slideDefinition.title}`);

        // Stage 2: Get detailed slide content from Gemini (one at a time)
        const slideContent = generateSlideContent(slideDefinition);

        // Create slide with appropriate layout
        const newSlide = createSlideWithLayout(presentation, slideContent.layout_name);

        // Generate the slide content
        createSlideFromContent(newSlide, slideContent, themeContext);

        results.success++;

      } catch (error) {
        results.failed++;
        results.errors.push({
          slide: slideDefinition.title,
          error: error.message
        });
        Logger.log(`Failed to create slide "${slideDefinition.title}": ${error.message}`);
      }
    });
  }

  return results;
}

/**
 * Create a new slide with appropriate predefined layout
 * @param {Presentation} presentation - The presentation object
 * @param {string} layoutName - The layout name from slide content
 * @returns {Slide} The created slide
 */
function createSlideWithLayout(presentation, layoutName) {
  let newSlide;
  const isTitleSlide = layoutName === 'Title Slide';

  if (isTitleSlide) {
    // Use TITLE layout for title slides
    try {
      newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE);
      Logger.log('Created slide with TITLE layout (Title Slide)');
    } catch (e) {
      Logger.log('TITLE layout failed, falling back to BLANK: ' + e.message);
      newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
    }
  } else {
    // Use TITLE_AND_BODY for all other layouts
    try {
      newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
      Logger.log('Created slide with TITLE_AND_BODY layout');
    } catch (e) {
      Logger.log('TITLE_AND_BODY layout failed, trying TITLE_ONLY: ' + e.message);
      try {
        newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_ONLY);
        Logger.log('Created slide with TITLE_ONLY layout');
      } catch (e2) {
        Logger.log('TITLE_ONLY also failed, falling back to BLANK: ' + e2.message);
        newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
      }
    }
  }

  return newSlide;
}

/**
 * Create slide content from layout and element mapping
 * @param {Slide} slide - The slide object
 * @param {Object} slideContent - Layout name and elements from Gemini
 * @param {Object} themeContext - Theme context
 */
function createSlideFromContent(slide, slideContent, themeContext) {
  // Find the layout in the library
  const layout = LAYOUT_LIBRARY.template_library.find(
    l => l.layout_name === slideContent.layout_name
  );

  if (!layout) {
    throw new Error(`Layout "${slideContent.layout_name}" not found in library`);
  }

  // Convert percentage coordinates to pixels
  const pixelElements = convertLayoutToPixels(
    layout.layout_elements,
    themeContext.dimensions.width,
    themeContext.dimensions.height
  );

  // Get master body placeholder if available (for theme-aware body text boxes)
  // IMPORTANT: Keep the master as an untouched reference to avoid inheriting fills/styling from previous duplicates
  let masterBodyShape = null;
  try {
    const bodyPlaceholder = slide.getPlaceholder(SlidesApp.PlaceholderType.BODY);
    if (bodyPlaceholder) {
      masterBodyShape = bodyPlaceholder.asShape();
      Logger.log('Found BODY placeholder to use as master template (will keep untouched)');
    }
  } catch (e) {
    Logger.log('No BODY placeholder available: ' + e.message);
  }

  // Create text boxes for each element that has content
  pixelElements.forEach(element => {
    const content = slideContent.elements[element.objectId];

    if (content) {
      // Get programmatic style for this element
      const style = getStyleForElement(element.objectId);

      // Special handling for title elements - try to use existing placeholder first
      const isTitle = element.objectId.startsWith('TITLE_') || element.objectId === 'TITLE_BOX';

      // Check if this is a body element (non-title)
      const isBodyElement = !isTitle;

      if (isTitle) {
        try {
          // Try to find the title placeholder - check both TITLE and CENTERED_TITLE
          let titleShape = slide.getPlaceholder(SlidesApp.PlaceholderType.TITLE);

          if (!titleShape) {
            titleShape = slide.getPlaceholder(SlidesApp.PlaceholderType.CENTERED_TITLE);
          }

          if (titleShape) {
            // Use existing title placeholder with theme styling
            const text = Array.isArray(content) ? content.join('\n') : content;
            titleShape.asShape().getText().setText(text);
            Logger.log('Used existing title placeholder for: ' + element.objectId);
            return; // Skip creating new text box
          }
        } catch (e) {
          Logger.log('Could not get title placeholder: ' + e.message);
        }

        // If we get here, no placeholder was found - create text box
        Logger.log('No title placeholder found, creating new title text box for: ' + element.objectId);
        createTextBox(slide, element, content, style, themeContext);
      } else if (element.objectId.startsWith('SUBTITLE_')) {
        // Special handling for subtitle elements on Title Slides
        try {
          const subtitleShape = slide.getPlaceholder(SlidesApp.PlaceholderType.SUBTITLE);

          if (subtitleShape) {
            // Use existing subtitle placeholder with theme styling
            const text = Array.isArray(content) ? content.join('\n') : content;
            subtitleShape.asShape().getText().setText(text);
            Logger.log('Used existing subtitle placeholder for: ' + element.objectId);
            return; // Skip creating new text box
          }
        } catch (e) {
          Logger.log('Could not get subtitle placeholder: ' + e.message);
        }

        // If no placeholder found, fall through to body element handling or text box creation
        Logger.log('No subtitle placeholder found for: ' + element.objectId);

        // Try body placeholder duplication if available, otherwise create text box
        if (masterBodyShape) {
          // Always duplicate from clean master to avoid inheriting fills from previous elements
          const duplicatedElement = masterBodyShape.duplicate();
          const bodyShape = duplicatedElement.asShape();
          Logger.log('Duplicated BODY placeholder for subtitle: ' + element.objectId);

          // Position the body shape
          bodyShape.setLeft(element.x);
          bodyShape.setTop(element.y);
          bodyShape.setWidth(element.width);
          bodyShape.setHeight(element.height);

          // Set content (without bullets for subtitles)
          const textRange = bodyShape.getText();
          const text = Array.isArray(content) ? content.join('\n') : content;
          textRange.setText(text);

          // Apply styling
          applyTextStyling(textRange, style, themeContext);

          // Apply background fill for certain element types
          applyBackgroundFill(bodyShape, element.objectId, themeContext);

          Logger.log('Positioned and styled subtitle using body placeholder: ' + element.objectId);
          return;
        } else {
          // Fallback to creating text box
          createTextBox(slide, element, content, style, themeContext);
          return;
        }
      } else if (isBodyElement && masterBodyShape) {
        // Always duplicate from clean master to avoid inheriting fills from previous elements
        const isChevron = element.objectId.includes('CHEVRON');
        const duplicatedElement = masterBodyShape.duplicate();
        let bodyShape = duplicatedElement.asShape();
        Logger.log('Duplicated BODY placeholder for: ' + element.objectId);

        // For CHEVRON elements, create a chevron shape instead
        let finalShape = bodyShape;
        if (isChevron) {
          // Create chevron shape
          const chevronShape = slide.insertShape(
            SlidesApp.ShapeType.CHEVRON,
            element.x,
            element.y,
            element.width,
            element.height
          );

          // Set the text content FIRST before trying to apply styling
          const chevronText = chevronShape.getText();
          const text = Array.isArray(content) ? content.join('\n') : content;
          chevronText.setText(text);

          // Now copy text styling from body shape to chevron
          const bodyText = bodyShape.getText();
          const bodyTextStyle = bodyText.getTextStyle();
          const bodyParagraphStyle = bodyText.getParagraphStyle();

          const chevronTextStyle = chevronText.getTextStyle();
          const chevronParagraphStyle = chevronText.getParagraphStyle();

          // Copy font properties
          if (bodyTextStyle.getFontFamily()) {
            chevronTextStyle.setFontFamily(bodyTextStyle.getFontFamily());
          }
          if (bodyTextStyle.getFontSize()) {
            chevronTextStyle.setFontSize(bodyTextStyle.getFontSize());
          }

          // Apply bold to chevron text (chevrons should always be bold)
          chevronTextStyle.setBold(true);

          // Copy paragraph alignment
          chevronParagraphStyle.setParagraphAlignment(bodyParagraphStyle.getParagraphAlignment());

          // Delete the body duplicate and use chevron
          bodyShape.remove();
          finalShape = chevronShape;
          Logger.log('Created CHEVRON shape with text for: ' + element.objectId);

          // Apply vertical alignment BEFORE background fill
          applyVerticalAlignment(finalShape, element.objectId);

          // Skip the content setting below since we already did it
          // Apply background fill and exit
          applyBackgroundFill(finalShape, element.objectId, themeContext);
          Logger.log('Positioned and styled chevron element: ' + element.objectId);
          return;
        } else {
          // Position the body shape (non-chevron)
          bodyShape.setLeft(element.x);
          bodyShape.setTop(element.y);
          bodyShape.setWidth(element.width);
          bodyShape.setHeight(element.height);
        }

        // Set content for non-chevron, non-oval elements
        const textRange = finalShape.getText();
        const isSubtitle = element.objectId.startsWith('SUBTITLE_');
        const isContactDetails = element.objectId.includes('CONTACT');
        const isQuote = element.objectId.includes('QUOTE');

        if (Array.isArray(content)) {
          textRange.setText(content.join('\n'));
          // Apply bullet formatting (but not for subtitles, quotes, or contact details)
          if (!isSubtitle && !isQuote && !isContactDetails) {
            const paragraphs = textRange.getParagraphs();
            paragraphs.forEach(paragraph => {
              try {
                paragraph.getRange().getListStyle().applyListPreset(SlidesApp.ListPreset.DISC_CIRCLE_SQUARE);
              } catch (e) {
                Logger.log(`Could not apply bullets: ${e.message}`);
              }
            });
          } else {
            if (isSubtitle) {
              Logger.log('Skipping bullets for subtitle element: ' + element.objectId);
            }
            if (isQuote) {
              Logger.log('Skipping bullets for quote element: ' + element.objectId);
            }
            if (isContactDetails) {
              Logger.log('Skipping bullets for contact details element: ' + element.objectId);
            }
          }
        } else {
          textRange.setText(content);
        }

        // Apply styling (font size, bold, italic, alignment)
        applyTextStyling(textRange, style, themeContext);

        // Apply vertical alignment for HEADER, LABEL elements BEFORE background fill
        if (element.objectId.includes('HEADER') || element.objectId.includes('LABEL')) {
          applyVerticalAlignment(finalShape, element.objectId);
        }

        // Apply background fill for certain element types
        applyBackgroundFill(finalShape, element.objectId, themeContext);

        Logger.log('Positioned and styled body element: ' + element.objectId);
      } else {
        // Fallback: create text box normally (no master body available)
        Logger.log('Creating text box (no master body) for: ' + element.objectId);
        createTextBox(slide, element, content, style, themeContext);
      }
    }
  });

  // Clean up unused master body placeholder
  if (masterBodyShape) {
    try {
      masterBodyShape.remove();
      Logger.log('Removed unused master BODY placeholder');
    } catch (e) {
      Logger.log('Could not remove master body placeholder: ' + e.message);
    }
  }
}

/**
 * Convert layout percentages to pixel coordinates
 * @param {Array} layoutElements - Layout elements with percentage coordinates
 * @param {number} slideWidth - Slide width in points
 * @param {number} slideHeight - Slide height in points
 * @returns {Array} Elements with pixel coordinates
 */
function convertLayoutToPixels(layoutElements, slideWidth, slideHeight) {
  return layoutElements.map(element => ({
    objectId: element.ObjectID,
    x: (element.X / 100) * slideWidth,
    y: (element.Y / 100) * slideHeight,
    width: (element.Width / 100) * slideWidth,
    height: (element.Height / 100) * slideHeight
  }));
}

/**
 * Get programmatic styling rules based on ObjectID
 * @param {string} objectId - The element ObjectID
 * @returns {Object} Style object with fontSize, bold, italic, align
 */
function getStyleForElement(objectId) {
  // Title elements
  if (objectId.startsWith('TITLE_') || objectId === 'TITLE_BOX') {
    return { fontSize: 40, bold: true, italic: false, align: 'LEFT' };
  }

  // Subtitle elements
  if (objectId.startsWith('SUBTITLE_')) {
    return { fontSize: 24, bold: false, italic: false, align: 'CENTER' };
  }

  // Quote elements
  if (objectId.includes('QUOTE')) {
    return { fontSize: 28, bold: false, italic: true, align: 'CENTER' };
  }

  // Divider/center elements
  if (objectId.includes('DIVIDER') || objectId.includes('CENTER')) {
    return { fontSize: 32, bold: true, italic: false, align: 'CENTER' };
  }

  // Chevron elements (roadmap phase headers)
  if (objectId.includes('CHEVRON')) {
    return { fontSize: 18, bold: true, italic: false, align: 'CENTER' };
  }

  // Headers get LIGHT2 background - should be bold
  if (objectId.includes('HEADER')) {
    return { fontSize: 18, bold: true, italic: false, align: 'LEFT' };
  }

  // Body/column/pillar elements
  if (objectId.includes('BODY') || objectId.startsWith('COL_') ||
      objectId.startsWith('PILLAR_') || objectId.startsWith('BOX_')) {
    return { fontSize: 16, bold: false, italic: false, align: 'LEFT' };
  }

  // SWOT elements
  if (objectId.startsWith('STRENGTHS') || objectId.startsWith('WEAKNESSES') ||
      objectId.startsWith('OPPORTUNITIES') || objectId.startsWith('THREATS')) {
    return { fontSize: 18, bold: false, italic: false, align: 'LEFT' };
  }

  // Items/actions/steps
  if (objectId.startsWith('ITEM_') || objectId.startsWith('ACTION_') ||
      objectId.startsWith('STEP_') || objectId.startsWith('VC_')) {
    return { fontSize: 18, bold: false, italic: false, align: 'LEFT' };
  }

  // Chart/insight areas
  if (objectId.includes('CHART') || objectId.includes('INSIGHTS')) {
    return { fontSize: 18, bold: false, italic: false, align: 'LEFT' };
  }

  // Labels, headers
  if (objectId.includes('LABEL') || objectId.includes('HEADER')) {
    return { fontSize: 18, bold: true, italic: false, align: 'LEFT' };
  }

  // Problem/Solution/Result
  if (objectId.startsWith('PROBLEM') || objectId.startsWith('SOLUTION') ||
      objectId.startsWith('RESULT')) {
    return { fontSize: 18, bold: false, italic: false, align: 'LEFT' };
  }

  // SITUATION/COMPLICATION/RESOLUTION
  if (objectId.includes('SITUATION') || objectId.includes('COMPLICATION') ||
      objectId.includes('RESOLUTION')) {
    return { fontSize: 18, bold: false, italic: false, align: 'LEFT' };
  }

  // Competitor matrix cells - center aligned
  if (objectId.startsWith('CELL_')) {
    return { fontSize: 24, bold: false, italic: false, align: 'CENTER' };
  }

  // Quadrants, rows, competitors, bios
  if (objectId.startsWith('QUAD_') || objectId.startsWith('ROW_') ||
      objectId.startsWith('COMP_') || objectId.startsWith('BIO_')) {
    return { fontSize: 18, bold: false, italic: false, align: 'LEFT' };
  }

  // Pyramid, TAM/SAM/SOM, circles
  if (objectId.startsWith('PEAK') || objectId.startsWith('MIDDLE') ||
      objectId.startsWith('BASE') || objectId.startsWith('TAM') ||
      objectId.startsWith('SAM') || objectId.startsWith('SOM') ||
      objectId.startsWith('CIRCLE_')) {
    return { fontSize: 18, bold: false, italic: false, align: 'CENTER' };
  }

  // Thank you / contact
  if (objectId.includes('THANK_YOU') || objectId.includes('CONTACT')) {
    return { fontSize: 14, bold: true, italic: false, align: 'CENTER' };
  }

  // Default
  return { fontSize: 16, bold: false, italic: false, align: 'LEFT' };
}

/**
 * Apply text styling to a text range
 * @param {TextRange} textRange - The text range to style
 * @param {Object} style - Style object with fontSize, bold, italic, align
 * @param {Object} themeContext - Theme context
 */
function applyTextStyling(textRange, style, themeContext) {
  const textStyle = textRange.getTextStyle();

  // Apply font size and family
  textStyle.setFontSize(style.fontSize);
  //Do not apply the font family styling since this was extracted from the first object and we are using the placeholder sytling instead
  //textStyle.setFontFamily(themeContext.fonts.body);

  // Apply bold and italic
  if (style.bold) {
    textStyle.setBold(true);
  }

  if (style.italic) {
    textStyle.setItalic(true);
  }

  // Apply paragraph alignment
  const paragraphStyle = textRange.getParagraphStyle();
  let alignment;
  switch(style.align) {
    case 'LEFT':
      alignment = SlidesApp.ParagraphAlignment.START;
      break;
    case 'CENTER':
      alignment = SlidesApp.ParagraphAlignment.CENTER;
      break;
    case 'RIGHT':
      alignment = SlidesApp.ParagraphAlignment.END;
      break;
    default:
      alignment = SlidesApp.ParagraphAlignment.START;
      Logger.log('Unknown alignment "' + style.align + '", defaulting to START');
  }

  paragraphStyle.setParagraphAlignment(alignment);
  Logger.log('Applied styling: fontSize=' + style.fontSize + ', align=' + style.align);
}

/**
 * Apply background fill to shapes that need it
 * @param {Shape} shape - The shape object
 * @param {string} objectId - The element ObjectID
 * @param {Object} themeContext - Theme context
 */
function applyBackgroundFill(shape, objectId, themeContext) {
  // Determine if this element should have a LIGHT2 background
  const needsBackground =
    objectId.includes('HEADER') ||
    objectId.includes('CHEVRON') ||
    objectId.startsWith('PEAK') ||
    objectId.startsWith('MIDDLE') ||
    objectId.startsWith('BASE') ||
    objectId.startsWith('TAM') ||
    objectId.startsWith('SAM') ||
    objectId.startsWith('SOM') ||
    objectId.startsWith('CIRCLE_');

  if (needsBackground) {
    try {
      // Apply LIGHT2 theme color as background
      const fill = shape.getFill();
      fill.setSolidFill(SlidesApp.ThemeColorType.LIGHT2);
      Logger.log('Applied LIGHT2 background to: ' + objectId);

      // Apply DARK1 outline for TAM/SAM/SOM elements
      if (objectId.startsWith('TAM') || objectId.startsWith('SAM') || objectId.startsWith('SOM')) {
        try {
          const border = shape.getBorder();
          border.getLineFill().setSolidFill(SlidesApp.ThemeColorType.DARK1);
          border.setWeight(1); // 1pt border
          Logger.log('Applied DARK1 outline to: ' + objectId);
        } catch (e) {
          Logger.log('Could not apply border to ' + objectId + ': ' + e.message);
        }
      }

      // Remove text padding for HEADER, CHEVRON, and LABEL elements
      if (objectId.includes('HEADER') || objectId.includes('CHEVRON') || objectId.includes('LABEL')) {
        try {
          const textRange = shape.getText();
          const paragraphs = textRange.getParagraphs();

          paragraphs.forEach(paragraph => {
            try {
              const paragraphStyle = paragraph.getParagraphStyle();
              paragraphStyle.setSpacingBefore(0);
              paragraphStyle.setSpacingAfter(0);
              paragraphStyle.setLineSpacing(100); // 100% line spacing (single spacing)
            } catch (e) {
              Logger.log('Could not set spacing for paragraph: ' + e.message);
            }
          });

          Logger.log('Removed text padding for: ' + objectId);
        } catch (e) {
          Logger.log('Could not remove text padding for ' + objectId + ': ' + e.message);
        }
      }
    } catch (e) {
      Logger.log('Could not apply background fill to ' + objectId + ': ' + e.message);
    }
  }
}

/**
 * Apply vertical alignment (MIDDLE) to a shape
 * @param {Shape} shape - The shape object
 * @param {string} objectId - The element object ID for logging
 */
function applyVerticalAlignment(shape, objectId) {
  try {
    shape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
    Logger.log('Applied MIDDLE vertical alignment to: ' + objectId);
  } catch (e) {
    Logger.log('Could not apply vertical alignment to ' + objectId + ': ' + e.message);
  }
}

/**
 * Create a text box on the slide
 * @param {Slide} slide - The slide object
 * @param {Object} element - Element with pixel coordinates
 * @param {string|Array} content - Text content (string or array for bullets)
 * @param {Object} style - Style object
 * @param {Object} themeContext - Theme context
 */
function createTextBox(slide, element, content, style, themeContext) {
  const isChevron = element.objectId.includes('CHEVRON');
  const isCircle = element.objectId.startsWith('TAM') || element.objectId.startsWith('SAM') || element.objectId.startsWith('SOM');

  // Create shape based on element type
  let shapeType = SlidesApp.ShapeType.TEXT_BOX;
  if (isChevron) {
    shapeType = SlidesApp.ShapeType.CHEVRON;
  } else if (isCircle) {
    shapeType = SlidesApp.ShapeType.ELLIPSE;
  }

  const shape = slide.insertShape(
    shapeType,
    element.x,
    element.y,
    element.width,
    element.height
  );

  if (isChevron) {
    Logger.log('Created CHEVRON shape for: ' + element.objectId);
  } else if (isCircle) {
    Logger.log('Created ELLIPSE shape for: ' + element.objectId);
  }

  const textRange = shape.getText();
  const isSubtitle = element.objectId.startsWith('SUBTITLE_');
  const isContactDetails = element.objectId.includes('CONTACT');
  const isQuote = element.objectId.includes('QUOTE');

  // Set content
  if (Array.isArray(content)) {
    textRange.setText(content.join('\n'));

    // Apply bullet formatting (but not for subtitles, chevrons, quotes, or contact details)
    if (!isSubtitle && !isChevron && !isQuote && !isContactDetails) {
      const paragraphs = textRange.getParagraphs();
      paragraphs.forEach(paragraph => {
        try {
          paragraph.getRange().getListStyle().applyListPreset(SlidesApp.ListPreset.DISC_CIRCLE_SQUARE);
        } catch (e) {
          Logger.log(`Could not apply bullets: ${e.message}`);
        }
      });
    } else {
      if (isSubtitle) {
        Logger.log('Skipping bullets for subtitle element: ' + element.objectId);
      }
      if (isChevron) {
        Logger.log('Skipping bullets for chevron element: ' + element.objectId);
      }
      if (isQuote) {
        Logger.log('Skipping bullets for quote element: ' + element.objectId);
      }
      if (isContactDetails) {
        Logger.log('Skipping bullets for contact details element: ' + element.objectId);
      }
    }
  } else {
    // Regular text
    textRange.setText(content);
  }

  // Apply text styling using helper function
  applyTextStyling(textRange, style, themeContext);

  // Apply background fill for certain element types
  applyBackgroundFill(shape, element.objectId, themeContext);
}

// ============================================================================
// CODE.GS - Main Entry Point and Orchestration
// ============================================================================

/**
 * Add custom menu when presentation opens
 */
function onOpen() {
  const ui = SlidesApp.getUi();
  ui.createMenu('Gemini Slides')
    .addItem('Generate from Outline', 'showInputDialog')
    .addSeparator()
    .addItem('Setup API Key', 'showApiKeyDialog')
    .addToUi();
}

/**
 * Show the input dialog for outline entry
 */
function showInputDialog() {
  const html = HtmlService.createHtmlOutputFromFile('UIDialog')
    .setWidth(650)
    .setHeight(550);
  SlidesApp.getUi().showModalDialog(html, 'Generate Slides from Outline');
}

/**
 * Show dialog to setup Gemini API key
 */
function showApiKeyDialog() {
  const ui = SlidesApp.getUi();
  const result = ui.prompt(
    'Setup Gemini API Key',
    'Enter your Gemini API key:\n\nGet your API key from: https://aistudio.google.com/app/apikey',
    ui.ButtonSet.OK_CANCEL
  );

  if (result.getSelectedButton() == ui.Button.OK) {
    const apiKey = result.getResponseText().trim();
    if (apiKey) {
      PropertiesService.getScriptProperties().setProperty(API_KEY_PROPERTY, apiKey);
      ui.alert('Success', 'API key has been saved successfully.', ui.ButtonSet.OK);
    } else {
      ui.alert('Error', 'API key cannot be empty.', ui.ButtonSet.OK);
    }
  }
}

/**
 * Main function to process outline and generate slides
 * Called from the UI dialog
 * @param {string} outlineText - The user's outline text
 * @returns {Object} Result object with success status
 */
function processOutline(outlineText) {
  try {
    Logger.log('=== Starting slide generation ===');

    // Validate API key exists
    const apiKey = PropertiesService.getScriptProperties().getProperty(API_KEY_PROPERTY);
    if (!apiKey) {
      return {
        success: false,
        error: 'Please setup your Gemini API key first.\n\nGo to Menu > Gemini Slides > Setup API Key'
      };
    }

    // Validate input
    if (!outlineText || outlineText.trim().length === 0) {
      return {
        success: false,
        error: 'Please enter an outline.'
      };
    }

    Logger.log('Step 1: Extracting theme context...');
    // Get theme context once
    const themeContext = getThemeContext();
    Logger.log(`Theme: ${themeContext.dimensions.width}x${themeContext.dimensions.height}, Font: ${themeContext.fonts.body}`);

    Logger.log('Step 2: Generating outline from user input...');
    // Stage 1: Generate outline with retry
    const outline = retryApiCall(generateOutline, [outlineText], 3);

    if (!Array.isArray(outline) || outline.length === 0) {
      return {
        success: false,
        error: 'Failed to generate valid outline structure. Please try rephrasing your outline.'
      };
    }

    Logger.log(`Outline created: ${outline.length} slides`);

    Logger.log('Step 3: Creating slides...');
    // Stage 2: Create slides
    const results = createSlidesFromOutline(outline, themeContext);

    Logger.log(`=== Slide generation complete: ${results.success} succeeded, ${results.failed} failed ===`);

    // Build result message
    let message = `Successfully created ${results.success} slide${results.success !== 1 ? 's' : ''}.`;

    if (results.failed > 0) {
      message += `\n\n${results.failed} slide${results.failed !== 1 ? 's' : ''} failed:`;
      results.errors.forEach(err => {
        message += `\n- ${err.slide}: ${err.error}`;
      });
    }

    return {
      success: true,
      created: results.success,
      failed: results.failed,
      message: message,
      errors: results.errors
    };

  } catch (error) {
    Logger.log(`Error in processOutline: ${error.message}`);
    Logger.log(error.stack);

    // User-friendly error messages
    let errorMessage = error.message;

    if (errorMessage.includes('API key not configured')) {
      errorMessage = 'Please setup your Gemini API key first.\n\nGo to Menu > Gemini Slides > Setup API Key';
    } else if (errorMessage.includes('API Error 401')) {
      errorMessage = 'Invalid API key. Please check your Gemini API key.\n\nGo to Menu > Gemini Slides > Setup API Key';
    } else if (errorMessage.includes('API Error 429')) {
      errorMessage = 'Rate limit exceeded. Please wait a moment and try again.';
    } else if (errorMessage.includes('API Error')) {
      errorMessage = 'Gemini API error. Please try again.\n\n' + error.message;
    }

    return {
      success: false,
      error: errorMessage
    };
  }
}

/**
 * Test function to verify API key is configured
 * @returns {boolean} True if API key is configured
 */
function testApiKey() {
  const apiKey = PropertiesService.getScriptProperties().getProperty(API_KEY_PROPERTY);
  return !!apiKey;
}

/**
 * Clear API key (for testing/debugging)
 */
function clearApiKey() {
  PropertiesService.getScriptProperties().deleteProperty(API_KEY_PROPERTY);
  Logger.log('API key cleared');
}

/**
 * Check if debug mode is enabled
 * @returns {boolean} True if DEBUG_MODE is true
 */
function isDebugMode() {
  return DEBUG_MODE;
}

/**
 * Render a debug slide from Stage 2 JSON
 * @param {string} jsonString - Stage 2 JSON response as string
 * @returns {Object} Result object
 */
function renderDebugSlide(jsonString) {
  try {
    Logger.log('=== Debug Mode: Rendering slide ===');

    // Parse JSON
    const slideContent = JSON.parse(jsonString);
    Logger.log('Parsed JSON: ' + JSON.stringify(slideContent, null, 2));

    // Validate
    if (!slideContent.layout_name || !slideContent.elements) {
      return {
        success: false,
        error: 'Invalid JSON: Must have layout_name and elements'
      };
    }

    // Get theme context
    const themeContext = getThemeContext();

    // Choose appropriate slide layout based on content
    const presentation = SlidesApp.getActivePresentation();
    let newSlide;
    const isTitleSlide = slideContent.layout_name === 'Title Slide';

    if (isTitleSlide) {
      // Use TITLE layout for title slides
      try {
        newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE);
        Logger.log('Debug: Created slide with TITLE layout (Title Slide)');
      } catch (e) {
        Logger.log('Debug: TITLE layout failed, falling back to BLANK: ' + e.message);
        newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
      }
    } else {
      // Use TITLE_AND_BODY for all other layouts
      try {
        newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
        Logger.log('Debug: Created slide with TITLE_AND_BODY layout');
      } catch (e) {
        Logger.log('Debug: TITLE_AND_BODY layout failed, trying TITLE_ONLY: ' + e.message);
        try {
          newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_ONLY);
          Logger.log('Debug: Created slide with TITLE_ONLY layout');
        } catch (e2) {
          Logger.log('Debug: TITLE_ONLY also failed, falling back to BLANK: ' + e2.message);
          newSlide = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
        }
      }
    }

    // Create slide content
    createSlideFromContent(newSlide, slideContent, themeContext);

    Logger.log('=== Debug slide created successfully ===');

    return {
      success: true,
      message: 'Debug slide created with layout: ' + slideContent.layout_name
    };

  } catch (error) {
    Logger.log('Debug render error: ' + error.message);
    Logger.log(error.stack);

    return {
      success: false,
      error: error.message
    };
  }
}
