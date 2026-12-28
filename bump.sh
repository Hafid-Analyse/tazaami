#!/bin/sh
# رفع رقم النسخة قبل كل نشر، ليصل التحديث إلى الهواتف المفتوحة
n=$(($(cat version.txt)+1)); echo $n > version.txt; sed -i "s/const VER = '[0-9]*'/const VER = '$n'/" app.js; sed -i "s/?v=[0-9]*\"/?v=$n\"/g" index.html form/index.html r/index.html; echo "$n"
