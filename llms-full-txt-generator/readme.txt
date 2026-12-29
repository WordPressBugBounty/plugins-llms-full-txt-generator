=== LLMs.txt and LLMs-Full.txt Generator ===
Contributors: rankth
Tags: llms, txt, generator, AI, seo
Requires at least: 5.0
Tested up to: 7.2
Stable tag: 2.1.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Generate structured llms.txt files for WordPress to optimize AI model interaction with your content.

== Description ==

The LLMS Full TXT Generator is a WordPress plugin designed to automatically generate `llms.txt` and `llms-full.txt` files in the root directory of your website.

These files provide a structured list of your pages and posts, useful for:
- content indexing
- AI training
- enhancing AI systems' interaction with your site

Using these files helps optimize your website for AI discovery—similar to how `robots.txt` guides search engines.

== Features ==

* **Customizable Post Types:** Select which post types to include in the generated files
* **Enhanced Media Support:** Full WordPress media library integration through attachment post type:
  - Detailed media information including titles, URLs, alt text, captions, and descriptions
  - Structured media documentation in Markdown format
* **Post Excerpts:** Option to include post excerpts for more detailed content representation
* **URL Management:** Include or exclude specific URLs or URL patterns using wildcards
* **Easy Regeneration:** Regenerate files easily when content changes to keep them up-to-date
* **Enhanced SEO Integration:** Fully compatible with all major SEO plugins, including:
  - Yoast SEO
  - Rank Math
  - SEOPress
  - All-in-One SEO
