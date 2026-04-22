const assert = require('node:assert/strict');
const { describe, it, mock } = require('node:test');

mock.module('@req-esm-mock/dep', {
  exports: {
		default() {
			console.log('\n\ndefault export\n\n');
		},
    add(x, y) {
			console.log('\n\nmocked add\n\n')
      return 1+x+y;
    }
  },
});

describe('@req-esm-mock/dep', () => {
  it('mocking problem in cjs', () => {
    const {add} = require('@req-esm-mock/dep')
    assert.strictEqual(add(4,5), 10); // fails
  })

  it('mocking works for esm', async () => {
    const {add} = await import('@req-esm-mock/dep');
    assert.strictEqual(add(4,5), 10);
  })
});
