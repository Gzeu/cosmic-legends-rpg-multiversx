const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');

describe('project configuration integrity', () => {
  test('package metadata and scripts are present', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    expect(pkg.name).toBe('cosmic-legends-rpg-multiversx');
    for (const script of ['build', 'test', 'lint', 'type-check']) {
      expect(typeof pkg.scripts[script]).toBe('string');
    }
  });

  test('Rust contracts workspace is configured', () => {
    const manifest = fs.readFileSync(path.join(root, 'contracts/Cargo.toml'), 'utf8');
    expect(manifest).toMatch(/\[workspace\]/);
  });
});
