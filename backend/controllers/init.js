const fs = require("fs").promises;
const path = require("path");

async function initRepo() {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const commitsPath = path.join(repoPath, "commits");

  try {
    // Create main repo directory
    await fs.mkdir(repoPath, { recursive: true });
    // Create commits directory
    await fs.mkdir(commitsPath, { recursive: true });

    // Create and write to config file
    const configData = { bucket: process.env.S3_BUCKET || "default-bucket" };
    await fs.writeFile(
      path.join(repoPath, "config.json"),
      JSON.stringify(configData, null, 2)
    );

    console.log("Repository initialized successfully at:", repoPath);
  } catch (err) {
    console.error("Error initializing repository:", err);
  }
}

// ✅ Export function properly
module.exports = { initRepo };
