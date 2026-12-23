const fs = require('fs');
const path = require('path');

function gitignoreEntries() {
  return fs
    .readFileSync(path.join(__dirname, '.gitignore'), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'));
}

describe('.gitignore', () => {
  it('ignores the Forgeflow configuration file', () => {
    expect(gitignoreEntries()).toContain('.forgeflow.md');
  });

  it('ignores the .forgeflow directory', () => {
    expect(gitignoreEntries()).toContain('.forgeflow/');
  });

  it('does not ignore the versions directory', () => {
    const entries = gitignoreEntries();
    expect(entries).not.toContain('versions/');
    expect(entries).not.toContain('versions');
  });

  it('ignores the AGENTS.md file', () => {
    expect(gitignoreEntries()).toContain('AGENTS.md');
  });
});