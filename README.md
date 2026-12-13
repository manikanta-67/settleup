# SettleUp

### Smart Expense Splitting & Simplified Debt Settlement

**SettleUp** is a lightweight, privacy-friendly expense-sharing application designed to make splitting shared expenses simple, transparent, and convenient.

Whether you're sharing expenses with friends, roommates, family members, or travel groups, SettleUp helps track who paid, calculate individual balances, and determine an efficient way to settle outstanding amounts with the fewest possible payments.

Built with simplicity and efficiency in mind, SettleUp performs its calculations directly in the browser without requiring external APIs, databases, user accounts, or complicated installation procedures.

---

## Overview

Managing shared expenses can become confusing when multiple people contribute different amounts toward common costs.

Manually calculating who owes whom can take unnecessary time and lead to misunderstandings.

SettleUp simplifies this process by organizing shared expenses, calculating each participant's balance, and generating an optimized settlement plan.

Instead of requiring everyone to repay every individual expense separately, SettleUp uses a settlement algorithm to reduce the number of transactions needed to balance the group's expenses.

## Key Features

- **Group Expense Splitting:** Organize shared expenses among multiple participants.
- **Expense Tracking:** Record expenses and identify who paid for each transaction.
- **Individual Balances:** Calculate how much each participant owes or should receive.
- **Smart Settlement:** Generate an efficient repayment plan.
- **Minimum Transactions:** Reduce the number of payments required to settle group balances.
- **Clear Expense Breakdown:** Understand how shared expenses are distributed.
- **Real-Time Calculations:** Update balances as expenses are added or modified.
- **Simple Interface:** Manage shared expenses without unnecessary complexity.
- **Privacy-Friendly:** No external API keys or database required.
- **Lightweight Architecture:** Built using HTML, CSS, and JavaScript.
- **Automated Testing:** Includes unit tests for core expense calculations.
- **Easy Deployment:** Host the application free using GitHub Pages.

## How It Works

SettleUp follows a straightforward expense-management workflow.

1. **Add Participants:** Create a group by adding the people sharing expenses.
2. **Record Expenses:** Enter the expense amount, description, and person who paid.
3. **Calculate Balances:** The application calculates each participant's net balance based on the recorded expenses and the applicable sharing rules.
4. **Generate Settlements:** The settlement algorithm identifies who needs to pay and who needs to receive money.
5. **Complete Payments:** Follow the suggested settlement plan to balance the group's expenses.

## Smart Settlement Algorithm

One of SettleUp's central features is its ability to simplify outstanding group balances.

Rather than settling every expense individually, the application calculates each participant's net balance.

For example:

| Participant | Net balance |
|---|---:|
| Person A | +₹1,000 |
| Person B | -₹600 |
| Person C | -₹400 |

A possible settlement plan is:

- Person B pays Person A ₹600.
- Person C pays Person A ₹400.

This example demonstrates how multiple expenses can be consolidated into fewer payments.

The goal is to reduce unnecessary transactions while ensuring that the group's total outstanding balances are settled.

*Note: The exact settlement plan depends on the implemented algorithm and its handling of equal or alternative settlement combinations.*

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Expense calculations and interactions |
| Node.js | Running automated tests |
| npm | Test command execution |
| GitHub Pages | Free static hosting |

## Project Architecture

SettleUp follows a modular architecture that separates calculation logic from user-interface functionality.

```text
settleup/
│
├── index.html       # Main application interface
├── style.css        # Application styling
├── core.js          # Expense and settlement logic
├── app.js           # User interface interactions
├── core.test.js     # Unit tests for core logic
├── package.json     # Project metadata and test scripts
├── LICENSE          # MIT License
└── README.md        # Project documentation
```

### Core Components

**1. index.html**

Provides the structure of the SettleUp application and its user-facing interface.

**2. style.css**

Controls the application's appearance, typography, layout, and responsive styling.

**3. core.js**

Contains the main expense calculation and settlement logic.

This module is designed to operate independently in both browser and Node.js environments.

**4. app.js**

Handles user interactions, participant management, expense inputs, and displaying calculated results.

**5. core.test.js**

Contains automated unit tests to verify the correctness of the core expense and settlement calculations.

## Getting Started

SettleUp does not require a complicated setup process.

### Requirements

- A modern web browser.
- Node.js 20 or newer (only for running automated tests).
- Git (optional).

### Run Locally

1. Download or clone the repository.
2. Open the project folder.
3. Locate `index.html`.
4. Open the file in your browser.

That's it!

No backend server, API configuration, database connection, or build process is required.

### Clone the Repository

```bash
git clone https://github.com/manikanta-67/settleup.git
```

```bash
cd settleup
```

Open `index.html` in your browser.

## Running Tests

SettleUp includes automated tests for its core calculation logic.

Ensure Node.js 20 or newer is installed.

Run:

```bash
npm test
```

The test suite helps verify the application's expense calculations and settlement behavior independently of the user interface.

## Deployment with GitHub Pages

SettleUp can be hosted free using GitHub Pages.

### Deployment Instructions

1. Open the repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

GitHub Pages will publish the application as a static website.

No backend hosting or server configuration is required.

## Privacy & Security

SettleUp is designed to work without a backend infrastructure.

- No API keys are required.
- No database is required.
- No account registration is necessary.
- No external expense-management API is required.
- Expense calculations run locally in the browser.

Users should remember that browser-based data may not persist after closing or refreshing the application unless local storage or another persistence mechanism is implemented.

Avoid entering sensitive financial or personal information on shared devices.

## Design Philosophy

SettleUp is built around three principles.

**Simplicity**

Make shared expense management easy to understand and operate.

**Transparency**

Clearly display expenses, individual balances, and settlement suggestions.

**Efficiency**

Reduce unnecessary repayment transactions through optimized settlement calculations.

## Potential Future Improvements

Possible future enhancements include:

- Expense categories.
- Custom expense-sharing ratios.
- Unequal expense splitting.
- Group expense history.
- Downloadable settlement reports.
- Exporting expense summaries.
- Currency selection.
- Improved settlement visualizations.
- Optional expense history persistence.

These are future possibilities and should not be considered implemented features unless available in the current version.

## Contributing

Contributions, bug reports, documentation improvements, and feature suggestions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Run the available tests.
5. Submit a pull request explaining your contribution.

Please maintain the existing lightweight architecture and avoid unnecessary dependencies.

## License

SettleUp is distributed under the **MIT License**.

You are free to use, modify, distribute, and build upon this project according to the terms of the license.

See the `LICENSE` file for complete details.

---

## Project Information

| Property | Details |
|---|---|
| Project Name | SettleUp |
| Category | Expense Management / Financial Utility |
| Architecture | Client-side application |
| Frontend | HTML5, CSS3, JavaScript |
| Core Logic | JavaScript |
| Testing | Node.js |
| Database | Not required |
| External APIs | Not required |
| Build Process | Not required |
| Hosting | GitHub Pages |
| License | MIT |

---

### Simplifying shared expenses, one settlement at a time.

**Developed and maintained by HEILOS.TECH**

GitHub: https://github.com/manikanta-67

*HEILOS.TECH — Engineering Tomorrow.*
