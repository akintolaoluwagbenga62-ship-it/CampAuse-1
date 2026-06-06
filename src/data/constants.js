export const PAGE_META = {
  dashboard: { title: 'Dashboard', sub: 'A live snapshot of your campus.' },
  events: { title: 'Events', sub: 'All upcoming and ongoing activity.' },
  bugs: { title: 'Bug Reports', sub: 'All reported issues, grouped by severity.' },
  reports: { title: 'Reports', sub: 'Feedback, suggestions and complaints.' },
  users: { title: 'Users', sub: 'Registered campus accounts.' },
  settings: { title: 'Settings', sub: 'Account, notifications and security.' },
};

export const CHIPS = {
  events: [
    { v: 'all', l: 'All' },
    { v: 'ongoing', l: 'Ongoing' },
    { v: 'upcoming', l: 'Upcoming' },
    { v: 'closed', l: 'Closed' },
  ],
  bugs: [
    { v: 'all', l: 'All' },
    { v: 'critical', l: 'Critical' },
    { v: 'high', l: 'High' },
    { v: 'medium', l: 'Medium' },
    { v: 'low', l: 'Low' },
  ],
  reports: [
    { v: 'all', l: 'All' },
    { v: 'feedback', l: 'Feedback' },
    { v: 'suggestion', l: 'Suggestion' },
    { v: 'complaint', l: 'Complaint' },
    { v: 'general', l: 'General' },
  ],
  users: [
    { v: 'all', l: 'All' },
    { v: 'student', l: 'Students' },
    { v: 'faculty', l: 'Faculty' },
    { v: 'staff', l: 'Staff' },
  ],
};
