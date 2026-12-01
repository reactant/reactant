// TypeDoc uses the JavaScript compiler API. Keep its compiler private so the
// workspace can use native TypeScript 7 for all checks and declaration emit.
module.exports = {
  hooks: {
    readPackage(pkg) {
      if (pkg.name === 'typedoc') {
        const compiler = { 0.23: '4.8.4', 0.28: '6.0.3' }[
          pkg.version.split('.').slice(0, 2).join('.')
        ];
        if (compiler) {
          delete pkg.peerDependencies.typescript;
          pkg.dependencies.typescript = compiler;
        }
      }
      return pkg;
    },
  },
};
