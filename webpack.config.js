const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');


module.exports = {
  mode: 'development',
  entry: {
    index: './src/js/index.js',
    search: './src/js/search.js',
    auth: './src/js/auth.js',
    notFound: './src/js/notFound.js',
    channel: './src/js/channel.js',
    category: './src/js/category.js',
    categories: './src/js/categories.js',
  },
  output: {
    filename: 'js/[name].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    assetModuleFilename: path.join('images', '[name][ext]'),
  },
  devtool: 'source-map',
  devServer: {
    headers: {
      'X-Content-Type-Options': 'nosniff'
    }
  },
  module: {
    rules: [
      {
        // test: /\.s[ac]ss$/i,
        test: /\.(scss|sass)$/,
        use: [
          // Creates `style` nodes from JS strings // для продакшена - отдельные CSS‑файлы
          MiniCssExtractPlugin.loader,
          // 'style-loader', // для разработки - стили в <style>
          // Translates CSS into CommonJS
          "css-loader",
          // Compiles Sass to CSS
          "sass-loader",
          // { 
          //   loader: "sass-loader",
          //   options: {
          //     sassOptions: {
          //       includePaths: ['./node_modules/bootstrap'] // путь к Bootstrap
          //     }
          //   }
          // }
        ],
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'style-loader', 'css-loader']
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'images/[name][ext]'
        }
      },
      {
        test: /\.html$/i,
        loader: "html-loader"
      },
      {
        test: /\.[mc]?[jt]sx?$/i,
        exclude: /node_modules/,
        use: [
          { 
            loader: 'babel-loader',
            options: {
                targets: "defaults",
                plugins: [
                  'babel-plugin-react-compiler',
                ],
                presets: [
                  ["@babel/preset-env"],
                  ["@babel/preset-react", { "runtime": "automatic" }]
                ]
            }
          },
        ]
      }
    ]
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: '[name].css',
      linkType: 'text/css',
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/index.html'),
      filename: 'index.html',
      chunks: ['index'] // подключает только index.js
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/search.html'),
      filename: 'search.html',
      chunks: ['search'] // подключает только home.js
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/auth.html'),
      filename: 'auth.html',
      chunks: ['auth'] // подключает только auth.js
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/notFound.html'),
      filename: 'notFound.html',
      chunks: ['notFound'] // подключает только notFound.js
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/channel.html'),
      filename: 'channel.html',
      chunks: ['channel'] // подключает только channel.js
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/categories.html'),
      filename: 'categories.html',
      chunks: ['categories'] // подключает только categories.js
    }),
    new HtmlWebpackPlugin({
      title: 'Output Management',
      template: path.resolve(__dirname, 'src/category.html'),
      filename: 'category.html',
      chunks: ['category'] // подключает только category.js
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'src/maps'), // папка с .map-файлами (если есть)
          to: path.resolve(__dirname, 'dist/maps')
        },
        {
          from: '**/*.map', // копируем все .map-файлы из проекта
          context: 'src'
        }
      ]
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'src/img'), // папка с .map-файлами (если есть)
          to: path.resolve(__dirname, 'dist/images')
        }
      ]
    })
  ],
  resolve: {
    extensions: ['.ts','.tsx','.js', '.jsx'],
  },
  devServer: {
    historyApiFallback: {
      index: '/index.html',
    },
    static: {
      directory: path.join(__dirname, 'dist')
    },
    watchFiles:[path.join(__dirname, 'src')],
    compress: true,
    hot: true,
    port: 9000,
  },
  stats: {
    errorDetails: true,
    errors: true,
    warnings: true,
    colors: true, // цветной вывод в терминале
    modules: false, // не показывать все модули
    chunks: false  // не показывать чанки
  },
};