const path = require('path');

/**
 * Get compatible PM2 app config object with automatic support for .nvmrc, 
 * and port allocation.
 */
module.exports = {
    apps: (function() {
        let nodeapp = require('/usr/local/hestia/plugins/nodeapp/nodeapp.js')(__filename);

        // Launch node-red directly from the global nvm install. Linking it into
        // node_modules (npm link) leaves a symlink that `npm install` prunes as
        // an extraneous package, breaking the next start or restart.
        const prefix = path.resolve(path.dirname(nodeapp.interpreter), '..');
        nodeapp.script = path.join(prefix, 'lib', 'node_modules', 'node-red', 'red.js');

        nodeapp.args += ' -u ' + __dirname;
        return [nodeapp];
    })()
}
