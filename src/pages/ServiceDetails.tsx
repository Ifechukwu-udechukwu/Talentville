import { useParams } from "react-router-dom";
import { useState } from "react";
import { serviceDetails } from "@/data/services";


const ServiceDetails = () => {


  const { service } = useParams();



  const data =
    serviceDetails[service as keyof typeof serviceDetails];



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

      </div>

    );

  }





  return (


    <div className="overflow-hidden">


      <section className="py-20">


        <div className="container mx-auto px-4 md:px-8">



          <h1 className="text-4xl md:text-5xl font-display font-bold mb-16">

            {data.title}

          </h1>






          {data.campaigns.map((campaign) => {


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
                      src={campaign.logo}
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



                          <div

                            key={index}

                            className="aspect-square rounded-lg overflow-hidden"

                          >



                            <img

                              src={img}

                              alt={campaign.name}

                              className="w-full h-full object-cover"

                            />



                          </div>



                        ))}



                    </div>






                    {campaign.images.length > 4 && (



                      <button


                        onClick={() =>


                          setExpandedImages({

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

                              controls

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


                      <button


                        onClick={() =>


                          setExpandedVideos({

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