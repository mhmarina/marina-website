import { Game } from "../../Game/Game";
import { CategoryBar } from "../../Components/CategoryBar";
import { appDevPreviewData, artPreviewData, gamesPreviewData, graphicsPreviewData, mlPreviewData } from "../../Data/PreviewData";
import { ProfileContainer } from "../../Containers/ProfileContainer";
import { Divider } from "../Divider";
import { Navbar } from "../NavBar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDoubleDown, faAngleDoubleUp } from '@fortawesome/free-solid-svg-icons'

export default function HomePage(){
    return(
        <div>
            <Navbar/>
            <div id="Home" className="top-container">
                <div className="inner-container">
                    <div className="section-hero" id="home-hero">
                        <ProfileContainer/>
                        <div>
                        <FontAwesomeIcon 
                            icon={faAngleDoubleDown}
                            className="fa-bounce fa-2xl"
                            style={{cursor: "pointer"}}
                            onClick={() => document.getElementById("games")?.scrollIntoView({ behavior: "smooth" })}
                        />
                        </div>
                    </div>
                    <Divider variant="label" label="Projects"/>
                    <div className="category-bar-cntnr">
                        <div id="games"><CategoryBar header="Games" data={gamesPreviewData}></CategoryBar></div>
                        <div id="graphics"><CategoryBar header="Computer Graphics & DataViz" data={graphicsPreviewData}></CategoryBar></div>
                        <div id="ml"><CategoryBar header="ML/AI & Algorithms" data={mlPreviewData}></CategoryBar></div>
                        <div id="appdev"><CategoryBar header="App Dev" data={appDevPreviewData}></CategoryBar></div>
                        <div id="art"><CategoryBar header="Art & Graphic Design" data={artPreviewData}></CategoryBar></div>
                    </div>
                    <Divider variant="sparkle"/>
                    <Game/>
                    <FontAwesomeIcon 
                        icon={faAngleDoubleUp}
                        className="fa-bounce fa-2xl"
                        style={{alignSelf: "center", marginTop: "50px", cursor: "pointer"}}
                        onClick={() => document.getElementById("home-hero")?.scrollIntoView({ behavior: "smooth" })}
                    />
                </div>
            </div>
        </div>
    )
}