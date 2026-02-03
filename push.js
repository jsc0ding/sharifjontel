import { simpleGit } from 'simple-git';

const git = simpleGit();

async function pushToGitHub() {
  try {
    console.log('📤 Pushing to GitHub...');
    
    // Add all files
    await git.add('.');
    console.log('✅ Files staged');
    
    // Commit
    await git.commit('Fix Vite build configuration for Render deployment');
    console.log('✅ Committed');
    
    // Set remote URL
    await git.removeRemote('origin').catch(() => {});
    await git.addRemote('origin', 'https://github.com/jsc0ding/sharifjontel.git');
    console.log('✅ Remote set');
    
    // Push
    await git.push('origin', 'main', { '--force': null });
    console.log('✅ Pushed to GitHub successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

pushToGitHub();
