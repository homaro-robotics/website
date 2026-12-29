// Shared site constants. Page copy lives with each page.

// Runs are often too big to attach, so the email asks for a link. Mail apps expect CRLF line breaks.
const failedRunEmail = [
  "Link to the run (Google Drive, Dropbox or similar, with access for anyone with the link):",
  "",
  "What the robot was meant to do:",
  "",
  "What went wrong:",
  "",
].join("\r\n");

export const site = {
  name: "Homaro Robotics",
  url: "https://homarorobotics.com",
  tagline: "Find why your robot failed",
  description:
    "Helping robotics teams find why their robot failed, fix it, and not hit it twice.",
  contactEmail: "prabhsingh@homarorobotics.com",
  failedRunUrl: `mailto:prabhsingh@homarorobotics.com?subject=${encodeURIComponent("Failed run")}&body=${encodeURIComponent(failedRunEmail)}`,
};

export const nav = [{ href: "/#how-it-works", label: "How it works" }];