* **Smart URL Pattern Matching:** Advanced path matching for better content organisation
* **Robots.txt Support:** Respects your robots.txt configuration and noindex settings
* **UTF-8 Support:** Proper handling of special characters with UTF-8 BOM

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/llms-full-txt-generator` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the 'Plugins' screen in WordPress.
3. Use the **Settings > LLMS Full TXT Generator** screen to configure the plugin and generate files.

== Screenshots ==

1. The LLMS Full TXT Generator settings page

== Frequently Asked Questions ==

= Where are the generated files stored? =

The `llms.txt` and `llms-full.txt` files are stored in the root directory of the WordPress installation.

= How often should I regenerate the files? =

With the LLMs.txt WordPress plugin, it's recommended to regenerate the files only after making significant changes to the existing content of the website.

= Can I choose which post types are included in the generated files? =

The AI SEO plugin for WordPress enables you to select which posts to include in the plugin settings.

= Can I include or exclude specific URLs? =

Yes, you can specify URLs to include or exclude, and even use wildcards for pattern matching. For example, use `/products/*` to match all product pages or `/private/*` to exclude private content.

= What is the purpose of the llms.txt and llms-full.txt files? =

The WordPress LLMs.txt plugin is an SEO AI plugin. The `llms.txt` file helps AI models understand and interact with your website effectively, offering structured and relevant content summaries and detailed information.

= Which SEO plugins are supported? =

The plugin fully supports and respects noindex settings from:
* WordPress core “Discourage search engines” setting
* Yoast SEO
* Rank Math
* SEOPress (both global and individual post settings)
* All in One SEO (AIOSEO)

= How does the wildcard pattern matching work? =

You can use asterisk (*) as a wildcard in your include/exclude patterns.
Examples:
* `/blog/*` – matches all blog posts
* `/2023/*` – matches all content from 2023
* `/private/*` – excludes all private content
* `/courses/*` – matches all course pages

= How do I structure the llms.txt file for optimal AI interaction? =

With the Markdown formatting in the llms.txt plugin for WordPress, you can structure headings and links to key content sections.

= How are media files documented in llms-full.txt? =

Media files are documented in a structured format with detailed information:

**Example for images:**
Image Title
URL: https://example.com/image.jpg
Alt Text: Descriptive alt text for the image
Caption: Image caption if available
Description: Detailed description of the image
text**Example for documents:**

Document Title


URL: https://example.com/document.pdf
Caption: Document caption if available
Description: Description or summary of the document

textThis structured format helps AI systems better understand your media content.

== External services ==

This plugin connects to the Acowebs Feedback API (https://audience.acowebs.com), run by Acowebs. Nothing is sent on activation, on page load or in the background; data is sent only when an administrator chooses to send it.

* **Deactivation feedback** – When you deactivate the plugin, an optional popup asks why. Data is sent only if you click "Send & deactivate": the reason you picked and any details you typed, your site address, site name and language, the plugin name, edition and version, and your WordPress, WooCommerce and PHP versions. Your name and email are included only while "Acowebs can contact me about this feedback" is ticked. "Skip & deactivate" sends nothing.
* **Newsletter** – A dismissible notice on the Dashboard and the plugin's settings page offers the Acowebs newsletter. Data is sent only if you click "Subscribe": your email, your first name (optional), your site address and site name, and the plugin name and edition. "Not now" or the close button hides the notice (until the plugin is deactivated and reactivated) and sends nothing.

Privacy policy: https://acowebs.com/privacy-policy/

== Changelog ==

= 2.1.4 =
* Updated - Tested up to WordPress 7.2 and WooCommerce 11.4.
* Fixed - Automatic updates were not scheduled when a frequency was chosen on the first save, or after reactivating the plugin.
* Fixed - Scheduled updates now generate only the selected files.
* Fixed - An error is now shown when a file cannot be written or deleted, instead of a success message.
* Fixed - WooCommerce "Invalid plugin file" log errors and the missing cart and checkout blocks compatibility declaration.
* Fixed - HTML entities such as `&#8217;` no longer appear in the generated files.
* Removed - Unused scripts loaded from an external CDN on the settings page.

= 2.1.3 =
* Added - Optional deactivation feedback popup.
* Added - Dismissible Acowebs newsletter notice on the Dashboard and the plugin's settings page.
* Updated - The warning that deactivation deletes the generated `llms.txt` and `llms-full.txt` files now appears inside the deactivation popup.

= 2.1.2 =
* Added - Warning message displayed before deactivating the plugin to inform users that the generated `llms.txt` and `llms-full.txt` files will be deleted.

= 2.1.1 =
* Fixed - Resolved Broken Access Control vulnerability by ensuring content generation runs strictly under Anonymous Visitor Context.
* Fixed - Excluded password-protected posts, private content, and pages protected by site-wide password protection plugins.
* Enhanced - Added atomic file writing, safe file lifecycle cleanup on uninstall, dynamic endpoint routing, and UI delete button styling.

= 2.1.0 =
* Added - Tested up to WordPress 7.0
* Fixed - Minor bugs and enhanced stability.

= 2.0.9 =
* Fixed Security issues.

= 2.0.8 =
* Fixed **Minor Bugs** – Resolved minor issues to improve overall stability
* Improved **Performance** – Enhanced speed for a smoother admin experience

= 2.0.7 =
* Modernized sanitization for company metadata
* Major UI/UX upgrade: beautiful new Pro feature showcase with badges, comparison tables, teaser cards and prominent upgrade buttons — making Multisite support, Analytics, Role-based access and AI Usage Policy much more visible and attractive
* Fully tested with WordPress 6.7 and PHP 8.3

= 2.0.6 =
Fixed – Resolved PHP 8.1+ deprecation notice when trimming URL paths (now safely handles cases where parse_url returns null).
Fixed – Company email field editing issue: the custom company email is now correctly saved and used instead of falling back to the default admin email.

= 2.0.5 =
* Updated – Admin interface fully converted to a modern React-based UI for faster performance and smoother interactions.
* Improved – Enhanced UI/UX styling across all settings screens for a cleaner, more intuitive user experience.
* Optimized – Significant code cleanup and performance improvements for faster load times and reduced script sizes.
* Improved – Better component structure, reusability, and state management in the React admin panel.
* Enhanced – Tooltip interactions, disabled state behavior, and Pro upgrade prompts for a more polished workflow.
* Updated – General compatibility improvements and minor UI refinements throughout the admin area.

= 2.0.4 =
* Fixed – Files are now always generated in the correct public site root (home_url), even when WordPress is installed in a subdirectory (e.g. /wp/, /blog/, /wordpress/) – uses core get_home_path() function
* Added – Direct “View” links for llms.txt and llms-full.txt after generation
* Tested – Fully compatible with WordPress 6.7 and PHP 8.0+

= 2.0.3 =
* Improved URL pattern matching for better include/exclude
* Added Administration Email Address setting; includes email in TXT file headers for ownership/contact info
* Added llms-full.txt URL reference in llms.txt header for easier navigation between files
* Fixed admin email fallback to site admin email when custom option is empty
* Ensured admin email inclusion toggle works correctly in both manual and cron generations

= 2.0.2 =
* Added SEOPress integration with support for both global and individual post settings
* Improved URL pattern matching for better include/exclude functionality
* Fixed path matching issues with trailing slashes
* Enhanced wildcard pattern handling in URL rules
* Improved content organization by grouping entries by post type in both files
* Added post type headers and proper spacing for better readability
* Updated documentation with detailed wildcard usage examples

= 2.0.1 =
* PHP Error Fix

= 2.0.0 =
* Added no-index and robots.txt support
* Added proper UTF-8 BOM handling for generated files
* Improved UX

= 1.9.1 =
* Fixed Security issues.

= 1.9 =
* Added option to choose which files to generate (llms.txt, llms-full.txt, or both).
* Updated button text to "Regenerate" when files already exist.
* Improved file URL display to only show existing files.

= 1.8 =
* Fixed critical error when no public post types are available.
* Added validation to ensure at least one post type is selected.

= 1.7 =
* Added URL include and exclude functionality with wildcard support.
* Improved error handling for file generation.

= 1.0 =
* Initial release.

== Upgrade Notice ==

= 2.1.3 =
Adds an optional deactivation feedback popup and an Acowebs newsletter notice. Nothing is sent unless you click Send or Subscribe.

= 2.0.0 =
This version improves the initial setup by excluding media files by default and adds better error handling. No action required for existing installations as your current settings will be preserved.

= 1.9 =
This version adds the ability to choose which files to generate and improves the user interfac