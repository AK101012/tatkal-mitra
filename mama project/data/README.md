# Data Sync Pipeline

This prototype ships with two curated CSVs that describe major Indian railway
stations and headline trains. You can refresh the JSON payload the front-end
consumes by running the sync script below.

```
node scripts/syncData.js
```

What happens when you run the script?

1. `data/stations.csv` and `data/trains.csv` are parsed.
2. The script writes JSON payloads into `data/generated/`.
3. `script.js` automatically fetches those JSON files on load and falls back to
   the embedded demo data if they are missing.

Feel free to expand the CSVs with additional columns or records—the pipeline
will pull the latest entries the next time you run the script. For production,
this folder could be replaced with a scheduled job that fetches IRCTC/CRIS data
and regenerates the JSON payloads.

