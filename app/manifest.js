export default function manifest(){
    
    return{
        id:"/",
        name:"Therapy",
        short_name:"Therapy",
        start_url:"/",
        display:"standalone",
        background_color:"#0d0b2b",
        theme_color:"#0d0b2b",
        icons:[{src:"/icons/192.png",
            sizes:"192x192",
            type:"image/png"},
        {src:"/icons/512.png",
            sizes:"512x512",
            type:"image/png"},
        {src:"/icons/maskable.png",
            sizes:"512x512",
            type:"image/png",
            purpose:"maskable"
        }]}}
