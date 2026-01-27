const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const dbPath = path.join(root, 'db', 'pasantias.db');

const run = (cmd, args) => {
  const isWin = process.platform === 'win32';
  const env = { ...process.env, PATH: `${path.join(root, 'node_modules', '.bin')}${path.delimiter}${process.env.PATH}` };
  
  // On Windows, use shell: true for npx and npm to avoid exit code issues
  // Build command string to avoid security warning when using shell: true
  const useShell = isWin && (cmd === 'npx' || cmd === 'npm');
  const command = useShell ? `${cmd} ${args.map(a => `"${a}"`).join(' ')}` : cmd;
  const commandArgs = useShell ? [] : args;
  
  const result = spawnSync(command, commandArgs, { 
    cwd: root, 
    stdio: 'inherit', 
    shell: useShell, 
    env 
  });
  
  // Check for errors
  if (result.status !== null && result.status !== 0) {
    throw new Error(`${cmd} ${args.join(' ')} failed with code ${result.status}`);
  }
  if (result.status === null && result.signal) {
    throw new Error(`${cmd} ${args.join(' ')} failed with signal ${result.signal}`);
  }
  // On Windows with npx/npm, status can be null even on success, so only throw if there's a signal
  if (result.status === null && !result.signal && !useShell) {
    throw new Error(`${cmd} ${args.join(' ')} failed with null exit code`);
  }
};

try {
  if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
    console.log(`Removed existing DB at ${dbPath}`);
  } else {
    console.log('No existing DB file to remove');
  }

  run('npx', ['cds', 'deploy', '--to', 'sqlite:db/pasantias.db']);
  run('npm', ['run', 'seed']);

  console.log('DB reset, deploy, and seed completed.');
} catch (err) {
  console.error(err.message);
  process.exit(1);
}