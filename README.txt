NAJWA PORTFOLIO — QUICK SETUP

This package follows the same structure as your Visual Studio Explorer screenshot:
portfolio-root/
  assets/
    fonts/
      marola.ttf          <-- copy your downloaded font here
    images/               <-- put your photos here
    style.css
    script.js
  my-portfolio/
    index.html
    about.html
    projects.html
    showcase.html
    academic.html
    experience.html
    contact.html
    pdf/

SETUP:
1. Extract the ZIP. Copy the assets folder and my-portfolio folder into your existing portfolio-root folder (merge/replace style.css and script.js if asked).
2. Copy your downloaded marola.ttf into assets/fonts/marola.ttf.
3. Put photos in assets/images using these exact filenames:
   home-portrait.jpg, about-1.jpg, workshop.jpg, multimedia.jpg, sign-language.jpg,
   matriculation.jpg, utem-activities.jpg, latte-main.jpg, latte-1.jpg, latte-2.jpg, latte-3.jpg.
   The HTML comments mark each image location, e.g. <!-- for home portrait image -->.
4. Put your CV at my-portfolio/pdf/cv.pdf.
5. Put workshop1.pdf and signlanguage.pdf in my-portfolio/pdf/.
6. Replace placeholder email, phone number, social links, and website/video links in contact.html and showcase.html.
7. Open my-portfolio/index.html using VS Code Live Server. CDN animation libraries need internet access.

FONT:
Marola is used for the Najwa signature/name. DM Sans is the main interface font.

ANIMATION:
The video reference's dark editorial storytelling, oversized typography, page-by-page reveal and horizontal showcase have been adapted to your portfolio's softer pink/lavender palette. GSAP/ScrollTrigger, Lenis, Vanta.js, Rough Notation and Lottie are loaded progressively from CDNs. Content remains readable if animation libraries fail to load.

CONTENT:
Page wording and project summaries follow your uploaded PDF. Add exact dates, final URLs, and any missing project details before submission.
