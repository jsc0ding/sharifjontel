import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// GitHub token - siz GitHub web interfacedan personal access token yaratishingiz kerak
// Settings → Developer settings → Personal access tokens → Tokens (classic)
// Scope: repo, workflow

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || 'YOUR_TOKEN_HERE';
const REPO_OWNER = 'jsc0ding';
const REPO_NAME = 'sharifjontel';

async function uploadFilesToGitHub() {
  try {
    console.log('📤 Uploading files to GitHub...');
    
    // Get all files recursively
    const files = getAllFiles('.');
    
    for (const file of files) {
      if (file.includes('node_modules') || file.includes('.git') || file === 'push-api.js' || file === 'push.js' || file.includes('sharifjon.zip')) {
        continue;
      }
      
      const content = fs.readFileSync(file, 'utf8');
      const base64Content = Buffer.from(content).toString('base64');
      
      const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${file}`;
      
      try {
        // Get current file SHA if exists
        const getResponse = await fetch(url, {
          headers: {
            'Authorization': `token ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json'
          }
        });
        
        let sha = null;
        if (getResponse.ok) {
          const data = await getResponse.json();
          sha = data.sha;
        }
        
        // Upload file
        const response = await fetch(url, {
          method: 'PUT',
          headers: {
            'Authorization': `token ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: `Update ${file}`,
            content: base64Content,
            sha: sha
          })
        });
        
        if (response.ok) {
          console.log(`✅ ${file}`);
        } else {
          console.log(`⚠️  ${file} - ${response.status}`);
        }
      } catch (err) {
        console.log(`⚠️  ${file} - ${err.message}`);
      }
    }
    
    console.log('✅ Upload complete!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

function getAllFiles(dir) {
  let files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      files = files.concat(getAllFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  
  return files;
}

uploadFilesToGitHub();
