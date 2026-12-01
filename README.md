# Admin page guide

This folder contains the Opustown marketplace admin page. It is a single-page prototype, not a collection of routed subpages. The sections below document the parts of that page so they can be found and maintained separately.

## Files

- `index.html` contains the page layout, responsive styles, and Alpine.js bindings.
- `index.js` defines the `adminPage` Alpine component and loads the page data.
- `dummy.json` contains the page copy, navigation, form defaults, and footer details.
- `assets/` contains the marketplace logo and footer icons.

Open `index.html` through a local web server so the browser can fetch `dummy.json` and the page assets. The HTML loads Tailwind CSS and Alpine.js from jsDelivr, and Manrope and Roboto from Google Fonts, so those services must be reachable for the external styles and fonts to load.

## Page sections

### Marketplace header

The header contains the account links, marketplace logo, search field, collaboration-platform link, category menu, primary navigation, and cart. Its labels, links, logo, and initial cart count come from `dummy.json` under `header`.

The Categories button opens and closes the category list. The search field stores its text in the component's `query` property; submitting the form is prevented, so it does not search a catalog. Header and category links use the placeholder fragment destinations currently defined in `dummy.json`.

### Project battle hero

The hero displays the eyebrow, title, highlighted title, and description from the `hero` object in `dummy.json`. Edit those values to change the copy without changing the HTML.

### Breadcrumbs

The breadcrumb navigation is generated from `breadcrumb.items`. The last item is marked as the current page. The label, separator, and destinations are also data-driven.

### Battle configuration

The configuration section contains the configurable battle title and description, text fields, image file inputs, the multi-matching toggle, the project-count choices, and the submit button.

The form fields are defined by `configuration.fields`. Each entry supplies a `name`, `label`, `placeholder`, and `defaultValue`; `index.js` uses the field name as the key in `fieldValues`. Change the field entries in `dummy.json` to add, remove, or rename these generated text inputs.

The upload inputs store only the chosen file name in `backgroundFile` and `mainFile`. The multi-matching control updates `multiMatching`; the project-count choices update `selectedProjects`. These values live in browser memory only. Submitting the form changes the button label to the submitted label but does not upload files, save settings, or call an API.

### Footer

The footer renders contact details, quick links, account links, the newsletter form, social links, copyright, and payment-method artwork from the `footer` object in `dummy.json`. The newsletter form checks for an email-shaped value and then changes its button label. It does not subscribe an address to a mailing list or send a request to a service.

## Data and component behavior

`index.js` fetches `./dummy.json` when the `adminPage` component starts. On success it sets the document title, initializes form state from the configuration defaults, and assigns the response to `content`. Alpine.js expressions in `index.html` read the displayed copy and link data from `content`.

If the request fails, the component sets `loadError` and the page shows an alert in place of the page content. The browser console receives the underlying error. Use valid JSON when editing `dummy.json`; keep the property names and shapes aligned with the bindings in `index.html` and the setup in `index.js`.

### Responsive layout

The page uses Tailwind CSS utility classes. At narrower widths, the header navigation wraps, the configuration controls stack, and the footer columns adapt to the available width. Adjust the existing responsive classes in `index.html` when changing the layout.

## State reference

| Component property | Purpose |
| --- | --- |
| `content` | Loaded page data from `dummy.json`. |
| `loadError` | Error message shown if page data cannot be loaded. |
| `categoriesOpen` | Controls the category-menu visibility. |
| `query` | Holds the search-field text; no search is performed. |
| `fieldValues` | Holds the configuration text-field values. |
| `multiMatching` | Holds the multi-matching toggle value. |
| `selectedProjects` | Holds the selected project-count values. |
| `backgroundFile`, `mainFile` | Hold the selected image file names. |
| `submitted` | Controls the configuration form's confirmation label. |
| `email`, `subscribed` | Hold the newsletter email and its local confirmation state. |

## API integration points

No API routes are defined in this prototype. Confirm the route names and response formats with the backend before wiring up these hooks.

| Feature | Current location | Integration point |
| --- | --- | --- |
| Load configuration | `index.js` → `adminPage.init()` (`fetch("./dummy.json")`) | Replace the JSON fetch with a configuration read endpoint. Keep its response compatible with the fields used by `index.html`. |
| Search products | `index.html` → header search form (`@submit.prevent`); `index.js` → `query` | Add a submit handler that requests catalog results using `query`, then render loading, results, empty, and error states. |
| Save battle settings | `index.html` → configuration form (`submitted = true`) | Send `fieldValues`, `multiMatching`, and `selectedProjects` to a save endpoint. Show success only after the server confirms the save. |
| Upload images | `index.html` → the two file inputs; `index.js` → `backgroundFile` and `mainFile` | Send actual `File` objects as multipart form data and store the returned asset IDs or URLs. The current properties hold filenames only. |
| Cart | Header cart link; `index.js` → `cartLabel` | Load the real cart count and connect cart actions to the commerce API when cart behavior is implemented. |
| Newsletter | `index.html` → newsletter form (`subscribed = true`) | Send the validated email to a subscription endpoint and handle its success and error responses. |

Validate submitted values and files and enforce authorization on the server. Update this table with the agreed routes and response formats when they are defined.
