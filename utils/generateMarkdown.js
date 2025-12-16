// Returns license badge
function renderLicenseBadge(license) {
  if (license === "None") {
    return "";
  }

  const badges = {
    MIT: "https://img.shields.io/badge/License-MIT-yellow.svg",
    "Apache 2.0": "https://img.shields.io/badge/License-Apache_2.0-blue.svg",
    "GPL 3.0": "https://img.shields.io/badge/License-GPLv3-blue.svg",
    "BSD 3": "https://img.shields.io/badge/License-BSD_3--Clause-blue.svg",
  };

  return `![License Badge](${badges[license]})`;
}

// Returns license link for TOC
function renderLicenseLink(license) {
  if (license === "None") {
    return "";
  }
  return `- [License](#license)`;
}

// Returns license section
function renderLicenseSection(license) {
  if (license === "None") {
    return "";
  }

  return `
## License
This project is licensed under the **${license}** license.
`;
}

function generateMarkdown(data) {
  // TODO: Use template literals to build the README.md content.
  // Hint: You can call your license helper functions here.

  return `
# ${data.title}


${renderLicenseBadge(data.license)}

## Description
${data.description}

## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
${renderLicenseLink(data.license)}
- [Contributing](#contributing)
- [Tests](#tests)
- [Questions](#questions)

## Installation
${data.installation}

## Usage
${data.usage}

${renderLicenseSection(data.license)}

## Contributing
${data.contributing}

## Tests
${data.tests}

## Questions
If you have any questions, feel free to reach out:

- GitHub: [https://github.com/${data.github}](https://github.com/${data.github})
- Email: ${data.email}

`;
}

// TODO: Export the generateMarkdown function so index.js can use it.
module.exports = generateMarkdown;
