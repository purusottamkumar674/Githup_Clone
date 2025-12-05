const fs = require("fs").promises;
const path = require("path");
const {v4: uuidv4} = require("uuid");

async function commitRepo(message) {

  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const stagePath = path.join(repoPath, "staging");
    const commitsPath = path.join(repoPath, "commits");

    try {
        const commitId = uuidv4();
        const commitDir = path.join(commitsPath, commitId);
        await fs.mkdir(commitDir, {recursive: true});
        const files = await fs.readdir(stagePath);
          
        for (const file of files) {
            // const srcPath = path.join(stagePath, file);
            // const destPath = path.join(commitDir, file);
            await fs.copyFile(
             path.join (stagePath, file),
                path.join (commitDir, file)
                );
                
        }
         await fs.writeFile(
          path.join(commitDir, "message.txt"),
          JSON.stringify({message, date: new Date().toISOString()}, null, 2)
         
        );

        console.log(`Committed with ID: ${commitId} created with message: ${message}`);

    }catch (err) {
        console.error("Error committing changes:", err.message);
    }
    
}

module.exports = {commitRepo};