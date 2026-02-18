const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
  },
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.plugins.push(
        new ModuleFederationPlugin({
          name: "admin",
          remotes: {
            admin: "admin@http://localhost:3001/remoteEntry.js",
            dashboard: "dashboard@http://localhost:3002/remoteEntry.js",
          },
          shared: {
            react: { singleton: true, requiredVersion: false },
            "react-dom": { singleton: true, requiredVersion: false },
            "react-router-dom": { singleton: true, requiredVersion: false },
          },
        })
      );

      webpackConfig.output.publicPath = "auto";
      return webpackConfig;
    },
  },
};