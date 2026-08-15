import { KnowledgeEntry } from '../models/chat.model';

export const AI_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // ─── GENERAL LEDGER ──────────────────────────────────────────────────────────
  {
    id: 'gl-001',
    topic: 'General Ledger',
    keywords: [
      'general ledger', 'gl', 'ledger', 'chart of accounts', 'coa',
      'master record', 'accounts list', 'account numbers', 'posting',
    ],
    shortAnswer: 'The General Ledger is the central accounting record containing all financial transactions of a business.',
    fullAnswer: `Think of the **General Ledger (GL)** as your company's master financial diary — every single transaction gets recorded here.

**Why does it exist?**
Businesses need one authoritative place to see every dollar that moved. The GL is that place.

**What's inside it?**
Every account your business uses falls into one of these 5 types:
1. 🏦 **Assets** — what you own (cash, equipment)
2. 📋 **Liabilities** — what you owe (loans, accounts payable)
3. 🏢 **Equity** — the owner's share
4. 💰 **Revenue** — money earned
5. 💸 **Expenses** — costs of running the business

**How it works — a real example:**
Your company pays $500 for office supplies. The GL records TWO entries:
\`→ DR Supplies Expense (5200)   $500\`
\`→ CR Cash (1000)               $500\`
Every transaction touches at least two accounts. That's **double-entry bookkeeping**.

**The big picture:**
GL → Trial Balance → Financial Statements

The GL feeds everything. Master it and the rest of accounting clicks into place! 💡

*Ready to see how transactions flow through the GL? Try a practice exercise below.*`,
    relatedLessons: [
      { id: 'general-ledger', title: 'General Ledger' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['General Ledger', 'Chart of Accounts', 'Journal Entry', 'Double-Entry Bookkeeping'],
    suggestions: [
      'What is a Chart of Accounts?',
      'How does double-entry bookkeeping work?',
      'What is a journal entry?',
      'What is the trial balance?',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── DEBIT AND CREDIT ────────────────────────────────────────────────────────
  {
    id: 'dc-001',
    topic: 'Debit and Credit',
    keywords: [
      'debit', 'credit', 'dr', 'cr', 'debit credit', 'normal balance',
      'increase decrease', 'left side', 'right side', 'dealer',
      'debit credit rules', 'which side', 'debits equal credits',
    ],
    shortAnswer: 'Debits are entries on the left side of an account; credits are on the right. They have opposite effects depending on the account type.',
    fullAnswer: `Debits and credits confuse almost everyone at first — but once it clicks, it *really* clicks. Let's make it click for you. 🎯

**The simple starting point:**
Every accounting entry has a LEFT side (debit) and a RIGHT side (credit).
They must always be equal. That's it.

**But which side does what?** Here's the key table:

| Account Type | Debit (LEFT) | Credit (RIGHT) |
|---|---|---|
| Asset | ↑ Increases | ↓ Decreases |
| Expense | ↑ Increases | ↓ Decreases |
| Liability | ↓ Decreases | ↑ Increases |
| Equity | ↓ Decreases | ↑ Increases |
| Revenue | ↓ Decreases | ↑ Increases |

**Memory trick — DEALER:**
**D**ividends · **E**xpenses · **A**ssets → increase with **D**ebits
**L**iabilities · **E**quity · **R**evenue → increase with **C**redits

**Walk through a real example:**
You receive $2,000 cash from a customer for work you completed.

*Step 1:* Cash received → Cash (asset) increases → **Debit Cash $2,000** ✓
*Step 2:* Revenue earned → Sales Revenue increases → **Credit Revenue $2,000** ✓
*Step 3:* Check: $2,000 debit = $2,000 credit ✓ Balanced!

**Important:** Debit doesn't mean "good" and credit doesn't mean "bad." They're just directions — left and right.

*Think you've got it? Put it to the test with a practice journal entry below!* 💪`,
    relatedLessons: [
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Debit', 'Credit', 'Double-Entry Bookkeeping', 'Journal Entry'],
    suggestions: [
      'Show me a journal entry example.',
      'What accounts increase with a debit?',
      'Explain the accounting equation.',
      'What is a normal balance?',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── JOURNAL ENTRIES ─────────────────────────────────────────────────────────
  {
    id: 'je-001',
    topic: 'Journal Entries',
    keywords: [
      'journal entry', 'journal entries', 'recording transactions',
      'book entry', 'general journal', 'how to record', 'compound entry',
      'adjusting entry', 'reversing entry', 'correcting entry',
    ],
    shortAnswer: 'A journal entry is the formal record of a financial transaction showing which accounts are debited and credited.',
    fullAnswer: `A **journal entry** is where accounting starts — it's the moment a financial event gets officially recorded.

**Think of it like this:** Every time money moves (or an obligation changes), you write a journal entry to capture *what happened* and *which accounts were affected*.

**The anatomy of every journal entry:**
1. 📅 **Date** — when did it happen?
2. 📤 **Debit account** — listed first, on the left
3. 📥 **Credit account** — listed below, indented right
4. 💲 **Amounts** — must be equal on both sides
5. 📝 **Description** — a brief note for future reference

**Let's build one together:**
*Scenario: You pay $1,500 cash for this month's office rent.*

Ask yourself:
→ What increased? **Rent Expense** (it went up) → **DEBIT**
→ What decreased? **Cash** (you paid it out) → **CREDIT**

\`DR  Rent Expense (5100)    $1,500\`
\`    CR  Cash (1000)                 $1,500\`
\`Narration: Paid office rent for January\`

**Types you'll encounter:**
• **Simple** — one debit, one credit (most common)
• **Compound** — multiple accounts (e.g. one debit, two credits)
• **Adjusting** — recorded at month-end (accruals, depreciation)

After recording, entries get **posted** to the General Ledger where balances are tracked.

*Want to practice? Try the Journal Entry Practice module — it walks you through 10 real scenarios!* ✍️`,
    relatedLessons: [
      { id: 'journal-entries', title: 'Journal Entries' },
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'general-ledger', title: 'General Ledger' },
    ],
    relatedTerms: ['Journal Entry', 'Debit', 'Credit', 'General Ledger'],
    suggestions: [
      'Give me a journal entry example.',
      'What is an adjusting entry?',
      'How does double-entry bookkeeping work?',
      'How do debits and credits work?',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── JOURNAL ENTRY EXAMPLE ───────────────────────────────────────────────────
  {
    id: 'je-002',
    topic: 'Journal Entry Examples',
    keywords: [
      'give me an example', 'example journal entry', 'sample journal entry',
      'show me', 'journal entry for', 'record a sale', 'record a purchase',
      'record rent', 'record salary', 'record depreciation',
    ],
    shortAnswer: 'Here are common journal entry examples you will encounter in accounting practice.',
    fullAnswer: `Here are **5 common journal entry examples** every accounting student should know:

**1. Cash Sale — $2,000**
\`DR  Cash (1000)                $2,000\`
\`CR  Sales Revenue (4000)               $2,000\`

**2. Purchase on Credit — $800 supplies**
\`DR  Supplies Expense (5200)    $800\`
\`CR  Accounts Payable (2000)            $800\`

**3. Pay Rent — $1,500 cash**
\`DR  Rent Expense (5100)        $1,500\`
\`CR  Cash (1000)                        $1,500\`

**4. Record Depreciation — $400/month**
\`DR  Depreciation Expense (5500)  $400\`
\`CR  Accumulated Depreciation (1511)    $400\`

**5. Receive Customer Deposit — $5,000 (not yet earned)**
\`DR  Cash (1000)                $5,000\`
\`CR  Unearned Revenue (2200)            $5,000\`

In each case, **total debits = total credits**. The accounting equation stays balanced.`,
    relatedLessons: [
      { id: 'journal-entries', title: 'Journal Entries' },
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'accounts-payable', title: 'Accounts Payable' },
    ],
    relatedTerms: ['Journal Entry', 'Debit', 'Credit', 'Accounts Payable', 'Unearned Revenue'],
    suggestions: [
      'Try a journal entry practice exercise.',
      'What is unearned revenue?',
      'Explain accounts payable.',
      'What is depreciation?',
    ],
    showPracticeButton: true,
    showQuizButton: false,
  },

  // ─── ACCOUNTS PAYABLE ────────────────────────────────────────────────────────
  {
    id: 'ap-001',
    topic: 'Accounts Payable',
    keywords: [
      'accounts payable', 'ap', 'vendor', 'supplier', 'owe money',
      'invoice', 'pay suppliers', 'net 30', 'net 60', 'current liability',
      'what we owe', 'bills payable', 'trade payable',
    ],
    shortAnswer: 'Accounts Payable represents money a company owes to suppliers for goods or services received but not yet paid.',
    fullAnswer: `**Accounts Payable (AP)** is a current liability — it represents amounts your company owes to vendors or suppliers for goods/services already received, but not yet paid for.

**Key facts:**
• AP appears on the **balance sheet** under Current Liabilities
• Typically due within **30–90 days** (Net 30, Net 60, etc.)
• AP increases when you buy on credit; decreases when you pay

**The AP lifecycle:**
1. Receive goods/services → Record AP (liability created)
2. Review and approve invoice
3. Pay the invoice → AP is cleared

**Journal entries:**
*When you receive $5,000 of inventory on credit:*
\`DR  Inventory (1400)           $5,000\`
\`CR  Accounts Payable (2000)            $5,000\`

*When you pay the vendor:*
\`DR  Accounts Payable (2000)    $5,000\`
\`CR  Cash (1000)                        $5,000\`

**The AP Aging Report** tracks how long invoices have been outstanding — essential for cash flow management.

Paying invoices on time maintains strong supplier relationships and may qualify for early-payment discounts (e.g., 2/10 Net 30 = 2% discount if paid within 10 days).`,
    relatedLessons: [
      { id: 'accounts-payable', title: 'Accounts Payable' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Accounts Payable', 'Liability', 'Working Capital', 'Journal Entry'],
    suggestions: [
      'What is the difference between AP and AR?',
      'What is the AP aging report?',
      'What is working capital?',
      'Explain accounts receivable.',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── ACCOUNTS RECEIVABLE ─────────────────────────────────────────────────────
  {
    id: 'ar-001',
    topic: 'Accounts Receivable',
    keywords: [
      'accounts receivable', 'ar', 'customer owes', 'money owed to us',
      'collect payment', 'invoice customer', 'credit sales', 'days sales outstanding',
      'dso', 'bad debt', 'allowance', 'current asset', 'receivable',
    ],
    shortAnswer: 'Accounts Receivable is the money customers owe your company for goods or services already delivered on credit.',
    fullAnswer: `**Accounts Receivable (AR)** is a current asset — it represents money owed to your company by customers for goods or services already delivered, but not yet paid for.

**Key facts:**
• AR appears on the **balance sheet** under Current Assets
• It reflects earned revenue that hasn't been collected yet
• Companies manage AR through invoicing and collection processes

**The AR lifecycle:**
1. Deliver goods/services → Record AR (asset created)
2. Send invoice to customer
3. Receive payment → AR is cleared

**Journal entries:**
*Invoice a client $8,000 for services rendered:*
\`DR  Accounts Receivable (1200)  $8,000\`
\`CR  Service Revenue (4100)               $8,000\`

*Receive the client's payment:*
\`DR  Cash (1000)                  $8,000\`
\`CR  Accounts Receivable (1200)           $8,000\`

**Important metrics:**
• **AR Aging Report** — categorizes outstanding invoices (0–30, 31–60, 61–90+ days)
• **Days Sales Outstanding (DSO)** — average days to collect; lower is better
• **Allowance for Doubtful Accounts** — estimates uncollectible AR (contra-asset)

The core principle: revenue is recognized when *earned*, not when *cash is received*.`,
    relatedLessons: [
      { id: 'accounts-receivable', title: 'Accounts Receivable' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Accounts Receivable', 'Asset', 'Revenue', 'Allowance for Doubtful Accounts'],
    suggestions: [
      'What is the difference between AP and AR?',
      'What is Days Sales Outstanding?',
      'What is bad debt?',
      'Explain the allowance for doubtful accounts.',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── AP vs AR ────────────────────────────────────────────────────────────────
  {
    id: 'apvsar-001',
    topic: 'Accounts Payable vs Accounts Receivable',
    keywords: [
      // Abbreviated forms
      'difference between ap and ar', 'ap vs ar', 'payable vs receivable',
      'ap ar difference', 'compare ap ar', 'ap ar',
      // Fully spelled out — the most common way users ask this
      'difference between accounts payable and accounts receivable',
      'accounts payable vs accounts receivable',
      'accounts payable and accounts receivable difference',
      'accounts receivable vs accounts payable',
      'difference accounts payable receivable',
      'compare accounts payable accounts receivable',
      'payable receivable difference',
      'payable vs receivable',
    ],
    shortAnswer: 'AP is money your company owes (liability); AR is money owed to your company (asset).',
    fullAnswer: `Great question — this is one of the most common points of confusion in accounting! Let me break it down clearly.

**The one-sentence rule:**
→ **Accounts Payable (AP)** = money *your company owes* to others
→ **Accounts Receivable (AR)** = money *others owe* to your company

Think of it from your company's perspective:
• **You owe** → Payable (it's your liability)
• **They owe you** → Receivable (it's your asset)

---

**Side-by-side comparison:**

| | AP | AR |
|---|---|---|
| Who owes whom? | You owe a supplier | A customer owes you |
| Balance sheet type | **Liability** | **Asset** |
| Normal balance | Credit | Debit |
| Created when | You *buy* on credit | You *sell* on credit |
| Cleared when | You pay the invoice | Customer pays you |
| Cash flow | Cash goes **OUT** | Cash comes **IN** |

---

**Real-world example using a bakery:**

🍞 The bakery *buys* flour from a supplier on 30-day terms → **AP created** ($500 liability — bakery owes the supplier)

☕ The bakery *caters* an office event and invoices the client → **AR created** ($1,200 asset — client owes the bakery)

---

**Memory trick:**
**P**ayable = you **P**ay → money leaves → Liability
**R**eceivable = you **R**eceive → money comes in → Asset

Want to test yourself? Try the Journal Entry Practice to record an AP or AR transaction! 🎯`,
    relatedLessons: [
      { id: 'accounts-payable', title: 'Accounts Payable' },
      { id: 'accounts-receivable', title: 'Accounts Receivable' },
    ],
    relatedTerms: ['Accounts Payable', 'Accounts Receivable', 'Asset', 'Liability'],
    suggestions: [
      'Show me a journal entry for accounts payable.',
      'What is the AR aging report?',
      'What is working capital?',
      'Quiz me on AP and AR.',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── TRIAL BALANCE ───────────────────────────────────────────────────────────
  {
    id: 'tb-001',
    topic: 'Trial Balance',
    keywords: [
      'trial balance', 'tb', 'adjusted trial balance', 'unadjusted',
      'does it balance', 'total debits credits', 'verify ledger',
      'trial balance errors', 'out of balance',
    ],
    shortAnswer: 'A trial balance is a report listing all general ledger accounts and their balances to verify total debits equal total credits.',
    fullAnswer: `A **Trial Balance** is a key step in the accounting cycle. It lists every GL account with its current balance in either the debit or credit column.

**Purpose:** Verify that total debits = total credits before preparing financial statements.

**Types of trial balances:**
1. **Unadjusted** — before period-end adjusting entries
2. **Adjusted** — after adjusting entries (accruals, deferrals, depreciation)
3. **Post-closing** — after closing temporary accounts (revenue, expenses, dividends)

**What a trial balance looks like:**
\`\`\`
Account                   | Debit   | Credit
--------------------------+---------+---------
Cash (1000)               | 12,500  |
Accounts Receivable (1200)|  8,000  |
Office Equipment (1510)   |  9,500  |
Accounts Payable (2000)   |         |  5,000
Service Revenue (4100)    |         | 20,000
Salaries Expense (5000)   |  5,000  |
--------------------------+---------+---------
TOTALS                    | 35,000  | 35,000  ✓
\`\`\`

**Important caveat:** A balanced trial balance does NOT guarantee accuracy. These errors still pass:
• Missing an entry entirely (both sides omitted)
• Duplicating an entry (both sides doubled)
• Using the wrong accounts (but equal amounts)`,
    relatedLessons: [
      { id: 'trial-balance', title: 'Trial Balance' },
      { id: 'general-ledger', title: 'General Ledger' },
      { id: 'month-end-close', title: 'Month-End Close' },
    ],
    relatedTerms: ['Trial Balance', 'General Ledger', 'Adjusted Trial Balance'],
    suggestions: [
      'What is the month-end close process?',
      'What types of errors does a trial balance catch?',
      'Explain adjusting entries.',
      'How are financial statements prepared?',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── MONTH-END CLOSE ─────────────────────────────────────────────────────────
  {
    id: 'mec-001',
    topic: 'Month-End Close',
    keywords: [
      'month end', 'month-end close', 'close the books', 'close process',
      'accounting close', 'period end', 'closing entries', 'reconciliation',
      'accrue', 'accrual', 'prepaid', 'deferral', 'close checklist',
    ],
    shortAnswer: 'Month-end close is the process of completing, reviewing, and finalizing all accounting records for the period.',
    fullAnswer: `**Month-End Close** is the systematic process of finishing, reviewing, and locking all financial records for a given month so management has accurate financial statements.

**Typical close checklist:**
1. ✅ **Bank reconciliation** — Match GL cash to bank statement
2. ✅ **Record accruals** — Expenses incurred but not yet billed (e.g., accrued salaries)
3. ✅ **Amortize prepaid expenses** — Move prepaid insurance/rent to expense
4. ✅ **Record depreciation** — Monthly fixed asset depreciation
5. ✅ **Reconcile balance sheet accounts** — Verify every BS account has support
6. ✅ **Review AR/AP aging** — Identify stale invoices
7. ✅ **Run adjusted trial balance** — Confirm debits = credits
8. ✅ **Produce financial statements** — Income statement, balance sheet, cash flow

**Key adjusting entries at close:**

*Accrued salaries ($8,000 earned but not yet paid):*
\`DR  Salaries Expense (5000)    $8,000\`
\`CR  Accrued Salaries Payable (2100)    $8,000\`

*Monthly prepaid insurance amortization ($200/month):*
\`DR  Insurance Expense (5300)   $200\`
\`CR  Prepaid Insurance (1300)           $200\`

The goal is to have timely, complete, and accurate financials — so business leaders can make informed decisions.`,
    relatedLessons: [
      { id: 'month-end-close', title: 'Month-End Close' },
      { id: 'trial-balance', title: 'Trial Balance' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Accrual', 'Deferral', 'Trial Balance', 'Prepaid Expense'],
    suggestions: [
      'What is an accrual?',
      'What is a deferral?',
      'What is a bank reconciliation?',
      'Explain adjusting entries.',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── FIXED ASSETS & DEPRECIATION ─────────────────────────────────────────────
  {
    id: 'fa-001',
    topic: 'Fixed Assets and Depreciation',
    keywords: [
      'fixed assets', 'depreciation', 'ppe', 'property plant equipment',
      'straight line', 'declining balance', 'useful life', 'salvage value',
      'book value', 'accumulated depreciation', 'capitalize', 'amortize asset',
      'asset disposal', 'write off', 'accelerated depreciation',
    ],
    shortAnswer: 'Fixed assets are long-term tangible assets used in operations. Depreciation systematically allocates their cost over their useful life.',
    fullAnswer: `**Fixed Assets** (also called Property, Plant & Equipment — PP&E) are long-term tangible assets used in business operations for more than one year, such as buildings, machinery, computers, and vehicles.

**Depreciation** is the systematic allocation of a fixed asset's cost over its useful life as an expense — because the asset gradually "wears out" or becomes obsolete.

**Straight-Line Method (most common):**
\`Annual Depreciation = (Cost − Salvage Value) ÷ Useful Life\`

**Example:** Delivery truck bought for $40,000, salvage value $4,000, 6-year life:
\`= ($40,000 − $4,000) ÷ 6 = $6,000/year  ($500/month)\`

**Monthly depreciation journal entry:**
\`DR  Depreciation Expense (5500)     $500\`
\`CR  Accumulated Depreciation (1520)         $500\`

**Key concepts:**
• **Book Value** = Original Cost − Accumulated Depreciation
• **Accumulated Depreciation** = contra-asset account (reduces asset's reported value)
• Assets are **capitalized** (recorded as assets) rather than immediately expensed when > a threshold (e.g., > $2,500)
• At retirement, the asset and its accumulated depreciation are removed from the books

**Why capitalize instead of expense?** Matching principle — the cost should be recognized in the same periods the asset generates revenue.`,
    relatedLessons: [
      { id: 'fixed-assets', title: 'Fixed Assets & Depreciation' },
      { id: 'journal-entries', title: 'Journal Entries' },
      { id: 'month-end-close', title: 'Month-End Close' },
    ],
    relatedTerms: ['Fixed Assets', 'Depreciation', 'Accumulated Depreciation', 'Book Value'],
    suggestions: [
      'What is book value?',
      'What is the matching principle?',
      'How do I record an asset disposal?',
      'What is the difference between depreciation and amortization?',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── ACCOUNTING EQUATION ─────────────────────────────────────────────────────
  {
    id: 'eq-001',
    topic: 'Accounting Equation',
    keywords: [
      'accounting equation', 'fundamental equation', 'assets liabilities equity',
      'balance sheet equation', 'a=l+e', 'double entry', 'why balanced',
    ],
    shortAnswer: 'The accounting equation is: Assets = Liabilities + Equity. Every transaction must keep this equation in balance.',
    fullAnswer: `The **Accounting Equation** is the foundation of all accounting:

\`Assets = Liabilities + Equity\`

This equation must ALWAYS stay balanced — it's why it's called "balancing the books."

**What each piece means:**
• **Assets** — Everything the company owns (cash, equipment, buildings, receivables)
• **Liabilities** — Everything the company owes to outsiders (loans, accounts payable, accrued expenses)
• **Equity** — The owner's residual interest (what's left after paying all liabilities)

**Every transaction maintains the balance:**

*Example 1 — Owner invests $10,000 cash:*
Assets ↑ $10,000 (Cash) | Equity ↑ $10,000 (Common Stock) ✓

*Example 2 — Borrow $5,000 from bank:*
Assets ↑ $5,000 (Cash) | Liabilities ↑ $5,000 (Notes Payable) ✓

*Example 3 — Buy supplies for $300 cash:*
Assets ↑ $300 (Supplies) and ↓ $300 (Cash) → Net change = $0 ✓

This is the underlying logic behind double-entry bookkeeping: every debit has a corresponding credit that keeps Assets = Liabilities + Equity at all times.`,
    relatedLessons: [
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'general-ledger', title: 'General Ledger' },
    ],
    relatedTerms: ['Asset', 'Liability', 'Equity', 'Double-Entry Bookkeeping', 'Balance Sheet'],
    suggestions: [
      'What is the accounting equation?',
      'What are assets and liabilities?',
      'What is equity?',
      'How does double-entry bookkeeping work?',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── ACCRUAL ACCOUNTING ──────────────────────────────────────────────────────
  {
    id: 'acc-001',
    topic: 'Accrual Accounting',
    keywords: [
      // Correct spellings
      'accrual', 'accrual accounting', 'accrual basis', 'cash basis',
      'accrue expense', 'accrue revenue', 'matching principle', 'recognize revenue',
      'revenue recognition', 'gaap', 'when to record', 'accruals',
      // Common misspellings users type
      'accural', 'accural accounting', 'accrual accounting', 'accruel',
      'accurual', 'acruall', 'acrrual', 'accruals accounting',
    ],
    shortAnswer: 'Accrual accounting records revenue when earned and expenses when incurred — regardless of when cash moves.',
    fullAnswer: `**Accrual Accounting** recognizes economic events when they occur, not when cash is exchanged. This is required by GAAP for most businesses.

**Two core principles drive accrual accounting:**

1. **Revenue Recognition** — Record revenue when the service is *performed* or the product is *delivered*, not when cash is received.

2. **Matching Principle** — Record expenses in the same period as the revenue they helped generate.

**Accrual vs. Cash Basis:**
| | Accrual | Cash Basis |
|---|---|---|
| Record revenue when | Earned | Cash received |
| Record expense when | Incurred | Cash paid |
| Used by | Most businesses (GAAP) | Sole proprietors, small businesses |

**Common accrual journal entries:**

*Earned revenue not yet billed — $3,000:*
\`DR  Accrued Revenue (1250)    $3,000\`
\`CR  Service Revenue (4100)           $3,000\`

*Incurred expense not yet paid — $2,500 salary:*
\`DR  Salaries Expense (5000)   $2,500\`
\`CR  Accrued Salaries (2100)          $2,500\`

Accrual accounting gives a more accurate picture of a company's financial performance than cash basis because it matches revenues and expenses to the correct periods.`,
    relatedLessons: [
      { id: 'month-end-close', title: 'Month-End Close' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Accrual', 'Deferral', 'Revenue', 'Expense', 'Prepaid Expense'],
    suggestions: [
      'What is the matching principle?',
      'What is a deferral?',
      'What is unearned revenue?',
      'What are adjusting entries?',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── BALANCE SHEET ───────────────────────────────────────────────────────────
  {
    id: 'bs-001',
    topic: 'Balance Sheet',
    keywords: [
      'balance sheet', 'statement of financial position', 'assets liabilities',
      'what is on balance sheet', 'balance sheet format', 'current assets',
      'non-current assets', 'shareholders equity', 'balance sheet accounts',
    ],
    shortAnswer: 'The balance sheet reports a company\'s assets, liabilities, and equity at a specific point in time.',
    fullAnswer: `The **Balance Sheet** (also called Statement of Financial Position) is one of the three primary financial statements. It shows what a company *owns* (assets), what it *owes* (liabilities), and what belongs to owners (equity) — at a single point in time.

**Balance Sheet Structure:**
\`\`\`
ASSETS                         LIABILITIES
Current Assets:                Current Liabilities:
  Cash                 $12,000   Accounts Payable     $5,000
  Accounts Receivable   $8,000   Accrued Expenses     $2,000
  Prepaid Insurance     $2,400   Unearned Revenue     $3,000
                                                      -------
Non-Current Assets:            Total Current Liab.  $10,000
  Office Equipment     $15,000
  Less: Accum. Depr.  ($3,000)  Long-Term Liabilities:
  Net Equipment        $12,000   Bank Loan            $8,000

Total Assets:          $34,400  Total Liabilities    $18,000

                               EQUITY
                               Common Stock          $10,000
                               Retained Earnings      $6,400

                               Total Liab. + Equity  $34,400 ✓
\`\`\`

The totals must always balance: **Total Assets = Total Liabilities + Total Equity**`,
    relatedLessons: [
      { id: 'general-ledger', title: 'General Ledger' },
      { id: 'trial-balance', title: 'Trial Balance' },
      { id: 'accounts-payable', title: 'Accounts Payable' },
      { id: 'accounts-receivable', title: 'Accounts Receivable' },
    ],
    relatedTerms: ['Asset', 'Liability', 'Equity', 'Balance Sheet', 'Retained Earnings'],
    suggestions: [
      'What is retained earnings?',
      'What is working capital?',
      'How do I read an income statement?',
      'What is equity?',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── DEPRECIATION CALCULATION ────────────────────────────────────────────────
  {
    id: 'dep-calc-001',
    topic: 'Depreciation Calculation',
    keywords: [
      'calculate depreciation', 'depreciation formula', 'straight line formula',
      'how to calculate depreciation', 'annual depreciation', 'monthly depreciation',
      'depreciation example', 'how much depreciation',
    ],
    shortAnswer: 'Straight-line depreciation: (Cost − Salvage Value) ÷ Useful Life = Annual Depreciation.',
    fullAnswer: `**Calculating Straight-Line Depreciation:**

\`Annual Depreciation = (Cost − Salvage Value) ÷ Useful Life (years)\`

**Step-by-step example:**
A company buys a machine for **$24,000**, expects it to last **5 years**, and estimates a **$4,000** salvage value at the end.

1. Depreciable base = $24,000 − $4,000 = **$20,000**
2. Annual depreciation = $20,000 ÷ 5 = **$4,000/year**
3. Monthly depreciation = $4,000 ÷ 12 = **$333/month**

**Year-by-year schedule:**
| Year | Annual Dep. | Accum. Dep. | Book Value |
|------|-------------|-------------|------------|
| 0    | —           | $0          | $24,000    |
| 1    | $4,000      | $4,000      | $20,000    |
| 2    | $4,000      | $8,000      | $16,000    |
| 3    | $4,000      | $12,000     | $12,000    |
| 4    | $4,000      | $16,000     | $8,000     |
| 5    | $4,000      | $20,000     | $4,000 ✓  |

At the end of year 5, the book value equals the salvage value. The asset is fully depreciated.

**Monthly journal entry:**
\`DR  Depreciation Expense (5500)    $333\`
\`CR  Accumulated Depreciation (1520)       $333\``,
    relatedLessons: [
      { id: 'fixed-assets', title: 'Fixed Assets & Depreciation' },
      { id: 'month-end-close', title: 'Month-End Close' },
    ],
    relatedTerms: ['Depreciation', 'Accumulated Depreciation', 'Book Value', 'Fixed Assets'],
    suggestions: [
      'What is accumulated depreciation?',
      'What is book value?',
      'Are there other depreciation methods?',
      'When do I record depreciation?',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── QUIZ ME ─────────────────────────────────────────────────────────────────
  {
    id: 'quiz-001',
    topic: 'Quiz Suggestion',
    keywords: [
      'quiz me', 'test me', 'quiz', 'test my knowledge', 'am i ready',
      'can you test', 'practice questions', 'ready to be tested',
    ],
    shortAnswer: 'Ready to test your accounting knowledge? Head to the Practice Quiz module!',
    fullAnswer: `That's a great mindset! Testing yourself is one of the best ways to reinforce accounting concepts.

**FinanceAssist AI has two ways to test your knowledge:**

🎯 **Practice Quiz** — 15 multiple-choice questions covering:
• General Ledger fundamentals
• Debit and Credit rules
• Journal entries
• Accounts Payable & Receivable
• Trial Balance
• Month-End Close
• Fixed Assets & Depreciation

You get immediate feedback on every answer, a final score, and the option to retake with shuffled questions.

✍️ **Journal Entry Practice** — 10 realistic business scenarios where you:
• Select the correct debit account
• Select the correct credit account
• Enter the transaction amount
• Get instant feedback and explanation

**Recommendation:** Start with the lessons you feel least confident about, then take the quiz!`,
    relatedLessons: [
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Journal Entry', 'Debit', 'Credit'],
    suggestions: [
      'Explain debits and credits.',
      'Take me through a journal entry example.',
      'What topics are on the quiz?',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── BEGINNER INTRO ──────────────────────────────────────────────────────────
  {
    id: 'beg-001',
    topic: 'Beginner Accounting Introduction',
    keywords: [
      'beginner', 'basics', 'accounting basics', 'accounting 101',
      'start learning', 'new to accounting', 'where do i start',
      'introduction to accounting', 'what is accounting', 'learn accounting',
      'accounting for beginners', 'explain like im a beginner', 'like im 5',
    ],
    shortAnswer: 'Welcome! Accounting is the language of business. Let\'s start from the very beginning.',
    fullAnswer: `Welcome to accounting! Don't worry — everyone starts as a beginner. Here's the big picture:

**What is accounting?**
Accounting is the systematic process of recording, organizing, and reporting a business's financial transactions. It's often called "the language of business."

**The 5 account types — everything fits into one of these:**
1. **Assets** — What the business *owns* (cash, equipment, inventory)
2. **Liabilities** — What the business *owes* (loans, unpaid bills)
3. **Equity** — The owner's *share* of the business
4. **Revenue** — Money *earned* from selling goods/services
5. **Expenses** — Costs *incurred* to run the business

**The accounting equation (learn this first):**
\`Assets = Liabilities + Equity\`

This equation must always be in balance. Every transaction affects at least two accounts — this is called **double-entry bookkeeping**.

**Recommended learning path in FinanceAssist AI:**
1. 📚 General Ledger
2. 📚 Debit and Credit
3. 📚 Journal Entries
4. 📚 Accounts Payable
5. 📚 Accounts Receivable
6. 📚 Trial Balance
7. 📚 Month-End Close
8. 📚 Fixed Assets & Depreciation

After each lesson, try the **Journal Entry Practice** and then take the **Quiz** to test your understanding!`,
    relatedLessons: [
      { id: 'general-ledger', title: 'General Ledger' },
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'],
    suggestions: [
      'What is the General Ledger?',
      'Explain debits and credits like I\'m a beginner.',
      'What is a journal entry?',
      'Show me the accounting equation.',
    ],
    showPracticeButton: false,
    showQuizButton: false,
  },

  // ─── DOUBLE-ENTRY BOOKKEEPING ─────────────────────────────────────────────
  {
    id: 'deb-vs-001',
    topic: 'Double-Entry Bookkeeping',
    keywords: [
      'double entry bookkeeping', 'double-entry bookkeeping', 'double entry',
      'double entry accounting', 'how does double entry work', 'why two entries',
      'two sided entry', 'dual entry', 'bookkeeping', 'double entry system',
      'how bookkeeping works', 'double entry explained',
    ],
    shortAnswer: 'Double-entry bookkeeping means every transaction is recorded in at least two accounts — one debit and one credit of equal value.',
    fullAnswer: `**Double-entry bookkeeping** is the foundation of modern accounting. The core rule is simple:

> *Every financial transaction affects at least two accounts, and the total debits must always equal the total credits.*

---

**Why "double" entry?**
Because every transaction has two sides:
1. Something is *received* or *increases* → recorded as a **Debit**
2. Something is *given up* or *increases on the other side* → recorded as a **Credit**

---

**A real example — step by step:**
*Your company buys a $1,200 laptop with cash.*

Ask: What happened?
→ You **got** something (a laptop) → Office Equipment increases → **Debit** Office Equipment $1,200
→ You **gave up** something (cash) → Cash decreases → **Credit** Cash $1,200

\`DR  Office Equipment    $1,200\`
\`    CR  Cash                     $1,200\`

Total debits ($1,200) = Total credits ($1,200) ✓

---

**Why does this matter?**
• It keeps the **accounting equation** (Assets = Liabilities + Equity) permanently balanced
• Every error leaves a trail — if debits ≠ credits, something went wrong
• It enables a **Trial Balance** to verify records before producing financial statements
• It's been used by businesses for over 500 years (since 1494!) and is the global standard

---

**The 5-second cheat sheet:**
| These increase with DEBIT | These increase with CREDIT |
|---|---|
| Assets | Liabilities |
| Expenses | Equity |
| | Revenue |

*Want to practice this yourself? Try the Journal Entry Practice — every question uses double-entry!* ✍️`,
    relatedLessons: [
      { id: 'debit-credit', title: 'Debit and Credit' },
      { id: 'journal-entries', title: 'Journal Entries' },
      { id: 'general-ledger', title: 'General Ledger' },
    ],
    relatedTerms: ['Debit', 'Credit', 'Journal Entry', 'Double-Entry Bookkeeping', 'Trial Balance'],
    suggestions: [
      'How do debits and credits work?',
      'Show me a journal entry example.',
      'What is a trial balance?',
      'What is the accounting equation?',
    ],
    showPracticeButton: true,
    showQuizButton: true,
  },

  // ─── CHART OF ACCOUNTS ───────────────────────────────────────────────────────
  {
    id: 'coa-001',
    topic: 'Chart of Accounts',
    keywords: [
      'chart of accounts', 'coa', 'account list', 'account numbers',
      'list of accounts', 'accounting codes', 'account structure',
      'how are accounts organized', 'what is chart of accounts',
    ],
    shortAnswer: 'The Chart of Accounts is an organized, numbered list of every account a business uses in its general ledger.',
    fullAnswer: `The **Chart of Accounts (COA)** is the organized master index of every account a business uses — think of it as the table of contents for your General Ledger.

**Each account gets:**
• A unique **account number** (for sorting and quick reference)
• A descriptive **account name**
• An **account type** category

---

**Standard COA structure:**
| Range | Account Type | Examples |
|---|---|---|
| 1000–1999 | **Assets** | Cash, Accounts Receivable, Equipment |
| 2000–2999 | **Liabilities** | Accounts Payable, Loans Payable |
| 3000–3999 | **Equity** | Common Stock, Retained Earnings |
| 4000–4999 | **Revenue** | Sales Revenue, Service Revenue |
| 5000–5999 | **Expenses** | Salaries, Rent, Depreciation |

---

**Example COA snippet:**
\`1000  Cash\`
\`1200  Accounts Receivable\`
\`1400  Inventory\`
\`2000  Accounts Payable\`
\`5000  Salaries Expense\`

---

**Why does it matter?**
Every journal entry references specific COA account numbers. A well-organised COA makes financial reporting faster, more consistent, and easier to audit.

Companies tailor their COA to their industry — a manufacturing company has inventory accounts; a service firm may not.`,
    relatedLessons: [
      { id: 'general-ledger', title: 'General Ledger' },
      { id: 'journal-entries', title: 'Journal Entries' },
    ],
    relatedTerms: ['General Ledger', 'Chart of Accounts', 'Journal Entry'],
    suggestions: [
      'What is a General Ledger?',
      'How do journal entries work?',
      'What is a trial balance?',
      'Explain debits and credits.',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── ADJUSTING ENTRIES ────────────────────────────────────────────────────────
  {
    id: 'adj-001',
    topic: 'Adjusting Entries',
    keywords: [
      'adjusting entry', 'adjusting entries', 'period end adjustment',
      'month end adjustments', 'what is an adjusting entry', 'accrual adjustment',
      'deferral adjustment', 'prepaid adjustment', 'why adjust entries',
      'adjusting journal entry',
    ],
    shortAnswer: 'Adjusting entries are journal entries made at period-end to ensure revenues and expenses are recorded in the correct accounting period.',
    fullAnswer: `**Adjusting entries** are special journal entries recorded at the end of an accounting period (month, quarter, or year) to make sure the financial statements accurately reflect what happened *in that period* — not just when cash changed hands.

---

**Why are they needed?**
Under **accrual accounting**, some revenues are earned and some expenses are incurred *before or after* the cash moves. Adjusting entries fix that timing gap.

---

**The 4 types of adjusting entries:**

**1. Accrued Expenses** — expense incurred but not yet paid
\`DR  Salaries Expense      $5,000\`
\`    CR  Accrued Salaries Payable   $5,000\`
*(Employees worked this month but payday is next month)*

**2. Accrued Revenue** — revenue earned but not yet billed
\`DR  Accrued Revenue       $3,000\`
\`    CR  Service Revenue           $3,000\`
*(Services delivered; invoice not sent yet)*

**3. Prepaid Expense** — cash paid in advance, now being used
\`DR  Insurance Expense     $200\`
\`    CR  Prepaid Insurance         $200\`
*(Using up 1 month of a 12-month policy)*

**4. Unearned Revenue** — cash received; service now delivered
\`DR  Unearned Revenue      $1,000\`
\`    CR  Service Revenue           $1,000\`
*(Client deposit earned this month)*

---

**When are they recorded?**
Adjusting entries are the key step between the *Unadjusted Trial Balance* and the *Adjusted Trial Balance* in the month-end close process.`,
    relatedLessons: [
      { id: 'month-end-close', title: 'Month-End Close' },
      { id: 'journal-entries', title: 'Journal Entries' },
      { id: 'trial-balance', title: 'Trial Balance' },
    ],
    relatedTerms: ['Accrual', 'Deferral', 'Prepaid Expense', 'Unearned Revenue', 'Trial Balance'],
    suggestions: [
      'What is the month-end close process?',
      'What is unearned revenue?',
      'What is an accrual?',
      'Explain the trial balance.',
    ],
    showPracticeButton: false,
    showQuizButton: true,
  },

  // ─── UNEARNED REVENUE ─────────────────────────────────────────────────────────
  {
    id: 'uer-001',
    topic: 'Unearned Revenue',
    keywords: [
      'unearned revenue', 'deferred revenue', 'customer deposit',
      'advance payment', 'revenue not yet earned', 'prepaid by customer',
      'what is unearned revenue', 'liability revenue',
    ],
    shortAnswer: 'Unearned revenue is cash received from a customer before the service is delivered — it\'s a liability until you earn it.',
    fullAnswer: `**Unearned Revenue** (also called Deferred Revenue) is cash you've already received from a customer, but for a service or product you haven't delivered yet.

Until you deliver, you haven't *earned* the revenue — so it sits on your balance sheet as a **liability**.

---

**Why a liability?**
Because you owe the customer either the service or a refund. You've taken their money but haven't fulfilled your obligation.

---

**Real example:**
A web design agency receives a **$4,000 deposit** from a client for a website to be built over the next 2 months.

*When the deposit is received:*
\`DR  Cash              $4,000\`
\`    CR  Unearned Revenue       $4,000\`  ← liability created

*Each month, as work is completed ($2,000/month):*
\`DR  Unearned Revenue  $2,000\`
\`    CR  Service Revenue        $2,000\`  ← revenue now earned

After 2 months, Unearned Revenue = $0. Revenue = $4,000. ✓

---

**Key rule:**
Revenue is only recognised when the performance obligation is satisfied (goods delivered / service performed). This is the **Revenue Recognition Principle** under GAAP.`,
    relatedLessons: [
      { id: 'journal-entries', title: 'Journal Entries' },
      { id: 'month-end-close', title: 'Month-End Close' },
    ],
    relatedTerms: ['Unearned Revenue', 'Revenue', 'Liability', 'Accrual', 'Deferral'],
    suggestions: [
      'What is the revenue recognition principle?',
      'What is an adjusting entry?',
      'What is a deferral?',
      'Show me more journal entry examples.',
    ],
    showPracticeButton: true,
    showQuizButton: false,
  },
];

export const STARTER_PROMPTS: string[] = [
  'Explain journal entries.',
  'What is a General Ledger?',
  'Difference between Accounts Payable and Accounts Receivable.',
  'Explain debit and credit like I\'m a beginner.',
  'What happens during month-end close?',
  'Give me an example journal entry.',
  'Quiz me on accounting basics.',
  'How do I calculate depreciation?',
];

export const OFF_TOPIC_RESPONSE = `I'm **FinanceAssist AI**, designed specifically to help with accounting and finance education. I'm not able to answer questions outside that scope.

Here are some accounting topics I *can* help with:
• Journal entries and debit/credit rules
• General Ledger and Chart of Accounts
• Accounts Payable and Accounts Receivable
• Trial Balance and month-end close process
• Fixed assets and depreciation
• Accounting fundamentals and the accounting equation

Feel free to ask me anything from that list! 📊`;

export const LOW_CONFIDENCE_RESPONSE = `I wasn't able to find a confident match for your question in my knowledge base.

Here are some topics I know well — try asking about one of these:
• **General Ledger** — "What is a general ledger?"
• **Debit & Credit** — "How do debits and credits work?"
• **Journal Entries** — "Give me a journal entry example."
• **Accounts Payable** — "Explain accounts payable."
• **Accounts Receivable** — "What is accounts receivable?"
• **Trial Balance** — "What is a trial balance?"
• **Month-End Close** — "What is the month-end close process?"
• **Fixed Assets** — "How does depreciation work?"

You can also browse the **Learn** section for detailed lessons on each topic.`;
