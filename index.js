const fs = require("fs");
const inquirer = require("inquirer");
const chalk = require("chalk");
const generateMarkdown = require("./utils/generateMarkdown");

//Questions for user
const questions = [
  {
    type: "input",
    name: "github",
    message: "What is your GitHub username?",
  },
  {
    type: "input",
    name: "email",
    message: "What is your email address?",
  },
  {
    type: "input",
    name: "title",
    message: "What is the title of your project?",
  },
  {
    type: "input",
    name: "description",
    message: "Provide a short description of your project:",
  },
  {
    type: "input",
    name: "installation",
    message: "What are the installation instructions?",
  },
  {
    type: "input",
    name: "usage",
    message: "How should this project be used?",
  },
  {
    type: "input",
    name: "contributing",
    message: "What are the contribution guidelines?",
  },
  {
    type: "input",
    name: "tests",
    message: "How do you run the tests?",
  },
  {
    type: "list",
    name: "license",
    message: "Choose a license for your project:",
    choices: ["MIT", "Apache 2.0", "GPL 3.0", "BSD 3", "None"],
  },
];

// Write README file
const writeToFile = (fileName, data) => {
  fs.writeFileSync(fileName, data);
};

// Initialize app
const init = () => {
  inquirer
    .prompt(questions)
    .then((answers) => {
      const readmeContent = generateMarkdown(answers);
      writeToFile("README.md", readmeContent);
      console.log(chalk.green("✅ README.md generated successfully!"));
    })
    .catch((err) => {
      console.error(chalk.red("❌ Failed to generate README.md."));
      console.error(chalk.red("Reason:", err.message || err));
      console.log(
        chalk.yellow(
          "💡 Tip: Make sure you have write permissions in this folder."
        )
      );
      process.exit(1);
    });
};

init();
