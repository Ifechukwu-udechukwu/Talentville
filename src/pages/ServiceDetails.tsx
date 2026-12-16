import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { serviceDetails } from "@/data/services";



const serviceIntroductions: Record<string, string> = {
  "influencer-campaigns":
    "Talentville Africa helps brands connect with relevant audiences through influencer marketing in Nigeria and across Africa. Our services include campaign strategy, creator selection, influencer management, content production and performance reporting.",

  "media-film":
    "Our media and film production services bring brand stories to life through editorial content, branded media, documentaries and visual storytelling. We combine creative direction and production expertise to create meaningful content.",

  "productions-experiences":
    "Talentville Africa creates brand activations, experiential marketing campaigns and live events that connect brands with audiences. Our production services span creative planning, technical coordination, talent scheduling and event execution.",

  "talent-networks":
    "Our talent management and creator network connects African creative professionals with brands, audiences and commercial opportunities. We support talent representation, creator development, brand partnerships and bookings."
};

const ServiceDetails = () => {


  const { service } = useParams();

  const navigate = useNavigate();



  const data =
    service && Object.prototype.hasOwnProperty.call(serviceDetails, service)
      ? serviceDetails[service as keyof typeof serviceDetails]
      : undefined;



  const [expandedImages, setExpandedImages] =
    useState<Record<string, boolean>>({});



  const [expandedVideos, setExpandedVideos] =
    useState<Record<string, boolean>>({});




  if (!data) {

    return (

      <div className="py-40 text-center">

        <h1 className="text-3xl font-bold">
          Service not found
        </h1>
        <Link className="text-gold underline" to="/services">Explore our services</Link>

      </div>

    );

  }





  return (


    <div className="overflow-hidden">


      <section className="py-20">


        <div className="container mx-auto px-4 md:px-8">



          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">

            {data.title}

          </h1>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl mb-8">
            {serviceIntroductions[service ?? ""]}
          </p>

          <div className="flex flex-wrap items-center gap-6 mb-16">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-sm px-8 py-4 text-xs font-bold tracking-widest uppercase text-gold-foreground"
              style={{ background: "var(--gradient-gold)" }}
            >
              Discuss Your Project
            </Link>

            <Link
              to="/services"
              className="text-sm font-semibold text-gold underline underline-offset-4"
            >
              Explore All Services
            </Link>
          </div>







          {data.campaigns.map((campaign) => {

            if (service === "talent-networks") {

              return (

                <div

                  key={campaign.name}

                  className="
border
border-white/10
rounded-xl
overflow-hidden
mb-8
bg-black/30
"

                >


                  <div className="grid md:grid-cols-3">


                    {/* CREATOR IMAGE */}

                    <div className="h-[350px] md:h-auto">


                      <img

                        src={campaign.image} loading="lazy" decoding="async"

                        alt={campaign.name}

                        className="
w-full
h-full
object-cover
"

                      />


                    </div>






                    {/* CREATOR INFORMATION */}

                    <div className="
p-8
flex
flex-col
justify-center
">


                      <h2 className="
text-4xl
font-display
font-bold
mb-3
">

                        {campaign.name}

                      </h2>



                      <h3 className="
text-gold
text-lg
mb-6
">

                        {campaign.subtitle}

                      </h3>




                      <p className="
italic
text-muted-foreground
leading-relaxed
mb-8
">

                        {campaign.description}

                      </p>


                    </div>







                    {/* AVAILABLE FOR */}

                    <div className="
border-t
md:border-t-0
md:border-l
border-white/10
p-8
">


                      <h3 className="
text-xl
font-bold
mb-6
">

                        Available For

                      </h3>




                      <div className="space-y-4">


                        {campaign.available.map((item, index) => {

                          const Icon = item.icon;


                          return (

                            <div

                              key={index}

                              className="
flex
items-center
gap-4
text-muted-foreground
"

                            >


                              <Icon

                                size={22}

                                className="text-gold"

                              />



                              <span>

                                {item.name}

                              </span>



                            </div>


                          )


                        })}



                      </div>



                    </div>



                  </div>





                  {campaign.button && (


                    <div className="flex justify-center">

                      <button

                        onClick={() => navigate("/loud-urban-choir")}

                        className="
mt-6
mb-8
px-8
py-3
text-xs
uppercase
font-bold
text-gold-foreground
rounded-sm
"

                        style={{

                          background: "var(--gradient-gold)"

                        }}

                      >

                        Meet The Collective

                      </button>

                    </div>


                  )}



                </div>


              )

            }


            const imageOpen =
              expandedImages[campaign.name];



            const videoOpen =
              expandedVideos[campaign.name];





            return (


              <div

                key={campaign.name}

                className="mb-24 border-b border-gold/10 pb-20"

              >







                {/* LOGO + PROJECT NAME */}

                <div className="flex items-center gap-6 mb-6">


                  {campaign.logo && (

                    <img
                      src={campaign.logo} loading="lazy" decoding="async"
                      alt={campaign.name}
                      className="h-16 w-32 object-contain"
                    />

                  )}



                  <h2 className="text-3xl md:text-4xl font-display font-bold">

                    {campaign.name}

                  </h2>


                </div>






                <h3 className="text-gold text-lg mb-5">

                  {campaign.subtitle}

                </h3>









                {/* ABOUT PROJECT */}



                <h3 className="text-xl font-bold mb-4">

                  About The Project

                </h3>



                <p className="text-muted-foreground max-w-3xl mb-10">

                  {campaign.description}

                </p>









                {/* TALENTVILLE ROLE */}



                {campaign.role && (


                  <>


                    <h3 className="text-xl font-bold mb-4">

                      Talentville's Role

                    </h3>



                    <p className="text-muted-foreground max-w-3xl mb-10">

                      {campaign.role}

                    </p>



                  </>


                )}









                {/* METRICS */}



                {campaign.metrics && (


                  <>


                    <h3 className="text-xl font-bold mb-5">

                      Campaign Metrics

                    </h3>




                    <div className="grid md:grid-cols-3 gap-5 mb-12">


                      {campaign.metrics.map((item, index) => {


                        const Icon = item.icon;



                        return (


                          <div

                            key={index}

                            className="glass-gold p-5 rounded-lg flex items-center gap-4"

                          >


                            <Icon

                              className="text-gold"

                              size={28}

                            />



                            <p className="font-medium text-sm">

                              {item.value}

                            </p>



                          </div>


                        )


                      })}


                    </div>



                  </>


                )}









                {/* SERVICES DELIVERED */}



                {campaign.services && (


                  <>


                    <h3 className="text-xl font-bold mb-5">

                      Services Delivered

                    </h3>




                    <ul className="space-y-2 mb-12">


                      {campaign.services.map((item, index) => (


                        <li

                          key={index}

                          className="text-muted-foreground"

                        >

                          • {item}

                        </li>



                      ))}



                    </ul>



                  </>


                )}









                {/* IMAGE GALLERY */}




                {campaign.images && (


                  <>


                    <h3 className="text-xl font-bold mb-5">

                      Gallery

                    </h3>




                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">


                      {campaign.images

                        .slice(
                          0,
                          imageOpen
                            ? campaign.images.length
                            : 4
                        )


                        .map((img, index) => (



                          <div key={`${img}-${index}`} className="rounded-lg overflow-hidden h-64 md:h-72">
                            <img
                              src={img} loading="lazy" decoding="async"
                              alt={campaign.name}
                              className="w-full h-full object-cover"
                            />
                          </div>


                        ))}



                    </div>






                    {campaign.images.length > 4 && (



                      <button type="button" aria-expanded={Boolean(imageOpen)}
                        onClick={() => setExpandedImages({

                            ...expandedImages,

                            [campaign.name]: !imageOpen

                          })


                        }


                        className="mt-8 px-8 py-3 rounded-sm text-xs font-bold uppercase text-gold-foreground"


                        style={{

                          background: "var(--gradient-gold)"

                        }}


                      >


                        {imageOpen
                          ? "Show Less Images"
                          : "View More Images"
                        }



                      </button>



                    )}



                  </>


                )}









                {/* VIDEOS */}


                {campaign.videos && (


                  <>


                    <h3 className="text-xl font-bold mt-16 mb-5">

                      Videos

                    </h3>





                    <div className="grid md:grid-cols-2 gap-6">


                      {campaign.videos

                        .slice(
                          0,
                          videoOpen
                            ? campaign.videos.length
                            : 2
                        )

                        .map((video, index) => (


                          <div

                            key={index}

                            className="aspect-video overflow-hidden rounded-lg bg-black"

                          >


                            <video

                              controls preload="none" playsInline aria-label={`${campaign.name} video ${index + 1}`}

                              className="w-full h-full object-cover"

                            >


                              <source

                                src={video}

                                type="video/mp4"

                              />


                            </video>



                          </div>



                        ))}




                    </div>





                    {campaign.videos.length > 2 && (


                      <button type="button" aria-expanded={Boolean(videoOpen)}
                        onClick={() => setExpandedVideos({

                            ...expandedVideos,

                            [campaign.name]: !videoOpen

                          })


                        }



                        className="mt-8 px-8 py-3 rounded-sm text-xs font-bold uppercase text-gold-foreground"


                        style={{

                          background: "var(--gradient-gold)"

                        }}



                      >


                        {videoOpen
                          ? "Show Less Videos"
                          : "View More Videos"
                        }



                      </button>



                    )}



                  </>



                )}





              </div>



            )



          })}





        </div>



      </section>



    </div>


  );

};



export default ServiceDetails;
