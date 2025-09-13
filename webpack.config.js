module.exports = {
  module: {
    rules: [
      {
        test: /\.js$/,
        enforce: 'pre',
        use: ['source-map-loader'],
        exclude: /node_modules/,
      },
      {
        test: /\.tsx?$/, // <-- Agar ye bhi hai
        enforce: 'pre',
        use: ['source-map-loader'],
        exclude: /node_modules/,
      },
    ]
  }
}