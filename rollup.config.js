import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import { createFilter } from '@rollup/pluginutils';
import { glob } from 'glob';
import * as fs from "node:fs";
import * as path from "node:path";
import commonjs from '@rollup/plugin-commonjs';
import replace from '@rollup/plugin-replace';

export default [
    {
        input: glob.sync('src/**/*.{ts,tsx}', {
            ignore: [
                'src/**/*.stories.{ts,tsx}',
                'src/**/*.test.{ts,tsx}',
                'src/**/*.spec.{ts,tsx}',
                'src/mocks/**',
                'src/docs/**',
                'src/**/*.d.ts',
                'src/**/types.{ts,tsx}',
            ]
        }),
        output: {
            dir: 'dist',
            format: 'es',
            entryFileNames: (chunkInfo) => {
				if(chunkInfo.name === 'src/index') {
					return 'index.dist.js';
				}

				// Handle source components and functions
				if(!chunkInfo.name.includes('node_modules')) {
					// chunkInfo.name is e.g. "src/components/HtmlTag/HtmlTag"
					// Strip "src/components/" to get "HtmlTag/HtmlTag"
					const name = chunkInfo.name
						.replace(/^src\/components\//, '')
						.replace(/^src\/controllers\//, 'controllers/')
						.replace(/^src\/hooks\//, 'hooks/')
						.replace(/^src\/utils/, 'utils')

					return `${name}.dist.js`;
				}

				// Handle WordPress packages that aren't block editor globals and thus need to be bundled in
				if(chunkInfo.name.includes('node_modules') && chunkInfo.name.includes('@wordpress')) {
					const pathPieces = chunkInfo.name.split('/');
					// Find the index of @wordpress, and grab the rest from there
					const shortPath = pathPieces.slice(pathPieces.indexOf('@wordpress')).join('/');
					return `vendor/${shortPath}.dist.js`;
				}

				// Handle any other dependencies that are not WP globals and thus need to be bundled in
				const shortPath = chunkInfo.name.split('node_modules/').pop();
				return `vendor/${shortPath}.dist.js`;
            },
            sourcemap: true,
            preserveModules: true,
            preserveModulesRoot: 'src/components',
        },
		plugins: [
			// CommonJS stuff required for some of the dependencies of @wordpress/ui
			replace({
				preventAssignment: true,
				values: { 'process.env.NODE_ENV': JSON.stringify('production') },
			}),
			commonjs(),
			wordpressGlobals(),
			resolve({ extensions: ['.mjs', '.js', '.json', '.ts', '.tsx'], browser: true }),
			typescript({ tsconfig: './tsconfig.app.json' }),
		],
        external: [
			///^@wordpress\/.+$/,
			/^@wordpress\/(?!(ui|icons|primitives)(\/|$)).+$/,
            'react',
            'react-dom',
            'react/jsx-runtime',
            /src\/mocks\/.+/,
			'clsx'
        ],
		onwarn(warning, warn) {
			if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return;
			warn(warning);
		},
    }
];


// Custom plugin to transform WordPress imports to globals
// Note: This does not work with @wordpress/icons, @wordpress/primitives, or @wordpress/ui
function wordpressGlobals(options = {}) {
	const filter = createFilter(options.include || ['**/*.ts', '**/*.tsx'], options.exclude || 'node_modules/**');
	const wpPackages = {
		'@wordpress/blocks': 'wp.blocks',
		'@wordpress/block-editor': 'wp.blockEditor',
        'react/jsx-runtime': 'wp.element',
		'@wordpress/element': 'wp.element',
		'@wordpress/data': 'wp.data',
		'@wordpress/components': 'wp.components',
		'@wordpress/i18n': 'wp.i18n',
		'@wordpress/compose': 'wp.compose',
		'@wordpress/hooks': 'wp.hooks',
		'react': 'React',
		'react-dom': 'ReactDOM'
	};

	return {
		name: 'wordpress-globals',

		// This runs before the code is parsed into an AST
		transform(code, id) {
			if (!filter(id)) return null;

			let hasTransformed = false;
			let transformedCode = code;

			// Handle each WordPress package
			Object.entries(wpPackages).forEach(([packageName, globalName]) => {
				// Match import statements for this package
				const importRegex = new RegExp(`import\\s+{\\s*([^}]+)\\s*}\\s+from\\s+['"]${packageName}['"]`, 'g');
				let match;

				while ((match = importRegex.exec(code)) !== null) {
					hasTransformed = true;
					const importedItems = match[1].split(',').map(item => item.trim());

					// Create destructuring assignment from global
					const destructuring = `const { ${importedItems.join(', ')} } = ${globalName};`;

					// Replace the import with destructuring
					transformedCode = transformedCode.replace(match[0], destructuring);
				}

				// Handle default imports
				const defaultImportRegex = new RegExp(`import\\s+(\\w+)\\s+from\\s+['"]${packageName}['"]`, 'g');
				while ((match = defaultImportRegex.exec(code)) !== null) {
					hasTransformed = true;
					const importedName = match[1];

					// Create variable assignment from global
					const assignment = `const ${importedName} = ${globalName};`;

					// Replace the import with assignment
					transformedCode = transformedCode.replace(match[0], assignment);
				}
			});

			if (hasTransformed) {
				return {
					code: transformedCode,
					map: null // We could generate a source map, but it's not critical
				};
			}

			return null;
		}
	};
}