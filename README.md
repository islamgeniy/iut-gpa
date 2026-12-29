<p align="center">
  <img src="assets/logo.png" width="96" height="96" alt="A+ with a graduation cap">
</p>

<h1 align="center">IUT GPA Calculator</h1>

<p align="center">
  Plan a semester, try different grades and track your cumulative GPA on a 4.5 scale.
</p>

<p align="center"><strong><a href="https://islamgeniy.github.io/iut-gpa/">Open the calculator</a></strong></p>

## Screenshots

Spring 2027 with sample grades. Open either screenshot for a closer look.

| Desktop | iPhone 13 |
|:---:|:---:|
| [![Desktop calculator with six courses and a 4.28 GPA](assets/desktop.png)](assets/desktop.png) | [![iPhone 13 with a row of grade buttons for each course](assets/iphone.png)](assets/iphone.png) |

## All semesters

Choose **All semesters** in the semester menu to see the full course list. Each heading shows the semester GPA and graded credits. The cumulative GPA stays visible as you scroll and updates as you select grades. Edits carry over to individual semesters.

The overview counts every graded course once, including unassigned senior courses. Leave future grades blank to see only completed results.

## Try a semester

1. Choose a semester. The calculator opens on Spring 2027 with six courses and 16 credits.
2. Select a grade for each course you want to include. Click or tap any grade from **A+** to **F**. Select the same grade again to clear it.
3. Tap the number under **Target GPA** to set your goal. After you enter a grade, the calculator shows the average you need on the remaining credits.
4. Use **Add course** or the pencil icon to adjust names and credits. To schedule a senior course, open **Senior Year · Unassigned** and use the pencil to choose Fall 2027 or Spring 2028.

The course list is a starting point for one study plan at Inha University in Tashkent. Check it against your registration. This is an independent calculator, and the results are estimates.

## How GPA works

Multiply each grade’s point value by its course credits, add the results and divide by the number of graded credits. An empty grade is excluded. An F counts toward graded credits and contributes zero points.

| Grade | A+ | A0 | B+ | B0 | C+ | C0 | D+ | D0 | F |
|---|---|---|---|---|---|---|---|---|---|
| Points | 4.5 | 4.0 | 3.5 | 3.0 | 2.5 | 2.0 | 1.5 | 1.0 | 0 |

Each grade has its own outline, from blue for A+ through green, yellow and orange to red for F. The selected grade has a solid fill and a checkmark.

For example, a three-credit A+ and a two-credit B+ give **4.10** because (3 × 4.5 + 2 × 3.5) ÷ 5 = 4.10.

**Current GPA** covers the selected semester. **Cumulative GPA** includes every entered grade through that semester, including hypothetical grades. Unassigned senior grades count in the unassigned preview and All semesters.

## Save and transfer grades

Your grades stay in this browser’s local storage. They do not sync automatically. Before clearing browser data or switching devices, choose **Export grades** and keep the JSON file private.

On another device, open the calculator, choose **Import grades** and select the backup. Importing replaces all semesters and targets in that browser. **Reset to defaults** restores the selected semester. Resetting a senior view resets all three senior views together.

## Run locally

Download the repository and open [index.html](index.html) in a browser. Keep the [assets](assets/) folder beside it. No package installation or build step is required.
