class certification {
    constructor(name, org, pic, issued, link){
        this.title = name;
        this.organization = org;
        this.thumbnailPic = pic;
        this.issueDate = new Date(issued);
        this.link = link;
    }
}
//Date = YYYY-MM-DD
const certs = [
    new certification("Microsoft UX Design Professional Certificate", "Microsoft", "microsoft-ux-design-professional-certificate.png", "2026-09-08", "https://coursera.org/share/6076fea6501102dcb16d979586046229"),
    new certification("Unity Certified User: Programmer", "Unity Technologies", "unity-certified-user-programmer.png", "2026-07-29", "https://www.credly.com/badges/61b71222-d81f-4109-a532-ea8e9a350f26/public_url")
];

/*const certs = [
    {
        title:"Microsoft UX Design Professional Certificate", 
        organization:"Microsoft",
        thumbnailPic:"",
        issueMonth:9,
        issuedDay: 8,
        issueYear:2026,
        link:"https://coursera.org/share/6076fea6501102dcb16d979586046229"
    },
    {
        title:"Unity Certified User: Programmer", 
        organization:"Unity Technologies",
        thumbnailPic:"",
        issueMonth:7,
        issuedDay: 29,
        issueYear:2026,
        link:"https://www.credly.com/badges/61b71222-d81f-4109-a532-ea8e9a350f26/public_url"
    }
];
*/