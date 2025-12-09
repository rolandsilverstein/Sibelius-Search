# Sibelius Recordings Archive

A beautiful, searchable database of Sibelius recordings with 26,642+ entries. This static website features advanced filtering, pagination, and a refined editorial design inspired by classical music archives.

## Features

- **Full-text search** across all fields (title, conductor, soloist, orchestra, etc.)
- **Advanced filtering** by genre, label, recording type, and live/studio status
- **Pagination** for easy browsing through thousands of recordings
- **Responsive design** that works on desktop, tablet, and mobile
- **Elegant interface** with refined typography and subtle animations
- **Static HTML/JS** - no server required, perfect for GitHub Pages

## Quick Start

### Local Testing

1. Place all three files in the same directory:
   - `index.html`
   - `app.js`
   - `sibelius_data.json`

2. Open `index.html` in a web browser

### Deploy to GitHub Pages

1. Create a new GitHub repository

2. Upload these files to the repository:
   - `index.html`
   - `app.js`
   - `sibelius_data.json`

3. Go to repository **Settings** → **Pages**

4. Under "Source", select:
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`

5. Click **Save**

6. Your site will be live at: `https://[username].github.io/[repository-name]/`

## File Structure

```
your-repo/
├── index.html          # Main HTML page
├── app.js             # JavaScript for search/filter functionality
├── sibelius_data.json # Database of 26,642 recordings
└── README.md          # This file
```

## Data Fields

Each recording includes:
- **Title** - Name of the work
- **Opus** - Opus number
- **JS** - JS catalog number
- **Genre** - Musical genre
- **Conductor** - Conductor name
- **Soloist** - Featured soloist(s)
- **Orchestra** - Performing orchestra
- **Ensemble** - Chamber ensemble
- **Chorus** - Choir/chorus
- **Recording Date** - When recorded
- **Issue Date** - Release date
- **Label** - Record label
- **Type** - Media type (CD, LP, Download, etc.)
- **Live?** - Whether it's a live recording
- **Catalog No.** - Label catalog number
- **Notes** - Additional information

## Customization

### Colors
Edit the CSS variables in `index.html`:
```css
:root {
    --ivory: #faf8f3;
    --charcoal: #2a2a2a;
    --forest: #1a3a2e;
    --gold: #d4af37;
    --slate: #546b62;
}
```

### Results Per Page
Change `itemsPerPage` in `app.js`:
```javascript
const itemsPerPage = 20; // Change to desired number
```

### Fonts
The site uses:
- **Cormorant Garamond** - Elegant serif for headings
- **Work Sans** - Clean sans-serif for body text

Change fonts by updating the Google Fonts link in `index.html`.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- Initial load: ~2-3 seconds (loading JSON data)
- Search/filter: Instant (client-side processing)
- File size: ~1.5 MB (JSON data)

## License

Feel free to use and modify for your own projects.

## Credits

Database source: Sibelius recordings collection
Design & Development: Created for GitHub Pages deployment
