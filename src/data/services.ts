import { Users, FileText, Eye, Megaphone, CalendarDays, Mic, Clapperboard, BriefcaseBusiness, Trophy, Handshake, Star, Tv, } from "lucide-react";
import johnventsLogo from "@/assets/johnvents.png";
import ecoLogo from "@/assets/eco.webp";
import john1 from "@/assets/john1.jpeg";
import john2 from "@/assets/john2.jpeg";
import john3 from "@/assets/john3.jpeg";
import john4 from "@/assets/john4.jpeg";
import john5 from "@/assets/john5.jpeg";
import john6 from "@/assets/john6.jpeg";
import john7 from "@/assets/john7.jpeg";
import john8 from "@/assets/john8.jpeg";
import john9 from "@/assets/john9.jpeg";
import john10 from "@/assets/john10.jpeg";
import eco1 from "@/assets/eco1.jpg";
import eco2 from "@/assets/eco2.jpg";
import eco3 from "@/assets/eco3.jpg";
import eco4 from "@/assets/eco4.jpg";
import eco5 from "@/assets/eco5.jpg";
import eco6 from "@/assets/eco6.jpg";
import eco7 from "@/assets/eco7.jpg";
import eco8 from "@/assets/eco8.jpg";
import eco9 from "@/assets/eco9.jpg";
import eco10 from "@/assets/eco10.jpg";
import visaLogo from "@/assets/visa-logo.png";
import boviLogo from "@/assets/bovi-logo.png";
import gtcoLogo from "@/assets/gtco-logo.png";
import loudLogo from "@/assets/loud-logo.png";
// Bovi Presents: The African Comedy Show
import bovi1 from "@/assets/bovi1.jpg";
import bovi2 from "@/assets/bovi2.jpg";
import bovi3 from "@/assets/bovi3.jpg";
import bovi4 from "@/assets/bovi4.jpg";
import bovi5 from "@/assets/bovi5.jpg";
import bovi6 from "@/assets/bovi6.jpg";
import bovi7 from "@/assets/bovi7.jpg";
import bovi8 from "@/assets/bovi8.jpg";
import bovi9 from "@/assets/bovi9.jpg";
import bovi10 from "@/assets/bovi10.jpg";
import bovi11 from "@/assets/bovi11.jpg";
import bovi12 from "@/assets/bovi12.jpg";
import bovi13 from "@/assets/bovi13.jpg";
import bovi14 from "@/assets/bovi14.jpg";
import bovi15 from "@/assets/bovi15.jpg";
import bovi16 from "@/assets/bovi16.jpg";
import bovi17 from "@/assets/bovi17.jpg";
import bovi18 from "@/assets/bovi18.jpg";
import bovi19 from "@/assets/bovi19.jpg";
import bovi20 from "@/assets/bovi20.jpg";


// GTCO End-of-Year Concerts
import gtco1 from "@/assets/gtco1.jpg";
import gtco2 from "@/assets/gtco2.jpg";
import gtco3 from "@/assets/gtco3.jpg";
import gtco4 from "@/assets/gtco4.jpg";
import gtco5 from "@/assets/gtco5.jpg";
import gtco6 from "@/assets/gtco6.jpg";
import gtco7 from "@/assets/gtco7.jpg";
import gtco8 from "@/assets/gtco8.jpg";
import gtco9 from "@/assets/gtco9.jpg";
import gtco10 from "@/assets/gtco10.jpg";
import gtco11 from "@/assets/gtco11.jpg";
import gtco12 from "@/assets/gtco12.jpg";
import gtco13 from "@/assets/gtco13.jpg";
import gtco14 from "@/assets/gtco14.jpg";
import gtco15 from "@/assets/gtco15.jpg";
import gtco16 from "@/assets/gtco16.jpg";
import gtco17 from "@/assets/gtco17.jpg";
import gtco18 from "@/assets/gtco18.jpg";
import gtco19 from "@/assets/gtco19.jpg";


