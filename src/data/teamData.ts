export interface Person {
  name: string;
  role: string;
  image: string;
  backgroundImage?: string;
  description: string;
  skills?: string[];
  github?: string;
  linkedin?: string;
  instagram?: string;
}

export interface TeamMember {
  name: string;
  role?: string;
  image: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
}

export interface Department {
  name: string;
  shortName: string;
  description: string;
  lead: Person;
  members: TeamMember[];
  accent: "blue" | "cyan" | "purple" | "green";
}

/* =========================================================
   ORGANIZER
========================================================= */

export const organizer: Person = {
  name: "Bharat Kumar S",
  role: "Club Coordinator",
  image: "/images/team/organizer.jpeg",
  backgroundImage: "/images/team/backgrounds/organizer-bg.jpg",

  description:
    "The driving force behind OSCODE CIT, helping build a community where students learn, create, collaborate, and contribute to technology and open source.",

  skills: [
    "Leadership",
    "Open Source",
    "Community",
    "Technology",
  ],

  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

/* =========================================================
   CLUB LEAD + CLUB CO-LEAD
========================================================= */

export const leadership: Person[] = [
  {
    name: "Riddhima Utreja",
    role: "Club Lead",
    image: "/images/team/club-lead.jpeg",
    backgroundImage:
      "/images/team/backgrounds/club-lead-bg.jpg",

    description:
      "Leading the OSCODE CIT community, coordinating initiatives, supporting members, and creating opportunities for students to explore technology and open source.",

    skills: [
      "Leadership",
      "Development",
      "Open Source",
      "Community",
    ],

    github: "https://github.com/riddzzz849",
    linkedin: "https://www.linkedin.com/in/riddhima-utreja-898260334",
    instagram:"https://www.instagram.com/riddhima._.29",
  },

  {
    name: "C Bindu Rekha",
    role: "Club Co-Lead",
    image: "/images/team/club-co-lead.jpg",
    backgroundImage:
      "/images/team/backgrounds/club-co-lead-bg.jpg",

    description:
      "Supporting the club's vision through collaboration, event coordination, technical activities, and helping members grow their skills.",

    skills: [
      "Leadership",
      "Management",
      "Technology",
      "Community",
    ],

    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/bindhu-rekha-597b16376",
    instagram:"https://www.instagram.com/bindhu.uuu",
  },
];

/* =========================================================
   DEPARTMENTS
========================================================= */

export const departments: Department[] = [
  /* =======================================================
     TECHNICAL TEAM
  ======================================================= */

  {
    name: "TECHNICAL TEAM",
    shortName: "Tech",

    accent: "blue",

    description:
      "Builds, develops, experiments, and turns ideas into real technical projects.",

    /* -----------------------------
       TECHNICAL LEAD
    ----------------------------- */

    lead: {
      name: "Milind Kaithwas",
      role: "Technical Lead",
      image: "/images/team/technical-lead.jpg",
      backgroundImage:
        "/images/team/backgrounds/technical-bg.jpg",

      description:
        "Leads the technical team in building projects, exploring new technologies, and helping members improve their development skills.",

      skills: [
        "Web Development",
        "Programming ⁕ Projects",
        "Open Source ⁕ Coding",
        "App Development",
      ],

      github: "https://github.com/mmkaithwas0609-eng",
      linkedin: "https://www.linkedin.com/in/milind-kaithwas-059403326",
      instagram:"https://www.instagram.com/mkaithwas_2006",
    },

    /* -----------------------------
       TECHNICAL TEAM MEMBERS
    ----------------------------- */

    members: [
      {
        name: "Rakesh Kumar Shah",
        role: "Developer",
        image:
          "/images/team/members/technical-1.jpeg",
        github: "https://github.com/Rakesh20050",
  linkedin: "https://www.linkedin.com/in/rakesh-kumar-shah",
  instagram:"https://www.instagram.com/rakeshshah3358"
      },

      {
        name: "Deepraj Kumar Gupta",
        role: "Developer",
        image:
          "/images/team/members/technical-2.jpg",
       linkedin: "https://www.linkedin.com/in/deeprajkumargupta/",
       instagram:"https://www.instagram.com/deepraj_.05/",
      },

      {
        name: "Tejas S",
        role: "Developer",
        image:
          "/images/team/members/technical-3.jpeg",
              github: "https://github.com/Tejas-Coder-07",
  linkedin: "https://www.linkedin.com/in/tejas-s-5237ba32b",
  instagram:"https://www.instagram.com/tejas_verse_27",
      },
      {
        name: "Sharath",
        role: "Developer",
        image:
          "/images/team/members/technical-4.jpeg",
             github: "https://github.com/sharathswaroop-dev",
          linkedin: "http://www.linkedin.com/in/sharath-swaroop-m-179a9a379",
          instagram:"https://www.instagram.com/sharathswaroop_m?stkn=dmpmcWIxNm95ejZn"
      },
      {
        name: "Roshan Zameer Y A",
        role: "Developer",
        image:
          "/images/team/members/technical-5.jpg",
         github: "https://github.com/rzoshan46-del",
      linkedin: "https://www.linkedin.com/in/roshan-zameer-652757381",
      instagram:"https://www.instagram.com/_.roshannnnn"
      },
      {
        name: "Gnanesh M V",
        role: "Developer",
        image:
          "/images/team/members/technical-6.jpg",
         github: "https://github.com/Gnani66",
      linkedin: "https://in.linkedin.com/in/gnanesh-mv",
      instagram:"https://www.instagram.com/gnanesh_.66"
      },
      {
        name: "Pruthviraj Bevinkatti",
        role: "Developer",
        image:
          "/images/team/members/technical-7.png",
         github: "https://github.com/pruthviraj-bev",
      linkedin: "https://www.linkedin.com/in/pruthviraj-j-bevinakatti-95aa62253",
      instagram:"https://www.instagram.com/pruthviraj18_bevinakatti"
      },
      {
        name: "Prasanna B Bakale",
        role: "Developer",
        image:
          "/images/team/members/technical-8.jpg",
         github: "https://github.com/Prasanna09-bit",
      linkedin: "https://www.linkedin.com/in/prasanna-bakale-824094389",
      instagram:"https://www.instagram.com/prasanna.bakale"
      },
      {
        name: "Akshat Sharma",
        role: "Developer",
        image:
          "/images/team/members/technical-9.jpeg",
         github: "https://github.com/idskg",
      linkedin: "http://www.linkedin.com/in/akshat-sharma-a11234431",
      instagram:"https://www.instagram.com/aks.e404"
      },
    ],
  },

   
  /* =======================================================
     EVENT TEAM
  ======================================================= */

  {
    name: "EVENT TEAM",
    shortName: "Events",

    accent: "purple",

    description:
      "Plans and executes workshops, hackathons, meetups, technical sessions, and community activities.",

    /* -----------------------------
       EVENT LEAD
    ----------------------------- */

    lead: {
      name: "Aishwarya Gadela",
      role: "Event Lead",
      image:
        "/images/team/event-lead.jpg",
      backgroundImage:
        "/images/team/backgrounds/event-bg.jpg",

      description:
        "Coordinates events and activities that bring students together to learn, collaborate, compete, and build.",

      skills: [
        "Event Management",
        "Coordination",
        "Communication",
        "Planning",
      ],

      github: "https://github.com/AishwaryaGadela",
      linkedin: "https://www.linkedin.com/in/aishwarya-gadela-4772b2261",
      instagram:"https://www.instagram.com/aishwarya_gadela",
    },

    /* -----------------------------
       EVENT TEAM MEMBERS
    ----------------------------- */

    members: [
      {
        name: "Likisha Varshini",
        role: "Event team member",
        image:
          "/images/team/members/event-1.jpeg",
          github:"https://github.com/likishavarshini",
      linkedin:"https://www.linkedin.com/in/likisha-varshini-25664738b/",
      instagram:"https://www.instagram.com/likisha._.varshini_",
      },

      {
        name: "Jeevanya D",
        role: "Event team member",
        image:
          "/images/team/members/event-2.JPG",
          github:"https://github.com/Jeevanya19",
      linkedin:"https://www.linkedin.com/in/jeevanya-devaraj-648348381",
      instagram:"https://www.instagram.com/jeevanyaaa?stkn=YmxtOWhjMnZ0NDBs",
      },

      {
        name: "Spandana S",
        role: "Event team member",
        image:
          "/images/team/members/event-3.jpeg",
          github:"https://github.com/spandana157",
      linkedin:"https://www.linkedin.com/in/spandana-shankar-1b0200436",
      instagram:"",
      },
      {
        name: "Smruthi Shreehari",
        role: "Event team member",
        image:
          "/images/team/members/event-4.jpeg",
          github:"https://github.com/smruthishreehari07",
      linkedin:"https://www.linkedin.com/in/smruthishreehari",
      instagram:"https://www.instagram.com/s.m.ruthi?lqvp=emkyZW4wc2R2YXN2",
      },
      {
        name: "Tushar Shirol",
        role: "Event team member",
        image:
          "/images/team/members/event-5.jpg",
          github:"",
      linkedin:"https://www.linkedin.com/in/tushar-shirol-801374382",
      instagram:"https://www.instagram.com/d_e_o_h",
      },
    ],
  },
  /* =======================================================
     SOCIAL MEDIA TEAM
  ======================================================= */

  {
    name: "SOCIAL MEDIA  AND DESIGN TEAM",
    shortName: "Social",

    accent: "cyan",

    description:
      "Connects OSCODE CIT with the community through creative digital communication and media.",

    /* -----------------------------
       SOCIAL MEDIA LEAD
    ----------------------------- */

    lead: {
      name: "K Lipika Shree",
      role: "Social Media Lead",
      image:
        "/images/team/social-media-lead.jpeg",
      backgroundImage:
        "/images/team/backgrounds/social-media-bg.jpg",

      description:
        "Leads the social media team in creating engaging content, managing digital communication, and showcasing OSCODE CIT activities.",

      skills: [
        "Content Creation",
        "Social Media",
        "Design",
        "Communication",
      ],

      github: "https://github.com/lipikashree28-hue",
      linkedin: "https://www.linkedin.com/in/lipika-shree-98009b386",
      instagram:"https://www.instagram.com/lipika_shree28",
    },


    members: [ 
      {
        name: "Siddarth MD",
        role: "Media Member",
        image:
          "/images/team/members/social-2.jpg",
            github: "https://github.com/",
      linkedin: "https://www.linkedin.com/in/siddarth-m-d-067560382",
      instagram:"https://www.instagram.com/insomaniacx_md_007"
      },
      {
        name: "Anshika Singh",
        role: "Design team Member",
        image:
          "/images/team/members/design-1.jpeg",
            github: "https://github.com/anshika27official",
      linkedin: "https://www.linkedin.com/in/anshika-singh-14b74638b",
      instagram:"https://www.instagram.com/bookmaniax",
      },
      {
        name: "Shilpa T",
        role: "Design team Member",
        image:
          "/images/team/members/design-2.jpg",
            github: "https://github.com/ShilpaT06",
      linkedin: "https://www.linkedin.com/in/shilpa-t-97b4a2333",
      instagram:"https://www.instagram.com/shilpa_thimmaraju",
      },
      {
        name: "Aadya ravikumar",
        role: "Design team Member",
        image:
          "/images/team/members/design-3.png",
            github: "https://github.com/aadyaravi1309-wq",
      linkedin: "https://www.linkedin.com/in/aadya-ravikumar-44aa56388",
      instagram:"https://www.instagram.com/aady_2080",
      },
      {
        name: "Shwetha G Subhedar",
        role: "Design team Member",
        image:
          "/images/team/members/design-4.jpg",
            github: "https://github.com/shwethasubhedar3-lab",
      linkedin: "https://www.linkedin.com/in/shwetha-subhedar-6b765937a",
      instagram:"https://www.instagram.com/shwetha_7890",
      },
      {
        name: "Monal S",
        role: "Design team Member",
        image:
          "/images/team/members/design-5.jpg",
            github: "https://github.com/monals0427",
      linkedin: "https://www.linkedin.com/in/monal-s-92403338b",
      instagram:"https://www.instagram.com/mona1._.27",
      },
    ],
  },
];
const teamData = {
  organizer,
  leadership,
  departments,
};

export default teamData;

