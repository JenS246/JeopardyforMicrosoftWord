import { Category } from '../types';

export const GAME_DATA: Category[] = [
  {
    id: 'cat_formatting',
    title: 'FORMATTING FUNDAMENTALS',
    clues: [
      {
        id: 'fmt_200',
        value: 200,
        question: 'This non-printing character looks like a backwards "P" and represents the end of a paragraph.',
        answer: 'What is a Pilcrow (or Paragraph Mark)?'
      },
      {
        id: 'fmt_400',
        value: 400,
        question: 'To modify the appearance of all headings in a document at once, you should modify this.',
        answer: 'What is a Style?'
      },
      {
        id: 'fmt_600',
        value: 600,
        question: 'This feature ensures that a paragraph is not separated from the paragraph that follows it on the next page.',
        answer: 'What is "Keep with next"?'
      },
      {
        id: 'fmt_800',
        value: 800,
        question: 'This specific type of break is required to change page orientation from Portrait to Landscape within the same document.',
        answer: 'What is a Section Break (Next Page)?'
      },
      {
        id: 'fmt_1000',
        value: 1000,
        question: 'Keyboard shortcut to insert a hard page break.',
        answer: 'What is Ctrl + Enter?'
      }
    ]
  },
  {
    id: 'cat_legal_refs',
    title: 'CITATIONS & TABLES',
    clues: [
      {
        id: 'ref_200',
        value: 200,
        question: 'This feature automatically generates a list of cases, statutes, and other authorities cited in a legal brief.',
        answer: 'What is a Table of Authorities (TOA)?'
      },
      {
        id: 'ref_400',
        value: 400,
        question: 'Before generating a Table of Authorities, you must do this to each citation in the text.',
        answer: 'What is "Mark Citation"?'
      },
      {
        id: 'ref_600',
        value: 600,
        question: 'This feature creates small numbers in the text that link to explanations at the bottom of the page.',
        answer: 'What are Footnotes?'
      },
      {
        id: 'ref_800',
        value: 800,
        question: 'When creating a Table of Contents, Word typically looks for text formatted with these.',
        answer: 'What are Heading Styles (Heading 1, Heading 2, etc.)?'
      },
      {
        id: 'ref_1000',
        value: 1000,
        question: 'The shortcut keys to mark a selected citation for the Table of Authorities.',
        answer: 'What is Alt + Shift + I?'
      }
    ]
  },
  {
    id: 'cat_collab',
    title: 'REVIEW & PROTECT',
    clues: [
      {
        id: 'col_200',
        value: 200,
        question: 'This mode highlights edits made by different users in different colors.',
        answer: 'What is Track Changes?'
      },
      {
        id: 'col_400',
        value: 400,
        question: 'You use this pane to see a vertical list of all changes and comments in a document.',
        answer: 'What is the Reviewing Pane?'
      },
      {
        id: 'col_600',
        value: 600,
        question: 'This feature allows you to view two versions of a document side-by-side to identify differences.',
        answer: 'What is Compare?'
      },
      {
        id: 'col_800',
        value: 800,
        question: 'To remove personal data like document author and editing time before sending a file to opposing counsel, you use this tool.',
        answer: 'What is the Document Inspector (or Inspect Document)?'
      },
      {
        id: 'col_1000',
        value: 1000,
        question: 'Feature used to permanently blackout sensitive information, preventing it from being recovered.',
        answer: 'What is Redact (or Mark for Redaction)?'
      }
    ]
  },
  {
    id: 'cat_philly',
    title: 'PA & PHILLY RULES',
    clues: [
      {
        id: 'phil_200',
        value: 200,
        question: 'According to PA Rule 204.1, this is the minimum font size required for appellate briefs.',
        answer: 'What is 14 point?'
      },
      {
        id: 'phil_400',
        value: 400,
        question: 'Philadelphia Civil Rule *205.2(b) requires that all filings be made in this digital file format.',
        answer: 'What is PDF (Portable Document Format)?'
      },
      {
        id: 'phil_600',
        value: 600,
        question: 'This specific numbered list format is commonly used along the left margin of Pleading Paper.',
        answer: 'What are Line Numbers?'
      },
      {
        id: 'phil_800',
        value: 800,
        question: 'In PA filings, this Latin term signifies the place where an affidavit is sworn (e.g., "Commonwealth of Pennsylvania, County of Philadelphia").',
        answer: 'What is the "Scilicet" (or "ss.")?'
      },
      {
        id: 'phil_1000',
        value: 1000,
        question: 'This Word feature is essential when a brief requires Roman Numerals for the introductory pages and Arabic Numerals for the body.',
        answer: 'What are Section Breaks (for Page Number formatting)?'
      }
    ]
  },
  {
    id: 'cat_shortcuts',
    title: 'SHORTCUTS',
    clues: [
      {
        id: 'short_200',
        value: 200,
        question: 'Ctrl + C and Ctrl + V.',
        answer: 'What is Copy and Paste?'
      },
      {
        id: 'short_400',
        value: 400,
        question: 'Ctrl + Z.',
        answer: 'What is Undo?'
      },
      {
        id: 'short_600',
        value: 600,
        question: 'Ctrl + F (or Ctrl + H).',
        answer: 'What is Find (or Replace)?'
      },
      {
        id: 'short_800',
        value: 800,
        question: 'Ctrl + K.',
        answer: 'What is Insert Hyperlink?'
      },
      {
        id: 'short_1000',
        value: 1000,
        question: 'Shift + F3.',
        answer: 'What is Change Case (toggle between upper, lower, and title case)?'
      }
    ]
  },
  {
    id: 'cat_adv',
    title: 'ADVANCED LEGAL',
    clues: [
      {
        id: 'adv_200',
        value: 200,
        question: 'This feature automatically replaces "teh" with "the".',
        answer: 'What is AutoCorrect?'
      },
      {
        id: 'adv_400',
        value: 400,
        question: 'Used to send the same letter to multiple clients by pulling data from an Excel spreadsheet.',
        answer: 'What is Mail Merge?'
      },
      {
        id: 'adv_600',
        value: 600,
        question: 'This special character, created by Ctrl+Shift+Space, prevents two words from separating at the end of a line.',
        answer: 'What is a Non-breaking Space?'
      },
      {
        id: 'adv_800',
        value: 800,
        question: 'A reusable block of text (like a standard notary block) that can be inserted quickly.',
        answer: 'What is Quick Parts (or AutoText)?'
      },
      {
        id: 'adv_1000',
        value: 1000,
        question: 'This symbol (§) is often inserted using the Symbol menu or a keyboard shortcut.',
        answer: 'What is the Section Sign?'
      }
    ]
  }
];