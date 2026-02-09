const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
  webpack: {
    configure: (config) => {
      config.plugins.push(
        new ModuleFederationPlugin({
          name: "host",
          remotes: {
            remote: "remote@http://localhost:3001/remoteEntry.js",
          },
          shared: {
            react: { singleton: true, eager: false, requiredVersion: require("./package.json").dependencies.react },
            "react-dom": { singleton: true, eager: false, requiredVersion: require("./package.json").dependencies["react-dom"] },
          },

        })
      );
      return config;
    },
  },
};
