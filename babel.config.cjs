module.exports = function configureBabel(api) {
  api.cache(true);

  const typeScript = require.resolve("@babel/plugin-transform-typescript");
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        typeScript,
        {
          allowDeclareFields: true,
          isTSX: true,
          onlyRemoveTypeImports: true,
        },
        "genes-typescript",
      ],
    ],
  };
};
