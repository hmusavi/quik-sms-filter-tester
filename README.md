A local, single-page tester for QUIK SMS message-content filters. Paste any text to see which filter would block it, generate a pattern for slip-throughs, and edit and save your filters in the app. Runs entirely in your browser — nothing is sent anywhere.

## Using it

- Open `index.html` in a browser. When it is opened straight from disk, press **Load file**, choose `filters.json`, and press **Save**. This is needed once per browser. When the folder is hosted on a website, the filters load by themselves.
- Edit patterns under **Filters**, or paste a text and press **Apply to filters**, then **Update filters**. Press **Save** to keep the changes.
- In desktop Chrome and Edge, **Save** writes to `filters.json` itself. The first time, choose the file and allow the browser to replace it. Other browsers and phones save inside the browser only; use **Download file** there to get an updated copy.
- The app opens with the filters last saved in that browser. If `filters.json` was changed elsewhere, use **Load file** to bring the changes in.
- Tick **Optional** under a filter to give it its own on/off checkbox below the text box. Optional filters start switched off.
- To add or remove a filter, edit `filters.json` and load it. Backslashes are doubled in that file (`\\s`), but not in the app.
