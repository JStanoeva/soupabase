/** The console easter egg: a warm hello for anyone who opens devtools. */
export function greetDevelopers() {
  const bowl = [
    '        )  )  )',
    '       (  (  (',
    '    .-------------.',
    '    \\  ~ fondue ~  /',
    "     '-----------'",
  ].join('\n')
  console.log(
    `%c${bowl}\n\n%cWelcome to the kitchen, full-snack developer. 🧀\n%cYou opened the devtools, which means you're one of us.\nTry typing B-O-O-P on the page, or run \`smooch\` in the recipe terminal.\n\nSoupabase is a fictional parody. No real bowls were harmed.`,
    'color:#f5c451;font-family:monospace;font-size:12px',
    'color:#3ecf8e;font-size:16px;font-weight:700',
    'color:#a3b8ad;font-size:12px',
  )
}
