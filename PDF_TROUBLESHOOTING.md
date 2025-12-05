# PDF Export - Troubleshooting Guide

## How the PDF Export Works

The PDF export feature uses the **browser's native print functionality** rather than direct PDF generation. This approach is more reliable for complex content with mathematical expressions (KaTeX) and ensures perfect rendering.

### Process:
1. Click "🖨️ Print / Save as PDF" button
2. A new window opens with the formatted test
3. Browser print dialog appears automatically
4. Choose "Save as PDF" as the destination
5. Download the PDF to your computer

## Common Issues and Solutions

### Issue 1: "Failed to generate PDF: Please allow pop-ups"

**Cause:** Your browser is blocking pop-ups.

**Solution:**
1. Look for a pop-up blocker icon in your browser's address bar
2. Click it and select "Always allow pop-ups from this site"
3. Or go to Settings → Privacy → Site Settings → Pop-ups and add exception
4. Refresh the page and try again

**Browser-specific instructions:**

**Chrome/Edge:**
- Click the icon with ❌ or 🚫 in the address bar
- Select "Always allow pop-ups and redirects"

**Firefox:**
- Click the 🛡️ shield icon in the address bar  
- Turn off "Enhanced Tracking Protection for this site"
- Or click Settings icon → Permissions → Unblock pop-ups

**Safari:**
- Safari menu → Settings → Websites → Pop-up Windows
- For your site, select "Allow"

---

### Issue 2: Print window opens but shows blank page

**Cause:** Stylesheets or KaTeX fonts not loaded in time.

**Solution:**
1. Wait a few more seconds for content to load
2. If still blank, close the window and try again
3. Check your internet connection (KaTeX CSS loads from CDN)
4. Clear browser cache and reload the page

---

### Issue 3: Math expressions not rendering properly

**Cause:** KaTeX fonts not loaded properly in print window.

**Solution:**
1. Ensure you have a good internet connection
2. Wait for the print window to fully load (should take 2-3 seconds)
3. The print window automatically waits 1 second for KaTeX rendering
4. If math still looks broken, close and try again

---

### Issue 4: Content is cut off or overlapping pages

**Cause:** Page break settings not working properly.

**Solution:**
1. In the print dialog, ensure:
   - Page size is set to "Letter" (8.5" x 11")
   - Margins are set to "Default" or "0.5in"
   - Scale is set to 100%
2. Try printing to PDF with different browsers:
   - Chrome/Edge usually work best
   - Firefox is a good alternative
   - Safari may have some quirks

---

### Issue 5: "Printable element not found" error

**Cause:** Component not rendered yet.

**Solution:**
1. Ensure a test is fully loaded before clicking export
2. Wait until all problems are visible
3. Refresh the page and generate test again
4. Check browser console for more details

---

### Issue 6: Images not showing in PDF

**Cause:** Image data URLs not loading properly.

**Solution:**
1. This shouldn't happen, but if it does:
2. Check browser console for CORS errors
3. Try a different browser
4. Report the issue with console error details

---

## Browser Compatibility

### ✅ Recommended Browsers:
- **Chrome** (version 90+) - Best compatibility
- **Microsoft Edge** (version 90+) - Best compatibility  
- **Firefox** (version 88+) - Good compatibility
- **Safari** (version 14+) - Usually works well

### ⚠️ Known Issues:
- **Safari:** Sometimes requires a second attempt for KaTeX to render
- **Firefox:** May show security warnings for pop-ups
- **Mobile browsers:** Print functionality may be limited

---

## Step-by-Step: Saving as PDF

### Chrome/Edge:
1. Click "🖨️ Print / Save as PDF"
2. Print dialog opens
3. Destination: Select "Save as PDF"
4. Click "Save"
5. Choose location and click "Save"

### Firefox:
1. Click "🖨️ Print / Save as PDF"
2. Print dialog opens
3. Printer: Select "Save to PDF"
4. Click "Save"
5. Choose location and click "Save"

### Safari (Mac):
1. Click "🖨️ Print / Save as PDF"
2. Print dialog opens
3. Click "PDF" button (bottom left)
4. Select "Save as PDF"
5. Choose location and click "Save"

---

## Tips for Best Results

### Before Exporting:
✅ Make sure the test is fully loaded
✅ Check that all problems display correctly in preview
✅ Ensure you have a stable internet connection
✅ Close unnecessary browser tabs to free up memory

### During Export:
✅ Allow pop-ups when prompted
✅ Wait for the print window to fully load (2-3 seconds)
✅ Check the preview before saving
✅ Use "Save as PDF" not "Print to printer"

### PDF Settings:
✅ **Paper size:** Letter (8.5" x 11")
✅ **Orientation:** Portrait
✅ **Margins:** Default (usually 0.5 inches)
✅ **Scale:** 100%
✅ **Headers/Footers:** Optional
✅ **Background graphics:** Enabled (for proper styling)

---

## Alternative: Manual Print

If the button doesn't work, you can manually print:

1. Open browser's print function (Ctrl+P or Cmd+P)
2. The regular test viewer will print, but:
   - Won't have the nice cover page
   - May have navigation elements
   - Not optimized for printing

**For better results, always use the "Print / Save as PDF" button.**

---

## Performance Notes

### Expected Behavior:
- Button click → 1-2 seconds → Print window opens
- Print window loads → 2-3 seconds → Content ready
- Total time: 3-5 seconds for full test

### Large Tests:
- Full tests (Math + English) may take 5-8 seconds
- Tests with many images may take longer
- Be patient and don't click multiple times

### Memory Usage:
- Requires ~100-200MB available RAM
- May be slower on mobile devices or old computers
- Close other tabs if you experience slowness

---

## Developer Console Info

If you encounter errors, check the browser console (F12) for:

```
Starting print dialog...
Print dialog opened successfully!
```

Or error messages like:
```
Error: Please allow pop-ups to export PDF
Error: Printable element not found
```

These messages help identify the issue.

---

## Still Having Issues?

### Checklist:
- [ ] Pop-ups are allowed for this site
- [ ] Internet connection is stable
- [ ] Browser is up to date
- [ ] Test is fully loaded before export
- [ ] Tried clearing cache and reloading
- [ ] Tried a different browser

### Report Issues:
If you continue to have problems, report with:
1. Browser name and version
2. Operating system
3. Test type (Math/English/Both)
4. Exact error message
5. Console log output (F12 → Console)
6. Screenshot of the issue

---

## Why Not Direct PDF Download?

You might wonder why we use the print dialog instead of a direct PDF download.

**Reasons:**
1. **Better Rendering:** Browser print engines handle complex CSS and fonts perfectly
2. **KaTeX Support:** Math expressions render flawlessly through native print
3. **No External Dependencies:** Doesn't rely on third-party PDF libraries
4. **User Control:** You can preview and adjust settings before saving
5. **Reliability:** Works consistently across browsers and platforms
6. **File Size:** Browser print produces smaller, optimized PDFs

**Trade-off:**
- Requires one extra step (Save as PDF in dialog)
- But results in higher quality and more reliable PDFs

---

## Advanced: Print Settings

For the best PDF output, adjust these print dialog settings:

### Layout:
- **Margins:** Custom → 0.5in all sides
- **Scale:** 100% (not "Fit to page")
- **Pages:** All

### Options:
- **Background graphics:** ON (important for colors)
- **Headers and footers:** OFF (cleaner look)
- **Selection only:** OFF

### Quality:
Most browsers default to good quality for PDFs. If available:
- **Print quality:** Best/High
- **Color:** Color (not grayscale)

---

**Remember:** The print/PDF feature works great once pop-ups are allowed! 🎉

