export function Media({src, caption, hero, contain}){
    return(
    <div className="page-img-container border-frame">
        <img 
            src={`${src}`}
            className={hero && "hero"}
            loading={hero ? "eager" : "lazy"}
            style={contain && {objectFit: "contain", objectPosition: "center"}}
        />
        {caption &&
        <div className="caption {}">{caption}</div>}
    </div>)
}