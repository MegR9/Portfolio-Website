class certification {
    constructor(name, org, pic, issued, link){
        this.title = name;
        this.organization = org;
        this.thumbnailPic = pic;
        const [year, month, day] = issued.split("-").map(Number);
        this.issueDate = new Date(year, month - 1, day);
        this.link = link;
    }
}

//Date = YYYY-MM-DD

const certs = [
    new certification("Google UX Design Professional Certificate", "Coursera", "google-ux-design-professional-certificate-v-3.png", "2026-11-17", "https://www.credly.com/badges/d9c5ce64-e43d-414c-8d94-52f02021881b/public_url"),
    new certification("Microsoft UX Design Professional Certificate", "Microsoft", "microsoft-ux-design-professional-certificate.png", "2026-09-08", "https://coursera.org/share/6076fea6501102dcb16d979586046229"),
    new certification("Unity Certified User: Programmer", "Unity Technologies", "unity-certified-user-programmer.png", "2026-07-29", "https://www.credly.com/badges/61b71222-d81f-4109-a532-ea8e9a350f26/public_url")
];
