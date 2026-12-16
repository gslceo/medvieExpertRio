const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */
 mix.webpackConfig({ 
    devtool: "cheap-source-map"
  });  
 mix.setPublicPath('../public_html');

mix.js('resources/js/app.js', 'js')
    .sourceMaps()
    .react()  
    .extract(["react"])
    .sass('resources/sass/app.scss', 'css');
