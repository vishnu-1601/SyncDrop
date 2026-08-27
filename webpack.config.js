const path = require('path');
const webpack = require('webpack');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const { WebpackManifestPlugin } = require('webpack-manifest-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const TerserPlugin = require('terser-webpack-plugin');
const WebpackDoneNotification = require('@thesocialcode/mimoto/compiler/WebpackDoneNotification');


module.exports = {

    // --- Javascript ---

    // entry: './app/client/SyncDrop.client.js',
    entry: [
        './app/client/SyncDrop.client.js',
        './app/client/SyncDrop.client.scss',
    ],
    output: {
        path: path.resolve(__dirname, 'web/static/dist'),
        filename: 'SyncDrop.[chunkhash].js'
    },
    watch: true,
    mode: "production",


    // --- CSS ---

    module: {
        rules : [
            {
                test: /\.s?[ac]ss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    { loader: 'css-loader', options: { url: false, sourceMap: true } },
                    { loader: 'sass-loader', options: { sourceMap: true } }
                ],
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: "babel-loader"
            },
            {
                test: /\.html$/i,
                loader: 'html-loader',
                options: {
                    // Disables attributes processing
                    sources: false,
                    esModule: false
                },
            }
        ]
    },

    optimization: {
        minimizer: [new TerserPlugin({
            extractComments: false,
        })],
    },


    // --- output

    plugins: [
        new CleanWebpackPlugin(),
        new webpack.BannerPlugin('SyncDrop - Secure Text & Password Transfer\n'),
        new WebpackManifestPlugin( { publicPath: "" } ),
        new MiniCssExtractPlugin({
            filename: 'SyncDrop.[chunkhash].css'
        }),
        new WebpackDoneNotification()
    ]
};
