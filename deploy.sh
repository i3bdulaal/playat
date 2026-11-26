#!/bin/bash
set -e
cd "$(dirname "$0")"

# تفريغ public بالكامل (ملفات ومجلدات قديمة) ثم نسخ www الجديد داخله
# ازالة اي ACL (مثل deny delete) تمنع الحذف حتى لصاحب الملف
[ -e _host/public ] && chmod -R -N _host/public 2>/dev/null
rm -rf _host/public
mkdir -p _host/public
cp -r www/. _host/public/

# التبديل لنسخة node المتوافقة مع firebase CLI ثم النشر
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"
nvm use 22

cd _host
firebase deploy
