import { useParams } from "react-router-dom";
import { serviceDetails } from "@/data/services";


const ServiceDetails = () => {


const {service} = useParams();


const data =
serviceDetails[service as keyof typeof serviceDetails];



return (

<div className="overflow-hidden">


<section className="py-32">

<div className="container mx-auto px-4">


<h1 className="text-5xl font-display font-bold mb-20">

{data.title}

</h1>



{data.campaigns.map((campaign)=> (


<div 
key={campaign.name}
className="mb-40"
>


<img
src={campaign.logo}
className="h-20 mb-8"
/>



<h2 className="text-4xl font-display font-bold">

{campaign.name}

</h2>


<h3 className="text-gold text-xl mb-6">

{campaign.subtitle}

</h3>



<p className="text-muted-foreground max-w-2xl mb-10">

{campaign.description}

</p>




<h3 className="text-2xl font-bold mb-5">

Campaign Metrics

</h3>


<div className="grid md:grid-cols-4 gap-5 mb-12">


{campaign.metrics.map((item, index)=>(
  
<div 
key={index}
className="glass-gold p-6 flex items-center gap-4"
>

<item.icon 
className="text-gold"
size={28}
/>


<p className="text-sm font-medium">
{item.value}
</p>


</div>

))}


</div>





<h3 className="text-2xl font-bold mb-5">

Services Delivered

</h3>


<ul className="mb-12">


{campaign.services.map(item=>(

<li className="text-muted-foreground">

• {item}

</li>

))}


</ul>






<h3 className="text-2xl font-bold mb-5">

Behind The Scenes

</h3>


<div className="grid md:grid-cols-3 gap-5 mb-12">


{campaign.images.map((img, index)=>(

<img
key={index}
src={img}
alt={campaign.name}
className="rounded-lg w-full h-72 object-cover"
/>

))}


</div>





{/* <h3 className="text-2xl font-bold">

Campaign Videos

</h3>


<div className="mt-5">


{campaign.videos.map(video=>(

<p className="text-gold">

▶ {video}

</p>


))}


</div> */}



</div>


))}


</div>


</section>



</div>

)

}



export default ServiceDetails;