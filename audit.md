# Katalysts AI home page audit

A review of the page's code plus measurements at phone, tablet and desktop widths. It is not user testing. **[Fix first]** marks the items most likely to cost you enquiries.

## Status after the fix pass

The numbers below refer to the list, which describes the earlier version of the page.

- **Fixed:** 1–3, 5, 7, 10–13, 15, 16, 18, 20, 24, 25, 28–33, 35–39, 41–43, 45, 49–51, 55, 57, 61, 62, 66, 74, 91–93
- **Partly fixed:** 4, 19, 26, 40 (draft privacy page), 44 (ready, untested with a real service), 47, 48, 56, 75 (no share image yet)
- **Open:** everything else. Most need real content, accounts, a domain or a business decision; 6, 14, 17 and 27 are design work still to do.

## UI

1. **[Fix first]** Too many effects compete: aurora, globe, shimmer, marquee, tilt, spotlight, button sweep and progress bar.
2. The aurora runs behind body text on every section, so contrast keeps changing.
3. Almost everything is orange, so buttons stand out less.
4. Cards, background and sections are all near-ivory, so their edges are faint.
5. The headline takes four lines on desktop and five on a phone.
6. The globe is decoration and says nothing about your work.
7. On phones the globe sits behind the headline and text.
8. Case study images are empty gradients.
9. Team avatars are empty circles.
10. There is no logo mark, only text.
11. There is no favicon.
12. There are no icons or visuals to tell the four services apart.
13. All section headings use the same animated gradient, so none stands out.
14. System fonts make the type look different on each device and give no brand character.
15. 38 pieces of text are smaller than 15px.
16. The quote card looks like the team cards beside it.
17. The service cards have uneven list lengths, leaving large gaps.
18. The FAQ sits in a narrow left column, unbalanced against the other sections.
19. The stacked process cards are mostly empty space.
20. Stacking hides steps 1 and 2 while you read steps 3 and 4.
21. The yellow draft banner clashes with the palette. Remove it at launch, once the content is real.

## UX

22. **[Fix first]** "Book a 20-min call" only scrolls to a form. No call gets booked.
23. **[Fix first]** The form sends nothing.
24. **[Fix first]** Phones and tablets have no menu. The navigation is just hidden.
25. **[Fix first]** The results start below the first screen on desktop (831px down on an 800px screen) and barely appear on a phone.
26. The case studies start about 1.8 screens down on a phone.
27. The page is 9.7 screens long on a phone.
28. Services appear twice: in the scrolling cards and again under "What we do".
29. The scrolling cards cannot be paused on touch or by keyboard.
30. Text that moves is hard to read.
31. The scrolling cards look clickable but do nothing.
32. Case study cards lift and glow but lead nowhere.
33. Service cards also react to the mouse and lead nowhere.
34. There are no case study or service pages.
35. Buttons that move towards the mouse are slightly harder to aim at.
36. Tilting cards move text while people read it.
37. FAQ rows are 27px tall, small for a thumb.
38. The logo (31px) and buttons (41–42px) are below the common 44px touch guideline.
39. Email and WhatsApp are not clickable.
40. "Privacy policy" and "Cookie policy" are plain text, not links.
41. The form asks for a "work email", which may put off sole traders.
42. The form says nothing about how the details will be used.
43. There is no spam protection.
44. There is no sending, success or failure state for a real submission.
45. There is no skip-to-content link.
46. There is no booking tool showing the visitor's local time.
47. The aurora redraws constantly, which can drain phone batteries.
48. The globe recalculates hundreds of points and lines each frame and may stutter on cheap phones.
49. The headline starts invisible, which delays the first readable view.
50. With reduced motion on, the card rows show every service twice.
51. With reduced motion on, the background is drawn once and can stretch or blank after a resize.

## Psychological

52. **[Fix first]** The numbers, clients and quote are invented. Publishing them would destroy trust and could break advertising law.
53. **[Fix first]** A yellow "sample content" banner tells any visitor that nothing here is real.
54. Thirteen or more services suggest "we do everything".
55. The headline is about you ("We build"), not the visitor's problem.
56. No visitor can see themselves in it, because no industry or company size is named.
57. "With AI" is a common claim and does not set you apart.
58. No face appears near the top.
59. The only quote is near the bottom and has no real name or company.
60. There are no client logos or outside reviews.
61. The risk reversal (30-day fixes) is hidden in a closed FAQ answer.
62. Prices are hidden in a closed FAQ answer too.
63. "Book a call" is a big ask for a first-time visitor. There is no smaller step.
64. The visitor is not told what happens on the call beyond one line.
65. Placeholder details such as "Sample City" and a zero phone number read as a scam if shipped.
66. Heavy effects can read as style covering for missing substance.
67. Three equal stats, three cases and four services give no single thing to remember.
68. The page ends on a form with no final reassurance such as a face or a quote.

## Marketing

69. **[Fix first]** There is no clear difference from other agencies.
70. **[Fix first]** There is no defined target customer.
71. **[Fix first]** There is no analytics or conversion tracking, so you cannot tell whether ads or the page work.
72. There are no landing pages for Google or Meta ad traffic.
73. One page cannot rank well for many different services.
74. The headline and page title contain no specific search phrase.
75. There is no social sharing image or preview data.
76. There is no structured data for search engines.
77. There is no sitemap or robots file.
78. There is no blog or guides.
79. There is no lead magnet, such as a free automation audit.
80. There is no way to capture people who are not ready to call.
81. There are no social media links.
82. There is no live AI demo, although you sell AI agents and chatbots.
83. There are no links to live products you have built.
84. There are no packaged offers, only a list of skills.
85. Virtual assistants sit awkwardly beside software and AI, and may need their own page.
86. There is nothing specific for the UK, Ireland, Australia or the UAE beyond naming them.
87. Prices are only in pounds.
88. There is no urgency or reason to act now. Add one only if it is true.
89. Company registration and address details are missing. UK and Irish companies generally must show them.
90. Prices, the reply time and the warranty are my sample text. Confirm each before publishing.

## Code, which will slow future changes

91. Three colour themes are layered on top of each other, with repeated and unused rules.
92. All styles and scripts are in one file.
93. The reveal effect overrides the cards' border and shadow transitions, so those change abruptly.
