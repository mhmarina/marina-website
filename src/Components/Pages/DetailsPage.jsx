import { useParams } from "react-router-dom";
import { detailData } from "../../Data/DetailData";
import { UnderConstructionPage } from "./UnderConstructionPage";
import { Section } from "../../Containers/Section";
import { Link } from "../Link";
import { Media } from "../Media";
import { IFrame } from "../IFrame";
import { CustomComponent } from "../CustomComponent";

export function DetailsPage(){
    const { id } = useParams()
    const data = detailData[id]
    return(
        <div className="top-container" id="Details">
            {data ? <div className="inner-container">
                {data["header"] && <div className="page-header">{data["header"]}</div>}
                {data["custom"] && <CustomComponent name={data["custom"]}/>}
                {data["hero"] && <div className="hero-container">
                    {data["hero"].map((h) => 
                        <Media
                            src={h["src"]}
                            caption={h["caption"]}
                            hero={true}
                        />
                )}
                </div>}
                {data["links"] && <div className="link-container">
                    {data["links"] && data["links"].map((l,i) => 
                    <Link
                        key={i}
                        domain={l["domain"]}
                        display={l["display"]}
                        url={l["url"]}
                    />)}
                </div>}
                {data["description"] && <div>{data["description"]}</div>}
                {data["iframe"] && <IFrame src={data["iframe"]}/>}
                {data["sections"] && data["sections"].map((s,i) =>
                <Section
                    key={i}
                    media={s["media"]}
                    sectionHeader={s["sectionHeader"]}
                    description={s["description"]}
                />)}
                </div> : <UnderConstructionPage/>}
        </div>
    )
}