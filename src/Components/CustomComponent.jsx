import { GalleryPage } from "./Pages/GalleryPage";

export function CustomComponent({name}){
    function getComponent(){
        switch(name){
                case "gallery":
                    return <GalleryPage/>;
            }
        }

    return(
        <>
            {getComponent()}
        </>
    )
}