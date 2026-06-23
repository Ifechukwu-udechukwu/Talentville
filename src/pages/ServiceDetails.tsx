import { useParams } from "react-router-dom";
import { serviceDetails } from "@/data/services";


const ServiceDetails = () => {

  const { service } = useParams();


  const data =
    serviceDetails[service as keyof typeof serviceDetails];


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


          {/* Page title */}
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-16">
            {data.title}
          </h1>



          {data.campaigns.map((campaign) => (


            <div
              key={campaign.name}
              className="mb-24 border-b border-gold/10 pb-20"
            >


              {/* Logo */}
              <img
                src={campaign.logo}
                alt={campaign.name}
                className="h-20 w-40 object-contain mb-6"
              />



              {/* Campaign name */}
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
                {campaign.name}
              </h2>



              <h3 className="text-gold text-lg mb-5">
                {campaign.subtitle}
              </h3>




              <p className="text-muted-foreground max-w-2xl leading-relaxed mb-8">
                {campaign.description}
              </p>




              {/* Metrics */}
              <h3 className="text-xl font-bold mb-4">
                Campaign Metrics
              </h3>



              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">


                {campaign.metrics.map((item, index)=>(


                  <div
                    key={index}
                    className="glass-gold p-5 rounded-lg flex items-center gap-4"
                  >


                    <item.icon
                      className="text-gold shrink-0"
                      size={26}
                    />


                    <p className="text-sm font-medium">
                      {item.value}
                    </p>


                  </div>


                ))}


              </div>






              {/* Services */}
              <h3 className="text-xl font-bold mb-4">
                Services Delivered
              </h3>



              <ul className="space-y-2 mb-10">


                {campaign.services.map((item,index)=>(

                  <li
                    key={index}
                    className="text-muted-foreground"
                  >
                    • {item}
                  </li>

                ))}


              </ul>






              {/* Images */}
              <h3 className="text-xl font-bold mb-5">
                Behind The Scenes
              </h3>




              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">


                {campaign.images.map((img,index)=>(


                  <div
                    key={index}
                    className="h-72 rounded-lg overflow-hidden bg-black/10"
                  >

                    <img
                      src={img}
                      alt={`${campaign.name}-${index}`}
                      className="w-full h-full object-contain"
                    />


                  </div>


                ))}


              </div>




            </div>


          ))}



        </div>


      </section>


    </div>

  );

};


export default ServiceDetails;