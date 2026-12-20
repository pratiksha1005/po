// In every question, the FIRST option is the correct answer.
// The app shuffles the options each time a question is shown.

export const TOPICS = {
  web: {
    label: 'Web basics',
    abbr: '</>',
    info: 'HTML, CSS and JavaScript',
    questions: [
      { q: 'Which HTML tag creates a link to another page?', o: ['<a>', '<link>', '<href>', '<url>'], e: 'The <a> tag makes a link, and its href attribute holds the address.' },
      { q: 'Which CSS property changes the colour of text?', o: ['color', 'text-color', 'font-color', 'foreground'], e: 'In CSS, color sets the text colour. background-color sets the background.' },
      { q: 'Which keyword declares a variable that cannot be reassigned?', o: ['const', 'let', 'var', 'static'], e: "const creates a binding that can't be reassigned. let and var can." },
      { q: 'What is CSS Flexbox mainly used for?', o: ['Laying out items in a row or column', 'Storing data in the browser', 'Sending requests to a server', 'Compressing images'], e: 'Flexbox arranges, aligns and spaces items along one direction.' },
      { q: 'Which array method adds an item to the end?', o: ['push()', 'pop()', 'shift()', 'slice()'], e: 'push() adds to the end. pop() removes from the end.' },
      { q: 'What does the alt attribute on an image provide?', o: ['Text for screen readers and broken images', 'The image size', 'A link to the image', 'The image border'], e: "Alt text describes the image for people who can't see it and shows if it fails to load." },
    ],
  },
  py: {
    label: 'Python',
    abbr: 'Py',
    info: 'Syntax and basics',
    questions: [
      { q: 'Which function shows output on the screen?', o: ['print()', 'echo()', 'console.log()', 'write()'], e: 'print() writes text to the console in Python.' },
      { q: 'Which symbol starts a one-line comment?', o: ['#', '//', '--', '/*'], e: 'Python comments start with #. The rest of the line is ignored.' },
      { q: 'What type is [1, 2, 3]?', o: ['list', 'tuple', 'dict', 'set'], e: 'Square brackets make a list. It can be changed after it is created.' },
      { q: 'What does len("hello") return?', o: ['5', '4', '6', 'An error'], e: 'len() counts items. The word hello has 5 characters.' },
      { q: 'Which keyword defines a function?', o: ['def', 'func', 'function', 'fn'], e: 'Functions start with def, then a name and parentheses.' },
      { q: 'What does 7 // 2 give in Python?', o: ['3', '3.5', '4', '2'], e: '// is floor division. It drops the decimal part, so 7 // 2 is 3.' },
    ],
  },
  devops: {
    label: 'DevOps basics',
    abbr: 'Ops',
    info: 'Git, Docker and CI/CD',
    questions: [
      { q: 'What does CI stand for in CI/CD?', o: ['Continuous Integration', 'Code Inspection', 'Central Install', 'Continuous Input'], e: 'Continuous Integration means merging code often and testing it automatically.' },
      { q: 'Which tool packages an app into a container?', o: ['Docker', 'Git', 'Nginx', 'Figma'], e: 'Docker bundles an app and its dependencies into a container.' },
      { q: 'Which Git command saves your staged changes to history?', o: ['git commit', 'git clone', 'git fetch', 'git init'], e: 'git commit records a snapshot of your staged changes.' },
      { q: 'What is GitHub Actions used for?', o: ['Automating tests and deployments', 'Designing user interfaces', 'Storing large databases', 'Writing documentation'], e: 'GitHub Actions runs workflows, such as tests and deploys, when you push code.' },
      { q: 'What is a Docker image?', o: ['A read-only template for creating containers', 'A running virtual machine', 'A screenshot of the app', 'A database backup'], e: 'An image is the blueprint. A container is a running copy of it.' },
      { q: 'What is the main goal of DevOps?', o: ['Ship software faster and more reliably', 'Replace all testers', 'Avoid writing code', 'Make apps slower but safer'], e: 'DevOps joins development and operations to deliver changes quickly and safely.' },
    ],
  },
}

// The "mix" topic draws from every other topic.
TOPICS.mix = {
  label: 'Mixed challenge',
  abbr: 'Mix',
  info: 'A bit of everything',
  questions: [...TOPICS.web.questions, ...TOPICS.py.questions, ...TOPICS.devops.questions],
}

export const TOPIC_ORDER = ['web', 'py', 'devops', 'mix']

// How many questions one round uses.
export const roundSize = (key) => (key === 'mix' ? 10 : 5)