// Sing With Loud
import loud1 from "@/assets/loud1.jpg";
import loud2 from "@/assets/loud2.jpg";
import loud3 from "@/assets/loud3.jpg";
import loud4 from "@/assets/loud4.jpg";
import loud5 from "@/assets/loud5.jpg";
import loud6 from "@/assets/loud6.jpg";
import loud7 from "@/assets/loud7.jpg";
import loud8 from "@/assets/loud8.jpg";
import loud9 from "@/assets/loud9.jpg";
import loud10 from "@/assets/loud10.jpg";
import loud11 from "@/assets/loud11.jpg";
import loud12 from "@/assets/loud12.jpg";
import loud13 from "@/assets/loud13.jpg";
import loud14 from "@/assets/loud14.jpg";
import loud15 from "@/assets/loud15.jpg";
import loud16 from "@/assets/loud16.jpg";
import loud17 from "@/assets/loud17.jpg";
import loud18 from "@/assets/loud18.jpg";
import loud19 from "@/assets/loud19.jpg";
import loud20 from "@/assets/loud20.jpg";

import boviCreator from "@/assets/bovi.jpg";
import rwpCreator from "@/assets/rwp.jpg";
import loudUrbanChoir from "@/assets/loudurbanchoir.jpeg";




const mediaImages = Object.values(
    import.meta.glob("@/assets/media/*.{jpg,jpeg,png,webp}", {
        eager: true,
        query: "?url",
        import: "default",
    })
);


