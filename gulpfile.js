const gulp = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const sourcemaps = require('gulp-sourcemaps')
const uglify = require('gulp-uglify')
const { compileAsync } = require('sass')
const obfuscate = require('gulp-obfuscate')
const imagemin = require('gulp-imagemin')

function comprimeImagens(){
    return gulp.src('./source/images/*')
        .pipe(imagemin())
        .pipe(gulp.dest('./build/images/*'))
}

function comprimeJavaScript(){
    return gulp.src('./source/script/*.js')
        .pipe(uglify())
        .pipe(obfuscate())
        .pipe(gulp.dest('./build/script'))
}

function compilaSass(){
    return gulp.src('./source/style/main.scss')
        .pipe(sourcemaps.init())
        .pipe(sass({
            outputStyle: 'compressed'
        }))
        .pipe(sourcemaps.write('./maps'))
        .pipe(gulp.dest('./build/style'))
}

exports.default = function(){
    gulp.watch('./source/style/*.scss', {ignoreinitial: false}, gulp.series(compilaSass))
    gulp.watch('./source/script/*.js', {ignoreinitial: false}, gulp.series(comprimeJavaScript))
    gulp.watch('./source/images/*', {ignoreinitial: false}, gulp.series(comprimeImagens))
}
