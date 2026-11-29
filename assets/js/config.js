/**
 * Maru Jobs — Central Site Configuration
 * --------------------------------------
 * Update the values below once before deploying.
 * To update "Current Jobs" WITHOUT redeploying, edit your Google Sheet!
 */
window.SITE_CONFIG = {
  brandName: "Maru Jobs",
  founderName: "Ashok Maru",
  tagline: "Connecting Local Talent with Nearby Opportunities",

  // Contact Details
  phoneDisplay: "+91 63533 38444",
  phoneHref: "+916353338444",
  email: "maru.ashok2012@gmail.com",
  address: "Vapi, Gujarat, India",
  workingHours: "Mon - Sat: 9:30 AM - 6:30 PM",

  // WhatsApp Chat Button (country code + number, no + or spaces)
  whatsappNumber: "916353338444",
  whatsappDefaultMessage:
    "Hello Maru Jobs team, I would like to inquire about current job openings.",

  // Google Maps Embed URL (Google Maps -> Share -> Embed a map -> copy src URL)
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Vapi,Gujarat,India&output=embed",

  // Live Jobs via Google Sheets (No Redeploy Needed!)
  // 1. Create a Google Sheet with columns:
  //    Title | Company | Location | Type | Salary | Experience | Category | Description | ApplyLink | Status
  // 2. File -> Share -> Publish to web -> Select Sheet1 -> Comma-separated values (.csv) -> Publish
  // 3. Paste the published CSV URL below. Leave empty "" to show built-in sample openings.
  jobsSheetCsvUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSO6LkJhfPbYhvUnmHVrJFbXjo6ZyNkMaw3LUp1NcxsRbKBWnRGocEdye7vBfkKanrpcyAWxtLo5oGa/pub?gid=0&single=true&output=csv",

  // Google Form Embed URLs (Google Form -> Send -> <> Embed HTML -> copy src URL)
  candidateFormEmbedUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSft5QxLhD22sI7xNypEXZAd6N3oSUSEjgnmHmVshxH9uqss0w/viewform?embedded=true",
  candidateFormDirectUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSft5QxLhD22sI7xNypEXZAd6N3oSUSEjgnmHmVshxH9uqss0w/viewform?usp=header",

  employerFormEmbedUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScHCgyK4LZc9mxGjoaSNYlMQhKITte7u0_TCKPTRJuG7kyWXA/viewform?embedded=true",
  employerFormDirectUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScHCgyK4LZc9mxGjoaSNYlMQhKITte7u0_TCKPTRJuG7kyWXA/viewform?usp=header",
};
