import { Users, FileText, Eye } from "lucide-react";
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
import eventVideo1 from "@/assets/event-video1.mp4";
import eventVideo2 from "@/assets/event-video2.mp4";
import eventVideo3 from "@/assets/event-video3.mp4";
import eventVideo4 from "@/assets/event-video4.mp4";
import eventVideo5 from "@/assets/event-video5.mp4";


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

title:"Media & Film",


campaigns:[


{

name:"Creative Media & Events",

subtitle:"Behind The Stories",


description:
"Capturing moments, experiences and stories through premium media production.",


images: mediaImages,


videos:[

eventVideo1,
eventVideo2,
eventVideo3,
eventVideo4,
eventVideo5

]


}


]


}

    

}