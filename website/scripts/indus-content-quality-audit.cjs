'use strict';
const fs=require('node:fs');const {auditRecords}=require('./indus-content-quality.cjs');
const input=process.argv[2];if(!input){console.error('Usage: node scripts/indus-content-quality-audit.cjs <published-adventure-map.json>');process.exitCode=2;}else{try{const records=JSON.parse(fs.readFileSync(input,'utf8'));const findings=auditRecords(records);console.log(JSON.stringify({records:Object.keys(records).length,findings},null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
