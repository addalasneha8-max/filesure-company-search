# Company search page build brief

**Created:** 12/28/2026 14:02:01  
**Updated:** 12/28/2026 16:59:32  
**Exported:** 12/29/2026 12:49:27  
**Link:** [Original chat](<https://claude.ai/chat/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f>)  

## User:

> 12/28/2026 14:02:02

> File: [companies.csv](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/files/c440935f-7de9-4301-b4f2-b1f6456d2504/contents)

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

* Find companies by name, old name or company number, even with a spelling mistake
* Show enough to tell two similar companies apart
* Filter by state and status
* Make it clear when nothing matches, and what to try next

[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long

What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:

* What you built. Open the page and use it, the way a customer would.
* How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
* The decisions you made. What did you choose, and why? What did you decide against?
* How you steered the AI. What did you ask for, and where did you have to change its direction?
* What the AI got wrong. Show us a real example.
* How you fixed it. How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at

* Does it work? We’ll search for misspelt names, old names and near-twins.
* Is it well designed? Would a first-time visitor understand it and enjoy it?
* How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
* Do you understand what you built? Can you explain it simply?

## Assistant:

> 12/28/2026 14:03:09 · claude-sonnet-5-6

> Checking the output format for the search page.

I'll look at the company list first, then build the search page around what the data actually contains.

> Specifying the search scoring and empty-state behavior.

I've built the search page as a plain static site, packaged in `company-search.zip`. My search tests pass (misspelling, former name, partial number, wrong last digit, no match), but **I haven't tried the page in a browser**, so check it on your laptop and phone.

**What the data showed:** the 600 companies have only 424 different names, and some names belong to 5 companies. So each result shows number, state, date, capital, status and former name, with a warning when names are identical.

**Run and publish**
1. Unzip, open the folder, run `python3 -m http.server`, then visit `http://localhost:8000`. Double-clicking `index.html` won't load the data.
2. Push the folder's contents to a public GitHub repository.
3. In the repository, go to Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
4. Open the live link in a private window to confirm it works without signing in.

**Try these before you submit**
- `blue peak`, `Manthan Logistic`, an old name, and part of a number
- A search plus a filter that hides every result
- `private limited`, gibberish, and a very long sentence
- A narrow phone screen

**For your submission**
- **AI chats:** export this chat as Markdown into `ai-chats/`, along with any other chats you used. The empty folder won't appear on GitHub until it has a file.
- **Steering:** so far you've given me only the task brief, and steering is worth the most points (35). Test the page, then tell me what feels wrong or what you'd decide differently, in your own words.
- **Video:** be ready to explain one search from start to finish: CSV → `search()` in `search.js` → filters and results in `app.js`. For "what the AI got wrong", use only problems you actually find.

A good first decision for you: should "Active" companies rank first when two matches are equally close? I chose yes.

> File: [/mnt/user-data/outputs/company-search.zip](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/conversations/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fcompany-search.zip)

## User:

> 12/28/2026 14:13:49

> File: [companies\_1.csv](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/files/55664970-7453-44a2-93d0-d9dd5d70b525/contents)

```text
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Thursday, 31 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
[Send my project](https://careers.filesure.in/project/send)
```

```
Act as a senior full-stack developer and UI/UX designer.

Build a complete, professional company search website for FileSure (filesure.in) using my uploaded companies.csv file.

The website must allow users to search more than 600 companies using:
1. Current company name.
2. Previous company name.
3. Company registration number.
4. Partial words and misspelled words using fuzzy search.

Include:
- Smart search with Fuse.js.
- State and company-status filters.
- Company information table.
- Individual company details.
- CSV download for all companies and filtered results.
- Helpful no-results messages.
- Loading indicators and error handling.
- Responsive desktop and mobile design.

Use React, Vite, Tailwind CSS, Fuse.js and PapaParse.

Use the actual uploaded CSV dataset. Preserve all records. Never generate fake company information. Handle missing previous company names correctly.

DESIGN:
Create a premium corporate website with a white background, navy blue and professional blue accents, modern typography, clean tables, professional status badges, subtle shadows and excellent spacing.

FUNCTIONALITY:
Every search, filter, button, company detail view and CSV download must work correctly. Test the application before completion.

DELIVERABLES:
- Complete working source code.
- Professional project folder structure.
- package.json.
- README.md.
- GitHub-ready repository.
- Free deployment preparation for Vercel or Netlify.
- Simple installation and deployment instructions.

Do not give me only a tutorial or sample code. Build the actual complete application with all required files. Do not leave placeholders or unfinished features.

I am a beginner, so explain how to run the website in VS Code, upload it to GitHub and deploy it publicly.

The final result must look like a real professional company-information search platform suitable for Chartered Accountants, lawyers and business owners.
```

## Assistant:

> 12/28/2026 14:20:19 · claude-sonnet-5-6

> Checking the build and search logic for the app.

I'll rebuild it in React with your stack, using your CSV, then build and test it before handing it over.

> Preparing the reply on packaging and presenting the results.

I've built the React app with your stack; it's in `filesure-company-search.zip` and replaces the earlier plain version. The 10 search tests and the production build pass. In a test browser at laptop and phone widths, search, details, filtered CSV download and the no-match message worked, with no page errors.

I didn't click-test "Download all", page buttons, "Copy number" or the loading error, and fonts were blocked in the test. Please check those yourself.

**1. Run it in VS Code**
- Install Node.js (LTS version) and VS Code.
- Unzip, then choose File → Open Folder and pick the `fs` folder.
- Open Terminal → New Terminal and type `npm install`, then `npm run dev`.
- Open the address it shows, usually `http://localhost:5173`.

**2. Upload to GitHub**
- Create a new, empty, public repository on github.com.
- Run these one by one, using your repository link:
```
git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
```

**3. Put it online with Vercel**
- Sign in to vercel.com with GitHub.
- Choose Add New → Project, import your repository and click Deploy.
- Open the live link in a private window to check it works without signing in.

`README.md` also has the Netlify steps.

**Before you send it (due Thursday, 31 December, 11:59 pm IST)**
- Export this whole chat as Markdown into `ai-chats/`, then commit and push again.
- Try `Manthan Logistic`, `Everline Foods`, `100411` and some nonsense text. Note anything that looks wrong and tell me. That gives you real examples for the video.
- Learn the path of one search: CSV → PapaParse → `search.js` → filters in `App.jsx` → table.

> File: [/mnt/user-data/outputs/filesure-company-search.zip](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/conversations/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ffilesure-company-search.zip)

## User:

> 12/28/2026 16:32:02

I need to submit this FileSure project for an assignment.

Please help me export our complete original conversation about building the FileSure company search website, including my prompts and your responses, in Markdown (.md) format.

Requirements:
1. Preserve the original conversation exactly.
2. Include all project-related discussions, code explanations, and decisions.
3. Do not summarize, rewrite, or fabricate any messages.
4. Keep the original order of messages.
5. Help me save it as claude-conversation.md inside my project's ai-chats folder.

If you cannot directly export or create the file, explain how I can download the original conversation.

## Assistant:

> 12/28/2026 16:32:14 · claude-sonnet-5-6

> Weighing how to explain exporting the chat.

I'll check the current export options so you get the right steps.

> Weighing a browser extension's risks to warn about.

I shouldn't type out the chat for you. Your task rules call that a rewrite, not the chat, and I couldn't guarantee it was word for word. Export it directly instead.

**Easiest way: a browser extension**
1. Open claude.ai in Chrome on a laptop.
2. In the Chrome Web Store, search "Claude chat export Markdown". Check the reviews and permissions before installing, because it can read your chats.
3. Open this chat and export it as Markdown.
4. Rename the file to `claude-conversation.md`.
5. Move it into your project's `ai-chats` folder (inside `fs`).

**Check the file**
- Your first task message and your long React prompt are both there in full.
- My replies are there, in the same order.
- Don't edit anything.

**Upload it** (after your first GitHub push)
```
git add ai-chats
git commit -m "Add AI chat"
git push
```
Then open the file on GitHub to make sure it's there. Export again just before you submit, so later messages are included. Also export any other AI chats you used for this task, with different file names.

**Share link:** the task asks for this too. Use the Share button in this chat and copy the link.

**Backup: Claude's official export**On the web or desktop app, go to Settings > Privacy, click "Export data", and you'll get a download link by email. The link expires after 24 hours. It exports your account data, not just this chat, and it isn't Markdown. Don't upload that whole download to your public repository. If the extension fails, I can give you a small script that pulls only this chat into Markdown without changing any words.

---

**Sources:**

- [9450526 how can i export my claude data](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)
- [support.claude.com](https://support.claude.com/en/articles/9450526)
- [support.claude.com](https://support.claude.com/en/articles/9450526])
- [9450526 how do i export my claude data](https://support.claude.com/en/articles/9450526-how-do-i-export-my-claude-data)
- [9450526 export your claude dataGoogle](https://support.claude.com/en/articles/9450526-export-your-claude-dataGoogle)
- [9450526 how can i export my data](https://support.claude.com/en/articles/9450526-how-can-i-export-my-data)
- [9450526 export your claude data](https://support.claude.com/en/articles/9450526-export-your-claude-data)
- [9450526 how can i export my claude data](https://privacy.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)
- [9450526 how can i export my claude ai data](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-ai-data)
- [privacy.claude.com](https://privacy.claude.com/en/articles/9450526)
- [9450526 how to export your claude data](https://support.claude.com/en/articles/9450526-how-to-export-your-claude-data)
- [9450526 exporting your claude data](https://support.claude.com/en/articles/9450526-exporting-your-claude-data)
- [9450526 how to export your claude data](https://privacy.claude.com/en/articles/9450526-how-to-export-your-claude-data)
- [# Export your Claude data](https://support.claude.com/en/articles/9450526-export-your-claude-data.md)
- [9450526 how can i export my claude ai data%3E](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-ai-data%3E)
- [9450526 how can i export my conversations with claude](https://support.claude.com/en/articles/9450526-how-can-i-export-my-conversations-with-claude)
- [9450526 export your claude data](https://privacy.claude.com/en/articles/9450526-export-your-claude-data)
- [9450526 how can i get a copy of my claude data](https://support.claude.com/en/articles/9450526-how-can-i-get-a-copy-of-my-claude-data)
- [How do I export my Claude data?](https://ai.syracuse.edu/ai-help/claude-export-data.html)
- [9450526 how can i export my claude ai data](https://privacy.claude.com/en/articles/9450526-how-can-i-export-my-claude-ai-data)

## User:

> 12/28/2026 16:50:29

I recommend a professional fintech / corporate-data platform style, suitable for CAs, lawyers and business owners.
The changes I want for your website

1. Header: Professional FileSure logo and navigation.
2. Main section: A strong heading such as "Find Company Information. Faster."
3. Search: Large, modern search bar with a clear search button.
4. Filters: Better-designed state and company-status filters.
5. Results: Professional company table with readable columns.
6. Company details: Clean presentation of company information.
7. Responsive design: Excellent appearance on laptop and mobile.
8. Footer: Professional footer with project information.

Let's do it
Open your Claude conversation where you built FileSure and paste the redesign prompt I gave you above.
One important instruction: Keep the existing 600-company dataset, fuzzy search, filters, download functionality and all working features. Only improve the design and user experience.

## Assistant:

> 12/28/2026 16:51:37 · claude-sonnet-5-6

> Checking the project files before editing the interface.

I'll redesign it here, changing the look and layout while keeping the data, search and downloads as they are.

> Packaging the zip and checking the README.

I've redesigned the site, and it's packaged in `filesure-redesign.zip`.

**What changed**
- A logo and navigation at the top.
- The heading "Find Company Information. Faster."
- A large search bar with a Search button and example searches.
- State filter and clickable status buttons.
- A "View details" link and a cleaner details box.
- A footer that says this is a demo with made-up data, not an official FileSure service.

The logo is a simple one I drew, not FileSure's real logo.

**What I checked:** the 10 search tests and the build pass. In a test browser at laptop and phone widths, "Export all" gave all 600 companies, and page 2, "Copy number", search with the Active filter and the load error message worked. I looked at the laptop screen, but not the new phone layout, so check that on your phone.

**To update your project**
1. Replace your `src` folder with the one in the new zip. This keeps your `ai-chats` folder and Git history. If you edited files in `src` yourself, save a copy first.
2. Run `npm run dev` and look at the page.
3. Then upload it:
```
git add src
git commit -m "Redesign interface"
git push
```

If another AI gave you the redesign advice, export that chat into `ai-chats/` too. The task asks for every AI conversation.

For your video, decide what you like and dislike in this design. For example, are the status buttons better than a dropdown on your phone?

> File: [/mnt/user-data/outputs/filesure-redesign.zip](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/conversations/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ffilesure-redesign.zip)

## User:

> 12/28/2026 16:54:04

no i just want to change the code tell me where to change

## Assistant:

> 12/28/2026 16:54:10 · claude-sonnet-5-6

> Locating the text to search for in each file.

Open your project folder in VS Code. Press **Ctrl+F** (**Cmd+F** on Mac) to find the text shown below.

**`src/App.jsx`**
- Logo and navigation: find `<header`
- Main heading: find `<h1`
- Search bar: find `placeholder=`
- State and status filters: find `<select`
- Download buttons: find `download(`
- Footer: find `<footer`

**Other files**
- Colours: `src/index.css`, find `--color-navy` and `--color-brand`
- Results table: `src/components/CompanyTable.jsx`
- Company details box: `src/components/CompanyDialog.jsx`
- Status badge colours: `src/components/Status.jsx`
- Search logic: `src/lib/search.js` (leave this alone for design changes)

**Example: change the heading**

Change only the words between `>` and `</h1>`:
```
<h1 className="...">Your new heading</h1>
```

Save with **Ctrl+S**. If `npm run dev` is running, the page updates by itself.

If you want the full redesign, copying the new `src` folder is easier than editing by hand. What do you want to change first?

## User:

> 12/28/2026 16:54:36

whatt\

## Assistant:

> 12/28/2026 16:54:38 · claude-sonnet-5-6

Sorry, that was confusing. Here it is in 3 steps:

1. In VS Code, open your project folder.
2. On the left, open `src`, then click `App.jsx`.
3. Press **Ctrl+F**, type `Find a company` or `Find Company`, and you'll land on the heading. Change the words and press **Ctrl+S**.

That's how you change any text on the page.

**What do you want to change?** For example: the heading, the colour, the search bar or the footer. Tell me one, and I'll give you the exact line to replace.

## User:

> 12/28/2026 16:55:08

codeeeeeeeeee

## Assistant:

> 12/28/2026 16:55:12 · claude-sonnet-5-6

> Choosing the App.jsx file for the redesign.

Here are the code files, so you can copy and paste them.

> Presented file

Replace these 3 files in your project. For each one, open the new file, select all (**Ctrl+A**) and copy. Then open your old file, select all, paste and save (**Ctrl+S**).

| New file | Paste it into |
|---|---|
| `App.jsx` | `src/App.jsx` |
| `CompanyTable.jsx` | `src/components/CompanyTable.jsx` |
| `CompanyDialog.jsx` | `src/components/CompanyDialog.jsx` |

Then run:
```
npm run dev
```

If you see a red error, copy it and send it to me.

> File: [/home/claude/fs/src/App.jsx](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/conversations/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f/wiggle/download-file?path=%2Fhome%2Fclaude%2Ffs%2Fsrc%2FApp.jsx)

> File: [/home/claude/fs/src/components/CompanyTable.jsx](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/conversations/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f/wiggle/download-file?path=%2Fhome%2Fclaude%2Ffs%2Fsrc%2Fcomponents%2FCompanyTable.jsx)

> File: [/home/claude/fs/src/components/CompanyDialog.jsx](https://claude.ai/api/organizations/a2de0468-ba6f-4cce-923a-37df50bfd81c/conversations/69afa8e6-fe8b-3aa5-a0b4-03de9baa5a4f/wiggle/download-file?path=%2Fhome%2Fclaude%2Ffs%2Fsrc%2Fcomponents%2FCompanyDialog.jsx)

## User:

> 12/28/2026 16:58:59

```text
{
  "name": "filesure-company-search",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "filesure-company-search",
      "version": "1.0.0",
      "dependencies": {
        "fuse.js": "^7.5.0",
        "papaparse": "^5.7.2",
        "react": "^19.3.1",
        "react-dom": "^19.3.1"
      },
      "devDependencies": {
        "@tailwindcss/vite": "^4.3.5",
        "@vitejs/plugin-react": "^6.4.0",
        "tailwindcss": "^4.3.5",
        "vite": "^8.4.6"
      }
    },
    "node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/remapping": {
      "version": "2.3.5",
      "resolved": "https://registry.npmjs.org/@jridgewell/remapping/-/remapping-2.3.5.tgz",
      "integrity": "sha512-LI9u/+laYG4Ds1TDKSJW2YPrIlcVYOwi2fUC6xB43lueCjgxV4lffOCZCtYFiH6TNOX+tQKXx97T4IKHbhyHEQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.3.tgz",
      "integrity": "sha512-lhTtjtoEArWBjismtfS761S9Hlyn+nIZqOZVYoZ1Xn82PMNMVnk+jj/NhC4fAXGTs7ydONcJiR5vyQBTMDu27g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@oxc-project/types": {
      "version": "0.164.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.164.0.tgz",
      "integrity": "sha512-1JjEcP70HexWwqyVcprAljkmeuPuX455ayiUrqnbXEt3NeN/N0+qxCkln3Gywccyd625TfmrqY3nwoLyKO6r6g==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@rolldown/binding-android-arm-eabi": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/-/binding-android-arm-eabi-1.6.0.tgz",
      "integrity": "sha512-YMjMgmqf/nk+tzo2uKPmggduG4Ep9PU55Q9neFpo1b22ptLEl0+Ojww4pPh9uFaI7En7ylfX/RUh9WU6RBGq6w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-android-arm64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm64/-/binding-android-arm64-1.6.0.tgz",
      "integrity": "sha512-Arp/Q73KCgnKzor/mYxJe7+Ev3d6aO+hdkK18DdILNRANJ+13MuE5GW6b1msPa56Glselr+WIIMIgvWswbGuMg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-arm64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-arm64/-/binding-darwin-arm64-1.6.0.tgz",
      "integrity": "sha512-kUcrlr6013TFzjkM4tcZfPFRERTn2RsGgrOjdxCCPrp1Qnx1DXN3fwAQDAtfO7i2KzpzcnVc90YSeI3/8KHGhQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-x64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-x64/-/binding-darwin-x64-1.6.0.tgz",
      "integrity": "sha512-3yNPT2FTwiEBdkevHdXKtP8a0Q6voIUrSQFPEoljKSPJYEUZybGKkWM1sOxbkpC7MxGKEfx7QjIZN0Fjd1KQWA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-freebsd-x64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-freebsd-x64/-/binding-freebsd-x64-1.6.0.tgz",
      "integrity": "sha512-76kz89+iJAc5BsCB9/l1+uD0/OcTAEs2sfYD5chqZzYI8Ndpt8omRYrh5PkXfx7ZGtdLj/0QAPOSvMEKiTnVYA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm-gnueabihf": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/-/binding-linux-arm-gnueabihf-1.6.0.tgz",
      "integrity": "sha512-8cKhSRoBx+lZlsSC2wLmxFYRZTdhFL9i2nbmX7X87yV3q0684LJuV/BGLXfegeLq5UDY4I4aaEiMkx3hRaZhlw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/-/binding-linux-arm64-gnu-1.6.0.tgz",
      "integrity": "sha512-UqQU5+Sb1Pz69Owl0aOWPFy0d1n3HAKM5aVATw2nH3IpoZkfMi96p5vJRtjJxEPfPRaA3v5Kdku1ExbeM7lG0A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-musl": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/-/binding-linux-arm64-musl-1.6.0.tgz",
      "integrity": "sha512-i1FzHA/zY03Ri01exOVOjfDEGn2agbJFWcVjUdr13dGHfoLk6L4O/sN/3eyBBhtFJkPamKYols5Z2fIFk7GonA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-ppc64-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/-/binding-linux-ppc64-gnu-1.6.0.tgz",
      "integrity": "sha512-2Yj9aJhXZUXjg832eLgdqx1MFqsLWLC0285bJOPDk8xywNaDMqUo+hDhglwDA0/sj25U0RzB7wGZBxbHGWKxug==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-s390x-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/-/binding-linux-s390x-gnu-1.6.0.tgz",
      "integrity": "sha512-t3ULUwmiMOnCY/g7FlqGJMbjiNZ0L0JcwD9LKQfo+UOVgC2EYStbptS7E0CkyquNAv1RuVISfLgjkLyNo9KIlw==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/-/binding-linux-x64-gnu-1.6.0.tgz",
      "integrity": "sha512-Y9Re7e4aVfA/lfgVMbbMb9+D2d4kZzqnIz1EpfM38anIuz2fE1TkJt+143oXY7qvOk+lyVBxljBXWaWRdUZlCg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-musl": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/-/binding-linux-x64-musl-1.6.0.tgz",
      "integrity": "sha512-OxehJv+vK1JmD950aDJ60SdunzRWgXs3CEu0L7TSObEN9KLfK6ivszN2t7U+Yyd5oFK7ltkkfd3IAdio5triJw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-openharmony-arm64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/-/binding-openharmony-arm64-1.6.0.tgz",
      "integrity": "sha512-RaxEZO6i52uiwpySyPtHtt+5piyxCGuK+3wKiR79rYpEa8S0/4ckQ4589m8yhRZuRWuZo8JsmfhT/LDF8GbLCA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-wasm32-wasi": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/-/binding-wasm32-wasi-1.6.0.tgz",
      "integrity": "sha512-YNbCfRtylAMEQkflmrQoUXmkmJ1lURu/Fm7SWHw3Pb3ZRhnFiOc4Ma+57/qHGF2tiQfOW/3J7gUk6xHpzw1Maw==",
      "cpu": [
        "wasm32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@oxc-project/types": "0.164.0"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      }
    },
    "node_modules/@rolldown/binding-win32-arm64-msvc": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/-/binding-win32-arm64-msvc-1.6.0.tgz",
      "integrity": "sha512-8sFFBSzh/1HOH31mK2lvjVKsWB/nWS8SpxV/WmaJEsvhr2xQ4umPknatY2vDVPlq/L8om65dGZyRDlnz5gwD1Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-win32-x64-msvc": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/-/binding-win32-x64-msvc-1.6.0.tgz",
      "integrity": "sha512-LQWydeQypYkdXkFeOVqhzvqajAsiVGaUdwOSa4lojwYv17SNCpelIPhLeTiZt3suqe8SEk1toilbAw77g3pRAw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.1.2.tgz",
      "integrity": "sha512-9r1cDtD0TxNBF9lVoW3Xj29xy+K+6581w4SN++wpqCDp+PG7i6hL1iU6H3pxy0ULkApALahn4s8uvN/AsKAIWA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@tailwindcss/node": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/node/-/node-4.3.5.tgz",
      "integrity": "sha512-yT53FzV4ke0cr/BguDxhWMpm5MJu1O2muzk+tKw6lKHjODAsYArBbWwFbJiaksfzFv1tpkO9QHGzmfs1hJT66g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/remapping": "^2.3.5",
        "enhanced-resolve": "^5.24.5",
        "jiti": "^2.7.0",
        "lightningcss": "1.33.0",
        "magic-string": "^1.1.0",
        "source-map-js": "^1.2.1",
        "tailwindcss": "4.3.5"
      }
    },
    "node_modules/@tailwindcss/oxide": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide/-/oxide-4.3.5.tgz",
      "integrity": "sha512-PynqGLZsZvwM9tqD/CUxkOIfyd6K5elZ2MooauzJryP/UqXYgi3yYbtt3N0Xe+MHV/eFKPFQCEfIKAqlAS1CBg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 20"
      },
      "optionalDependencies": {
        "@tailwindcss/oxide-android-arm64": "4.3.5",
        "@tailwindcss/oxide-darwin-arm64": "4.3.5",
        "@tailwindcss/oxide-darwin-x64": "4.3.5",
        "@tailwindcss/oxide-freebsd-x64": "4.3.5",
        "@tailwindcss/oxide-linux-arm-gnueabihf": "4.3.5",
        "@tailwindcss/oxide-linux-arm64-gnu": "4.3.5",
        "@tailwindcss/oxide-linux-arm64-musl": "4.3.5",
        "@tailwindcss/oxide-linux-x64-gnu": "4.3.5",
        "@tailwindcss/oxide-linux-x64-musl": "4.3.5",
        "@tailwindcss/oxide-wasm32-wasi": "4.3.5",
        "@tailwindcss/oxide-win32-arm64-msvc": "4.3.5",
        "@tailwindcss/oxide-win32-x64-msvc": "4.3.5"
      }
    },
    "node_modules/@tailwindcss/oxide-android-arm64": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-android-arm64/-/oxide-android-arm64-4.3.5.tgz",
      "integrity": "sha512-Se0z5xMqcSQanJD1IYmO0cGpK3iv0fp3ZsIT7xRJZ1Da5PghvNoc46zz4jIQn+aan3dV9T8AermFNN9QPmsh0Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-darwin-arm64": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-darwin-arm64/-/oxide-darwin-arm64-4.3.5.tgz",
      "integrity": "sha512-UPrgTDuUbvmqGMZuCnmI3FKee/tYKzKdp00/kuB4oSGB213VYg8QTdF7lVhnPoBXq/mIfJ+ILoBFqNOboWcMwQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-darwin-x64": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-darwin-x64/-/oxide-darwin-x64-4.3.5.tgz",
      "integrity": "sha512-E+p7HEtjI0b8D7kbbWxH067cGui6d4c79COGko9fAPVE3rwc1E7ld2HFCbaG86AOGWS5VKQYqZOaf38ya4uxTQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-freebsd-x64": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-freebsd-x64/-/oxide-freebsd-x64-4.3.5.tgz",
      "integrity": "sha512-yWEWcWyAG7rWOcTpJTjdhQ3pcaFY2h+0bqTRfgU3G2fz87ZU3AKdvdZKhslD+kyHnjBUWKvNdRYwIYC5dI1tIg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-linux-arm-gnueabihf": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-linux-arm-gnueabihf/-/oxide-linux-arm-gnueabihf-4.3.5.tgz",
      "integrity": "sha512-WmeVjtJhZlr+smpqcdR2kQkkn6arHIJnUIBxTO2EJcTLGY1ecVXNo2hbSn8xc0IH2aEtys936iMWKGyj0GaKnA==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-linux-arm64-gnu": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-linux-arm64-gnu/-/oxide-linux-arm64-gnu-4.3.5.tgz",
      "integrity": "sha512-DTCSyucc6ShMp1QMqV5R94Z7xlgNgUzkGmFF1rL5HH2Qjy4eSmEqy+YLGkqqYvWa4sILtgrBt1JjRKbneQtiFQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-linux-arm64-musl": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-linux-arm64-musl/-/oxide-linux-arm64-musl-4.3.5.tgz",
      "integrity": "sha512-H9lsvO4x9E4nE4Hi8h7NHHw0O/kcVSu+iOyFHNGdYzazGgDjFHZbE6S3hQ8kMcbNXSBlMdNi67LV5EVqtpaJtw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-linux-x64-gnu": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-linux-x64-gnu/-/oxide-linux-x64-gnu-4.3.5.tgz",
      "integrity": "sha512-4uxQvtBvPuIdl13WfUBj9xMZHH14PtHZ8OZdtLmdyDtG66sCa1t599NZT+jagkUzRtWhuul1qRZQ1nAJscXN5g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-linux-x64-musl": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-linux-x64-musl/-/oxide-linux-x64-musl-4.3.5.tgz",
      "integrity": "sha512-0JQAzs7jwbA7O6+z/adU+Jk3AXwsu3npAhtr5escXS7TqEqWcaDV7qHuI+0Vy/KQRuVGnLQREcSJWYauyV3oqg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-wasm32-wasi/-/oxide-wasm32-wasi-4.3.5.tgz",
      "integrity": "sha512-OJhFmlEfdzMr+avACdi40RPtnkW0B6hXyxL/8r+tnEHBWZji36CYRjEXrrvgBmaYsD3oEOBqwYFRKsYvzFe7Bw==",
      "bundleDependencies": [
        "@napi-rs/wasm-runtime",
        "@emnapi/core",
        "@emnapi/runtime",
        "@tybys/wasm-util",
        "@emnapi/wasi-threads",
        "tslib"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/core": "^1.11.3",
        "@emnapi/runtime": "^1.11.3",
        "@emnapi/wasi-threads": "^1.2.3",
        "@napi-rs/wasm-runtime": "^1.2.2",
        "@tybys/wasm-util": "^0.10.3",
        "tslib": "^2.8.1"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi/node_modules/@emnapi/core": {
      "version": "1.11.3",
      "dev": true,
      "inBundle": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/wasi-threads": "1.2.3",
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi/node_modules/@emnapi/runtime": {
      "version": "1.11.3",
      "dev": true,
      "inBundle": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi/node_modules/@emnapi/wasi-threads": {
      "version": "1.2.3",
      "dev": true,
      "inBundle": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi/node_modules/@napi-rs/wasm-runtime": {
      "version": "1.2.2",
      "dev": true,
      "inBundle": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@tybys/wasm-util": "^0.10.3"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      },
      "peerDependencies": {
        "@emnapi/core": "^1.7.1 || ^2.0.0-alpha.3",
        "@emnapi/runtime": "^1.7.1 || ^2.0.0-alpha.3"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi/node_modules/@tybys/wasm-util": {
      "version": "0.10.3",
      "dev": true,
      "inBundle": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@tailwindcss/oxide-wasm32-wasi/node_modules/tslib": {
      "version": "2.8.1",
      "dev": true,
      "inBundle": true,
      "license": "0BSD",
      "optional": true
    },
    "node_modules/@tailwindcss/oxide-win32-arm64-msvc": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-win32-arm64-msvc/-/oxide-win32-arm64-msvc-4.3.5.tgz",
      "integrity": "sha512-9o8jgthi+QE5eandnboiJT64VQfnIArfZzSTdgbhEK5aafdiu2jTW9Honi/mwYHxBZuH1vAC57IFyrh+0iK5Gg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/oxide-win32-x64-msvc": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/oxide-win32-x64-msvc/-/oxide-win32-x64-msvc-4.3.5.tgz",
      "integrity": "sha512-XiKFfIy1RWe7qK4WqByxNW7Oz1/nkOy8o/BWhHminyV1PmpUd8Eedj5v2A8h2kpqeVlz6xRnwk9Fr/ZXNLcZfg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/vite": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/@tailwindcss/vite/-/vite-4.3.5.tgz",
      "integrity": "sha512-BCNiY0a1ZjdOHVqw7kyb7U72BwfMF3dfUuN+tQsLWky/J5JOI/r7abibglXfygrZhVO/3u3V+E25kkKTeMkXaQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@tailwindcss/node": "4.3.5",
        "@tailwindcss/oxide": "4.3.5",
        "tailwindcss": "4.3.5"
      },
      "peerDependencies": {
        "vite": "^5.2.0 || ^6 || ^7 || ^8"
      }
    },
    "node_modules/@vitejs/plugin-react": {
      "version": "6.4.0",
      "resolved": "https://registry.npmjs.org/@vitejs/plugin-react/-/plugin-react-6.4.0.tgz",
      "integrity": "sha512-U2On1kEbvl6L9okr8m5FMTwYmw/FWRStnoiDDJ0LrQFX7MlwliwaauD8xlBwCRGc+GcqqNdymcKd0fdDpAnbfw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@rolldown/pluginutils": "^1.1.2"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "peerDependencies": {
        "@rolldown/plugin-babel": "^0.1.7 || ^0.2.0 || ^0.3.0",
        "babel-plugin-react-compiler": "^1.0.0",
        "oxc-transform-react": ">=0.152.0 <0.165.0",
        "vite": "^8.0.0"
      },
      "peerDependenciesMeta": {
        "@rolldown/plugin-babel": {
          "optional": true
        },
        "babel-plugin-react-compiler": {
          "optional": true
        },
        "oxc-transform-react": {
          "optional": true
        }
      }
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/enhanced-resolve": {
      "version": "5.27.3",
      "resolved": "https://registry.npmjs.org/enhanced-resolve/-/enhanced-resolve-5.27.3.tgz",
      "integrity": "sha512-2NjfiEb9rnQdwYRribMsOKy+XV7pCs4tMw3Irqmdfw6re4dHxGdTkrbdXH54kdkOy2SOPN191ORPDpWN4K9zQQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "graceful-fs": "^4.2.4",
        "tapable": "^2.3.3"
      },
      "engines": {
        "node": ">=10.13.0"
      }
    },
    "node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/fuse.js": {
      "version": "7.5.0",
      "resolved": "https://registry.npmjs.org/fuse.js/-/fuse.js-7.5.0.tgz",
      "integrity": "sha512-sQtrEfA+ez/3G0cCZecF70oqpCRttCexYUG4mUrtWL49ULUzUyxokt5kyqwtKzj1270RaKih+hcP3qLcumccow==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/krisk"
      }
    },
    "node_modules/graceful-fs": {
      "version": "4.2.12",
      "resolved": "https://registry.npmjs.org/graceful-fs/-/graceful-fs-4.2.12.tgz",
      "integrity": "sha512-iuyGF2E4oafQfPsRrG2wtY2ILupMhvtdrhzrxB+0VcjsPpSPttpfYdjnGFGsTi5MaJFjI1jOKHPQ6UTbTj9TAw==",
      "dev": true,
      "license": "BlueOak-1.0.0"
    },
    "node_modules/jiti": {
      "version": "2.7.0",
      "resolved": "https://registry.npmjs.org/jiti/-/jiti-2.7.0.tgz",
      "integrity": "sha512-AC/7JofJvZGrrneWNaEnJeOLUx+JlGt7tNa0wZiRPT4MY1wmfKjt2+6O2p2uz2+skll8OZZmJMNqeke7kKbNgQ==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jiti": "lib/jiti-cli.mjs"
      }
    },
    "node_modules/lightningcss": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss/-/lightningcss-1.33.0.tgz",
      "integrity": "sha512-WkUDrojuJs0xkgGf2udWxa3yGBRxPtxUkB79i6aCZLRgc7PM8fZe9TosfPDcvEpQZbuFASnHYmRLBLUbmLOIIA==",
      "dev": true,
      "license": "MPL-2.0",
      "dependencies": {
        "detect-libc": "^2.0.3"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "lightningcss-android-arm64": "1.33.0",
        "lightningcss-darwin-arm64": "1.33.0",
        "lightningcss-darwin-x64": "1.33.0",
        "lightningcss-freebsd-x64": "1.33.0",
        "lightningcss-linux-arm-gnueabihf": "1.33.0",
        "lightningcss-linux-arm64-gnu": "1.33.0",
        "lightningcss-linux-arm64-musl": "1.33.0",
        "lightningcss-linux-x64-gnu": "1.33.0",
        "lightningcss-linux-x64-musl": "1.33.0",
        "lightningcss-win32-arm64-msvc": "1.33.0",
        "lightningcss-win32-x64-msvc": "1.33.0"
      }
    },
    "node_modules/lightningcss-android-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-android-arm64/-/lightningcss-android-arm64-1.33.0.tgz",
      "integrity": "sha512-gEpRTalKdosp4Bb8qWtc2iOgE5SeIHlpS1up9bFq2wAyYhl1UdTObYiHe98zEM9SQvSoqQZ1IQD0JNpg3Ml5pg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-arm64/-/lightningcss-darwin-arm64-1.33.0.tgz",
      "integrity": "sha512-Sciaz8eenNTKn9b3t7+xr0ipTp9YxKQY4npwQ3mrRuL0BAVHBLyZxofhaKBAVtzmtRZ/zTyo0/to4B1uWG/Djg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-x64/-/lightningcss-darwin-x64-1.33.0.tgz",
      "integrity": "sha512-Z5UPAxzrjlWNNyGy6i65cJzzvgJ5D3T6wMvs+gWpY9d7qRhANrxqAp6LhxIgZhWEw18RfJTGcRxjuLIBr+m8XQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-freebsd-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-freebsd-x64/-/lightningcss-freebsd-x64-1.33.0.tgz",
      "integrity": "sha512-QQM/Ti/hQajJwCY+RiWuCZ9sdtI/XQk7nDK5vC8kkdwixezOlDgvDx7+RT+QjK6FcFT4MpsuoBnHIo/O3StRRg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm-gnueabihf": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/-/lightningcss-linux-arm-gnueabihf-1.33.0.tgz",
      "integrity": "sha512-N7FVBe6iS24MlM6R/4RBTxGhQheZGs7tiQ9U32UtF75NzP5Q7xWPRqLBCKxlRQRk3rY1jCIPLzx7WzOhuUIRLQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-gnu/-/lightningcss-linux-arm64-gnu-1.33.0.tgz",
      "integrity": "sha512-j2v/itmy4HlNxlc6voKXYgBqNi0Ng2LShg4z7GufpEgs05P+2suBVyi9I6YHq5uoVFx9ETin3eCEhLVyXGQnKg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-musl/-/lightningcss-linux-arm64-musl-1.33.0.tgz",
      "integrity": "sha512-yiO5ROMuYQgXbC60yjZU5CYSFZGKXL0HFATXt9mHJn1+zW55oCtMI9NfcVhYLMFDL7gV7oBPon/EmMMGg2OvtQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-gnu/-/lightningcss-linux-x64-gnu-1.33.0.tgz",
      "integrity": "sha512-ar+Ju7LmcN0Jo4FpL4hpFybwNG9/3A/Br5KW2n2jyODg3MEZXaDYADdemoNS+BDNfMgKvylJLj4S5tyRActuAg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-musl/-/lightningcss-linux-x64-musl-1.33.0.tgz",
      "integrity": "sha512-RYiYbkokw0trfKqqzfF55lginwEPrD3OJDfTuJzFs1MK6iFnDenaz1fqLLtX4ITG3OktJQXOeTaw1awrBAlZPw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-arm64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-arm64-msvc/-/lightningcss-win32-arm64-msvc-1.33.0.tgz",
      "integrity": "sha512-1K+MPfLSFVpphzpdbfkhlWk6wBrTObBzS2T6db10PNOZgR9GoVsAWzwNyuhUYYbTp23j+4RrncfujZ4uAzXvwA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-x64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-x64-msvc/-/lightningcss-win32-x64-msvc-1.33.0.tgz",
      "integrity": "sha512-OlEICDx/Xl0FqSp4bry8zFnCvGpig3Gl4gCquvYwHuqJKEC1+n9NgDniFvqHGmMv1ZkqDJrDqKKSykTDX+ehuA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/magic-string": {
      "version": "1.5.3",
      "resolved": "https://registry.npmjs.org/magic-string/-/magic-string-1.5.3.tgz",
      "integrity": "sha512-0sEF9Kk18C0lziFk/Dkn8b3q4pCSNp19gNJeWY1FfjMFAjIgq/PgGCq9qzwoTRSVNRkR+lNG0lM7wnsncgmB1w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.6.0"
      }
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/napi-windows-process-start-time": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/napi-windows-process-start-time/-/napi-windows-process-start-time-0.1.0.tgz",
      "integrity": "sha512-zHxhzKsIFu3elch3eFw69WEUGc79DFhbc3nD/WEOzWL/pFFLZRW13EHnuO0c+0YjncE5uCaS9ICHxOBXkb6vPw==",
      "cpu": [
        "x64",
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/papaparse": {
      "version": "5.7.2",
      "resolved": "https://registry.npmjs.org/papaparse/-/papaparse-5.7.2.tgz",
      "integrity": "sha512-yRPSoKeuvndaxIyK7YYBQ0ZA9OvF7DkDIH4PYB5Ro7lUi3nB8hQhqELHlJ1DwyrTa25jORyhyiG0OsN1RbBdhA==",
      "license": "MIT"
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.35",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.35.tgz",
      "integrity": "sha512-BcO2AITrmcLMT9E6ePMePF2b8zIO3bDQrwcojnCZFncJ0V5cdITS09TOST7mj1wm/lCCMPmwkYUX3kY5zdLifA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.3.0"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/react": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react/-/react-19.3.1.tgz",
      "integrity": "sha512-QNhWdt7nrgVWWQG58QuGsAR3jv3Hbe4mb4vz7w2csnHavciZJgda1CPNaldF6eVxv90ud3jUXpKlHL69gO38yw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react-dom/-/react-dom-19.3.1.tgz",
      "integrity": "sha512-Y0bARz53lhEC1NMCASs0/j+faB/zqt3R8hpvg1e8+61ZVJ4UL0UdC4cBbXfZMcIuhrfgeILTLe+ZeBCavQPtKQ==",
      "license": "MIT",
      "dependencies": {
        "scheduler": "^0.28.0"
      },
      "peerDependencies": {
        "react": "^19.3.1"
      }
    },
    "node_modules/rolldown": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/rolldown/-/rolldown-1.6.0.tgz",
      "integrity": "sha512-H0C5vEUKNnSf+RE2ZAx4VHMOX8taWVXwTaQTXVvluKxJyew/IBeyK+WzAIobk4CkV7RGkxb43SVnggpsk4O3MQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@oxc-project/types": "=0.164.0",
        "@rolldown/pluginutils": "^1.0.0"
      },
      "bin": {
        "rolldown": "bin/cli.mjs"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "optionalDependencies": {
        "@rolldown/binding-android-arm-eabi": "1.6.0",
        "@rolldown/binding-android-arm64": "1.6.0",
        "@rolldown/binding-darwin-arm64": "1.6.0",
        "@rolldown/binding-darwin-x64": "1.6.0",
        "@rolldown/binding-freebsd-x64": "1.6.0",
        "@rolldown/binding-linux-arm-gnueabihf": "1.6.0",
        "@rolldown/binding-linux-arm64-gnu": "1.6.0",
        "@rolldown/binding-linux-arm64-musl": "1.6.0",
        "@rolldown/binding-linux-ppc64-gnu": "1.6.0",
        "@rolldown/binding-linux-s390x-gnu": "1.6.0",
        "@rolldown/binding-linux-x64-gnu": "1.6.0",
        "@rolldown/binding-linux-x64-musl": "1.6.0",
        "@rolldown/binding-openharmony-arm64": "1.6.0",
        "@rolldown/binding-wasm32-wasi": "1.6.0",
        "@rolldown/binding-win32-arm64-msvc": "1.6.0",
        "@rolldown/binding-win32-x64-msvc": "1.6.0"
      }
    },
    "node_modules/scheduler": {
      "version": "0.28.0",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.28.0.tgz",
      "integrity": "sha512-juorfCmIkIw8tT+p5BXSm6PJjQF/ycEYmKyzURCIt/RaZIhL+PulbQ9Yu2z1HdOJDdqDTlxA1+xKBmHXJsczAw==",
      "license": "MIT"
    },
    "node_modules/source-map-js": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.3.0.tgz",
      "integrity": "sha512-pdUVfIWcK0kCgK831ibqkZDcL7I9zljjOu0TQFnA+fiQ6y1CYqYB7RkTOHHO45FGMg5P/Mvk/+4ToQ7gAYAL5Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/tailwindcss": {
      "version": "4.3.5",
      "resolved": "https://registry.npmjs.org/tailwindcss/-/tailwindcss-4.3.5.tgz",
      "integrity": "sha512-FcQk9BuffmEHJP2G0XmB2SplU1aLTI7j07Kunk+U74Ny+XiWOtzXz9aujFZ/avntw1e2cOv/3PkgzflQ7gX2vQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/tapable": {
      "version": "2.3.6",
      "resolved": "https://registry.npmjs.org/tapable/-/tapable-2.3.6.tgz",
      "integrity": "sha512-PLvwBVHOkT+I3o03s88ZTNf9xid1+7kS5qGKxIXUsC8iEfpmvRYCzptLiajDcpbS8tVmMUlAFQk9NdgF1UUQWA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/webpack"
      }
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/vite": {
      "version": "8.4.6",
      "resolved": "https://registry.npmjs.org/vite/-/vite-8.4.6.tgz",
      "integrity": "sha512-b1z0zEJbkB03Zew5iB1JBhEDjfukt/W8pSMyfe+nkXt6H5Etws8QMNrupnu2+sbvy8zwHmW7He47DrYXSgpdAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "lightningcss": "^1.33.0",
        "picomatch": "^4.0.7",
        "postcss": "^8.5.35",
        "rolldown": "~1.6.0",
        "tinyglobby": "^0.2.17"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3",
        "napi-windows-process-start-time": "^0.1.0"
      },
      "peerDependencies": {
        "@types/node": "^20.19.0 || >=22.12.0",
        "@vitejs/devtools": "^0.7.1 || ^0.8.0 || ^0.9.0",
        "esbuild": "^0.27.0 || ^0.28.0",
        "jiti": ">=1.21.0",
        "less": "^4.0.0",
        "sass": "^1.70.0",
        "sass-embedded": "^1.70.0",
        "stylus": ">=0.54.8",
        "sugarss": "^5.0.0",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "@vitejs/devtools": {
          "optional": true
        },
        "esbuild": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    }
  }
}
```

## Assistant:

> 12/28/2026 16:59:02 · claude-sonnet-5-6

> Checking the lock file's license entries.

This is `package-lock.json`. **You don't need to change it.** npm creates it automatically to record the package versions your project uses.

- Leave it as it is.
- Upload it to GitHub with your other files.
- Don't paste any of the new code into it.

The 3 new files go here:

- `src/App.jsx`
- `src/components/CompanyTable.jsx`
- `src/components/CompanyDialog.jsx`

After saving them, open the terminal in your project folder and run:
```
npm install
npm run dev
```

Then open the `http://localhost:5173` link it shows.

If you pasted this because something went wrong, send me the **red error message** or a screenshot of it.

## User:

> 12/28/2026 16:59:30

```json
{
  "name": "filesure-company-search",
  "version": "1.0.0",
  "description": "",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "node --test tests/*.test.js"
  },
  "dependencies": {
    "fuse.js": "^7.5.0",
    "papaparse": "^5.7.2",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.3.5",
    "@vitejs/plugin-react": "^6.4.0",
    "tailwindcss": "^4.3.5",
    "vite": "^8.4.6"
  },
  "type": "module",
  "private": true
}
```

## Assistant:

> 12/28/2026 16:59:32 · claude-sonnet-5-6

This is `package.json`, and **it's correct. Don't change anything.**

Save it in the main project folder (the one that contains `src` and `public`). Then in the VS Code terminal, run:

```
npm install
npm run dev
```

Open the `http://localhost:5173` link.

- **If the page opens:** try searching `Quilon Agro`. Then upload to GitHub.
- **If you see red text:** copy it and paste it here. I only need the error, not the project files.

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
