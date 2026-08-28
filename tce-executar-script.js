'use strict';

const fs = require('fs');
const path = require('path');
const Module = require('module');

const projectRoot = __dirname;
const tceUtilsDir = path.resolve(projectRoot, 'node_modules', '@tce', 'tce-utils');

const [, , scriptArgument] = process.argv;

if (!scriptArgument) {
  console.error('É necessário informar o script do @tce/tce-utils a ser executado.');
  process.exit(1);
}

const scriptName = scriptArgument.endsWith('.js') ? scriptArgument : `${scriptArgument}.js`;
const targetScriptPath = path.resolve(tceUtilsDir, scriptName);

if (!fs.existsSync(targetScriptPath)) {
  console.error(`Script "${scriptName}" não encontrado em ${tceUtilsDir}`);
  process.exit(1);
}

process.argv.splice(2, 1);

const targetSource = fs.readFileSync(targetScriptPath, 'utf-8');
const proxyDir = path.join(projectRoot, 'scripts');
const proxyFilename = path.join(proxyDir, `__tce_proxy__${scriptName}`);

const originalResolveFilename = Module._resolveFilename;

Module._resolveFilename = function resolveWithProjectPackage(request, parent, isMain, options) {
  const isTargetModule = parent && parent.filename === proxyFilename;

  if (request === '../package.json' && isTargetModule) {
    return path.resolve(projectRoot, 'package.json');
  }

  return originalResolveFilename.call(this, request, parent, isMain, options);
};

try {
  const proxyModule = new Module(proxyFilename, module.parent);
  proxyModule.filename = proxyFilename;
  proxyModule.paths = Module._nodeModulePaths(proxyDir);
  proxyModule._compile(targetSource, proxyFilename);
} finally {
  Module._resolveFilename = originalResolveFilename;
}
