export const research = [{
  title: 'Regime-Aware Forecasting of Australian Student Visa Grant Rates: Evidence from Nepali Applicants',
  status: 'Manuscript in preparation',
  text: 'A study of how student visa grant rates for Nepali applicants change over time, and how to forecast them when conditions shift.',
  link: '', // add a PDF or preprint link when ready
}]

export const domain = [
  ['HRMS', 'Employee records, attendance, leave and roles.', 'Who approves what, and what happens when that person is away?'],
  ['Payroll', 'Salary, allowances, deductions and tax.', 'Which inputs change monthly, and who checks them before payment?'],
  ['Inventory', 'Stock received, issued and on hand.', 'How are returns and damaged items recorded?'],
  ['Fixed assets', 'Purchase, assignment, depreciation and disposal.', 'Who holds each asset today?'],
  ['Workflow', 'Requests, approvals and status tracking.', 'Where do requests usually get stuck?'],
]

export const posts = [
  {
    title: 'Why payroll requirements need more questions than you expect',
    body: [
      'A request like “calculate salary automatically” sounds simple. In practice it depends on attendance, leave, allowances, deductions and tax rules.',
      'Before writing a BRD, I find it useful to walk through one real month with the people who run payroll, including mid-month joiners and unpaid leave.',
      'The exceptions usually shape the system more than the normal case does.',
    ],
  },
  {
    title: 'Writing a BRD that developers can build from',
    body: [
      'A good BRD states the problem, who is affected, what must happen and how everyone will know it works.',
      'Plain examples help. “A manager approves leave” is clearer with the rule for what happens when the manager is absent.',
      'I also list what is out of scope, so later requests are discussed rather than assumed.',
    ],
  },
]