export const serviceDetails = {

    "influencer-campaigns": {

        title: "Influencer Campaigns & Brand Storytelling",

        campaigns: [

            {
                logo: johnventsLogo,
                name: "Johnvents",
                subtitle: "360° Influencer Campaign",

                description:
                    "A creator-led campaign that increased brand visibility through premium storytelling.",


                metrics: [
                    {
                        icon: Users,
                        value: "150 Influencers + 3 Brand Ambassadors"
                    },

                    {
                        icon: FileText,
                        value: "700+ Content Assets"
                    },

                    {
                        icon: Eye,
                        value: "80M+ Reach"
                    }
                ],


                services: [
                    "Strategy",
                    "Influencer Management",
                    "Content Production",
                    "Campaign Execution",
                    "Performance Reporting"
                ],


                images: [
                    john1, john2, john3, john4, john5, john6, john7, john8, john9, john10
                ],


            },



            {

                logo: ecoLogo,
                name: "Ecobank",

                subtitle: "Bank & Chill Digital Campaign",

                description:
                    "A digital campaign designed to connect banking solutions with young audiences.",


                metrics: [
                    {
                        icon: Users,
                        value: "80 Influencers",
                    },
                    {
                        icon: FileText,
                        value: "300+ Assets",
                    },
                    {
                        icon: Eye,
                        value: "20M Reach",
                    },
                ],


                services: [
                    "Creative Strategy",
                    "Creator Selection",
                    "Social Media Campaign"
                ],


                images: [
                    eco1, eco2, eco3, eco4, eco5, eco6, eco7, eco8, eco9, eco10
                ],



            }

        ]

    },


    "media-film": {

        title: "Media & Film",


        campaigns: [


            {

                logo: johnventsLogo,

                name: "Media & Film — Behind The Scenes",
                subtitle: "Behind The Scenes",


                description:
                    "Capturing moments, experiences and stories through premium media production.",


                images: mediaImages,


                videos: [
                    "/videos/event-video3.mp4",
                    "/videos/event-video4.mp4"
                ]


            }


        ]


    },



    "productions-experiences": {

        title: "Productions & Creative Experiences",


        campaigns: [


            {


                logo: visaLogo,

                name: "Visa on Arrival",


                subtitle: "Travel Reality Series",


                description:

                    "Visa on Arrival is a travel reality series that follows participants on immersive journeys across Africa, highlighting culture, adventure, and human connection.",



                role:

                    "Talentville Africa managed the casting process, leading talent sourcing, auditions, and participant selection to build a compelling and diverse cast for the series.",



                videos: [
                    "/videos/visa-video1.MP4"
                ]


            },




            {


                logo: boviLogo,

                name: "Bovi Presents: The African Comedy Show",


                subtitle: "Live Comedy Experience",


                description:

                    "One of Africa’s premier live comedy experiences, bringing together top comedians and thousands of fans for an unforgettable night of entertainment.",



                role:

                    "Talentville Africa produced the event from concept to execution, overseeing production planning, technical coordination, venue operations, talent scheduling, and seamless event delivery.",



                images: [
                    bovi1, bovi2, bovi3, bovi4, bovi5, bovi6, bovi7, bovi8, bovi9, bovi10,
                    bovi11, bovi12, bovi13, bovi14, bovi15, bovi16, bovi17, bovi18, bovi19, bovi20
                ]


            },





            {


                logo: gtcoLogo,

                name: "GTCO End-of-Year Concerts",


                subtitle: "Corporate Entertainment Experience",


                description:

                    "GTCO’s annual end-of-year celebration is one of Nigeria’s biggest corporate entertainment events, featuring performances from leading African artists and world-class live production.",



                role:

                    "Talentville Africa led production management, coordinating technical operations, stage management, production logistics, artist scheduling, and live show execution to deliver a seamless audience experience.",



                images: [
                    gtco1, gtco2, gtco3, gtco4, gtco5, gtco6, gtco7, gtco8, gtco9, gtco10,
                    gtco11, gtco12, gtco13, gtco14, gtco15, gtco16, gtco17, gtco18, gtco19
                ]


            },





            {


                logo: loudLogo,

                name: "Sing With Loud",


                subtitle: "Christmas Concert Experience",


                description:

                    "Sing with Loud is an immersive Christmas concert celebrating the season through music, live performances, and festive storytelling.",



                role:

                    "Talentville Africa produced the inaugural edition, overseeing creative production, show flow, technical coordination, artist management, and live event execution to create a memorable holiday experience.",



                images: [
                    loud1, loud2, loud3, loud4, loud5, loud6, loud7, loud8, loud9, loud10,
                    loud11, loud12, loud13, loud14, loud15, loud16, loud17, loud18, loud19, loud20
                ],

                videos: [

                    "/videos/loud-video.mp4"

                ]


            }



        ]


    },

    "talent-networks": {

        title: "Talent & Creator Network",


        campaigns: [


            {

                image: boviCreator,

                name: "BOVI",

                subtitle:
                    "Comedian • Actor • Host • Storyteller",

                description:
                    "One of Africa’s most celebrated comedy voices.",



                available: [

                    {
                        name: "Brand Campaigns",
                        icon: Megaphone
                    },

                    {
                        name: "Corporate Events",
                        icon: CalendarDays
                    },

                    {
                        name: "Hosting",
                        icon: Users
                    },

                    {
                        name: "TV & Film",
                        icon: Clapperboard
                    },

                    {
                        name: "Speaking",
                        icon: Mic
                    },

                    {
                        name: "Commercials",
                        icon: BriefcaseBusiness
                    }


                ]


            },



            {

                image: rwpCreator ,

                name: "REAL WARRI PIKIN",

                subtitle:
                    "Comedian • Actress • Digital Creator",


                description:
                    "Authentic storytelling with unmatched audience connection.",


                available: [

                    {
                        name: "Brand Partnerships",
                        icon: Handshake
                    },

                    {
                        name: "Ambassador Roles",
                        icon: Trophy
                    },

                    {
                        name: "Commercials",
                        icon: BriefcaseBusiness
                    },

                    {
                        name: "TV & Film",
                        icon: Clapperboard
                    }


                ]

            },




            {

                image: loudUrbanChoir,

                name: "LOUD URBAN CHOIR",


                subtitle:
                    "Contemporary Choral Collective • Live Performance • Culture",


                description:
                    "An award winning collective reimagining today’s biggest songs through bold vocal arrangements, contemporary performance, and unforgettable live experiences.",



                available: [

                    {
                        name: "Live Concerts",
                        icon: Mic
                    },

                    {
                        name: "Festivals",
                        icon: Star
                    },

                    {
                        name: "Corporate Events",
                        icon: CalendarDays
                    },

                    {
                        name: "Television Performances",
                        icon: Tv
                    },

                    {
                        name: "Award Shows",
                        icon: Trophy
                    },

                    {
                        name: "Brand Campaigns",
                        icon: Megaphone
                    },

                    {
                        name: "Private Experiences",
                        icon: Star
                    },

                    {
                        name: "Creative Collaborations",
                        icon: Handshake
                    }


                ],


                button: true


            }


        ]

    }



}
