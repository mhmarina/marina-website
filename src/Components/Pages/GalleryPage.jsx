import PhotoAlbum from "react-photo-album";
import { useEffect, useState } from "react";
import "react-photo-album/styles.css";

export function GalleryPage(){
    const [photos, setPhotos] = useState([])

        async function getPhotos(){
        const files = import.meta.glob("/src/assets/gallery/*.{png,jpeg,jpg}", {
                        eager: true,
                        query: "?url",
                        import: "default"
                    })

        const photos = await Promise.all(
            Object.values(files).map(src => {
                return new Promise(resolve => {
                    const img = new Image();
                    img.onload = () => resolve({
                        src,
                        width: img.naturalWidth,
                        height: img.naturalHeight
                    })
                    img.src = src;
                })
            })
        )
        setPhotos(photos)
    }

    useEffect(() => {
        getPhotos()
    }, [])

    return(
        <div>
            <PhotoAlbum  // https://react-photo-album.com/examples/playground
                photos={photos}
                layout="rows" // || "masonry", "columns"
                componentsProps={{
                    image: {
                        style: {
                            border: "5px solid black",
                            boxShadow: "5px 5px black"

                        }
                    }
                }}
            />
        </div>
    )
}