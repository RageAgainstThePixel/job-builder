const { transformSync } = require('esbuild');

module.exports = {
    process(sourceText, sourcePath) {
        const { code, map } = transformSync(sourceText, {
            loader: 'ts',
            format: 'cjs',
            target: 'node24',
            sourcemap: 'external',
            sourcefile: sourcePath,
        });
        return { code, map };
    },
};