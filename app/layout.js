import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";

export const metadata={title:"Therapy",description:"The sound of money, on an endless loop.",appleWebApp:{capable:true,title:"Therapy",statusBarStyle:"black-translucent"},icons:{icon:"/icons/192.png",apple:"/icons/apple.png"}};
export const viewport={width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#0d0b2b"};

export default function Layout({children}){
    
    return (
        <html lang="en-US">
            <body>
                {children}
            </body>
        </html>
    )
}
